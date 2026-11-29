// Captures the screenshot gallery for every Max app page, in dark and light, from the live demos.
// Writes <app>/img/<shot>-dark.webp and -light.webp plus .build/apps/shots.json (read by build.js).
// Needs a local server on the site root and playwright-core with Chrome:
//   node .build/apps/build.js && (serve the site on :8001) && NODE_PATH=<dir with playwright-core> node .build/apps/capture.js
// Then run the build again so the pages pick up the gallery.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');
const ROOT = path.join(__dirname, '..', '..');
const BASE = process.env.BASE || 'http://localhost:8001/';
const only = process.argv[2];

const click = async (p, sel, n = 1, wait = 450) => { for (let i = 0; i < n; i++) { await p.locator(sel).first().click(); await p.waitForTimeout(wait); } };
// each shot: [file, title, subtitle, steps to reach it from the previous shot]
const PLAN = {
  mxp: { sel: '.ph', shots: [
    ['home', 'Pick a trade', 'Six launch trades and MaxPerts online nearby', async () => {}],
    ['offers', 'Offers come in', 'Verified MaxPerts reply with price, distance and ETA', async (p) => { await click(p, '.mx-trade'); await click(p, '[data-act="post"]'); await p.waitForTimeout(3300); }],
    ['code', 'Track, then start code', 'Live map and SOS until the job starts', async (p) => { await click(p, '[data-pick="0"]'); await p.waitForTimeout(7800); }],
    ['worker', 'The MaxPert app, in Urdu', 'Online switch, earnings and 0% commission', async (p) => {
      await click(p, '[data-lang="ur"]'); await click(p, '[data-role="worker"]'); await click(p, '[data-v="0"]'); await p.waitForTimeout(1700);
      await click(p, '[data-v="1"]'); await p.waitForTimeout(3700); await click(p, '[data-act="online"]'); await p.waitForTimeout(1800);
    }]
  ] },
  mcm: { shots: [
    ['class', 'Mark the class', 'Every student’s term attendance on one screen', async () => {}],
    ['flags', 'Below 75% flagged', 'Students at risk show up the moment you submit', async (p) => { await click(p, '.cm-st:nth-child(5)'); await click(p, '.cm-st:nth-child(12)'); await click(p, '.cm-go'); await p.waitForTimeout(600); }],
    ['campus', 'Every campus, kept separate', 'Switch campus; management sees them all', async (p) => { await click(p, '[data-camp="2"]'); await click(p, '.cm-st:nth-child(3)'); }]
  ] },
  mhm: { shots: [
    ['beds', 'Live bed board', 'Occupied, free and cleaning beds for the whole ward', async () => {}],
    ['admit', 'Admit and discharge', 'Beds move from patient to cleaning to free', async (p) => { await click(p, '.hm-admit'); await click(p, '.hm-bed'); }],
    ['opd', 'OPD token queue', 'Call the next patient from the same screen', async (p) => { await click(p, '.hm-next', 3); await click(p, '.hm-admit'); }]
  ] },
  mvm: { shots: [
    ['route', 'The morning route', 'Stops, staff and the van on one map', async () => {}],
    ['pickups', 'Every pickup logged', 'Time and passenger, tapped by the driver', async (p) => { await click(p, '.vm-go', 3, 1600); }],
    ['done', 'Route complete', 'Who travelled, when, and in which vehicle', async (p) => { await click(p, '.vm-go', 2, 1600); }]
  ] },
  mft: { shots: [
    ['gen2', 'Grow it generation by generation', 'Parents, children and spouses linked', async (p) => { await click(p, '.ft-go', 1, 1000); }],
    ['person', 'See where anyone fits', 'Tap a person for their place in the family', async (p) => { await click(p, '.ft-go', 1, 1000); await p.locator('.ft-n[data-id="S"]').click(); await p.waitForTimeout(400); }],
    ['phone', 'On your phone too', 'The same tree, sized for a small screen', async (p) => { await click(p, '[data-view="phone"]', 1, 900); }]
  ] },
  mom: { shots: [
    ['order', 'Order from a WhatsApp group', 'A secure payment link in the same chat', async () => {}],
    ['packed', 'Paid and packed', 'The order moves on by itself once paid', async (p) => { await click(p, '.om-go', 2, 700); }],
    ['delivered', 'Delivered', 'Every order numbered and tracked to the door', async (p) => { await click(p, '.om-go', 2, 700); }]
  ] },
  mam: { shots: [
    ['day', 'The whole day', 'Booked, free and seen slots at a glance', async () => {}],
    ['now', 'Call the next patient', 'One tap and the list moves on', async (p) => { await click(p, '.am-go', 2); }],
    ['book', 'Book a free slot', 'The front desk fills a gap in seconds', async (p) => { await click(p, '.am-s.free'); }]
  ] }
};

(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const manifest = fs.existsSync(path.join(__dirname, 'shots.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'shots.json'), 'utf8')) : {};
  const conv = await b.newPage();
  for (const [key, plan] of Object.entries(PLAN)) {
    if (only && only !== key) continue;
    const dir = path.join(ROOT, key, 'img'); fs.mkdirSync(dir, { recursive: true });
    const list = [];
    for (const theme of ['dark', 'light']) {
      const p = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5 });
      await p.addInitScript((t) => { try { localStorage.setItem('xm-theme', t); } catch (e) {} }, theme);
      await p.goto(BASE + key + '/', { waitUntil: 'networkidle' });
      await p.addStyleTag({ content: '.x-toast{display:none!important}.demo-bar{visibility:hidden}*{caret-color:transparent}' });
      await p.waitForTimeout(800);
      const el = p.locator(plan.sel || '#demo');
      for (const [file, title, sub, step] of plan.shots) {
        await step(p);
        await p.waitForTimeout(500);
        const png = await el.screenshot();
        const out = await conv.evaluate(async (b64) => {
          const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
          const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
          c.getContext('2d').drawImage(img, 0, 0);
          return { url: c.toDataURL('image/webp', 0.86), w: c.width, h: c.height };
        }, png.toString('base64'));
        fs.writeFileSync(path.join(dir, file + '-' + theme + '.webp'), Buffer.from(out.url.split(',')[1], 'base64'));
        if (theme === 'dark') list.push({ file, title, sub, w: out.w, h: out.h });
      }
      await p.close();
    }
    manifest[key] = list;
    console.log(key, list.map((x) => x.file + ' ' + x.w + 'x' + x.h).join(', '));
  }
  fs.writeFileSync(path.join(__dirname, 'shots.json'), JSON.stringify(manifest, null, 1) + '\n');
  await b.close();
})();
