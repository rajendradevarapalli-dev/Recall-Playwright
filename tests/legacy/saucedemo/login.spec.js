import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://sauce-demo.myshopify.com/');
  await page.getByRole('link', { name: 'Log In' }).click();
  await page.locator('#main-menu').getByRole('link', { name: 'Home' }).click();
  await page.getByRole('link', { name: 'Grey jacket Grey jacket £' }).click();
  await page.getByRole('button', { name: 'Add to Cart' }).click();
  await expect(page.getByRole('link', { name: 'My Cart (1)' })).toBeVisible({timeout: 20000});
});