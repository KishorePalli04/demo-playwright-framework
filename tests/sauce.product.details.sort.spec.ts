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
  test('Product Details and Sorting', async ({ page }) => {
    await login(page);

    // 1. Open product details for a sample product
    await page.click('.inventory_item .inventory_item_name');
    await expect(page.locator('.inventory_details_name')).toBeVisible();
    await expect(page.locator('.inventory_details_price')).toBeVisible();
    await expect(page.locator('button:has-text("Add to cart")')).toBeVisible();

    // go back to inventory
    await page.click('button:has-text("Back to products")');

    // 2. Use the sort dropdown to change sort order (Price low to high)
    const sort = page.locator('.product_sort_container');
    await sort.selectOption('lohi');

    // verify prices are in ascending order
    const prices = await page.locator('.inventory_item_price').allTextContents();
    const nums = prices.map(p => parseFloat(p.replace('$', '')));
    const sorted = [...nums].sort((a,b)=>a-b);
    expect(nums).toEqual(sorted);
  });
});
