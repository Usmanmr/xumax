// Captures screens of the live MaxFamilyTree app (https://maxfamilytree.ai.studio, shown at mft.xumax.site)
// for the "The live app" section of mft/maxfamilytree.html. Writes mft/img/live-*.webp.
// Run: NODE_PATH=<dir with playwright-core> node .build/apps/capture-live.js   then rebuild.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');
const APP = 'https://maxfamilytree.ai.studio/';
const DIR = path.join(__dirname, '..', '..', 'mft', 'img');

(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const conv = await b.newPage();
  const save = async (png, file) => {
    const out = await conv.evaluate(async (b64) => {
      const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
      const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
      c.getContext('2d').drawImage(img, 0, 0);
      return { url: c.toDataURL('image/webp', 0.86), w: c.width, h: c.height };
    }, png.toString('base64'));
    fs.writeFileSync(path.join(DIR, file + '.webp'), Buffer.from(out.url.split(',')[1], 'base64'));
    console.log(file, out.w + 'x' + out.h);
  };
  const open = async (vp, mob) => {
    const p = await b.newPage({ viewport: vp, deviceScaleFactor: mob ? 2 : 1.5, isMobile: mob, hasTouch: mob });
    await p.goto(APP, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
    return p;
  };
  // desktop: the opening screen, the kinship card, then the same screen in Urdu
  let p = await open({ width: 1280, height: 720 }, false);
  await save(await p.screenshot(), 'live-home');
  await save(await p.locator('#features div.grid', { hasText: 'Relations worked out' }).last().screenshot(), 'live-kin');
  await p.locator('[aria-label="Switch language between English and Urdu"]').first().click(); await p.waitForTimeout(900);
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
  await save(await p.screenshot(), 'live-urdu');
  await p.close();
  // phone
  p = await open({ width: 390, height: 844 }, true);
  await save(await p.screenshot(), 'live-phone');
  await p.close();
  await b.close();
})();
