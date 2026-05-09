import { test, expect } from '@playwright/test';

test('full download flow', async ({ page }) => {
  await page.goto('http://localhost:5173');
  
  await page.fill('input', 'https://www.instagram.com/reel/DXfH4rAkor_/');
  await page.click('button');
  
  await expect(page.locator('.loading')).toBeVisible();
  await expect(page.locator('.media-preview')).toBeVisible({ timeout: 30000 });
  
  await page.click('button:has-text("Download")');
});