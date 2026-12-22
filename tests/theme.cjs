// Dev only: NODE_PATH=/path/to/node_modules node tests/theme.cjs
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const base = process.env.BASE_URL || 'http://localhost:8765/';
(async () => {
  const browser = await chromium.launch({headless: true});
  try {
    for (const colorScheme of ['light', 'dark']) {
      const context = await browser.newContext({colorScheme});
      const page = await context.newPage();
      await page.goto(base);
      const theme = () => page.locator('html').getAttribute('data-theme');
      const toggle = page.getByRole('button', {name: 'Dark mode', exact: true});
      assert.equal(await theme(), colorScheme);
      await page.emulateMedia({colorScheme: colorScheme === 'dark' ? 'light' : 'dark'});
      const systemTheme = colorScheme === 'dark' ? 'light' : 'dark';
      await page.waitForFunction(t => document.documentElement.dataset.theme === t, systemTheme);
      // A keyboard choice overrides subsequent OS changes and survives reloads.
      await toggle.focus();
      await page.keyboard.press('Space');
      assert.equal(await theme(), colorScheme);
      assert.equal(await toggle.getAttribute('aria-pressed'), String(colorScheme === 'dark'));
      await page.reload();
      assert.equal(await theme(), colorScheme);
      await page.emulateMedia({colorScheme: systemTheme});
      assert.equal(await theme(), colorScheme);
      // The choice is independent of the notes/checklists export key.
      assert.equal(await page.evaluate(() => localStorage.getItem('mcsr-bible-theme')), colorScheme);
      assert.equal(await page.evaluate(() => localStorage.getItem('mcsr-bible-v1')), null);
      for (const width of [320,390,768,1024,1440]) {
        await page.setViewportSize({width,height:900});
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow ${colorScheme} ${width}`);
        assert(await toggle.isVisible());
      }
      // Cross-tab changes and clearing the saved override return to the system default.
      const other = await context.newPage();
      await other.goto(base);
      await other.evaluate(() => localStorage.removeItem('mcsr-bible-theme'));
      await page.waitForFunction(t => document.documentElement.dataset.theme === t, systemTheme);
      await context.close();
    }
    const blocked = await browser.newContext({colorScheme:'light'});
    await blocked.addInitScript(() => Object.defineProperty(window,'localStorage',{get(){throw new Error('Blocked storage');}}));
    const page = await blocked.newPage();
    await page.goto(base);
    assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
    await page.getByRole('button',{name:'Dark mode',exact:true}).click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    await blocked.close();
    console.log('Themes: system defaults/changes, keyboard toggle, persistence, cross-tab reset, blocked storage, responsive controls: OK');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
