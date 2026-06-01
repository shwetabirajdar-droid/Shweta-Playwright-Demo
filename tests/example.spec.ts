import { test, expect } from '@playwright/test';

test('Navigate to Login Page', async ({ page }) => {

  await page.goto('https://practicetestautomation.com/practice-test-login/');

  await expect(page).toHaveTitle(/Test Login/);

});