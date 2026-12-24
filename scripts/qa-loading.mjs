import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const root = process.env.QA_URL || 'http://127.0.0.1:3851';
const diagnose = process.env.QA_DIAGNOSE === 'true';
const browser = await chromium.launch();
const results = [];
try {
  for (const scenario of diagnose ? ['pending-media'] : ['pending-media', 'failed-media', 'blocked-js', 'no-js', 'slow-connection']) {
    const context = await browser.newContext({ javaScriptEnabled: scenario !== 'no-js', viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const held = [];
    await page.route('**/*', route => {
      const type = route.request().resourceType();
      if (scenario === 'pending-media' && ['image', 'media', 'font'].includes(type)) { held.push(route); return; }
      if (scenario === 'failed-media' && ['image', 'media', 'font'].includes(type)) return route.abort();
      if (scenario === 'blocked-js' && type === 'script') return route.abort();
      return route.continue();
    });
    if (scenario === 'slow-connection') {
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 300, downloadThroughput: 750000 / 8, uploadThroughput: 250000 / 8 });
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    }
    for (const path of diagnose ? ['/'] : ['/', '/about', '/services', '/services/international-market-entry', '/services/international-representation', '/services/strategic-partnerships', '/services/growth-corporate-advisory', '/who-we-help', '/industries', '/our-approach', '/careers', '/events', '/contact']) {
      const start = Date.now();
      const response = await page.goto(root + path, { waitUntil: 'domcontentloaded', timeout: 60000 });
      if (!diagnose) await page.getByRole('heading', { level: 1 }).waitFor({ state: 'visible', timeout: 30000 });
      // Wait past the old 500ms media check, and its independent 8s safety timer.
      if (diagnose) await page.waitForTimeout(9000);
      const state = await page.evaluate(() => {
        const loader = document.querySelector('.page-loader');
        return {
          booting: document.documentElement.classList.contains('booting'),
          managed: document.documentElement.dataset.loaderManaged,
          covered: !!loader && getComputedStyle(loader).visibility === 'visible',
          heading: document.querySelector('h1')?.textContent,
          scrollLocked: getComputedStyle(document.documentElement).overflow === 'hidden',
        };
      });
      results.push({ scenario, path, status: response.status(), elapsedMs: Date.now() - start, ...state });
      console.log(JSON.stringify(results.at(-1)));
      if (!diagnose) {
        assert.equal(response.status(), 200, path);
        assert.ok(state.heading, path + ' heading');
        assert.equal(state.booting, false, path + ' media must not block content');
        assert.equal(state.covered, false, path + ' content covered');
        assert.equal(state.scrollLocked, false, path + ' scroll locked');
      }
    }
    if (!diagnose && scenario === 'pending-media') {
      // Exercise a real client transition, then refresh with the requests still pending.
      await page.locator('footer a[href="/about"]').first().click();
      await page.waitForURL('**/about', { waitUntil: 'domcontentloaded' });
      await page.getByRole('heading', { level: 1 }).waitFor();
      await page.reload({ waitUntil: 'domcontentloaded' });
      assert.equal(await page.locator('.page-loader').count(), 0);
      await page.getByRole('heading', { level: 1 }).waitFor();
    }
    assert.deepEqual(errors, [], scenario + ' runtime errors');
    await context.close();
  }
} finally {
  await browser.close();
  await fs.mkdir('test-results', { recursive: true });
  await fs.writeFile(`test-results/loading-${diagnose ? 'before' : 'after'}.json`, JSON.stringify({ root, results }, null, 2));
}
