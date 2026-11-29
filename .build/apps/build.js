// Builds one landing page per Max app into its own folder (mxp/, mcm/, mhm/, mvm/, mft/, mom/, mam/).
// Each page is self-contained (inline CSS and JS, absolute links to xumax.site) so it works both at
// xumax.site/<app>/ and at <app>.xumax.site when the subdomain points at that folder.
// Content lives in apps.js; each app's working demo lives in demos/<app>.js.
// Run: node .build/apps/build.js   (also run by .build/seo/build.js)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const { site, apps, family } = require('./apps.js');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
// the app icons are the same symbols the homepage uses
const icon = (key) => {
  const m = home.match(new RegExp('<symbol id="pji-' + key + '" viewBox="0 0 48 48"([^>]*)>([\\s\\S]*?)</symbol>'));
  if (!m) throw new Error('no icon for ' + key);
  return '<svg viewBox="0 0 48 48"' + m[1] + ' aria-hidden="true">' + m[2] + '</svg>';
};
const wa = (msg) => 'https://wa.me/' + site.whatsapp + '?text=' + encodeURIComponent(msg);
const mail = (subject, body) => 'mailto:' + site.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
const pageUrl = (k) => site.domain + '/' + k + '/';

const IC = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.7-.3z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  out: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
};

const CSS = `
:root{--ink:#05052a;--navy:#0b0a44;--card:#0d0c4c;--card2:#12105a;--line:rgba(160,150,255,.18);--line2:rgba(160,150,255,.32);--fg:#f5f4ff;--mut:#b9b8e6;--ok:#4fe0a6;--warn:#ffc53d;--bad:#ff6b81;--or:#ff6b45;--ease:cubic-bezier(.22,1,.36,1);--back:cubic-bezier(.34,1.56,.64,1);--r:24px}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;min-height:100vh;background:radial-gradient(1100px 620px at 85% -8%,color-mix(in srgb,var(--pjc) 26%,transparent),transparent 62%),radial-gradient(900px 560px at -12% 18%,rgba(99,64,255,.28),transparent 62%),var(--ink);background-repeat:no-repeat;color:var(--fg);font:600 16.5px/1.6 Nunito,ui-rounded,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
h1,h2,h3,.fd{font-family:Fredoka,Nunito,sans-serif;font-weight:600;line-height:1.15;margin:0;letter-spacing:-.01em}
p{margin:0}
a{color:inherit}
button{font:inherit;color:inherit}
:focus-visible{outline:3px solid var(--pjc);outline-offset:3px;border-radius:8px}
.wrap{width:min(1180px,100% - 40px);margin-inline:auto}
/* header */
.hd{position:sticky;top:0;z-index:20;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);background:rgba(5,5,42,.72);border-bottom:1px solid var(--line)}
.hd .wrap{display:flex;align-items:center;gap:18px;height:68px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;font-family:Fredoka,sans-serif;font-weight:600;font-size:19px;white-space:nowrap}
.brand img{width:34px;height:34px;border-radius:10px}
.brand b{font-weight:600;color:var(--or)}
.brand span{color:var(--mut);font-weight:500}
.hd nav{display:flex;gap:4px;margin-left:auto}
.hd nav a{text-decoration:none;font-weight:800;font-size:14.5px;color:var(--mut);padding:8px 12px;border-radius:10px;transition:color .2s,background .2s}
.hd nav a:hover{color:var(--fg);background:rgba(160,150,255,.1)}
.hd .btn{padding:10px 16px;font-size:14.5px}
/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:14px 22px;border-radius:16px;font-weight:900;font-size:16px;text-decoration:none;border:0;cursor:pointer;transition:transform .3s var(--back),box-shadow .3s,background .3s;white-space:nowrap}
.btn svg{width:20px;height:20px;flex:none}
.btn:hover{transform:translateY(-2px)}
.btn:active{transform:translateY(1px) scale(.98)}
.btn-wa{background:linear-gradient(145deg,#2bd977,#0f9a49);color:#fff;box-shadow:0 14px 30px -14px #1fc265}
.btn-app{background:linear-gradient(145deg,var(--pjc),var(--pjd));color:var(--on);box-shadow:0 14px 30px -14px var(--pjc)}
.btn-gh{background:rgba(160,150,255,.08);border:1.5px solid var(--line2);color:var(--fg)}
.btns{display:flex;flex-wrap:wrap;gap:12px}
/* hero */
.hero{padding:64px 0 40px}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:48px;align-items:center}
.app-id{display:flex;align-items:center;gap:16px;margin-bottom:22px}
.tile{width:78px;height:78px;flex:none;border-radius:24px;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,var(--pjc),var(--pjd));box-shadow:0 18px 40px -16px var(--pjc),inset 0 2px 0 rgba(255,255,255,.35)}
.tile svg{width:44px;height:44px}
.meta{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.tag{font-weight:900;font-size:14px;padding:3px 10px;border-radius:10px;border:1.5px solid color-mix(in srgb,var(--pjc) 55%,transparent);color:var(--pjc)}
.st{font-size:12px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;padding:4px 10px;border-radius:999px;background:rgba(160,150,255,.14);color:var(--mut)}
.st.live{background:rgba(79,224,166,.16);color:var(--ok)}
.st.flag{background:linear-gradient(145deg,var(--pjc),var(--pjd));color:var(--on)}
.sector{font-weight:800;color:var(--mut);font-size:14.5px}
.app-name{font-family:Fredoka,sans-serif;font-weight:600;font-size:22px}
.hero h1{font-size:clamp(36px,5.2vw,60px);margin-bottom:18px}
.hero h1 em{font-style:normal;background:linear-gradient(120deg,var(--pjc),color-mix(in srgb,var(--pjc) 45%,#fff));-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{font-size:clamp(17px,1.6vw,19.5px);color:var(--mut);max-width:560px;margin-bottom:28px}
.note{margin-top:16px;font-size:14px;color:var(--mut);font-weight:700}
/* sections */
section{padding:56px 0}
.sh{max-width:720px;margin-bottom:32px}
.kick{display:inline-block;font-weight:900;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--pjc);margin-bottom:10px}
.sh h2{font-size:clamp(28px,3.4vw,42px);margin-bottom:12px}
.sh p{color:var(--mut);font-size:17.5px}
.card{background:linear-gradient(180deg,var(--card2),var(--card));border:1.5px solid var(--line);border-radius:var(--r);padding:26px}
.grid{display:grid;gap:18px}
.g2{grid-template-columns:repeat(2,minmax(0,1fr))}
.g3{grid-template-columns:repeat(3,minmax(0,1fr))}
.g4{grid-template-columns:repeat(4,minmax(0,1fr))}
.step{position:relative}
.step .n{width:42px;height:42px;border-radius:14px;display:grid;place-items:center;font-family:Fredoka,sans-serif;font-weight:600;font-size:20px;color:var(--on);background:linear-gradient(145deg,var(--pjc),var(--pjd));margin-bottom:16px;box-shadow:0 10px 22px -12px var(--pjc)}
.step h3,.feat h3{font-size:20px;margin-bottom:8px}
.step p,.feat p{color:var(--mut);font-size:15.5px}
.feat .dot{width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:color-mix(in srgb,var(--pjc) 16%,transparent);color:var(--pjc);margin-bottom:14px}
.feat .dot svg{width:22px;height:22px}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chip{padding:10px 16px;border-radius:14px;background:color-mix(in srgb,var(--pjc) 12%,transparent);border:1px solid color-mix(in srgb,var(--pjc) 30%,transparent);font-weight:800;color:color-mix(in srgb,var(--pjc) 55%,#fff)}
/* demo frame */
.demo{position:relative;border-radius:28px;background:linear-gradient(180deg,rgba(18,16,90,.92),rgba(9,8,56,.92));border:1.5px solid var(--line2);box-shadow:0 40px 90px -40px color-mix(in srgb,var(--pjc) 70%,transparent),inset 0 1px 0 rgba(255,255,255,.06);padding:18px}
.demo-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;font-size:13px;font-weight:900;color:var(--mut)}
.demo-bar .live{display:flex;align-items:center;gap:8px;text-transform:uppercase;letter-spacing:.07em}
.demo-bar .live::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 0 rgba(79,224,166,.7);animation:ping 1.8s var(--ease) infinite}
@keyframes ping{to{box-shadow:0 0 0 10px rgba(79,224,166,0)}}
.reset{border:1px solid var(--line2);background:transparent;border-radius:999px;padding:5px 12px;font-weight:900;font-size:12.5px;color:var(--mut);cursor:pointer}
.reset:hover{color:var(--fg)}
.x-btn{border:0;border-radius:13px;padding:11px 16px;font-weight:900;font-size:14.5px;cursor:pointer;background:linear-gradient(145deg,var(--pjc),var(--pjd));color:var(--on);box-shadow:0 10px 22px -12px var(--pjc);transition:transform .25s var(--back),opacity .2s}
.x-btn:hover{transform:translateY(-1px)}
.x-btn:disabled{opacity:.45;cursor:default;transform:none}
.x-btn.soft{background:rgba(160,150,255,.14);color:var(--fg);box-shadow:none}
.x-chip{border:1px solid var(--line2);border-radius:999px;padding:6px 12px;font-weight:900;font-size:13px;background:transparent;color:var(--mut);cursor:pointer;transition:background .2s,color .2s}
.x-chip.on{background:linear-gradient(145deg,var(--pjc),var(--pjd));border-color:transparent;color:var(--on)}
.x-head{display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:800;font-size:13.5px;color:var(--mut);margin-bottom:10px}
.x-head b{font-family:Fredoka,sans-serif;font-weight:600;font-size:15px;color:var(--fg)}
.x-toast{position:absolute;left:50%;bottom:18px;translate:-50% 12px;opacity:0;pointer-events:none;background:#fff;color:#0b0a44;font-weight:900;font-size:14px;padding:10px 16px;border-radius:14px;box-shadow:0 18px 40px -16px rgba(0,0,0,.6);transition:opacity .3s,translate .4s var(--back);max-width:calc(100% - 36px);text-align:center;z-index:5}
.x-toast.on{opacity:1;translate:-50% 0}
/* faq */
.faq{display:grid;gap:12px;max-width:860px}
.faq details{background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:4px 20px}
.faq summary{cursor:pointer;list-style:none;font-weight:900;font-size:17px;padding:14px 0;display:flex;justify-content:space-between;gap:14px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-family:Fredoka,sans-serif;font-size:24px;line-height:1;color:var(--pjc);transition:rotate .3s var(--ease)}
.faq details[open] summary::after{rotate:45deg}
.faq details p{color:var(--mut);padding:0 0 16px}
/* final call */
.cta{position:relative;overflow:hidden;border-radius:32px;padding:48px;background:radial-gradient(600px 300px at 90% 0%,color-mix(in srgb,var(--pjc) 40%,transparent),transparent 70%),linear-gradient(160deg,#17147a,#0b0a44);border:1.5px solid color-mix(in srgb,var(--pjc) 40%,transparent);display:grid;grid-template-columns:minmax(0,1.3fr) auto;gap:30px;align-items:center}
.cta h2{font-size:clamp(28px,3.4vw,40px);margin-bottom:10px}
.cta p{color:var(--mut);font-size:17px}
.cta .btns{flex-direction:column}
.contact-line{margin-top:14px;font-size:14.5px;color:var(--mut);font-weight:700}
.contact-line a{color:var(--fg)}
/* family */
.fam{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.fam a{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;background:var(--card);border:1.5px solid var(--line);text-decoration:none;transition:border-color .25s,transform .3s var(--back)}
.fam a:hover{border-color:var(--c);transform:translateY(-3px)}
.fam i{width:40px;height:40px;flex:none;border-radius:13px;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,var(--c),var(--d))}
.fam i svg{width:24px;height:24px}
.fam a>span{min-width:0}
.fam b{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:16px}
.fam small{display:block;color:var(--mut);font-weight:700;font-size:12.5px;line-height:1.3;overflow-wrap:anywhere}
footer{padding:34px 0 46px;border-top:1px solid var(--line);margin-top:40px;color:var(--mut);font-size:14px;font-weight:700}
footer .wrap{display:flex;flex-wrap:wrap;gap:12px 24px;justify-content:space-between}
footer a{color:var(--fg);text-decoration:none}
/* sticky phone call bar */
.mbar{display:none}
/* reveal */
.js .rv{opacity:0;translate:0 26px;transition:opacity .8s var(--ease),translate .8s var(--ease)}
.js .rv.in{opacity:1;translate:0 0}
@media (max-width:980px){
  .hero .wrap{grid-template-columns:minmax(0,1fr);gap:36px}
  .g3,.g4{grid-template-columns:repeat(2,minmax(0,1fr))}
  .fam{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cta{grid-template-columns:minmax(0,1fr);padding:34px}
  .cta .btns{flex-direction:row}
  .hd nav{display:none}
  .hd .btn{margin-left:auto}
}
@media (max-width:640px){
  .wrap{width:min(1180px,100% - 32px)}
  .hero{padding:36px 0 24px}
  section{padding:40px 0}
  .g2,.g3,.g4{grid-template-columns:minmax(0,1fr)}
  .card{padding:22px}
  .cta{padding:26px;border-radius:26px}
  .btns .btn{flex:1 1 100%}
  .hd .btn span{display:none}
  .hd .btn{padding:10px 12px}
  .brand span{display:none}
  .demo{padding:14px;border-radius:24px}
  .mbar{display:flex;position:fixed;left:12px;right:12px;bottom:12px;z-index:30;gap:10px;padding:8px;border-radius:20px;background:rgba(11,10,68,.9);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid var(--line2);box-shadow:0 20px 40px -18px #000;transition:translate .4s var(--ease)}
  .mbar .btn{flex:1;padding:12px 10px;font-size:15px}
  .mbar.away{translate:0 140%}
  body{padding-bottom:84px}
}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.js .rv{opacity:1;translate:none}html{scroll-behavior:auto}}
`;

