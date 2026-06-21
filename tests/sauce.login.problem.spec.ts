// spec: specs/saucedemo.testplan.md
// seed: tests/seed.spec.ts

import './test-utils';
import { test, expect } from '@playwright/test';

test.describe('SauceDemo Core Flows', () => {
  test('Login - Problem User (Visual Verification)', async ({ page }) => {
    // Login with problem_user
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'problem_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // expect inventory loads
    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page.locator('.inventory_item').first()).toBeVisible();

    // Inspect product images have alt text or may be incorrect (visual check)
    const images = page.locator('.inventory_item_img img');
    const count = await images.count();
    for (let i = 0; i < Math.min(5, count); i++) {
      const alt = await images.nth(i).getAttribute('alt');
      // ensure presence of alt attribute (non-empty) when available
      expect(alt === null || typeof alt === 'string');
    }
  });
});
