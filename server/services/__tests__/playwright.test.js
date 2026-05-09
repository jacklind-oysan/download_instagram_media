import { test, expect, describe } from '@jest/globals';

describe('Playwright Service', () => {
  test('createBrowser returns a browser instance', async () => {
    const { createBrowser } = await import('../playwright.js');
    const browser = await createBrowser();
    expect(browser).toBeDefined();
    await browser.close();
  });

  test('fetchPage returns page with content', async () => {
    const { createBrowser, fetchPage } = await import('../playwright.js');
    const browser = await createBrowser();
    const page = await fetchPage(browser, 'https://example.com');
    expect(page).toBeDefined();
    await browser.close();
  });
});