const SHARED_JS = function () {
  document.documentElement.classList.add('js');
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  document.querySelectorAll('.rv').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });
  // hide the phone contact bar while the big call to action is on screen
  var bar = document.querySelector('.mbar'), cta = document.querySelector('.cta');
  if (bar && cta && io) new IntersectionObserver(function (es) { bar.classList.toggle('away', es[0].isIntersecting); }).observe(cta);
  // small helper every demo uses for its toast
  window.xToast = function (root, msg) {
    var t = root.querySelector('.x-toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('on'); }, 2600);
  };
};

const FEAT_IC = {
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', shield: '<path d="M12 3 4.5 6v5.5c0 4.7 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.8 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/>',
  map: '<path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="9" r="2.6"/><path d="M16.5 14.5A5 5 0 0 1 22 19.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.4 2"/>', card: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19M6.5 15h4"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M10.5 18.5h3"/>', star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>', link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.6 5.6 3.6 9s-1 6.4-3.6 9c-2.6-2.6-3.6-5.6-3.6-9s1-6.4 3.6-9z"/>',
  bed: '<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.8"/>', truck: '<path d="M2.5 16V6.5h11V16M13.5 9.5h4l3 3.5V16"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  tree: '<circle cx="12" cy="5" r="2.4"/><circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M12 7.5V12M6 15.5V12h12v3.5"/>', cash: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>'
};
const fi = (k) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (FEAT_IC[k] || FEAT_IC.bolt) + '</svg>';

