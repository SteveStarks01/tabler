const { test, expect } = require('@playwright/test');

test('HR Dashboard page has correct title', async ({ page }) => {
  await page.goto('/hr-dashboard.html');
  await expect(page).toHaveTitle(/HR Dashboard/);
});
