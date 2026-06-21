// spec: specs/saucedemo.testplan.md
// seed: tests/seed.spec.ts

import './test-utils';
import { test, expect } from '@playwright/test';

async function login(page: any) {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
}

test.describe('SauceDemo Core Flows', () => {
  test('Cart - Multiple Items and Persistence', async ({ page }) => {
    await login(page);

    // 1. Add 3 distinct products to cart
    const adds = page.locator('button:has-text("Add to cart")');
    await adds.nth(0).click();
    await adds.nth(1).click();
    await adds.nth(2).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('3');

    // 2. Navigate to cart page
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/cart.html/);
    const items = page.locator('.cart_item');
    await expect(items).toHaveCount(3);

    // 3. Reload the page and verify persistence
    await page.reload();
    await expect(page.locator('.cart_item')).toHaveCount(3);
  });
});
