import { test, expect } from '@playwright/test';

test('login, add a product to the cart, and complete checkout', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html/);

  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();

  await page.getByRole('button', { name: 'Cart, 1 items' }).click();
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Shubham');
  await page.getByPlaceholder('Last Name').fill('Kadam');
  await page.getByPlaceholder('Zip/Postal Code').fill('411001');
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByText('Payment Information')).toBeVisible();
  await expect(page.getByText('SauceCard #31337')).toBeVisible();

  await page.getByRole('button', { name: 'Finish' }).click();

  await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
});
