import { test, expect, type Page } from '@playwright/test';
import { blockExternal } from './helpers';

const MAILER = 'https://mailer.krisenigma.workers.dev/';

async function fill(page: Page) {
  await page.fill('#name', 'Test User');
  await page.fill('#email', 'testuser@email.com');
  await page.selectOption('#subject', { index: 1 });
  await page.fill('#message', 'Mensaje legítimo');
}

test.beforeEach(async ({ page }) => {
  await blockExternal(page);
});

test('flags empty and invalid fields without calling the mailer', async ({ page }) => {
  let called = false;
  await page.route(MAILER, (r) => { called = true; return r.fulfill({ json: { success: true } }); });
  await page.goto('/contact/');
  await page.click('#submitBtn');
  await expect(page.locator('#thankyouMessage')).toHaveText(/obligatorios/);
  await expect(page.locator('#name')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#name')).toBeFocused();

  await fill(page);
  await page.fill('#email', 'nope@nope');
  await page.click('#submitBtn');
  await expect(page.locator('#thankyouMessage')).toHaveText(/email/i);
  expect(called).toBe(false);
});

test('sends a valid message and resets the form', async ({ page }) => {
  let payload: Record<string, unknown> = {};
  await page.route(MAILER, async (r) => {
    payload = r.request().postDataJSON();
    await r.fulfill({ json: { success: true, id: 'x' } });
  });
  await page.goto('/contact/');
  await fill(page);
  await page.click('#submitBtn');
  await expect(page.locator('#thankyouMessage')).toHaveText(/Gracias/);
  await expect(page.locator('#message')).toHaveValue('');
  expect(payload).toMatchObject({ name: 'Test User', email: 'testuser@email.com', urltrap: '', lang: 'es' });
  expect(typeof payload.formStart).toBe('number');
});

test('shows mailer errors in the page language, not the server wording', async ({ page }) => {
  await page.route(MAILER, (r) => r.fulfill({ status: 400, json: { success: false, code: 'too_fast', error: 'Spam detectado (tiempo)' } }));
  await page.goto('/en/contact/');
  await fill(page);
  await page.click('#submitBtn');
  await expect(page.locator('#thankyouMessage')).toHaveText(/That was quick/);
  await expect(page.locator('#submitBtn')).toBeEnabled();
});

test('network failure keeps the message so nothing is lost', async ({ page }) => {
  await page.route(MAILER, (r) => r.abort());
  await page.goto('/contact/');
  await fill(page);
  await page.click('#submitBtn');
  await expect(page.locator('#thankyouMessage')).toHaveText(/Error al enviar/);
  await expect(page.locator('#message')).toHaveValue('Mensaje legítimo');
});

test('message counter tracks length', async ({ page }) => {
  await page.goto('/contact/');
  await page.fill('#message', 'hola');
  await expect(page.locator('#messageCount')).toHaveText('4 / 5000');
});
