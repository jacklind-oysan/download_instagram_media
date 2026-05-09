import { chromium } from 'playwright';

let browserInstance = null;

export async function createBrowser() {
  if (!browserInstance || !browserInstance.isConnected()) {
    if (browserInstance) {
      try { await browserInstance.close(); } catch (e) {}
    }
    browserInstance = await chromium.launch({ headless: true, channel: 'chrome' });
  }
  return browserInstance;
}

export async function fetchPage(browser, url) {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  return page;
}

export async function closeBrowser() {
  if (browserInstance) {
    await browserInstance.close();
    browserInstance = null;
  }
}