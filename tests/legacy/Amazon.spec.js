import { test, expect } from '@playwright/test';

test('Amazon Auto-Suggestion Flow', async ({ page }) => {

    // 1. Navigate to Amazon
    await page.goto('https://www.amazon.in/');

    // 2. Login (optional - depends on your test need)
    await page.click('#nav-link-accountList');
    await page.fill('#ap_email', 'your_email');
    await page.click('#continue');
    await page.fill('#ap_password', 'your_password');
    await page.click('#signInSubmit');

    // 3. Search for a product
    const searchBox = page.locator('#twotabsearchtextbox');
    await searchBox.fill('iphone');

    // 4. Wait for auto-suggestions
    const suggestions = page.locator('//div[@role="listbox"]//div[@role="option"]');
    await expect(suggestions).toHaveCountGreaterThan(2);

    // 5. Select 3rd suggestion (index starts from 0 → 2 means 3rd)
    await suggestions.nth(2).click();

    // 6. Assert element in new page (example: results heading)
    const resultHeader = page.locator('span.a-color-state');
    await expect(resultHeader).toBeVisible();

    // 7. Sign out
    await page.hover('#nav-link-accountList');
    await page.click('text=Sign Out');

});