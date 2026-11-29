// MaxPerts demo: a phone with the hirer flow (trade → price → offers → live tracking with SOS → rating)
// and the worker flow (CNIC scan → selfie match → admin approval → online → job offers), in English or Urdu.
module.exports = {
  html: `
<div class="mx-top">
  <div class="mx-seg" role="group" aria-label="App side"><button type="button" class="x-chip on" data-role="hirer">I need a pro</button><button type="button" class="x-chip" data-role="worker">I’m a MaxPert</button></div>
  <div class="mx-seg" role="group" aria-label="Language"><button type="button" class="x-chip on" data-lang="en">EN</button><button type="button" class="x-chip" data-lang="ur" lang="ur">اردو</button></div>
</div>
<div class="ph"><div class="ph-notch"></div><div class="ph-bar"><span class="ph-logo">MaxPerts</span><span class="ph-title"></span></div><div class="ph-scr"></div></div>`,
  css: `
.mx-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-bottom:14px}
.mx-seg{display:flex;gap:6px}
.ph{position:relative;width:100%;max-width:330px;height:580px;margin:0 auto;border-radius:42px;background:#f4f7ff;border:9px solid #1b1868;box-shadow:0 30px 60px -30px #000,inset 0 0 0 1px rgba(0,0,0,.08);overflow:hidden;display:flex;flex-direction:column;color:#0f1e3f}
.ph-notch{position:absolute;top:7px;left:50%;translate:-50% 0;width:90px;height:22px;border-radius:14px;background:#1b1868;z-index:3}
.ph-bar{padding:36px 18px 10px;background:linear-gradient(160deg,#5aa8ff,#2459d6);color:#fff;display:flex;flex-direction:column;gap:2px}
.ph-logo{font-family:Fredoka,sans-serif;font-weight:600;font-size:13px;opacity:.85;letter-spacing:.02em}
.ph-title{font-family:Fredoka,sans-serif;font-weight:600;font-size:21px;line-height:1.2}
.ph-scr{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;scrollbar-width:none}
.ph-scr::-webkit-scrollbar{display:none}
.ph [lang=ur],.ph[dir=rtl] .ph-scr,.ph[dir=rtl] .ph-title{font-family:'Noto Nastaliq Urdu','Jameel Noori Nastaleeq','Noto Naskh Arabic',serif;line-height:1.9}
.ph[dir=rtl] .ph-title{font-size:19px}
.mx-trades{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
.mx-trade{border:0;border-radius:18px;background:#fff;box-shadow:0 6px 16px -10px rgba(36,89,214,.5);padding:14px 6px 10px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;font-weight:900;font-size:12.5px;color:#0f1e3f;transition:transform .25s cubic-bezier(.34,1.56,.64,1)}
.mx-trade:hover{transform:translateY(-3px)}
.mx-trade i{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:#e7f0ff;color:#2459d6}
.mx-trade svg{width:24px;height:24px}
.mx-map{position:relative;border-radius:18px;overflow:hidden;background:#dfe9fb}
.mx-map svg{display:block;width:100%;height:auto}
.mx-card{background:#fff;border-radius:18px;padding:12px 14px;box-shadow:0 6px 16px -12px rgba(15,30,63,.45);display:flex;flex-direction:column;gap:6px}
.mx-card h4{margin:0;font-size:15px;font-weight:900}
.mx-mut{color:#5a6a8b;font-size:12.5px;font-weight:800}
.mx-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.mx-presets{display:flex;flex-wrap:wrap;gap:6px}
.mx-pre{border:1.5px solid #c3d2ef;background:#fff;border-radius:999px;padding:5px 11px;font-weight:800;font-size:12.5px;color:#0f1e3f;cursor:pointer}
.mx-pre.on{border-color:#2459d6;background:#e7f0ff;color:#2459d6}
.mx-price{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;border-radius:18px;padding:10px 12px;box-shadow:0 6px 16px -12px rgba(15,30,63,.45)}
.mx-price b{font-family:Fredoka,sans-serif;font-weight:600;font-size:24px;color:#0f1e3f;direction:ltr}
.mx-pm{width:38px;height:38px;border-radius:12px;border:0;background:#e7f0ff;color:#2459d6;font-size:22px;font-weight:900;cursor:pointer}
.mx-go{border:0;border-radius:16px;padding:13px;font-weight:900;font-size:15px;color:#fff;background:linear-gradient(145deg,#5aa8ff,#2459d6);box-shadow:0 12px 24px -14px #2459d6;cursor:pointer;transition:transform .25s cubic-bezier(.34,1.56,.64,1),opacity .2s}
.mx-go:hover{transform:translateY(-1px)}
.mx-go:disabled{opacity:.5;cursor:default;transform:none}
.mx-go.alt{background:#e7f0ff;color:#2459d6;box-shadow:none}
.mx-go.red{background:linear-gradient(145deg,#ff6b81,#d63a41);box-shadow:0 12px 24px -14px #d63a41}
.mx-go.sm{padding:8px 12px;font-size:13px;border-radius:12px}
.mx-offer{animation:mxIn .5s cubic-bezier(.34,1.56,.64,1) both}
@keyframes mxIn{from{opacity:0;translate:0 16px;scale:.96}}
.mx-av{width:40px;height:40px;flex:none;border-radius:14px;display:grid;place-items:center;font-weight:900;color:#fff;background:linear-gradient(145deg,#5aa8ff,#2459d6)}
.mx-who{display:flex;align-items:center;gap:10px;flex:1;min-width:0}
.mx-ver{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:900;color:#0c9a6a;background:#e6f6ef;border-radius:999px;padding:2px 8px}
.mx-amt{font-family:Fredoka,sans-serif;font-weight:600;font-size:18px;direction:ltr;white-space:nowrap}
.mx-amt.up{color:#b87400}
.mx-wait{display:flex;align-items:center;gap:8px;font-weight:800;font-size:13px;color:#5a6a8b}
.mx-wait::before{content:"";width:14px;height:14px;border-radius:50%;border:2.5px solid #c3d2ef;border-top-color:#2459d6;animation:mxSpin .8s linear infinite}
@keyframes mxSpin{to{rotate:1turn}}
.mx-stars{display:flex;justify-content:center;gap:6px}
.mx-star{border:0;background:none;cursor:pointer;padding:2px}
.mx-star svg{width:34px;height:34px;fill:#dfe6f5;transition:fill .2s,scale .3s cubic-bezier(.34,1.56,.64,1)}
.mx-star.on svg{fill:#ffc23d;scale:1.08}
.mx-step{display:flex;align-items:center;gap:10px;background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 6px 16px -12px rgba(15,30,63,.45)}
.mx-step .ic{width:36px;height:36px;flex:none;border-radius:12px;display:grid;place-items:center;background:#e7f0ff;color:#2459d6;font-weight:900}
.mx-step.ok .ic{background:#0c9a6a;color:#fff}
.mx-step .tx{flex:1;min-width:0;display:flex;flex-direction:column}
.mx-step .tx b{font-size:14px}
.mx-scan{position:relative;height:84px;border-radius:14px;background:linear-gradient(135deg,#1e5bff,#7ab3ff);overflow:hidden;color:#fff;padding:10px 12px;font-size:11px;font-weight:800}
.mx-scan::after{content:"";position:absolute;left:0;right:0;height:3px;top:0;background:#4fe0a6;box-shadow:0 0 12px 3px #4fe0a6;animation:mxScan 1s ease-in-out infinite alternate}
@keyframes mxScan{to{top:calc(100% - 3px)}}
.mx-toggle{display:flex;align-items:center;justify-content:space-between;background:#fff;border-radius:18px;padding:12px 14px;box-shadow:0 6px 16px -12px rgba(15,30,63,.45);cursor:pointer;border:0;width:100%;font-weight:900;font-size:15px;color:#0f1e3f}
.mx-sw{width:52px;height:30px;border-radius:999px;background:#c3d2ef;position:relative;transition:background .3s}
.mx-sw::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.2);transition:translate .35s cubic-bezier(.34,1.56,.64,1)}
.mx-toggle.on .mx-sw{background:#0c9a6a}
.mx-toggle.on .mx-sw::after{translate:22px 0}
[dir=rtl] .mx-toggle.on .mx-sw::after{translate:22px 0}
.mx-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.mx-kpi{background:#fff;border-radius:14px;padding:9px 6px;text-align:center;box-shadow:0 6px 16px -12px rgba(15,30,63,.45)}
.mx-kpi b{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:17px;direction:ltr}
.mx-kpi span{font-size:11px;font-weight:800;color:#5a6a8b}
.mx-sos{position:absolute;right:10px;top:10px;border:0;border-radius:12px;padding:7px 11px;font-weight:900;font-size:12.5px;color:#fff;background:#d63a41;box-shadow:0 8px 18px -8px #d63a41;cursor:pointer}
[dir=rtl] .mx-sos{right:auto;left:10px}
`,
  js: function (root) {
    var ph = root.querySelector('.ph'), scr = root.querySelector('.ph-scr'), title = root.querySelector('.ph-title');
    var S, timers = [], raf = 0;
    var T = {
      en: {
        hHome: 'What do you need fixed?', near: 'pros near you, online now', post: 'Post the job', hPost: 'Describe the job', job: 'What’s wrong?', offer: 'Your price', open: 'Open price: pros can accept or counter.',
        hOffers: 'Offers', waiting: 'Finding verified pros nearby…', acceptsYours: 'Accepts your price', counter: 'Counter-offer', accept: 'Accept', km: 'km away', ver: 'CNIC verified',
        hTrack: 'On the way', eta: 'Arriving in', min: 'min', arrived: 'Has arrived at your door', done: 'Job done', sos: 'SOS', sosMsg: 'SOS sent to the MaxPerts safety team and your emergency contact.',
        hRate: 'Rate the job', rateQ: 'How was', pay: 'Pay', keeps: 'Worker keeps 100%. MaxPerts takes 0%.', paid: 'Paid. Thank you for using MaxPerts!',
        hVerify: 'Become a MaxPert', s1: 'Scan your CNIC', s1d: 'On-device OCR reads it', s2: 'Selfie match', s2d: 'Live selfie vs CNIC photo', s3: 'Admin approval', s3d: 'Our team checks your profile',
        scan: 'Scan', take: 'Take selfie', reading: 'Reading…', matching: 'Matching…', match: 'Match', pending: 'Under review…', approved: 'Approved', goOnline: 'Start getting jobs',
        hWork: 'Hello, Asif', online: 'You’re online', offline: 'You’re offline', today: 'Today', rating: 'Rating', comm: 'Commission', newJob: 'New job nearby', acceptJob: 'Accept', counterJob: 'Counter',
        accepted: 'Job accepted. You keep every rupee.', countered: 'Counter-offer sent to the hirer.', goOn: 'Go online to receive jobs from nearby households.', wWait: 'Waiting for jobs nearby…'
      },
      ur: {
        hHome: 'کس چیز کی مرمت چاہیے؟', near: 'ماہرین آپ کے قریب آن لائن ہیں', post: 'کام پوسٹ کریں', hPost: 'کام کی تفصیل', job: 'کیا مسئلہ ہے؟', offer: 'آپ کی قیمت', open: 'کھلی قیمت: ماہر قبول کر سکتے ہیں یا اپنی قیمت دے سکتے ہیں۔',
        hOffers: 'آفرز', waiting: 'قریب کے تصدیق شدہ ماہرین تلاش ہو رہے ہیں…', acceptsYours: 'آپ کی قیمت قبول', counter: 'جوابی آفر', accept: 'قبول کریں', km: 'کلومیٹر دور', ver: 'شناختی کارڈ تصدیق شدہ',
        hTrack: 'راستے میں ہے', eta: 'پہنچنے میں', min: 'منٹ', arrived: 'آپ کے دروازے پر پہنچ گیا', done: 'کام مکمل', sos: 'ایمرجنسی', sosMsg: 'ایمرجنسی پیغام میکس پرٹس ٹیم اور آپ کے رابطے کو بھیج دیا گیا۔',
        hRate: 'کام کی ریٹنگ', rateQ: 'کیسا رہا', pay: 'ادائیگی', keeps: 'ماہر کو پوری رقم ملتی ہے۔ میکس پرٹس 0٪ لیتا ہے۔', paid: 'ادائیگی ہو گئی۔ شکریہ!',
        hVerify: 'میکس پرٹ بنیں', s1: 'شناختی کارڈ اسکین کریں', s1d: 'فون خود پڑھ لیتا ہے', s2: 'سیلفی میچ', s2d: 'سیلفی اور کارڈ کی تصویر', s3: 'ایڈمن کی منظوری', s3d: 'ہماری ٹیم پروفائل دیکھتی ہے',
        scan: 'اسکین', take: 'سیلفی لیں', reading: 'پڑھا جا رہا ہے…', matching: 'میچ ہو رہا ہے…', match: 'میچ', pending: 'جانچ جاری ہے…', approved: 'منظور', goOnline: 'کام لینا شروع کریں',
        hWork: 'السلام علیکم، آصف', online: 'آپ آن لائن ہیں', offline: 'آپ آف لائن ہیں', today: 'آج', rating: 'ریٹنگ', comm: 'کمیشن', newJob: 'قریب نیا کام', acceptJob: 'قبول', counterJob: 'جوابی آفر',
        accepted: 'کام قبول ہو گیا۔ پوری رقم آپ کی۔', countered: 'جوابی آفر بھیج دی گئی۔', goOn: 'قریبی گھروں سے کام لینے کے لیے آن لائن ہوں۔', wWait: 'قریب کے کام کا انتظار…'
      }
    };
    var TR = [
      { k: 'plumber', en: 'Plumber', ur: 'پلمبر', job: ['Leaking tap', 'نل لیک ہو رہا ہے'], p: 1500, ic: '<path d="M4 9h7a3 3 0 0 1 3 3v8M4 5v8M11 20h6"/><path d="M18 4v3"/>' },
      { k: 'elec', en: 'Electrician', ur: 'الیکٹریشن', job: ['Fan not working', 'پنکھا نہیں چل رہا'], p: 1200, ic: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>' },
      { k: 'ac', en: 'AC repair', ur: 'اے سی مرمت', job: ['AC not cooling', 'اے سی ٹھنڈا نہیں کر رہا'], p: 2500, ic: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>' },
      { k: 'mason', en: 'Mason', ur: 'مستری', job: ['Crack in the wall', 'دیوار میں دراڑ'], p: 3000, ic: '<path d="M3 6h18v12H3zM3 12h18M9 6v6M15 12v6"/>' },
      { k: 'carp', en: 'Carpenter', ur: 'بڑھئی', job: ['Door won’t close', 'دروازہ بند نہیں ہوتا'], p: 1800, ic: '<path d="m14 4 6 6-3 3-6-6zM11 7l-8 8 3 3 8-8"/>' },
      { k: 'cont', en: 'Contractor', ur: 'ٹھیکیدار', job: ['Room renovation', 'کمرے کی مرمت'], p: 25000, ic: '<path d="M3 17h18M5 17v-3a7 7 0 0 1 14 0v3M10 7.5V5h4v2.5"/>' }
    ];
    var PROS = [{ n: ['Asif', 'آصف'], r: 4.9, km: 1.2, d: 0 }, { n: ['Bilal', 'بلال'], r: 4.8, km: 2.1, d: 300 }, { n: ['Kamran', 'کامران'], r: 4.7, km: 0.8, d: 500 }];
    var STAR = '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>';
    var ic = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
    var rs = function (v) { return 'Rs ' + v.toLocaleString('en-US'); };
    var t = function (k) { return T[S.lang][k]; };
    var L = function (pair) { return S.lang === 'ur' ? pair[1] : pair[0]; };
    var later = function (fn, ms) { timers.push(setTimeout(fn, ms)); };
    var clear = function () { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); };
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function reset() { clear(); S = { lang: S ? S.lang : 'en', role: S ? S.role : 'hirer', scr: S && S.role === 'worker' ? 'verify' : 'home', trade: null, preset: 0, price: 0, offers: 0, pick: null, stars: 0, v: [0, 0, 0], on: false, earn: 0, jobs: 0, job: 0 }; draw(); }
    function go(s) { clear(); S.scr = s; draw(); }

    function draw() {
      ph.setAttribute('dir', S.lang === 'ur' ? 'rtl' : 'ltr');
      ph.setAttribute('lang', S.lang);
      root.querySelectorAll('[data-role]').forEach(function (b) { b.classList.toggle('on', b.dataset.role === S.role); });
      root.querySelectorAll('[data-lang]').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === S.lang); });
      var h = '';
      var tr = S.trade != null ? TR[S.trade] : null;
      if (S.scr === 'home') {
        title.textContent = t('hHome');
        h = '<div class="mx-map"><svg viewBox="0 0 280 120" aria-hidden="true"><path d="M0 40H280M0 86H280M70 0V120M160 0V120M230 0V120" stroke="#fff" stroke-width="6"/><circle cx="140" cy="62" r="9" fill="#2459d6" stroke="#fff" stroke-width="3"/>' +
          [[52, 26], [214, 30], [196, 100], [96, 98], [250, 70]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6.5" fill="#5aa8ff" stroke="#fff" stroke-width="2.5"/>'; }).join('') + '</svg></div>' +
          '<div class="mx-mut">● 5 ' + t('near') + '</div><div class="mx-trades">' +
          TR.map(function (x, i) { return '<button type="button" class="mx-trade" data-trade="' + i + '"><i>' + ic(x.ic) + '</i>' + L([x.en, x.ur]) + '</button>'; }).join('') + '</div>';
      } else if (S.scr === 'post') {
        title.textContent = L([tr.en, tr.ur]) + ' · ' + t('hPost');
        h = '<div class="mx-card"><h4>' + t('job') + '</h4><div class="mx-presets">' +
          [tr.job, ['Urgent, today', 'فوری، آج ہی'], ['Check and quote', 'دیکھ کر قیمت بتائیں']].map(function (p, i) { return '<button type="button" class="mx-pre' + (S.preset === i ? ' on' : '') + '" data-pre="' + i + '">' + L(p) + '</button>'; }).join('') +
          '</div></div><div class="mx-mut">' + t('offer') + '</div><div class="mx-price"><button type="button" class="mx-pm" data-pm="-1" aria-label="Lower the price">−</button><b>' + rs(S.price) + '</b><button type="button" class="mx-pm" data-pm="1" aria-label="Raise the price">+</button></div>' +
          '<div class="mx-mut">' + t('open') + '</div><button type="button" class="mx-go" data-act="post">' + t('post') + '</button>';
      } else if (S.scr === 'offers') {
        title.textContent = t('hOffers') + ' · ' + L([tr.en, tr.ur]);
        h = '<div class="mx-card"><div class="mx-row"><b>' + L(tr.job) + '</b><span class="mx-amt">' + rs(S.price) + '</span></div>' + (S.offers < 3 ? '<span class="mx-wait">' + t('waiting') + '</span>' : '') + '</div>';
        for (var i = 0; i < S.offers; i++) {
          var p = PROS[i], amt = S.price + p.d;
          h += '<div class="mx-card mx-offer"><div class="mx-row"><div class="mx-who"><span class="mx-av">' + p.n[0][0] + '</span><div><h4>' + L(p.n) + ' · ★ ' + p.r + '</h4><span class="mx-mut">' + p.km + ' ' + t('km') + '</span></div></div><span class="mx-amt' + (p.d ? ' up' : '') + '">' + rs(amt) + '</span></div>' +
            '<div class="mx-row"><span class="mx-ver">✓ ' + t('ver') + '</span><span class="mx-mut">' + (p.d ? t('counter') : t('acceptsYours')) + '</span></div><button type="button" class="mx-go sm" data-pick="' + i + '">' + t('accept') + '</button></div>';
        }
      } else if (S.scr === 'track') {
        var pr = PROS[S.pick];
        title.textContent = S.arrived ? t('arrived') : t('hTrack');
        h = '<div class="mx-map"><svg viewBox="0 0 280 170" aria-hidden="true"><path d="M0 50H280M0 120H280M60 0V170M150 0V170M230 0V170" stroke="#fff" stroke-width="7"/><path class="mx-route" d="M40 150 C 60 120, 60 60, 150 50 S 250 90, 230 120" fill="none" stroke="#2459d6" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/>' +
          '<g transform="translate(230 120)"><circle r="12" fill="#2459d6" stroke="#fff" stroke-width="3"/><path d="M-5 1 0-4l5 5M-3.5 0v5h7v-5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>' +
          '<g class="mx-me"><circle r="11" fill="#0c9a6a" stroke="#fff" stroke-width="3"/><text y="4" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">' + pr.n[0][0] + '</text></g></svg><button type="button" class="mx-sos" data-act="sos">' + t('sos') + '</button></div>' +
          '<div class="mx-card"><div class="mx-row"><div class="mx-who"><span class="mx-av">' + pr.n[0][0] + '</span><div><h4>' + L(pr.n) + ' · ★ ' + pr.r + '</h4><span class="mx-ver">✓ ' + t('ver') + '</span></div></div><span class="mx-amt">' + rs(S.price + pr.d) + '</span></div>' +
          '<div class="mx-row"><span class="mx-mut">' + (S.arrived ? t('arrived') : t('eta')) + '</span><b class="mx-eta" style="direction:ltr">' + (S.arrived ? '✓' : '6 ' + t('min')) + '</b></div></div>' +
          '<button type="button" class="mx-go" data-act="done"' + (S.arrived ? '' : ' disabled') + '>' + t('done') + '</button>';
      } else if (S.scr === 'rate') {
        var q = PROS[S.pick];
        title.textContent = t('hRate');
        h = '<div class="mx-card" style="align-items:center;text-align:center;padding:18px"><span class="mx-av" style="width:56px;height:56px;font-size:22px">' + q.n[0][0] + '</span><h4>' + t('rateQ') + ' ' + L(q.n) + '?</h4><div class="mx-stars">' +
          [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="mx-star' + (S.stars >= n ? ' on' : '') + '" data-star="' + n + '" aria-label="' + n + ' stars">' + STAR + '</button>'; }).join('') + '</div></div>' +
          '<div class="mx-card"><div class="mx-row"><span class="mx-mut">' + L(TR[S.trade].job) + '</span><span class="mx-amt">' + rs(S.price + q.d) + '</span></div><span class="mx-mut">' + t('keeps') + '</span></div>' +
          '<button type="button" class="mx-go" data-act="pay"' + (S.stars ? '' : ' disabled') + '>' + t('pay') + ' ' + rs(S.price + q.d) + '</button>';
      } else if (S.scr === 'verify') {
        title.textContent = t('hVerify');
        var row = function (i, name, d, btn, busy, okTxt) {
          var st = S.v[i];
          return '<div class="mx-step' + (st === 2 ? ' ok' : '') + '"><span class="ic">' + (st === 2 ? '✓' : i + 1) + '</span><span class="tx"><b>' + name + '</b><span class="mx-mut">' + (st === 1 ? busy : st === 2 ? okTxt : d) + '</span></span>' +
            (btn && st === 0 && (i === 0 || S.v[i - 1] === 2) ? '<button type="button" class="mx-go sm" data-v="' + i + '">' + btn + '</button>' : '') + '</div>';
        };
        h = row(0, t('s1'), t('s1d'), t('scan'), t('reading'), 'Asif Khan · 33100-•••••••-1') +
          (S.v[0] === 1 ? '<div class="mx-scan">CNIC · Islamic Republic of Pakistan<br>Name: Asif Khan<br>33100-•••••••-1</div>' : '') +
          row(1, t('s2'), t('s2d'), t('take'), t('matching'), t('match') + ' 98%') +
          row(2, t('s3'), t('s3d'), '', t('pending'), t('approved')) +
          '<button type="button" class="mx-go" data-act="online"' + (S.v[2] === 2 ? '' : ' disabled') + '>' + t('goOnline') + '</button>';
      } else if (S.scr === 'work') {
        title.textContent = t('hWork');
        h = '<button type="button" class="mx-toggle' + (S.on ? ' on' : '') + '" data-act="toggle"><span>' + (S.on ? t('online') : t('offline')) + '</span><span class="mx-sw"></span></button>' +
          '<div class="mx-kpis"><div class="mx-kpi"><b>' + rs(S.earn) + '</b><span>' + t('today') + '</span></div><div class="mx-kpi"><b>★ 4.9</b><span>' + t('rating') + '</span></div><div class="mx-kpi"><b>0%</b><span>' + t('comm') + '</span></div></div>';
        if (!S.on) h += '<div class="mx-mut">' + t('goOn') + '</div>';
        else if (S.job) {
          var j = TR[[2, 0, 1][S.jobs % 3]];
          h += '<div class="mx-card mx-offer"><span class="mx-mut">' + t('newJob') + ' · 1.4 ' + t('km') + '</span><div class="mx-row"><h4>' + L(j.job) + '</h4><span class="mx-amt">' + rs(j.p) + '</span></div>' +
            '<div class="mx-row" style="gap:8px"><button type="button" class="mx-go sm alt" data-act="counter" style="flex:1">' + t('counterJob') + ' ' + rs(j.p + 300) + '</button><button type="button" class="mx-go sm" data-act="take" style="flex:1">' + t('acceptJob') + '</button></div></div>';
        } else h += '<span class="mx-wait">' + t('wWait') + '</span>';
      }
      scr.innerHTML = h;
      scr.scrollTop = 0;
      if (S.scr === 'track' && !S.arrived) drive();
    }

    function drive() {
      var path = scr.querySelector('.mx-route'), me = scr.querySelector('.mx-me'), eta = scr.querySelector('.mx-eta');
      var len = path.getTotalLength(), dur = reduce ? 600 : 7000, t0 = performance.now();
      (function step(now) {
        var k = Math.min(1, (now - t0) / dur), pt = path.getPointAtLength(len * k);
        me.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
        eta.textContent = Math.max(1, Math.ceil(6 * (1 - k))) + ' ' + t('min');
        if (k < 1) raf = requestAnimationFrame(step); else { S.arrived = true; draw(); }
      })(t0);
    }

    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
      if (b.dataset.reset != null) { S.scr = S.role === 'worker' ? 'verify' : 'home'; reset(); return; }
      if (b.dataset.role) { S.role = b.dataset.role; S.scr = S.role === 'worker' ? 'verify' : 'home'; reset(); return; }
      if (b.dataset.lang) { S.lang = b.dataset.lang; if (S.scr === 'track' && !S.arrived) { cancelAnimationFrame(raf); } draw(); return; }
      if (b.dataset.trade) { S.trade = +b.dataset.trade; S.price = TR[S.trade].p; S.preset = 0; go('post'); return; }
      if (b.dataset.pre) { S.preset = +b.dataset.pre; draw(); return; }
      if (b.dataset.pm) { var stp = S.price >= 10000 ? 1000 : 100; S.price = Math.max(500, S.price + stp * +b.dataset.pm); draw(); return; }
      if (b.dataset.pick) { S.pick = +b.dataset.pick; S.arrived = false; go('track'); return; }
      if (b.dataset.star) { S.stars = +b.dataset.star; draw(); return; }
      if (b.dataset.v) {
        var i = +b.dataset.v; S.v[i] = 1; draw();
        later(function () {
          S.v[i] = 2;
          if (i === 1) { S.v[2] = 1; later(function () { S.v[2] = 2; draw(); }, reduce ? 200 : 1600); }
          draw();
        }, reduce ? 200 : 1500);
        return;
      }
      var a = b.dataset.act;
      if (a === 'post') { S.offers = 0; go('offers'); [900, 1900, 2900].forEach(function (ms, n) { later(function () { S.offers = n + 1; draw(); }, reduce ? 100 * (n + 1) : ms); }); }
      else if (a === 'sos') xToast(root, t('sosMsg'));
      else if (a === 'done') { S.stars = 0; go('rate'); }
      else if (a === 'pay') { xToast(root, t('paid')); S.trade = null; go('home'); }
      else if (a === 'online') { S.on = true; go('work'); later(function () { S.job = 1; draw(); }, reduce ? 200 : 1400); }
      else if (a === 'toggle') { S.on = !S.on; S.job = 0; clear(); draw(); if (S.on) later(function () { S.job = 1; draw(); }, reduce ? 200 : 1400); }
      else if (a === 'take' || a === 'counter') {
        var jb = TR[[2, 0, 1][S.jobs % 3]];
        if (a === 'take') { S.earn += jb.p; xToast(root, t('accepted')); } else xToast(root, t('countered'));
        S.jobs++; S.job = 0; draw(); later(function () { if (S.on) { S.job = 1; draw(); } }, reduce ? 200 : 2200);
      }
    });
    reset();
  }
};
