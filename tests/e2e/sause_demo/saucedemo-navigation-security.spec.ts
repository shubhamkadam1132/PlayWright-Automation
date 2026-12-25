import { test, expect, Page } from '@playwright/test';

const APP_URL = 'https://www.saucedemo.com/';

async function login(page: Page) {
  await page.goto(APP_URL);
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
}

test.describe('SauceDemo Navigation and Security', () => {
  test('TC_SECURITY_001 - direct inventory access without login', async ({ page }) => {
    await page.goto(`${APP_URL}inventory.html`);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface');
  });

  test('TC_SECURITY_002 - direct cart access without login', async ({ page }) => {
    await page.goto(`${APP_URL}cart.html`);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

  test('TC_SECURITY_003 - direct checkout access without login', async ({ page }) => {
    await page.goto(`${APP_URL}checkout-step-one.html`);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

  test('TC_NAV_001 - logout from menu', async ({ page }) => {
    await login(page);
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'Logout' }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByPlaceholder('Username')).toBeVisible();
  });

  test('TC_NAV_002 - About menu link', async ({ page }) => {
    await login(page);
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await expect(page.getByRole('link', { name: 'About' })).toBeVisible();
  });

  test('TC_NAV_003 - reset app state', async ({ page }) => {
    await login(page);
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'Reset App State' }).click();
    await expect(page.locator('[data-test="shopping-cart-link"]')).toBeEmpty();
  });

  test('TC_NAV_004 - close menu', async ({ page }) => {
    await login(page);
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'Close Menu' }).click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('TC_SECURITY_004 - browser back after logout', async ({ page }) => {
    await login(page);
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'Logout' }).click();
    await page.goBack();
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('TC_SECURITY_005 - session isolation', async ({ browser }) => {
    const firstContext = await browser.newContext();
    const secondContext = await browser.newContext();
    const firstPage = await firstContext.newPage();
    const secondPage = await secondContext.newPage();

    await login(firstPage);
    await firstPage.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(firstPage.locator('[data-test="shopping-cart-link"]')).toHaveText('1');

    await secondPage.goto(APP_URL);
    await expect(secondPage.locator('[data-test="shopping-cart-link"]')).toHaveCount(0);

    await firstContext.close();
    await secondContext.close();
  });

  test('TC_UI_001 - login field attributes', async ({ page }) => {
    await page.goto(APP_URL);
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toHaveAttribute('type', 'password');
    await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
  });

  test('TC_UI_002 - keyboard login operation', async ({ page }) => {
    await page.goto(APP_URL);
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.keyboard.press('Tab');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC_UI_003 - error text is visible', async ({ page }) => {
    await page.goto(APP_URL);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});
