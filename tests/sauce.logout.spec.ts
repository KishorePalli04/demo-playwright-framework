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
  test('Logout and Session Handling', async ({ page }) => {
    await login(page);

    // 1. Open the sidebar menu and click 'Logout'
    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');

    // expects: returned to login page
    await expect(page.locator('#login_button_container')).toBeVisible();

    // accessing inventory should redirect to login
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('#login_button_container')).toBeVisible();
  });
});
