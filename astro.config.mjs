import { defineConfig, passthroughImageService } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import { rename, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Cloudflare's "404-page" handling serves the nearest `404.html` up the tree,
// so the English error page must live at dist/en/404.html, not en/404/index.html.
const flatEn404 = {
  name: 'flat-en-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const out = fileURLToPath(dir);
      await rename(`${out}en/404/index.html`, `${out}en/404.html`).catch(() => {});
      await rm(`${out}en/404`, { recursive: true, force: true });
    },
  },
};

export default defineConfig({
  site: 'https://krisenigma.com',
  output: 'static',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    tailwind({ applyBaseStyles: false }),
    flatEn404,
  ],
  // Prefetch internal pages on hover/focus, so persona switches feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  server: { port: 4500, host: true },
  build: { assets: 'assets', inlineStylesheets: 'auto' },
  image: { service: passthroughImageService() },
  vite: {
    server: {
      // LAN hostname from home DNS (pc.lan). 4321 is blocked by Hyper-V port exclusions on PC.
      allowedHosts: ['pc.lan', '.lan'],
    },
  },
});
