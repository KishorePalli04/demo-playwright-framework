// spec: specs/saucedemo.testplan.md
// seed: tests/seed.spec.ts

import './test-utils';
import { test, expect } from '@playwright/test';

async function prepareCheckout(page: any) {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.locator('button:has-text("Add to cart")').first().click();
  await page.click('.shopping_cart_link');
  await page.click('button:has-text("Checkout")');
}

test.describe('SauceDemo Core Flows', () => {
  test('Checkout - Validation Errors', async ({ page }) => {
    // 1. Click Checkout without filling required fields
    await prepareCheckout(page);
    await page.click('#continue');
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();

    // 2. Fill only some fields and attempt to continue
    await page.fill('#first-name', 'OnlyFirst');
    await page.click('#continue');
    await expect(error).toBeVisible();
  });
});
