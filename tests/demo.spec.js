import { test, expect } from '@playwright/test';

test('SauceDemo end-to-end flow', async ({ page }) => {

  // 🔹 Login
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // ✅ Assertion: login success
  await expect(page).toHaveURL(/inventory/);

  // 🔹 Sort products
  await page.locator('[data-test="product-sort-container"]').selectOption('za');

  // 🔹 Add products to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();

  // 🔹 Open cart
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.locator('.cart_item')).toHaveCount(2);

  // 🔹 Checkout
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('mango');
  await page.locator('[data-test="lastName"]').fill('money');
  await page.locator('[data-test="postalCode"]').fill('123456');
  await page.locator('[data-test="continue"]').click();

  // ✅ Assertion: checkout step two
  await expect(page).toHaveURL(/checkout-step-two/);

  // 🔹 Cancel checkout
  await page.locator('[data-test="cancel"]').click();
  await expect(page).toHaveURL(/inventory/);
});
