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
  test('Inventory - Add and Remove Single Item', async ({ page }) => {
    // 1. Login as 'standard_user'
    await login(page);
    await expect(page.locator('.inventory_item').first()).toBeVisible();

    // 2. Click 'Add to cart' on the first product
    const firstItem = page.locator('.inventory_item').first();
    const firstAdd = firstItem.locator('button');
    await firstAdd.click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await expect(firstItem.locator('button')).toHaveText('Remove');

    // 3. Click 'Remove' on the same product
    await firstItem.locator('button').click();
    await expect(page.locator('.shopping_cart_badge')).toBeHidden();
    await expect(firstItem.locator('button')).toHaveText('Add to cart');
  });
});
