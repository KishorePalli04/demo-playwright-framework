import { test, TestInfo } from '@playwright/test';

// Capture console messages per-page and attach them + a screenshot after each test
test.beforeEach(async ({ page }) => {
  const logs: string[] = [];
  page.on('console', (msg) => {
    try {
      logs.push(`${msg.type()}: ${msg.text()}`);
    } catch (e) {
      logs.push(`console: <unserializable>`);
    }
  });
  // store on page so afterEach can access it
  (page as any).__consoleLogs = logs;
});

test.afterEach(async ({ page }, testInfo: TestInfo) => {
  const logs: string[] = (page as any).__consoleLogs || [];
  if (logs.length) {
    await testInfo.attach('console-logs', {
      body: logs.join('\n'),
      contentType: 'text/plain',
    });
  }

  // always attach a full-page screenshot for every test
  try {
    const screenshot = await page.screenshot({ fullPage: true });
    await testInfo.attach('screenshot', {
      body: screenshot,
      contentType: 'image/png',
    });
  } catch (e) {
    // ignore screenshot errors
  }
});
