import { test, expect, Page } from '@playwright/test';

const APP_URL = 'https://www.saucedemo.com/';

async function login(page: Page) {
  await page.goto(APP_URL);
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
}

async function startCheckout(page: Page, addCount = 1) {
  await login(page);
  const addButtons = page.getByRole('button', { name: 'Add to cart' });
  for (let i = 0; i < addCount; i++) await addButtons.nth(i).click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
}

async function enterInformation(page: Page, first = 'Shubham', last = 'Kadam', postal = '411001') {
  await page.getByPlaceholder('First Name').fill(first);
  await page.getByPlaceholder('Last Name').fill(last);
  await page.getByPlaceholder('Zip/Postal Code').fill(postal);
}

test.describe('SauceDemo Checkout', () => {
  // TC_CHECKOUT_001: Valid checkout
  test('TC_CHECKOUT_001 - complete valid checkout', async ({ page }) => {
    await startCheckout(page);
    await enterInformation(page);
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByText('Payment Information')).toBeVisible();
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  });

  // TC_CHECKOUT_002: Missing first name
  test('TC_CHECKOUT_002 - missing first name', async ({ page }) => {
    await startCheckout(page);
    await enterInformation(page, '', 'Kadam', '411001');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
  });

  // TC_CHECKOUT_003: Missing last name
  test('TC_CHECKOUT_003 - missing last name', async ({ page }) => {
    await startCheckout(page);
    await enterInformation(page, 'Shubham', '', '411001');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.locator('[data-test="error"]')).toContainText('Last Name is required');
  });

  // TC_CHECKOUT_004: Missing postal code
  test('TC_CHECKOUT_004 - missing postal code', async ({ page }) => {
    await startCheckout(page);
    await enterInformation(page, 'Shubham', 'Kadam', '');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.locator('[data-test="error"]')).toContainText('Postal Code is required');
  });

  // TC_CHECKOUT_005: All fields empty
  test('TC_CHECKOUT_005 - all checkout fields empty', async ({ page }) => {
    await startCheckout(page);
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
  });

  // TC_CHECKOUT_006: Whitespace values
  test('TC_CHECKOUT_006 - whitespace checkout values', async ({ page }) => {
    await startCheckout(page);
    await enterInformation(page, '   ', '   ', '   ');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByText('Payment Information')).toBeVisible();
  });

  // TC_CHECKOUT_007: Cancel information
  test('TC_CHECKOUT_007 - cancel checkout information', async ({ page }) => {
    await startCheckout(page);
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  });

  // TC_CHECKOUT_008: Cancel overview
  test('TC_CHECKOUT_008 - cancel checkout overview', async ({ page }) => {
    await startCheckout(page);
    await enterInformation(page);
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  // TC_CHECKOUT_009: Overview totals
  test('TC_CHECKOUT_009 - overview totals and item data', async ({ page }) => {
    await startCheckout(page, 2);
    await enterInformation(page);
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.locator('.cart_item')).toHaveCount(2);
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText('Item total:');
    await expect(page.locator('[data-test="tax-label"]')).toContainText('Tax:');
    await expect(page.locator('[data-test="total-label"]')).toContainText('Total:');
  });

  // TC_CHECKOUT_010: Back Home
  test('TC_CHECKOUT_010 - back home after completion', async ({ page }) => {
    await startCheckout(page);
    await enterInformation(page);
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Finish' }).click();
    await page.getByRole('button', { name: 'Back Home' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="shopping-cart-link"]')).toBeEmpty();
  });

  // TC_CHECKOUT_011: Refresh overview
  test('TC_CHECKOUT_011 - refresh checkout overview', async ({ page }) => {
    await startCheckout(page);
    await enterInformation(page);
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.reload();
    await expect(page.locator('.cart_item')).not.toHaveCount(0);
  });

  // TC_CHECKOUT_012: Multiple products
  test('TC_CHECKOUT_012 - checkout with multiple products', async ({ page }) => {
    await startCheckout(page, 3);
    await enterInformation(page);
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.locator('.cart_item')).toHaveCount(3);
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  });
});
