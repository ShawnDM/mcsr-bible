// Dev-only browser test; see README.md. No production dependencies.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {readFile}=require('node:fs/promises');
const BASE=process.env.BASE_URL||'http://localhost:8765';

(async()=>{
  const browser=await chromium.launch();
  try {
    const context=await browser.newContext();
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
    await page.goto(BASE);
    for(const width of [320,375,390,768,860,900,1024,1440,1920,2560]){
      await page.setViewportSize({width,height:900});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow ${width}`);
      console.log(`layout ${width}: OK`);
    }
    await page.evaluate(async()=>{
      await Promise.all([...document.images].filter(i=>i.hasAttribute('src')).map(i=>{i.loading='eager';return i.decode()}));
    });
    assert(await page.evaluate(async()=>{const image=new Image();image.src='assets/panorama.png';await image.decode();return image.naturalWidth>=1024}), 'real panorama, not client-JAR placeholder');
    assert.deepEqual(await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash)),[]);
    await page.locator('#q').fill('savanna');
    assert(await page.locator('#overworld').isVisible());
    await page.locator('#q').fill('xxxxxxxxx');
    assert((await page.locator('#searchStatus').innerText()).startsWith('No matches'));
    await page.locator('nav a[href="#bastion"]').click();
    assert(await page.locator('#bastion').isVisible());
    assert.equal(await page.locator('#q').inputValue(),'');

    await page.locator('#notes-debug').fill('Persistence check');
    // A nonzero index catches JSON null holes in partially completed checklists.
    await page.locator('[data-check=overworld] input').nth(3).check();
    await page.reload();
    assert.equal(await page.locator('#notes-debug').inputValue(),'Persistence check');
    assert(await page.locator('[data-check=overworld] input').nth(3).isChecked());
    await page.locator('[name=date]').fill('2026-12-22');
    await page.locator('[name=lesson]').fill('<script>not executable</script>');
    await page.getByRole('button',{name:'Add run',exact:true}).click();
    assert.equal(await page.locator('#logTable tr.row').count(),1);
    const downloadPromise=page.waitForEvent('download');
    await page.locator('#exportBtn').click();
    const download=await downloadPromise;
    const exported=JSON.parse(await readFile(await download.path(),'utf8'));
    assert.equal(exported.notes.debug,'Persistence check');
    assert.equal(exported.checks.overworld[3],true);
    assert.equal(exported.log.length,1);
    await page.getByRole('button',{name:'Delete run 2026-12-22'}).click();
    assert.equal(await page.locator('#logTable tr.row').count(),0);
    await Promise.all([
      page.waitForEvent('load'),
      page.locator('#importFile').setInputFiles({name:'notes.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(exported))})
    ]);
    assert.equal(await page.locator('#logTable tr.row').count(),1);
    assert.equal(await page.locator('#notes-debug').inputValue(),'Persistence check');
    const dialog=page.waitForEvent('dialog').then(d=>d.accept());
    await page.locator('#importFile').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{"log":[]}')});
    await dialog;
    assert.equal(await page.locator('#logTable tr.row').count(),1);
    await page.locator('#q').fill('cod trading');
    await page.locator('#searchMatches a').first().click();
    assert.notEqual(await page.locator('#overworld details').first().getAttribute('open'),null);
    await page.locator('#q').fill('');
    await page.evaluate(()=>localStorage.setItem('mcsr-bible-v1','{invalid'));
    await page.reload();
    assert(await page.locator('#notes-debug').count());
    await page.setViewportSize({width:1440,height:1000});
    await page.goto(BASE);
    await page.screenshot({path:'/tmp/mcsr-desktop.png'});
    await page.setViewportSize({width:390,height:844});
    await page.screenshot({path:'/tmp/mcsr-mobile.png'});
    assert.deepEqual(errors,[]);
    console.log('Assets, anchors, search/navigation, disclosures, persistence, log, export/import, invalid data recovery: OK');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
