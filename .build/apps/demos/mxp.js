// MaxPerts demo, following the product spec: one app, two modes, Urdu or English.
// Hirer: trade → problem tile → budget → offers (best match, ETA) → live tracking with SOS → start code → rate with tags.
// MaxPert: CNIC scan → selfie match → under review → online → job request with a 60-second timer (accept / counter / skip).
// Colours follow the app's own visual system: dark green #166534, amber #F59E0B, off-white #F8FAF9.
module.exports = {
  html: `
<div class="mx-top">
  <div class="mx-seg" role="group" aria-label="App mode"><button type="button" class="x-chip on" data-role="hirer">I need work done</button><button type="button" class="x-chip" data-role="worker">I am a MaxPert</button></div>
  <div class="mx-seg" role="group" aria-label="Language"><button type="button" class="x-chip on" data-lang="en">EN</button><button type="button" class="x-chip" data-lang="ur" lang="ur">اردو</button></div>
</div>
<div class="ph"><div class="ph-notch"></div><div class="ph-bar"><span class="ph-logo">MaxPerts</span><span class="ph-title"></span></div><div class="ph-scr"></div></div>`,
  css: `
.mx-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-bottom:14px}
.mx-seg{display:flex;gap:6px}
.ph{--t:#166534;--t2:#1f9d55;--tl:#e3f2e8;--am:#F59E0B;--ok:#16A34A;--al:#DC2626;position:relative;width:100%;max-width:330px;height:590px;margin:0 auto;border-radius:42px;background:#F8FAF9;border:9px solid #1b1868;box-shadow:0 30px 60px -30px #000;overflow:hidden;display:flex;flex-direction:column;color:#12301f}
.ph-notch{position:absolute;top:7px;left:50%;translate:-50% 0;width:90px;height:22px;border-radius:14px;background:#1b1868;z-index:3}
.ph-bar{padding:36px 18px 11px;background:linear-gradient(160deg,var(--t2),var(--t));color:#fff;display:flex;flex-direction:column;gap:2px}
.ph-logo{font-family:Fredoka,sans-serif;font-weight:600;font-size:13px;opacity:.85}
.ph-title{font-family:Fredoka,sans-serif;font-weight:600;font-size:20px;line-height:1.2}
.ph-scr{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;scrollbar-width:none}
.ph-scr::-webkit-scrollbar{display:none}
.ph[dir=rtl] .ph-scr,.ph[dir=rtl] .ph-title{font-family:'Noto Nastaliq Urdu','Jameel Noori Nastaleeq','Noto Naskh Arabic',serif;line-height:1.9}
.ph[dir=rtl] .ph-title{font-size:18px}
.mx-trades{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
.mx-trade{border:0;border-radius:16px;background:#fff;box-shadow:0 6px 16px -10px rgba(22,101,52,.45);padding:13px 4px 9px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;font-weight:900;font-size:12px;color:#12301f;min-height:88px;transition:transform .25s cubic-bezier(.34,1.56,.64,1)}
.mx-trade:hover{transform:translateY(-3px)}
.mx-trade i{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:var(--tl);color:var(--t)}
.mx-trade svg{width:24px;height:24px}
.mx-map{position:relative;border-radius:16px;overflow:hidden;background:#dcebe1}
.mx-map svg{display:block;width:100%;height:auto}
.mx-card{background:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 6px 16px -12px rgba(18,48,31,.45);display:flex;flex-direction:column;gap:6px}
.mx-card h4{margin:0;font-size:15px;font-weight:900}
.mx-mut{color:#587364;font-size:12.5px;font-weight:800}
.mx-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.mx-presets{display:flex;flex-wrap:wrap;gap:6px}
.mx-pre{border:1.5px solid #c8ddd0;background:#fff;border-radius:999px;padding:5px 11px;font-weight:800;font-size:12.5px;color:#12301f;cursor:pointer}
.mx-pre.on{border-color:var(--t);background:var(--tl);color:var(--t)}
.mx-price{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 6px 16px -12px rgba(18,48,31,.45)}
.mx-price b{font-family:Fredoka,sans-serif;font-weight:600;font-size:24px;direction:ltr}
.mx-pm{width:40px;height:40px;border-radius:12px;border:0;background:var(--tl);color:var(--t);font-size:22px;font-weight:900;cursor:pointer}
.mx-go{border:0;border-radius:999px;padding:13px;font-weight:900;font-size:15px;color:#fff;background:linear-gradient(145deg,var(--t2),var(--t));box-shadow:0 12px 24px -14px var(--t);cursor:pointer;min-height:48px;transition:transform .25s cubic-bezier(.34,1.56,.64,1),opacity .2s}
.mx-go:hover{transform:translateY(-1px)}
.mx-go:disabled{opacity:.45;cursor:default;transform:none}
.mx-go.alt{background:var(--tl);color:var(--t);box-shadow:none}
.mx-go.ghost{background:#eef1f0;color:#587364;box-shadow:none}
.mx-go.sm{padding:8px 12px;font-size:13px;min-height:38px}
.mx-offer{animation:mxIn .5s cubic-bezier(.34,1.56,.64,1) both}
@keyframes mxIn{from{opacity:0;translate:0 16px;scale:.96}}
.mx-av{width:40px;height:40px;flex:none;border-radius:14px;display:grid;place-items:center;font-weight:900;color:#fff;background:linear-gradient(145deg,var(--t2),var(--t))}
.mx-who{display:flex;align-items:center;gap:10px;flex:1;min-width:0}
.mx-ver{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:900;color:var(--ok);background:#e3f5e9;border-radius:999px;padding:2px 8px}
.mx-amt{font-family:Fredoka,sans-serif;font-weight:600;font-size:18px;direction:ltr;white-space:nowrap}
.mx-amt.up{color:#b45309}
.mx-eta{color:#b45309;font-weight:900;direction:ltr;white-space:nowrap}
.mx-wait{display:flex;align-items:center;gap:8px;font-weight:800;font-size:13px;color:#587364}
.mx-wait::before{content:"";flex:none;width:14px;height:14px;border-radius:50%;border:2.5px solid #c8ddd0;border-top-color:var(--t);animation:mxSpin .8s linear infinite}
@keyframes mxSpin{to{rotate:1turn}}
.mx-code{display:flex;justify-content:center;gap:8px;direction:ltr}
.mx-code b{width:42px;height:50px;border-radius:12px;display:grid;place-items:center;font-family:Fredoka,sans-serif;font-weight:600;font-size:26px;background:var(--tl);color:var(--t)}
.mx-stars{display:flex;justify-content:center;gap:6px;direction:ltr}
.mx-star{border:0;background:none;cursor:pointer;padding:2px}
.mx-star svg{width:32px;height:32px;fill:#dde6e4;transition:fill .2s,scale .3s cubic-bezier(.34,1.56,.64,1)}
.mx-star.on svg{fill:var(--am);scale:1.08}
.mx-tags{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.mx-step{display:flex;align-items:center;gap:10px;background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 6px 16px -12px rgba(18,48,31,.45)}
.mx-step .ic{width:36px;height:36px;flex:none;border-radius:12px;display:grid;place-items:center;background:var(--tl);color:var(--t);font-weight:900}
.mx-step.ok .ic{background:var(--ok);color:#fff}
.mx-step.wait .ic{background:#fef3c7;color:#b45309}
.mx-step .tx{flex:1;min-width:0;display:flex;flex-direction:column}
.mx-step .tx b{font-size:14px}
.mx-scan{position:relative;height:84px;border-radius:14px;background:linear-gradient(135deg,#166534,#6fdc9c);overflow:hidden;color:#fff;padding:10px 12px;font-size:11px;font-weight:800;direction:ltr;text-align:left}
.mx-scan::after{content:"";position:absolute;left:0;right:0;height:3px;top:0;background:#F59E0B;box-shadow:0 0 12px 3px #F59E0B;animation:mxScan 1s ease-in-out infinite alternate}
@keyframes mxScan{to{top:calc(100% - 3px)}}
.mx-toggle{display:flex;align-items:center;justify-content:space-between;background:#fff;border-radius:18px;padding:14px 16px;box-shadow:0 6px 16px -12px rgba(18,48,31,.45);cursor:pointer;border:0;width:100%;font-weight:900;font-size:16px;color:#12301f}
.mx-sw{width:60px;height:34px;border-radius:999px;background:#c8ddd0;position:relative;transition:background .3s;direction:ltr}
.mx-sw::after{content:"";position:absolute;top:3px;left:3px;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.2);transition:translate .35s cubic-bezier(.34,1.56,.64,1)}
.mx-toggle.on .mx-sw{background:var(--am)}
.mx-toggle.on .mx-sw::after{translate:26px 0}
.mx-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.mx-kpi{background:#fff;border-radius:14px;padding:9px 6px;text-align:center;box-shadow:0 6px 16px -12px rgba(18,48,31,.45)}
.mx-kpi b{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:16px;direction:ltr}
.mx-kpi span{font-size:11px;font-weight:800;color:#587364}
.mx-timer{font-family:Fredoka,sans-serif;font-weight:600;font-size:14px;color:#b45309;direction:ltr}
.mx-tbar{height:5px;border-radius:5px;background:#eef1f0;overflow:hidden}
.mx-tbar i{display:block;height:100%;background:var(--am);transition:width 1s linear}
.mx-sos{position:absolute;right:10px;top:10px;border:0;border-radius:999px;padding:7px 13px;font-weight:900;font-size:12.5px;color:#fff;background:var(--al);box-shadow:0 8px 18px -8px var(--al);cursor:pointer}
.ph[dir=rtl] .mx-sos{right:auto;left:10px}
`,
  js: function (root) {
    var ph = root.querySelector('.ph'), scr = root.querySelector('.ph-scr'), title = root.querySelector('.ph-title');
    var S, timers = [], raf = 0, tick = 0;
    var T = {
      en: {
        hHome: 'What do you need done?', near: 'MaxPerts online near you', hPost: 'Describe the job', job: 'What’s the problem?', voice: '🎤 Voice note', budget: 'Your budget (optional)', open: 'MaxPerts can accept it or send one counter-offer.', post: 'Find MaxPerts',
        hOffers: 'Offers', waiting: 'Asking MaxPerts within 5 km…', best: 'Sorted by best match', acceptsYours: 'Accepts your budget', counter: 'Counter-offer', hire: 'Hire', km: 'km', eta: 'ETA', min: 'min', ver: 'ID verified', jobs: 'jobs',
        hTrack: 'On the way', arriving: 'Arriving in', hArrived: 'Has arrived', code: 'Read this start code to', codeOk: 'Code entered, job started', inJob: 'Job in progress', done: 'Confirm job complete', sos: 'SOS', sosMsg: 'SOS: live location sent to your emergency contact and MaxPerts support. Police 15 is one tap away.',
        hRate: 'Rate the job', rateQ: 'How was', tags: [['On time', 'وقت پر'], ['Clean work', 'صاف کام'], ['Polite', 'خوش اخلاق'], ['Fair price', 'مناسب قیمت'], ['Fixed first time', 'پہلی بار ٹھیک']], payTo: 'Pay directly to', fee: 'Platform fee: Rs 0 during the free launch', keeps: 'keeps 100%', finish: 'Submit rating', paid: 'Thanks! Hire again with one tap from Bookings.',
        hVerify: 'Become a MaxPert', s1: 'Scan your CNIC', s1d: 'Details fill in by themselves', s2: 'Selfie (blink)', s2d: 'Matched to your CNIC photo', s3: 'Admin review', s3d: 'Approval within 24 hours',
        scan: 'Scan', take: 'Selfie', reading: 'Reading the card…', matching: 'Matching…', match: 'Match', pending: 'Under review…', approved: 'Approved · ID verified', goOnline: 'Start getting jobs',
        hWork: 'Hello, Asif', online: 'Online', offline: 'Offline', today: 'Today', rating: 'Rating', comm: 'Commission', newJob: 'New job request', acceptJob: 'Accept', counterJob: 'Counter', skip: 'Skip', sec: 's',
        accepted: 'Job accepted. You keep every rupee.', countered: 'Counter-offer sent to the hirer.', skipped: 'Skipped. Waiting for the next job.', goOn: 'Go online to get job requests near you.', wWait: 'Waiting for jobs near you…'
      },
      ur: {
        hHome: 'کون سا کام کروانا ہے؟', near: 'میکس پرٹس آپ کے قریب آن لائن', hPost: 'کام کی تفصیل', job: 'مسئلہ کیا ہے؟', voice: '🎤 وائس نوٹ', budget: 'آپ کا بجٹ (اختیاری)', open: 'میکس پرٹ قبول کر سکتا ہے یا ایک جوابی آفر دے سکتا ہے۔', post: 'میکس پرٹس تلاش کریں',
        hOffers: 'آفرز', waiting: '5 کلومیٹر کے اندر میکس پرٹس سے پوچھا جا رہا ہے…', best: 'بہترین میچ کے مطابق', acceptsYours: 'آپ کا بجٹ قبول', counter: 'جوابی آفر', hire: 'ہائر کریں', km: 'کلومیٹر', eta: 'آمد', min: 'منٹ', ver: 'شناخت تصدیق شدہ', jobs: 'کام',
        hTrack: 'راستے میں ہے', arriving: 'پہنچنے میں', hArrived: 'پہنچ گیا ہے', code: 'یہ اسٹارٹ کوڈ بتائیں', codeOk: 'کوڈ درج، کام شروع', inJob: 'کام جاری ہے', done: 'کام مکمل کی تصدیق', sos: 'ایمرجنسی', sosMsg: 'ایمرجنسی: لائیو لوکیشن آپ کے رابطے اور میکس پرٹس سپورٹ کو بھیج دی گئی۔ پولیس 15 ایک ٹیپ پر۔',
        hRate: 'کام کی ریٹنگ', rateQ: 'کیسا رہا', tags: null, payTo: 'براہ راست ادائیگی', fee: 'پلیٹ فارم فیس: مفت لانچ میں 0 روپے', keeps: 'پوری رقم رکھتا ہے', finish: 'ریٹنگ جمع کریں', paid: 'شکریہ! بکنگز سے ایک ٹیپ میں دوبارہ ہائر کریں۔',
        hVerify: 'میکس پرٹ بنیں', s1: 'شناختی کارڈ اسکین کریں', s1d: 'تفصیلات خود بھر جاتی ہیں', s2: 'سیلفی (آنکھ جھپکیں)', s2d: 'کارڈ کی تصویر سے میچ', s3: 'ایڈمن جانچ', s3d: '24 گھنٹے میں منظوری',
        scan: 'اسکین', take: 'سیلفی', reading: 'کارڈ پڑھا جا رہا ہے…', matching: 'میچ ہو رہا ہے…', match: 'میچ', pending: 'جانچ جاری ہے…', approved: 'منظور · شناخت تصدیق شدہ', goOnline: 'کام لینا شروع کریں',
        hWork: 'السلام علیکم، آصف', online: 'آن لائن', offline: 'آف لائن', today: 'آج', rating: 'ریٹنگ', comm: 'کمیشن', newJob: 'نیا کام', acceptJob: 'قبول', counterJob: 'جوابی آفر', skip: 'چھوڑیں', sec: 's',
        accepted: 'کام قبول ہو گیا۔ پوری رقم آپ کی۔', countered: 'جوابی آفر بھیج دی گئی۔', skipped: 'چھوڑ دیا۔ اگلے کام کا انتظار۔', goOn: 'قریبی کام لینے کے لیے آن لائن ہوں۔', wWait: 'قریب کے کام کا انتظار…'
      }
    };
    var TR = [
      { en: 'Plumber', ur: 'پلمبر', probs: [['Leaking tap', 'نل لیک ہو رہا ہے'], ['Blocked drain', 'نالی بند ہے'], ['New fitting', 'نئی فٹنگ']], p: 1500, ic: '<path d="M4 9h7a3 3 0 0 1 3 3v8M4 5v8M11 20h6"/><path d="M18 4v3"/>' },
      { en: 'Electrician', ur: 'الیکٹریشن', probs: [['Fan not working', 'پنکھا نہیں چل رہا'], ['No power in a room', 'کمرے میں بجلی نہیں'], ['New wiring', 'نئی وائرنگ']], p: 1200, ic: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>' },
      { en: 'AC technician', ur: 'اے سی ٹیکنیشن', probs: [['AC not cooling', 'اے سی ٹھنڈا نہیں کر رہا'], ['Gas refill', 'گیس ریفل'], ['Service', 'سروس']], p: 3000, ic: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>' },
      { en: 'Carpenter', ur: 'بڑھئی', probs: [['Door won’t close', 'دروازہ بند نہیں ہوتا'], ['Fix a cabinet', 'الماری ٹھیک کریں'], ['New shelf', 'نیا شیلف']], p: 1800, ic: '<path d="m14 4 6 6-3 3-6-6zM11 7l-8 8 3 3 8-8"/>' },
      { en: 'Painter', ur: 'پینٹر', probs: [['Paint a room', 'کمرے میں رنگ'], ['Touch-ups', 'معمولی مرمت'], ['Whole house', 'پورا گھر']], p: 8000, ic: '<path d="M4 4h13v5H4z"/><path d="M17 6.5h3v5h-8v3"/><path d="M12 14.5v6"/>' },
      { en: 'Mazdoor', ur: 'مزدور', probs: [['Shift furniture', 'سامان منتقل کرنا'], ['Clear debris', 'ملبہ صاف کرنا'], ['Loading help', 'لوڈنگ میں مدد']], p: 1500, ic: '<rect x="6" y="9" width="12" height="9" rx="1.5"/><path d="M6 13h12M12 9v9M9 9V6h6v3"/>' }
    ];
    var PROS = [{ n: ['Asif', 'آصف'], r: 4.9, km: 1.2, eta: 9, jb: 86, d: 0 }, { n: ['Bilal', 'بلال'], r: 4.8, km: 2.1, eta: 14, jb: 52, d: 300 }, { n: ['Kamran', 'کامران'], r: 4.7, km: 0.8, eta: 6, jb: 31, d: 500 }];
    var STAR = '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>';
    var CODE = '4821';
    var ic = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
    var rs = function (v) { return 'Rs ' + v.toLocaleString('en-US'); };
    var t = function (k) { return T[S.lang][k]; };
    var L = function (pair) { return S.lang === 'ur' ? pair[1] : pair[0]; };
    var later = function (fn, ms) { timers.push(setTimeout(fn, ms)); };
    var clear = function () { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); clearInterval(tick); };
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var probOf = function () { return L(TR[S.trade].probs[S.preset]); };

    function reset() {
      clear();
      var lang = S ? S.lang : 'en', role = S ? S.role : 'hirer';
      S = { lang: lang, role: role, scr: role === 'worker' ? 'verify' : 'home', trade: null, preset: 0, price: 0, offers: 0, pick: null, stars: 0, tags: {}, v: [0, 0, 0], on: false, earn: 0, jobs: 0, job: 0, left: 60, arrived: false, started: false };
      draw();
    }
    function go(s) { clear(); S.scr = s; draw(); }

    function draw() {
      ph.setAttribute('dir', S.lang === 'ur' ? 'rtl' : 'ltr');
      ph.setAttribute('lang', S.lang);
      root.querySelectorAll('[data-role]').forEach(function (b) { b.classList.toggle('on', b.dataset.role === S.role); });
      root.querySelectorAll('[data-lang]').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === S.lang); });
      var h = '', tr = S.trade != null ? TR[S.trade] : null;
      if (S.scr === 'home') {
        title.textContent = t('hHome');
        h = '<div class="mx-map"><svg viewBox="0 0 280 110" aria-hidden="true"><path d="M0 36H280M0 80H280M70 0V110M160 0V110M230 0V110" stroke="#fff" stroke-width="6"/><circle cx="140" cy="58" r="9" fill="#166534" stroke="#fff" stroke-width="3"/>' +
          [[52, 22], [214, 26], [196, 96], [96, 94], [250, 62]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6.5" fill="#F59E0B" stroke="#fff" stroke-width="2.5"/>'; }).join('') + '</svg></div>' +
          '<div class="mx-mut">● 5 ' + t('near') + '</div><div class="mx-trades">' +
          TR.map(function (x, i) { return '<button type="button" class="mx-trade" data-trade="' + i + '"><i>' + ic(x.ic) + '</i>' + L([x.en, x.ur]) + '</button>'; }).join('') + '</div>';
      } else if (S.scr === 'post') {
        title.textContent = L([tr.en, tr.ur]) + ' · ' + t('hPost');
        h = '<div class="mx-card"><h4>' + t('job') + '</h4><div class="mx-presets">' +
          tr.probs.map(function (p, i) { return '<button type="button" class="mx-pre' + (S.preset === i ? ' on' : '') + '" data-pre="' + i + '">' + L(p) + '</button>'; }).join('') +
          '<button type="button" class="mx-pre" data-act="voice">' + t('voice') + '</button></div></div><div class="mx-mut">' + t('budget') + '</div><div class="mx-price"><button type="button" class="mx-pm" data-pm="-1" aria-label="Lower the budget">−</button><b>' + rs(S.price) + '</b><button type="button" class="mx-pm" data-pm="1" aria-label="Raise the budget">+</button></div>' +
          '<div class="mx-mut">' + t('open') + '</div><button type="button" class="mx-go" data-act="post">' + t('post') + '</button>';
      } else if (S.scr === 'offers') {
        title.textContent = t('hOffers') + ' · ' + L([tr.en, tr.ur]);
        h = '<div class="mx-card"><div class="mx-row"><b>' + probOf() + '</b><span class="mx-amt">' + rs(S.price) + '</span></div>' + (S.offers < 3 ? '<span class="mx-wait">' + t('waiting') + '</span>' : '<span class="mx-mut">' + t('best') + '</span>') + '</div>';
        for (var i = 0; i < S.offers; i++) {
          var p = PROS[i], amt = S.price + p.d;
          h += '<div class="mx-card mx-offer"><div class="mx-row"><div class="mx-who"><span class="mx-av">' + p.n[0][0] + '</span><div><h4>' + L(p.n) + ' · ★ ' + p.r + '</h4><span class="mx-mut">' + p.jb + ' ' + t('jobs') + ' · ' + p.km + ' ' + t('km') + ' · <span class="mx-eta">' + t('eta') + ' ' + p.eta + ' ' + t('min') + '</span></span></div></div><span class="mx-amt' + (p.d ? ' up' : '') + '">' + rs(amt) + '</span></div>' +
            '<div class="mx-row"><span class="mx-ver">✓ ' + t('ver') + '</span><span class="mx-mut">' + (p.d ? t('counter') : t('acceptsYours')) + '</span></div><button type="button" class="mx-go sm" data-pick="' + i + '">' + t('hire') + '</button></div>';
        }
      } else if (S.scr === 'track') {
        var pr = PROS[S.pick];
        title.textContent = S.started ? t('inJob') : S.arrived ? L(pr.n) + ' · ' + t('hArrived') : t('hTrack');
        h = '<div class="mx-map"><svg viewBox="0 0 280 160" aria-hidden="true"><path d="M0 48H280M0 116H280M60 0V160M150 0V160M230 0V160" stroke="#fff" stroke-width="7"/><path class="mx-route" d="M40 146 C 60 116, 60 58, 150 48 S 250 86, 230 116" fill="none" stroke="#166534" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/>' +
          '<g transform="translate(230 116)"><circle r="12" fill="#166534" stroke="#fff" stroke-width="3"/><path d="M-5 1 0-4l5 5M-3.5 0v5h7v-5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>' +
          '<g class="mx-me"' + (S.arrived ? ' transform="translate(230 116)"' : '') + '><circle r="11" fill="#F59E0B" stroke="#fff" stroke-width="3"/><text y="4" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">' + pr.n[0][0] + '</text></g></svg><button type="button" class="mx-sos" data-act="sos">' + t('sos') + '</button></div>' +
          '<div class="mx-card"><div class="mx-row"><div class="mx-who"><span class="mx-av">' + pr.n[0][0] + '</span><div><h4>' + L(pr.n) + ' · ★ ' + pr.r + '</h4><span class="mx-ver">✓ ' + t('ver') + '</span></div></div><span class="mx-amt">' + rs(S.price + pr.d) + '</span></div>' +
          (S.arrived ? '' : '<div class="mx-row"><span class="mx-mut">' + t('arriving') + '</span><b class="mx-eta mx-etat">' + pr.eta + ' ' + t('min') + '</b></div>') + '</div>';
        if (S.arrived && !S.started) h += '<div class="mx-card" style="align-items:center"><span class="mx-mut">' + t('code') + ' ' + L(pr.n) + '</span><div class="mx-code">' + CODE.split('').map(function (d) { return '<b>' + d + '</b>'; }).join('') + '</div></div><button type="button" class="mx-go" data-act="code">' + t('codeOk') + '</button>';
        else h += '<button type="button" class="mx-go" data-act="done"' + (S.started ? '' : ' disabled') + '>' + t('done') + '</button>';
      } else if (S.scr === 'rate') {
        var q = PROS[S.pick], tags = T.en.tags;
        title.textContent = t('hRate');
        h = '<div class="mx-card" style="align-items:center;text-align:center;padding:16px"><span class="mx-av" style="width:52px;height:52px;font-size:21px">' + q.n[0][0] + '</span><h4>' + t('rateQ') + ' ' + L(q.n) + '?</h4><div class="mx-stars">' +
          [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="mx-star' + (S.stars >= n ? ' on' : '') + '" data-star="' + n + '" aria-label="' + n + ' stars">' + STAR + '</button>'; }).join('') + '</div>' +
          '<div class="mx-tags">' + tags.map(function (g, i) { return '<button type="button" class="mx-pre' + (S.tags[i] ? ' on' : '') + '" data-tag="' + i + '">' + L(g) + '</button>'; }).join('') + '</div></div>' +
          '<div class="mx-card"><div class="mx-row"><span class="mx-mut">' + t('payTo') + ' ' + L(q.n) + '</span><span class="mx-amt">' + rs(S.price + q.d) + '</span></div><span class="mx-mut">' + t('fee') + ' · ' + L(q.n) + ' ' + t('keeps') + '</span></div>' +
          '<button type="button" class="mx-go" data-act="finish"' + (S.stars ? '' : ' disabled') + '>' + t('finish') + '</button>';
      } else if (S.scr === 'verify') {
        title.textContent = t('hVerify');
        var row = function (i, name, d, btn, busy, okTxt) {
          var st = S.v[i];
          return '<div class="mx-step' + (st === 2 ? ' ok' : st === 1 && i === 2 ? ' wait' : '') + '"><span class="ic">' + (st === 2 ? '✓' : st === 1 && i === 2 ? '🕒' : i + 1) + '</span><span class="tx"><b>' + name + '</b><span class="mx-mut">' + (st === 1 ? busy : st === 2 ? okTxt : d) + '</span></span>' +
            (btn && st === 0 && (i === 0 || S.v[i - 1] === 2) ? '<button type="button" class="mx-go sm" data-v="' + i + '">' + btn + '</button>' : '') + '</div>';
        };
        h = row(0, t('s1'), t('s1d'), t('scan'), t('reading'), 'Asif Khan · 33100-•••••••-1') +
          (S.v[0] === 1 ? '<div class="mx-scan">ISLAMIC REPUBLIC OF PAKISTAN · CNIC<br>Name: Asif Khan<br>Identity No: 33100-•••••••-1</div>' : '') +
          row(1, t('s2'), t('s2d'), t('take'), t('matching'), t('match') + ' 98%') +
          row(2, t('s3'), t('s3d'), '', t('pending'), t('approved')) +
          '<button type="button" class="mx-go" data-act="online"' + (S.v[2] === 2 ? '' : ' disabled') + '>' + t('goOnline') + '</button>';
      } else if (S.scr === 'work') {
        title.textContent = t('hWork');
        h = '<button type="button" class="mx-toggle' + (S.on ? ' on' : '') + '" data-act="toggle" aria-pressed="' + S.on + '"><span>' + (S.on ? t('online') : t('offline')) + '</span><span class="mx-sw"></span></button>' +
          '<div class="mx-kpis"><div class="mx-kpi"><b>' + rs(S.earn) + '</b><span>' + t('today') + '</span></div><div class="mx-kpi"><b>★ 4.9</b><span>' + t('rating') + '</span></div><div class="mx-kpi"><b>0%</b><span>' + t('comm') + '</span></div></div>';
        if (!S.on) h += '<div class="mx-mut">' + t('goOn') + '</div>';
        else if (S.job) {
          var j = TR[[2, 0, 1][S.jobs % 3]];
          h += '<div class="mx-card mx-offer"><div class="mx-row"><span class="mx-mut">' + t('newJob') + ' · 1.4 ' + t('km') + '</span><span class="mx-timer">' + S.left + t('sec') + '</span></div><div class="mx-tbar"><i style="width:' + (S.left / 60 * 100) + '%"></i></div><div class="mx-row"><h4>' + L(j.probs[0]) + '</h4><span class="mx-amt">' + rs(j.p) + '</span></div>' +
            '<button type="button" class="mx-go sm" data-act="take">' + t('acceptJob') + '</button><div class="mx-row" style="gap:8px"><button type="button" class="mx-go sm alt" data-act="counter" style="flex:1">' + t('counterJob') + ' ' + rs(j.p + 300) + '</button><button type="button" class="mx-go sm ghost" data-act="skip" style="flex:1">' + t('skip') + '</button></div></div>';
        } else h += '<span class="mx-wait">' + t('wWait') + '</span>';
      }
      scr.innerHTML = h;
      if (S.scr === 'track' && !S.arrived) drive();
    }

    function drive() {
      var path = scr.querySelector('.mx-route'), me = scr.querySelector('.mx-me'), eta = scr.querySelector('.mx-etat'), full = PROS[S.pick].eta;
      var len = path.getTotalLength(), dur = reduce ? 600 : 7000, t0 = performance.now();
      (function step(now) {
        var k = Math.min(1, (now - t0) / dur), pt = path.getPointAtLength(len * k);
        me.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
        if (eta) eta.textContent = Math.max(1, Math.ceil(full * (1 - k))) + ' ' + t('min');
        if (k < 1) raf = requestAnimationFrame(step); else { S.arrived = true; draw(); }
      })(t0);
    }
    function newJob() {
      S.job = 1; S.left = 60; draw();
      clearInterval(tick);
      tick = setInterval(function () {
        S.left--;
        var tm = scr.querySelector('.mx-timer'), bar = scr.querySelector('.mx-tbar i');
        if (tm) tm.textContent = S.left + t('sec');
        if (bar) bar.style.width = (S.left / 60 * 100) + '%';
        if (S.left <= 0) { clearInterval(tick); S.jobs++; S.job = 0; draw(); later(function () { if (S.on) newJob(); }, 1800); }
      }, 1000);
    }

    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
      if (b.dataset.reset != null) return reset();
      if (b.dataset.role) { S.role = b.dataset.role; return reset(); }
      if (b.dataset.lang) { S.lang = b.dataset.lang; cancelAnimationFrame(raf); return draw(); }
      if (b.dataset.trade) { S.trade = +b.dataset.trade; S.price = TR[S.trade].p; S.preset = 0; return go('post'); }
      if (b.dataset.pre) { S.preset = +b.dataset.pre; return draw(); }
      if (b.dataset.pm) { var stp = S.price >= 5000 ? 500 : 100; S.price = Math.max(500, S.price + stp * +b.dataset.pm); return draw(); }
      if (b.dataset.pick) { S.pick = +b.dataset.pick; S.arrived = false; S.started = false; return go('track'); }
      if (b.dataset.star) { S.stars = +b.dataset.star; return draw(); }
      if (b.dataset.tag) { var g = +b.dataset.tag; S.tags[g] = !S.tags[g]; return draw(); }
      if (b.dataset.v) {
        var i = +b.dataset.v; S.v[i] = 1; draw();
        later(function () {
          S.v[i] = 2;
          if (i === 1) { S.v[2] = 1; later(function () { S.v[2] = 2; draw(); }, reduce ? 200 : 1800); }
          draw();
        }, reduce ? 200 : 1500);
        return;
      }
      var a = b.dataset.act;
      if (a === 'voice') xToast(root, S.lang === 'ur' ? 'وائس نوٹ ریکارڈ ہو گیا (ڈیمو)' : 'Voice note recorded (demo)');
      else if (a === 'post') { S.offers = 0; go('offers'); [900, 1900, 2900].forEach(function (ms, n) { later(function () { S.offers = n + 1; draw(); }, reduce ? 100 * (n + 1) : ms); }); }
      else if (a === 'sos') xToast(root, t('sosMsg'));
      else if (a === 'code') { S.started = true; draw(); }
      else if (a === 'done') { S.stars = 0; S.tags = {}; go('rate'); }
      else if (a === 'finish') { xToast(root, t('paid')); S.trade = null; go('home'); }
      else if (a === 'online') { S.on = true; go('work'); later(newJob, reduce ? 200 : 1400); }
      else if (a === 'toggle') { S.on = !S.on; S.job = 0; clear(); draw(); if (S.on) later(newJob, reduce ? 200 : 1400); }
      else if (a === 'take' || a === 'counter' || a === 'skip') {
        var jb = TR[[2, 0, 1][S.jobs % 3]];
        clearInterval(tick);
        if (a === 'take') { S.earn += jb.p; xToast(root, t('accepted')); } else xToast(root, t(a === 'counter' ? 'countered' : 'skipped'));
        S.jobs++; S.job = 0; draw(); later(function () { if (S.on) newJob(); }, reduce ? 200 : 2200);
      }
    });
    reset();
  }
};
