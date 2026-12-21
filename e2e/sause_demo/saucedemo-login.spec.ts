import { test, expect, Page } from '@playwright/test';

const APP_URL = 'https://www.saucedemo.com/';

async function openLogin(page: Page) {
  await page.goto(APP_URL);
  await expect(page.getByPlaceholder('Username')).toBeVisible();
  await expect(page.getByPlaceholder('Password')).toBeVisible();
}

async function login(page: Page, username: string, password: string) {
  await openLogin(page);
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

test.describe('SauceDemo Login', () => {
  test('TC_LOGIN_001 - valid standard user login', async ({ page }) => {
    await login(page, 'standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('TC_LOGIN_002 - locked out user login', async ({ page }) => {
    await login(page, 'locked_out_user', 'secret_sauce');
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText('locked out');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('TC_LOGIN_003 - invalid username', async ({ page }) => {
    await login(page, 'unknown_user', 'secret_sauce');
    await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
  });

  test('TC_LOGIN_004 - invalid password', async ({ page }) => {
    await login(page, 'standard_user', 'wrong_password');
    await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
  });

  test('TC_LOGIN_005 - empty credentials', async ({ page }) => {
    await openLogin(page);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
  });

  test('TC_LOGIN_006 - username only', async ({ page }) => {
    await openLogin(page);
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toContainText('Password is required');
  });

  test('TC_LOGIN_007 - password only', async ({ page }) => {
    await openLogin(page);
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
  });

  test('TC_LOGIN_008 - whitespace credential handling', async ({ page }) => {
    await login(page, '   ', '   ');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

  test('TC_LOGIN_009 - error dismissal', async ({ page }) => {
    await login(page, 'unknown_user', 'wrong_password');
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await page.getByRole('button', { name: 'Dismiss error' }).click();
    await expect(error).toBeHidden();
  });

  test('TC_LOGIN_010 - problem user account login', async ({ page }) => {
    await login(page, 'problem_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });
    test('TC_LOGIN_011 - problem user account login', async ({ page }) => {
      await login(page, 'problem_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });
});