function render(a) {
  const demo = require('./demos/' + a.key + '.js');
  const waMain = wa(a.waMsg), mailMain = mail(a.mailSubject, a.waMsg);
  const others = family.filter((f) => f.key !== a.key);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'SoftwareApplication', name: a.name, alternateName: a.code, applicationCategory: a.category, operatingSystem: a.os, description: a.desc, url: pageUrl(a.key), publisher: { '@type': 'Organization', name: site.org, url: site.domain + '/' } },
      { '@type': 'FAQPage', mainEntity: a.faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })) }
    ]
  };
  const sec = (id, kick, title, sub, inner, cls) => `<section id="${id}"${cls ? ' class="' + cls + '"' : ''}><div class="wrap"><div class="sh rv"><span class="kick">${kick}</span><h2>${title}</h2>${sub ? '<p>' + sub + '</p>' : ''}</div>${inner}</div></section>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(a.title)}</title>
<meta name="description" content="${esc(a.desc)}">
<link rel="canonical" href="${pageUrl(a.key)}">
<meta name="theme-color" content="#05052a">
<link rel="icon" href="${site.domain}/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${site.domain}/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.org)}">
<meta property="og:title" content="${esc(a.title)}">
<meta property="og:description" content="${esc(a.desc)}">
<meta property="og:url" content="${pageUrl(a.key)}">
<meta property="og:image" content="${site.domain}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Nunito:wght@600;700;800;900&display=swap">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>:root{--pjc:${a.c};--pjd:${a.d};--on:${a.on}}${CSS}${demo.css}${a.css || ''}</style>
</head>
<body>
<header class="hd"><div class="wrap">
  <a class="brand" href="${site.domain}/" aria-label="xuMax interActive home"><img src="${site.domain}/favicon.svg" alt="" width="34" height="34"><b>xuMax</b><span>interActive</span></a>
  <nav aria-label="Page"><a href="#demo">Demo</a><a href="#how">How it works</a><a href="#features">Features</a>${(a.nav || []).map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}<a href="#faq">FAQ</a></nav>
  <a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}<span>WhatsApp us</span></a>
</div></header>
<main>
<section class="hero"><div class="wrap">
  <div class="rv">
    <div class="app-id"><span class="tile">${icon(a.key)}</span><div><div class="app-name">${esc(a.name)}</div><div class="meta"><span class="tag">${a.code}</span><span class="sector">${esc(a.sector)}</span>${(a.badges || []).map(([cls, t]) => `<span class="st ${cls}">${t}</span>`).join('')}</div></div></div>
    <h1>${a.h1}</h1>
    <p class="lead">${a.lead}</p>
    <div class="btns"><a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}${a.ctaWa || 'WhatsApp us'}</a><a class="btn btn-app" href="${mailMain}">${IC.mail}${a.ctaMail || 'Email us'}</a><a class="btn btn-gh" href="#demo">${IC.play}Try the demo</a></div>
    <p class="note">${a.note}</p>
  </div>
  <div class="demo rv" id="demo" aria-label="Interactive demo of ${esc(a.name)}">
    <div class="demo-bar"><span class="live">Live demo · try it</span><button type="button" class="reset" data-reset>Start again</button></div>
    ${demo.html}
    <div class="x-toast" role="status" aria-live="polite"></div>
  </div>
</div></section>
${a.before || ''}
${sec('how', 'How it works', a.howTitle, a.howSub, `<div class="grid g${a.steps.length === 3 ? 3 : 4}">${a.steps.map(([t, p], i) => `<div class="card step rv" style="transition-delay:${i * 70}ms"><span class="n">${i + 1}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>`)}
${sec('features', 'Features', a.featTitle, a.featSub, `<div class="grid g3">${a.features.map(([ic, t, p], i) => `<div class="card feat rv" style="transition-delay:${(i % 3) * 70}ms"><span class="dot">${fi(ic)}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>`)}
${a.after || ''}
${sec('who', 'Made for', a.whoTitle, '', `<div class="chips rv">${a.who.map((w) => `<span class="chip">${w}</span>`).join('')}</div>`)}
${sec('faq', 'Questions', 'Good to know', '', `<div class="faq rv">${a.faq.map(([q, ans]) => `<details><summary>${q}</summary><p>${ans}</p></details>`).join('')}</div>`)}
<section id="talk"><div class="wrap"><div class="cta rv">
  <div><h2>${a.ctaTitle}</h2><p>${a.ctaText}</p><p class="contact-line">WhatsApp <a href="${waMain}" target="_blank" rel="noopener">${site.phone}</a> · Email <a href="${mailMain}">${site.email}</a></p></div>
  <div class="btns"><a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}${a.ctaWa || 'WhatsApp us'}</a><a class="btn btn-app" href="${mailMain}">${IC.mail}${a.ctaMail || 'Email us'}</a></div>
</div></div></section>
<section id="family"><div class="wrap"><div class="sh rv"><span class="kick">The Max family</span><h2>More apps from xuMax</h2><p>Each one is built around how a business already works, and they can share data with each other.</p></div>
<div class="fam rv">${others.map((f) => `<a href="${f.url}" style="--c:${f.c};--d:${f.d}"${/^https:\/\/(mwm|myt)\./.test(f.url) ? ' target="_blank" rel="noopener"' : ''}><i>${icon(f.key)}</i><span><b>${f.code}</b><small>${f.name}</small></span></a>`).join('')}</div></div></section>
</main>
<footer><div class="wrap"><span>${a.name} is a product of <a href="${site.domain}/">xuMax interActive</a>.</span><span><a href="${waMain}" target="_blank" rel="noopener">WhatsApp ${site.phone}</a> · <a href="${mailMain}">${site.email}</a></span></div></footer>
<div class="mbar"><a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}WhatsApp</a><a class="btn btn-app" href="${mailMain}">${IC.mail}Email</a></div>
<script>(${SHARED_JS.toString()})();
(${demo.js.toString()})(document.getElementById('demo'));</script>
</body>
</html>
`;
}

let n = 0;
for (const a of apps) {
  const dir = path.join(ROOT, a.key);
  fs.mkdirSync(dir, { recursive: true });
  const out = render(a);
  const file = path.join(dir, 'index.html');
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== out) fs.writeFileSync(file, out);
  n++;
}
module.exports = { built: n, appPages: apps.map((a) => ({ key: a.key, name: a.name, code: a.code, desc: a.desc })) };
if (require.main === module) console.log('built', n, 'app pages');
