import { test, expect, Page } from '@playwright/test';

const APP_URL = 'https://www.saucedemo.com/';

async function login(page: Page, username = 'standard_user') {
  await page.goto(APP_URL);
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
}

test.describe('SauceDemo Inventory', () => {
  // TC_INV_001: Inventory page loads
  test('TC_INV_001 - inventory page loads after login', async ({ page }) => {
    await login(page);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('.inventory_item')).not.toHaveCount(0);
  });

  // TC_INV_002: Add a product
  test('TC_INV_002 - add a product to cart', async ({ page }) => {
    await login(page);
    await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.locator('.inventory_item').first().getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveText('1');
  });

  // TC_INV_003: Remove a product
  test('TC_INV_003 - remove a product from inventory', async ({ page }) => {
    await login(page);
    const item = page.locator('.inventory_item').first();
    await item.getByRole('button', { name: 'Add to cart' }).click();
    await item.getByRole('button', { name: 'Remove' }).click();
    await expect(item.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-link"]')).toBeEmpty();
  });

  // TC_INV_004: Add multiple products
  test('TC_INV_004 - add multiple products', async ({ page }) => {
    await login(page);
    const addButtons = page.getByRole('button', { name: 'Add to cart' });
    await addButtons.nth(0).click();
    await addButtons.nth(1).click();
    await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveText('2');
  });

  // TC_INV_005: Sort Name A-Z
  test('TC_INV_005 - sort inventory name A to Z', async ({ page }) => {
    await login(page);
    await page.getByRole('combobox').selectOption('az');
    const names = await page.locator('.inventory_item_name').allTextContents();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  // TC_INV_006: Sort Name Z-A
  test('TC_INV_006 - sort inventory name Z to A', async ({ page }) => {
    await login(page);
    await page.getByRole('combobox').selectOption('za');
    const names = await page.locator('.inventory_item_name').allTextContents();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  // TC_INV_007: Sort price low-high
  test('TC_INV_007 - sort inventory price low to high', async ({ page }) => {
    await login(page);
    await page.getByRole('combobox').selectOption('lohi');
    const prices = await page.locator('.inventory_item_price').allTextContents();
    const values = prices.map(price => Number(price.replace('$', '')));
    expect(values).toEqual([...values].sort((a, b) => a - b));
  });

  // TC_INV_008: Sort price high-low
  test('TC_INV_008 - sort inventory price high to low', async ({ page }) => {
    await login(page);
    await page.getByRole('combobox').selectOption('hilo');
    const prices = await page.locator('.inventory_item_price').allTextContents();
    const values = prices.map(price => Number(price.replace('$', '')));
    expect(values).toEqual([...values].sort((a, b) => b - a));
  });

  // TC_INV_009: Open product details
  test('TC_INV_009 - open product details', async ({ page }) => {
    await login(page);
    const name = await page.locator('.inventory_item_name').first().textContent();
    await page.locator('.inventory_item_name').first().click();
    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.locator('.inventory_details_name')).toHaveText(name ?? '');
  });

  // TC_INV_010: Return from product details
  test('TC_INV_010 - return from product details', async ({ page }) => {
    await login(page);
    await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();
    await page.locator('.inventory_item_name').first().click();
    await page.getByRole('button', { name: 'Back to products' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveText('1');
  });

  // TC_INV_011: Performance glitch user
  test('TC_INV_011 - performance glitch user login', async ({ page }) => {
    await login(page, 'performance_glitch_user');
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  // TC_INV_012: Responsive inventory layout
  test('TC_INV_012 - inventory responsive layout', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await login(page);
    await expect(page.locator('.inventory_item').first()).toBeVisible();
    await expect(page.getByRole('combobox')).toBeVisible();
  });
});
