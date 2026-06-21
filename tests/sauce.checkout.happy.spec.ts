// spec: specs/saucedemo.testplan.md
// seed: tests/seed.spec.ts

import './test-utils';
import { test, expect } from '@playwright/test';

async function loginAndAddItem(page: any) {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.locator('button:has-text("Add to cart")').first().click();
}

test.describe('SauceDemo Core Flows', () => {
  test('Checkout - Happy Path', async ({ page }) => {
    // 1. With items in cart, click Checkout
    await loginAndAddItem(page);
    await page.click('.shopping_cart_link');
    await page.click('button:has-text("Checkout")');

    // expect: Checkout: Your Information page displays
    await expect(page.locator('#first-name')).toBeVisible();
    await expect(page.locator('#last-name')).toBeVisible();
    await expect(page.locator('#postal-code')).toBeVisible();

    // 2. Fill in info and continue
    await page.fill('#first-name', 'Test');
    await page.fill('#last-name', 'User');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');

    // expect: Overview page shows itemized list and total
    await expect(page.locator('.cart_item')).toBeVisible();
    await expect(page.locator('.summary_total_label')).toBeVisible();

    // 3. Finish checkout
    await page.click('#finish');
    await expect(page.locator('.complete-header')).toHaveText(/THANK YOU FOR YOUR ORDER/i);
    await expect(page.locator('.shopping_cart_badge')).toBeHidden();
  });
});
