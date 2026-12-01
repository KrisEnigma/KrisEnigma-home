import { test, expect } from '@playwright/test';
import { blockExternal, PAGES } from './helpers';
import type { Browser } from '@playwright/test';

/** A context that looks like a person's browser (the redirect skips bots and automation). */
async function humanContext(browser: Browser, locale: string) {
  const ctx = await browser.newContext({
    locale,
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  });
  await ctx.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
  await blockExternal(ctx);
  return ctx;
}

test.beforeEach(async ({ context }) => {
  await blockExternal(context);
});

for (const path of PAGES) {
  test(`${path} renders cleanly`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page).toHaveTitle(/KrisEnigma|Kris Escobar/);

    const lang = path.startsWith('/en') ? 'en' : 'es';
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://krisenigma.com${path}`);
    await expect(page.locator('link[hreflang="es"]')).toHaveCount(1);
    await expect(page.locator('link[hreflang="en"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\/.+\.jpg$/);

    const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? '{}');
    expect(ld['@graph'].some((n: { '@type': string }) => n['@type'] === 'Person')).toBe(true);
    expect(errors).toEqual([]);
  });
}

test('every internal link resolves (no redirects, no 404s)', async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    const hrefs = await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')!));
    hrefs.forEach((h) => seen.add(h.split('#')[0]));
  }
  for (const href of seen) {
    const res = await request.get(href, { maxRedirects: 0 });
    expect(res.status(), href).toBe(200);
    if (!/\.[a-z]+$/.test(href)) expect(href.endsWith('/'), `${href} should end with /`).toBe(true);
  }
});

test('first visit to / with an English browser goes to /en/, once', async ({ browser }) => {
  const ctx = await humanContext(browser, 'en-US');
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page).toHaveURL(/\/en\/$/);
  // Choosing Spanish with the toggle is remembered.
  await page.click('.lang-toggle');
  await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/$/);
  await page.goto('/en/pro/');
  await expect(page).toHaveURL(/\/pro\/$/);
  await ctx.close();
});

test('shared deep links open in their own language', async ({ browser }) => {
  const ctx = await humanContext(browser, 'en-US');
  const page = await ctx.newPage();
  await page.goto('/pro/');
  await page.waitForTimeout(300);
  await expect(page).toHaveURL(/\/pro\/$/);
  await ctx.close();
});

test('crawlers are never redirected', async ({ browser }) => {
  const ctx = await browser.newContext({ locale: 'en-US', userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' });
  await blockExternal(ctx);
  const page = await ctx.newPage();
  await page.goto('/');
  await page.waitForTimeout(300);
  await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/$/);
  await ctx.close();
});

test('the featured video loads only on request', async ({ page }) => {
  await page.goto('/creator/');
  const frame = page.locator('#youtube-container');
  await frame.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await expect(page.locator('#youtube-iframe-container iframe')).toHaveCount(0);
  await frame.click();
  await expect(page.locator('#youtube-iframe-container iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/.+autoplay=1/);
});

test('no horizontal scroll on a small phone', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 } });
  await blockExternal(ctx);
  const page = await ctx.newPage();
  for (const path of PAGES) {
    await page.goto(path);
    // Measure real page overflow: lift the body's overflow-x guard first, so a
    // too-wide element can't hide behind it. Clipped children (overflow:hidden
    // parents, fixed backgrounds) don't count, just like in a real browser.
    const overflow = await page.evaluate(() => {
      document.body.style.overflowX = 'visible';
      const d = document.documentElement;
      return d.scrollWidth - d.clientWidth;
    });
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
  await ctx.close();
});

test('unknown pages get the branded, noindexed 404', async ({ page }) => {
  await page.goto('/404.html');
  await expect(page.locator('h1')).toHaveText('404');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await page.goto('/en/404.html');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('Konami code wakes up Psycho Crusher mode', async ({ page }) => {
  await page.goto('/');
  for (const k of ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']) {
    await page.keyboard.press(k);
  }
  await expect(page.locator('[data-egg]')).toBeVisible();
  await expect(page.locator('html')).toHaveClass(/egg-on/);
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-egg]')).toBeHidden();
});

test('static extras are published', async ({ request }) => {
  for (const f of ['/robots.txt', '/sitemap.xml', '/site.webmanifest', '/.well-known/security.txt', '/humans.txt', '/og/pro-en.jpg', '/icons/icon-512.png', '/krisenigma-mark.svg']) {
    expect((await request.get(f)).status(), f).toBe(200);
  }
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).not.toMatch(/Disallow: \/assets/);
});
