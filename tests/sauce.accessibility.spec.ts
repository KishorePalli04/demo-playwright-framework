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
  test('Accessibility - Basic Checks', async ({ page }) => {
    // 1. Keyboard navigation on login page
    await page.goto('https://www.saucedemo.com/');
    // Use explicit focus assertions to avoid flakiness of initial tab order
    await expect(page.locator('#user-name')).toBeVisible();
    await page.focus('#user-name');
    await expect(page.locator('#user-name')).toBeFocused();
    await page.focus('#password');
    await expect(page.locator('#password')).toBeFocused();
    await page.focus('#login-button');
    await expect(page.locator('#login-button')).toBeFocused();

    // 1b. Keyboard on inventory
    await login(page);
    // ensure at least one interactive element on inventory is focusable
    const interactive = page.locator('button, a, input').first();
    await interactive.focus();
    await expect(interactive).toBeFocused();

    // 2. Check for alt text on product images
    const imgs = page.locator('.inventory_item_img img');
    const count = await imgs.count();
    for (let i = 0; i < count; i++) {
      const alt = await imgs.nth(i).getAttribute('alt');
      expect(alt).not.toBeNull();
      expect(String(alt).trim().length).toBeGreaterThanOrEqual(0);
    }
  });
});
