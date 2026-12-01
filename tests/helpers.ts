import type { Page, BrowserContext } from '@playwright/test';

/** Keep tests hermetic: answer every third-party request with an empty 204. */
export async function blockExternal(target: Page | BrowserContext) {
  await target.route(
    (url) => !['127.0.0.1', 'localhost'].includes(url.hostname),
    (route) => route.fulfill({ status: 204, body: '' }),
  );
}

export const PAGES = ['/', '/creator/', '/pro/', '/contact/', '/en/', '/en/creator/', '/en/pro/', '/en/contact/'];
