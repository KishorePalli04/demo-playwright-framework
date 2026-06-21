// spec: specs/saucedemo.testplan.md
// seed: tests/seed.spec.ts

import './test-utils';
import { test, expect } from '@playwright/test';

test.describe('SauceDemo Core Flows', () => {
  test('Login - Locked Out User (Negative)', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('#login_button_container')).toBeVisible();

    // 2. Enter locked_out_user credentials and click Login
    await page.fill('#user-name', 'locked_out_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // expects: login fails, error message shown, stay on login page
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText('locked out');
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });
});
