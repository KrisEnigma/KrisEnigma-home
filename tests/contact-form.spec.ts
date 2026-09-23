import { test, expect } from "@playwright/test";

const contactUrl = process.env.CONTACT_URL ?? "http://127.0.0.1:4500/contact";

test("bloquea bots (honeypot y tiempo)", async ({ page }) => {
  await page.goto(contactUrl);
  await page.evaluate(() => {
    const el = document.querySelector('input[name="urltrap"]');
    if (el) (el as HTMLInputElement).value = "bot";
  });
  await page.fill('input[name="name"]', "Bot");
  await page.fill('input[name="email"]', "bot@email.com");
  await page.selectOption('select[name="subject"]', "Preguntas");
  await page.fill('textarea[name="message"]', "Mensaje spam");
  await page.click('button[type="submit"]');
  await page.waitForSelector("#thankyouMessage:not(.hidden)");
  const errorText = await page.textContent("#thankyouMessage");
  expect(errorText).toMatch(/Spam|spam/i);
});

test("permite envío válido", async ({ page }) => {
  await page.goto(contactUrl);
  await page.fill('input[name="name"]', "Test User");
  await page.fill('input[name="email"]', "testuser@email.com");
  await page.selectOption('select[name="subject"]', "Preguntas");
  await page.fill('textarea[name="message"]', "Mensaje legítimo");
  await page.waitForTimeout(4000);
  await page.click('button[type="submit"]');
  await page.waitForSelector("#thankyouMessage:not(.hidden)");
  const successText = await page.textContent("#thankyouMessage");
  expect(successText).toMatch(/Gracias|Thanks|mensaje/i);
});
