import { test, expect, Page } from '@playwright/test';

const APP_URL = 'https://www.saucedemo.com/';

async function login(page: Page) {
  await page.goto(APP_URL);
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
}

async function addBackpack(page: Page) {
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
}

test.describe('SauceDemo Cart', () => {
  // TC_CART_001: Empty cart
  test('TC_CART_001 - open cart with no items', async ({ page }) => {
    await login(page);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });

  // TC_CART_002: Selected product details
  test('TC_CART_002 - cart displays selected product', async ({ page }) => {
    await login(page);
    await addBackpack(page);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(page.locator('[data-test="item-quantity"]')).toHaveText('1');
  });

  // TC_CART_003: Remove product
  test('TC_CART_003 - remove product from cart', async ({ page }) => {
    await login(page);
    await addBackpack(page);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });

  // TC_CART_004: Continue shopping
  test('TC_CART_004 - continue shopping preserves cart', async ({ page }) => {
    await login(page);
    await addBackpack(page);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveText('1');
  });

  // TC_CART_005: Proceed to checkout
  test('TC_CART_005 - proceed to checkout', async ({ page }) => {
    await login(page);
    await addBackpack(page);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(page.getByPlaceholder('First Name')).toBeVisible();
  });

  // TC_CART_006: Browser back preserves cart state
  test('TC_CART_006 - browser back preserves cart state', async ({ page }) => {
    await login(page);
    await addBackpack(page);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.goBack();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveText('1');
  });
});
