// spec: specs/saucedemo.testplan.md
// seed: tests/seed.spec.ts

import './test-utils';
import { test, expect } from '@playwright/test';

test.describe('SauceDemo Core Flows', () => {
  test('Login - Performance Glitch User (Load/Latency)', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    const start = Date.now();
    await page.fill('#user-name', 'performance_glitch_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await expect(page.locator('.title')).toHaveText('Products');
    const elapsed = Date.now() - start;

    // assert under 10000 ms as a soft threshold; report via expect
    expect(elapsed).toBeLessThan(10000);
  });
});
