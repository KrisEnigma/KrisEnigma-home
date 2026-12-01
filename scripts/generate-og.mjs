// Generates the social cards (public/og/*.jpg, 1200×630) and app icons
// (public/icons/*.png) from the brand photos, logo and mark.
//
//   pnpm og                       # uses the live brand CSS/fonts when reachable
//   BRAND_CSS=./tokens.css pnpm og   # or a local copy of kris-tokens.css
//
// Re-run after changing copy, photos or the logo, then commit the PNGs.
import { chromium } from '@playwright/test';
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (f) => path.join(root, 'public', f);
const dataUri = (file, type) => `data:${type};base64,${readFileSync(pub(file)).toString('base64')}`;

const BRAND_CSS_URL = 'https://files.krisenigma.com/brand/kris-tokens.css?v=4';
const brandCss = process.env.BRAND_CSS
  ? `<style>${readFileSync(path.resolve(process.env.BRAND_CSS), 'utf8')}</style>`
  : `<link rel="stylesheet" href="${BRAND_CSS_URL}">`;

const logoSvg = readFileSync(pub('krisenigma.svg'), 'utf8');
const markSvg = readFileSync(pub('krisenigma-mark.svg'), 'utf8');
const photos = {
  creator: dataUri('kriswave.webp', 'image/webp'),
  pro: dataUri('kriscode.webp', 'image/webp'),
};

const cards = {
  landing: {
    es: { eyebrow: 'Músico · Gamer · Desarrollador', title: 'Una señal, dos frecuencias.', sub: 'KrisEnigma crea música y contenido de videojuegos. Kris Escobar construye software.', url: 'krisenigma.com' },
    en: { eyebrow: 'Musician · Gamer · Developer', title: 'One signal, two frequencies.', sub: 'KrisEnigma makes music and gaming content. Kris Escobar builds software.', url: 'krisenigma.com/en' },
  },
  creator: {
    es: { eyebrow: 'Músico · Gamer · Creador de Contenido', title: 'Videojuegos y rock desde 2005.', sub: 'Tercer Ojo · Psycho Crusher · Crónica · YouTube · Twitch', url: 'krisenigma.com/creator' },
    en: { eyebrow: 'Musician · Gamer · Content Creator', title: 'Games and rock since 2005.', sub: 'Tercer Ojo · Psycho Crusher · Crónica · YouTube · Twitch', url: 'krisenigma.com/en/creator' },
  },
  pro: {
    es: { eyebrow: 'AI Solutions · Full-Stack Dev', title: 'Kris Escobar', sub: 'Technical Customer Support Specialist en ElevenLabs. Proyectos propios en producción.', url: 'krisenigma.com/pro' },
    en: { eyebrow: 'AI Solutions · Full-Stack Dev', title: 'Kris Escobar', sub: 'Technical Customer Support Specialist at ElevenLabs. My own projects, in production.', url: 'krisenigma.com/en/pro' },
  },
};

