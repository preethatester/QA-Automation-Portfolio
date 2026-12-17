import { test, expect } from '@playwright/test';

test('Valid Login Test', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');

  await page.locator('#password').fill('secret_sauce');

  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/inventory.html/);

});

test('Invalid Login Test', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('invalid_user');

  await page.locator('#password').fill('wrong_password');

  await page.locator('#login-button').click();

  await expect(
    page.locator('[data-test="error"]')
  ).toBeVisible();

});

test('Empty Login Test', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#login-button').click();

  await expect(
    page.locator('[data-test="error"]')
  ).toContainText('Username is required');

});
