import { test, expect } from '@playwright/test';

test('Positive Login - Valid Username and Password', async ({ page }) => {
await page.goto('https://practicetestautomation.com/practice-test-login/');

await page.locator('#username').fill('student');
await page.locator('#password').fill('Password123');

await page.locator('#submit').click();

await expect(page).toHaveURL(/logged-in-successfully/);
 await page.waitForTimeout(10000); // 30 seconds

});

test('Negative Login - Invalid Username', async ({ page }) => {
await page.goto('https://practicetestautomation.com/practice-test-login/');

await page.locator('#username').fill('wrongUser');
await page.locator('#password').fill('Password123');

await page.locator('#submit').click();

await expect(page.locator('#error')).toBeVisible();
});

test('Negative Login - Invalid Password', async ({ page }) => {
await page.goto('https://practicetestautomation.com/practice-test-login/');

await page.locator('#username').fill('student');
await page.locator('#password').fill('wrongPassword');

await page.locator('#submit').click();

await expect(page.locator('#error')).toBeVisible();
});

test('Negative Login - Blank Username and Password', async ({ page }) => {
await page.goto('https://practicetestautomation.com/practice-test-login/');

await page.locator('#submit').click();

await expect(page).toHaveURL(/practice-test-login/);
await page.waitForTimeout(10000); // 30 seconds

});
