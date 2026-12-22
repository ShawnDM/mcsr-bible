// Optional dev-only interaction tests. YouTube is stubbed: this tests our player,
// not a claim that every third-party video allows embedding in every browser.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const BASE=process.env.BASE_URL||'http://localhost:8765';
(async()=>{
  const browser=await chromium.launch();
  try{
    const context=await browser.newContext();
    const page=await context.newPage();
    const errors=[], external=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(new URL(r.url()).origin!==new URL(BASE).origin)external.push(r.url())});
    await page.goto(BASE);
    assert.deepEqual(external,[], 'no third-party requests on initial load');
    assert.equal(await page.locator('a[href]:not([href^="#"]):not([target="_blank"])').count(),0);
    assert.equal(await page.locator('a[href^="#"][target="_blank"]').count(),0);
    assert(await page.locator('.biome').evaluateAll(cards=>cards.every(c=>getComputedStyle(c).getPropertyValue('--tile').includes('textures/'))));
    for(const query of ['savanna','acacia','boat eye','eye boat','F3+G','bed timing','dragon swing','fortress spawner','crying obsidian']){
      await page.locator('#q').fill(query);
      assert(await page.locator('#searchMatches a').count()>0,query);
      assert.equal(await page.locator('main section.hidden').count(),0);
      console.log(`search ${query}: OK`);
    }
    await page.locator('#q').fill('acacia');
    assert((await page.locator('#searchMatches a').first().innerText()).includes('Savanna'));
    await page.locator('#q').fill('noSuchTopic123');
    assert.equal(await page.locator('#searchMatches a').count(),0);
    assert((await page.locator('#searchStatus').innerText()).includes('No matches'));
    await page.locator('#q').fill('<img src=x onerror=alert(1)>');
    assert.equal(await page.locator('#searchMatches img').count(),0);
    await page.locator('#q').fill('!!!');
    assert((await page.locator('#searchStatus').innerText()).includes('specific topic'));
    await page.locator('#q').press('Escape');
    assert(await page.locator('#searchResults').isHidden());
    await page.locator('#notes-debug').fill('privateSentinelNeverIndex');
    await page.locator('#q').fill('privateSentinelNeverIndex');
    assert.equal(await page.locator('#searchMatches a').count(),0);
    await page.locator('#clearSearch').click();
    assert(await page.locator('#q').evaluate(e=>document.activeElement===e));
    await page.locator('#q').fill('cod trading');
    const disclosure=page.locator('#overworld details').first();
    assert.equal(await disclosure.getAttribute('open'),null,'search must not mutate disclosure state');
    await page.locator('#q').press('Enter');
    assert.notEqual(await disclosure.getAttribute('open'),null);
    assert(await page.locator('#searchResults').isHidden());
    await page.locator('#q').fill('bridge');
    await page.locator('nav a[href="#fortress"]').click();
    assert.equal(await page.locator('#q').inputValue(),'');
    assert(await page.locator('#searchResults').isHidden());

    await page.route('https://www.youtube-nocookie.com/embed/**',r=>r.fulfill({contentType:'text/html',body:'<p>Embed test double</p>'}));
    const route=page.locator('#route-bridge a.video-link').first();
    await route.click();
    assert(await page.locator('#videoDialog').isVisible());
    assert((await page.locator('#videoFrame').getAttribute('src')).includes('/embed/EApcg2Z8MSs?'));
    assert.equal(await page.locator('#videoFallback').getAttribute('href'),await route.getAttribute('href'));
    await page.keyboard.press('Escape');
    assert(await page.locator('#videoDialog').isHidden());
    await page.waitForFunction(()=>!document.getElementById('videoFrame').hasAttribute('src'));
    assert.equal(await page.locator('#videoFrame').getAttribute('src'),null);
    assert(await route.evaluate(e=>document.activeElement===e));
    await page.locator('#one-cycle + p a.video-link').first().click();
    assert((await page.locator('#videoFrame').getAttribute('src')).includes('/embed/JaVyuTyDxxs?'));
    await page.locator('#closeVideo').click();
    await page.waitForFunction(()=>!document.getElementById('videoFrame').hasAttribute('src'));
    assert.equal(await page.locator('#videoFrame').getAttribute('src'),null);

    const popupPromise=page.waitForEvent('popup');
    await page.locator('a[href="assets/references/boat-status.png"]').click();
    const popup=await popupPromise;
    await popup.waitForLoadState();
    assert(popup.url().endsWith('/assets/references/boat-status.png'));
    await popup.close();
    for(const width of [320,390,768,1440]){
      await page.setViewportSize({width,height:900});
      await page.locator('#q').fill('bed');
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`results overflow ${width}`);
      await page.locator('#q').press('Escape');
      await route.click();
      const box=await page.locator('#videoDialog').boundingBox();
      assert(box.x>=0&&box.x+box.width<=width,`dialog overflow ${width}`);
      await page.locator('#closeVideo').click();
    }
    assert.deepEqual(errors,[]);
    console.log('Search relevance, keyboard, privacy, links, video lifecycle/fallback/focus, responsive overlays: OK');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