function cardHtml(kind, c) {
  const isPro = kind === 'pro';
  const tone = isPro ? 'var(--kris-accent, #7a53dd)' : 'var(--kris-primary, #00e1af)';
  const photo = kind === 'landing'
    ? `<div class="ph ph-l" style="background-image:url(${photos.creator})"></div><div class="ph ph-r" style="background-image:url(${photos.pro})"></div>`
    : `<div class="ph ph-one" style="background-image:url(${photos[kind]});background-position:${isPro ? '52% 30%' : '62% 26%'}"></div>`;
  const heading = isPro
    ? `<h1 class="name">${c.title}</h1>`
    : `<div class="logo">${logoSvg}</div><h1 class="title">${c.title}</h1>`;
  return `<!doctype html><html><head><meta charset="utf-8">${brandCss}
<style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    position: relative; background: var(--kris-bg-color, #07090d); color: #fff;
    font-family: var(--kris-font, "Titillium Web", system-ui, sans-serif);
  }
  .ph { position: absolute; top: 0; bottom: 0; background-size: cover; opacity: .62; }
  .ph-one { right: 0; width: 760px; -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 55%); }
  .ph-l { left: 0; width: 640px; background-position: 70% 25%; opacity: .32; -webkit-mask-image: linear-gradient(to right, #000 20%, transparent 95%); }
  .ph-r { right: 0; width: 640px; background-position: 50% 30%; opacity: .32; -webkit-mask-image: linear-gradient(to left, #000 20%, transparent 95%); }
  .glow { position: absolute; inset: 0; background:
    radial-gradient(ellipse 60% 80% at 0% 0%, color-mix(in srgb, ${tone} 26%, transparent), transparent 70%),
    radial-gradient(ellipse 50% 70% at 100% 100%, color-mix(in srgb, var(--kris-accent, #7a53dd) 22%, transparent), transparent 70%); }
  .hush { position: absolute; inset: 0; background: linear-gradient(to top, rgba(7,9,13,.85), transparent 45%); }
  .content { position: absolute; left: 72px; top: 0; bottom: 0; width: ${kind === 'landing' ? '1056px' : '640px'};
    display: flex; flex-direction: column; justify-content: center; ${kind === 'landing' ? 'align-items: center; text-align: center;' : ''} }
  .eyebrow { display: inline-flex; align-items: center; gap: 12px; font: 500 20px/1 var(--kris-mono, "IBM Plex Mono", monospace);
    letter-spacing: .12em; text-transform: uppercase; color: ${isPro ? 'color-mix(in srgb, #7a53dd 62%, #fff)' : tone}; }
  .eyebrow::before { content: ""; width: 12px; height: 12px; border-radius: 50%; background: ${tone};
    box-shadow: 0 0 0 7px color-mix(in srgb, ${tone} 20%, transparent); }
  .logo { margin-top: 34px; width: ${kind === 'landing' ? '640px' : '520px'}; }
  .logo svg { width: 100%; height: auto; display: block; filter: drop-shadow(0 10px 30px rgba(0,0,0,.5)); }
  .name { margin-top: 30px; font: italic 400 112px/0.95 var(--kris-font-title, "Uni Neue", system-ui, sans-serif); letter-spacing: -.01em; }
  .title { margin-top: 30px; font: italic 400 46px/1.1 var(--kris-font-title, "Uni Neue", system-ui, sans-serif); }
  .sub { margin-top: 22px; max-width: 30em; font-size: 26px; line-height: 1.45; color: rgba(255,255,255,.72); }
  .url { position: absolute; left: 72px; bottom: 48px; font: 500 20px/1 var(--kris-mono, "IBM Plex Mono", monospace); letter-spacing: .06em; color: rgba(255,255,255,.55); }
  .mark { position: absolute; right: 56px; bottom: 40px; width: 56px; height: 56px; }
  .mark > svg { width: 100%; height: 100%; }
  .bar { position: absolute; left: 0; right: 0; bottom: 0; height: 6px; background: linear-gradient(90deg, var(--kris-primary, #00e1af), var(--kris-accent, #7a53dd)); }
</style></head><body>
  ${photo}<div class="glow"></div><div class="hush"></div>
  <div class="content">
    <p class="eyebrow">${c.eyebrow}</p>
    ${heading}
    <p class="sub">${c.sub}</p>
  </div>
  <p class="url">${c.url}</p>
  <div class="mark">${markSvg}</div>
  <div class="bar"></div>
</body></html>`;
}

mkdirSync(pub('og'), { recursive: true });
mkdirSync(pub('icons'), { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

for (const [kind, langs] of Object.entries(cards)) {
  for (const [lang, c] of Object.entries(langs)) {
    await page.setContent(cardHtml(kind, c), { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
    await page.evaluate(() => document.fonts && document.fonts.ready);
    const out = pub(`og/${kind}-${lang}.jpg`);
    await page.screenshot({ path: out, type: 'jpeg', quality: 86 });
    console.log('og  ', path.relative(root, out));
  }
}

// App icons from the K mark. Maskable/apple variants get a full-bleed tile.
const fullBleed = markSvg.replace('<rect width="64" height="64" rx="14"', '<rect width="64" height="64" rx="0"');
const maskable = fullBleed.replace('<svg x="9" y="9" width="46" height="46"', '<svg x="15" y="15" width="34" height="34"');
const icons = [
  ['icon-192.png', 192, markSvg, true],
  ['icon-512.png', 512, markSvg, true],
  ['icon-maskable-512.png', 512, maskable, false],
  ['apple-touch-icon.png', 180, fullBleed.replace('<svg x="9" y="9" width="46" height="46"', '<svg x="12" y="12" width="40" height="40"'), false],
];
for (const [file, size, svg, transparent] of icons) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;background:${transparent ? 'transparent' : '#07090d'}">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
  await page.screenshot({ path: pub(`icons/${file}`), omitBackground: transparent, type: 'png' });
  console.log('icon', `public/icons/${file}`);
}

await browser.close();
if (!existsSync(pub('og/landing-es.jpg'))) process.exit(1);
