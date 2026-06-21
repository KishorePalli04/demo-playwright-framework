// spec: specs/saucedemo.testplan.md
// seed: tests/seed.spec.ts

import './test-utils';
import { test, expect } from '@playwright/test';

test.describe('SauceDemo Core Flows', () => {
  test('Login - Happy Path', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('#user-name')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#login-button')).toBeVisible();

    // 2. Enter username 'standard_user' and password 'secret_sauce' and click Login
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // expects
    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page.locator('.inventory_item').first()).toBeVisible();
    await expect(page).toHaveURL(/inventory.html/);
  });
});
