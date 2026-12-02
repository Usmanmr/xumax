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
// the MaxBot logo (same drawing as favicon.svg), split into parts the CSS can animate
const MB = (defs) => '<svg class="mb" viewBox="0 0 60 60" aria-hidden="true">' + (defs ? '<defs><linearGradient id="mbg-t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#241c9e"/><stop offset=".55" stop-color="#110e5c"/><stop offset="1" stop-color="#07062e"/></linearGradient><linearGradient id="mbg-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a6dff"/><stop offset=".55" stop-color="#4a3ee6"/><stop offset="1" stop-color="#2a2296"/></linearGradient><linearGradient id="mbg-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14105e"/><stop offset="1" stop-color="#05052a"/></linearGradient><radialGradient id="mbg-e" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#ffe2d4"/><stop offset=".5" stop-color="#ff7a4f"/><stop offset="1" stop-color="#d2401c"/></radialGradient></defs>' : '') +
  '<rect width="60" height="60" rx="16" fill="url(#mbg-t)"/>' +
  '<g class="mb-head"><rect x="29" y="6" width="2" height="8" rx="1" fill="#c9c7e8"/><g class="mb-ant"><path d="M27.2 2.8l5.6 5.6M32.8 2.8l-5.6 5.6" stroke="#26245a" stroke-width="3.6" stroke-linecap="round"/><path d="M27.2 2.8l5.6 5.6M32.8 2.8l-5.6 5.6" stroke="#ff8a5c" stroke-width="2.2" stroke-linecap="round"/></g>' +
  '<rect x="6.5" y="23" width="6.5" height="13" rx="3.25" fill="#f9b8de"/><rect x="47" y="23" width="6.5" height="13" rx="3.25" fill="#f9b8de"/><rect x="11" y="12.5" width="38" height="30" rx="13" fill="url(#mbg-s)" stroke="#ff9a78" stroke-width="1.8"/><rect x="15.5" y="17.5" width="29" height="19" rx="8" fill="url(#mbg-v)"/>' +
  '<g class="mb-eyes"><circle cx="24" cy="26.5" r="3.6" fill="url(#mbg-e)"/><circle cx="36" cy="26.5" r="3.6" fill="url(#mbg-e)"/><circle cx="23" cy="25.4" r="1" fill="#fff"/><circle cx="35" cy="25.4" r="1" fill="#fff"/></g><path d="M26.5 32q3.5 2.6 7 0" fill="none" stroke="#f9b8de" stroke-width="1.6" stroke-linecap="round"/></g>' +
  '<rect x="17" y="45" width="26" height="20" rx="8" fill="url(#mbg-s)" stroke="#ff9a78" stroke-width="1.6"/><rect x="21.5" y="49" width="17" height="7" rx="2.5" fill="#0a0848"/><circle cx="25" cy="52.5" r="1.6" fill="#ff6b45"/><circle cx="30" cy="52.5" r="1.6" fill="#f9b8de"/><circle cx="35" cy="52.5" r="1.6" fill="#4fe0a6"/></svg>';
// screenshots of each demo (written by capture.js); pages get a gallery only when their images exist
const SHOTS_FILE = path.join(__dirname, 'shots.json');
const SHOTS = fs.existsSync(SHOTS_FILE) ? JSON.parse(fs.readFileSync(SHOTS_FILE, 'utf8')) : {};
const wa = (msg) => 'https://wa.me/' + site.whatsapp + '?text=' + encodeURIComponent(msg);
const mail = (subject, body) => 'mailto:' + site.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
// a page normally lives at xumax.site/<key>/; an app that is live on its own subdomain (a.url) keeps its
// landing page there instead, and that folder's index.html frames the live app (see frame() below)
const pageUrl = (a) => a.url || site.domain + '/' + a.key + '/';

const IC = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.7-.3z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  out: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
};

const CSS = `
:root{color-scheme:dark;--ink:#05052a;--navy:#0b0a44;--card:#0d0c4c;--card2:#12105a;--line:rgba(160,150,255,.18);--line2:rgba(160,150,255,.32);--fg:#f5f4ff;--mut:#b9b8e6;--ok:#4fe0a6;--warn:#ffc53d;--bad:#ff6b81;--or:#ff6b45;--ease:cubic-bezier(.22,1,.36,1);--back:cubic-bezier(.34,1.56,.64,1);--r:24px;
  --pjt:var(--pjtd,var(--pjc));--chipc:color-mix(in srgb,var(--pjc) 55%,#fff);--em2:color-mix(in srgb,var(--pjc) 45%,#fff);--num2:#bfe0ff;--glow2:rgba(99,64,255,.28);--hdbg:rgba(5,5,42,.72);--demo1:rgba(18,16,90,.92);--demo2:rgba(9,8,56,.92);--cta1:#17147a;--cta2:#0b0a44;--mbarbg:rgba(11,10,68,.9);--toastbg:#fff;--toastfg:#0b0a44;--bubble:rgba(255,255,255,.1);--navbg:#0b0a44;--shot:#0d0c4c}
:root[data-theme="light"]{color-scheme:light;--ink:#f6f5ff;--navy:#ffffff;--card:#ffffff;--card2:#fbfaff;--line:rgba(60,50,160,.13);--line2:rgba(60,50,160,.26);--fg:#14123d;--mut:#55547f;--ok:#0c9a6a;--warn:#b87400;--bad:#d63a41;
  --pjt:var(--pjtl,color-mix(in srgb,var(--pjc) 62%,#000));--chipc:color-mix(in srgb,var(--pjc) 58%,#000);--em2:color-mix(in srgb,var(--pjc) 55%,#000);--num2:var(--pjd);--glow2:rgba(99,64,255,.12);--hdbg:rgba(246,245,255,.82);--demo1:#ffffff;--demo2:#f4f3ff;--cta1:#efedff;--cta2:#fbfaff;--mbarbg:rgba(255,255,255,.92);--toastbg:#14123d;--toastfg:#fff;--bubble:#ecebfa;--navbg:#ffffff;--shot:#f1f0fb}
@media (prefers-color-scheme:light){:root:not([data-theme="dark"]){color-scheme:light;--ink:#f6f5ff;--navy:#ffffff;--card:#ffffff;--card2:#fbfaff;--line:rgba(60,50,160,.13);--line2:rgba(60,50,160,.26);--fg:#14123d;--mut:#55547f;--ok:#0c9a6a;--warn:#b87400;--bad:#d63a41;
  --pjt:var(--pjtl,color-mix(in srgb,var(--pjc) 62%,#000));--chipc:color-mix(in srgb,var(--pjc) 58%,#000);--em2:color-mix(in srgb,var(--pjc) 55%,#000);--num2:var(--pjd);--glow2:rgba(99,64,255,.12);--hdbg:rgba(246,245,255,.82);--demo1:#ffffff;--demo2:#f4f3ff;--cta1:#efedff;--cta2:#fbfaff;--mbarbg:rgba(255,255,255,.92);--toastbg:#14123d;--toastfg:#fff;--bubble:#ecebfa;--navbg:#ffffff;--shot:#f1f0fb}}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;min-height:100vh;background:radial-gradient(1100px 620px at 85% -8%,color-mix(in srgb,var(--pjc) 26%,transparent),transparent 62%),radial-gradient(900px 560px at -12% 18%,var(--glow2),transparent 62%),var(--ink);background-repeat:no-repeat;color:var(--fg);font:600 16.5px/1.6 Nunito,ui-rounded,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
h1,h2,h3,.fd{font-family:Fredoka,Nunito,sans-serif;font-weight:600;line-height:1.15;margin:0;letter-spacing:-.01em}
p{margin:0}
a{color:inherit}
button{font:inherit;color:inherit}
:focus-visible{outline:3px solid var(--pjc);outline-offset:3px;border-radius:8px}
.wrap{width:min(1180px,100% - 40px);margin-inline:auto}
/* header */
.hd{position:sticky;top:0;z-index:20;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);background:var(--hdbg);border-bottom:1px solid var(--line)}
.hd .wrap{display:flex;align-items:center;gap:18px;height:68px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;font-family:Fredoka,sans-serif;font-weight:600;font-size:19px;white-space:nowrap}
.brand img{width:34px;height:34px;border-radius:10px}
/* MaxBot logo = app switcher */
.mb-btn{position:relative;flex:none;width:44px;height:44px;margin-right:-6px;border:0;padding:0;background:none;cursor:pointer;border-radius:14px}
.mb-btn svg.mb{width:44px;height:44px;display:block;overflow:visible;filter:drop-shadow(0 6px 14px rgba(99,64,255,.45))}
.mb-btn .mb-head{transform-box:fill-box;transform-origin:50% 90%;animation:mbLook 5s var(--ease) infinite}
.mb-btn .mb-eyes{transform-box:fill-box;transform-origin:center;animation:mbBlink 5s infinite}
.mb-btn .mb-ant{transform-box:fill-box;transform-origin:center;animation:mbAnt 5s var(--ease) infinite}
@keyframes mbLook{0%,58%,100%{rotate:0deg}64%{rotate:-9deg}72%{rotate:7deg}80%{rotate:0deg}}
@keyframes mbBlink{0%,44%,50%,100%{scale:1 1}47%{scale:1 .1}}
@keyframes mbAnt{0%,58%,82%,100%{rotate:0deg}70%{rotate:180deg}}
.mb-badge{position:absolute;right:-5px;bottom:-4px;width:20px;height:20px;border-radius:7px;display:grid;place-items:center;background:linear-gradient(145deg,var(--pjc),var(--pjd));color:var(--on);box-shadow:0 0 0 2px var(--ink);transition:scale .3s var(--back)}
.mb-badge svg{width:12px;height:12px}
.mb-badge::after{content:"";position:absolute;inset:-2px;border-radius:9px;border:2px solid var(--pjc);opacity:0;animation:mbPing 2.6s var(--ease) infinite}
@keyframes mbPing{0%{opacity:.9;scale:1}70%,100%{opacity:0;scale:1.7}}
.mb-btn:hover .mb-badge,.mb-btn[aria-expanded="true"] .mb-badge{scale:1.15}
.mb-btn[aria-expanded="true"] .mb-head{animation:none;rotate:-8deg}
.brand-t{display:flex;align-items:center;gap:6px;text-decoration:none;font-family:Fredoka,sans-serif;font-weight:600;font-size:19px;white-space:nowrap}
.brand-t b{font-weight:600;color:var(--or)}
.brand-t span{color:var(--mut);font-weight:500}
.theme{flex:none;width:42px;height:42px;border-radius:13px;border:1.5px solid var(--line2);background:transparent;color:var(--fg);display:grid;place-items:center;cursor:pointer}
.theme svg{width:20px;height:20px}
.theme .i-sun{display:none}
:root[data-theme="light"] .theme .i-sun{display:block}
:root[data-theme="light"] .theme .i-moon{display:none}
@media (prefers-color-scheme:light){:root:not([data-theme="dark"]) .theme .i-sun{display:block}:root:not([data-theme="dark"]) .theme .i-moon{display:none}}
.appnav{position:fixed;z-index:60;top:0;left:0;bottom:0;width:min(330px,86vw);background:var(--navbg);border-right:1.5px solid var(--line2);box-shadow:30px 0 80px -30px rgba(0,0,0,.6);padding:18px 14px 20px;display:flex;flex-direction:column;gap:6px;overflow-y:auto;translate:-105% 0;visibility:hidden;transition:translate .45s var(--ease),visibility 0s linear .45s}
.appnav.open{translate:0 0;visibility:visible;transition:translate .45s var(--ease),visibility 0s}
.appnav-h{display:flex;align-items:center;gap:10px;padding:4px 8px 14px;border-bottom:1px solid var(--line);margin-bottom:6px}
.appnav-h b{font-family:Fredoka,sans-serif;font-weight:600;font-size:19px}
.appnav-h small{display:block;font-size:12.5px;font-weight:800;color:var(--mut)}
.appnav-x{margin-left:auto;width:36px;height:36px;border-radius:11px;border:1.5px solid var(--line2);background:transparent;color:var(--fg);font-size:20px;line-height:1;cursor:pointer}
.appnav a{display:flex;align-items:center;gap:12px;padding:9px 10px;border-radius:16px;text-decoration:none;transition:background .2s,translate .3s var(--back)}
.appnav a:hover,.appnav a:focus-visible{background:color-mix(in srgb,var(--c) 14%,transparent);translate:4px 0}
.appnav a[aria-current="page"]{background:color-mix(in srgb,var(--c) 18%,transparent);box-shadow:inset 3px 0 0 var(--c)}
.appnav i{width:38px;height:38px;flex:none;border-radius:12px;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,var(--c),var(--d))}
.appnav i svg{width:22px;height:22px}
.appnav a b{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:16px}
.appnav a small{display:block;font-size:12.5px;font-weight:700;color:var(--mut);line-height:1.3}
.appnav .ext{margin-left:auto;width:14px;height:14px;color:var(--mut)}
.appnav-f{margin-top:auto;padding-top:12px;border-top:1px solid var(--line)}
.appnav-f a{font-weight:900}
.appnav .appnav-anim{animation:navIn .5s var(--back) both}
@keyframes navIn{from{opacity:0;translate:-16px 0}}
.scrim{position:fixed;inset:0;z-index:55;background:rgba(5,5,30,.45);opacity:0;pointer-events:none;transition:opacity .35s}
.scrim.on{opacity:1;pointer-events:auto}
/* screens gallery */
.shots{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:18px;align-items:start}
.shot{margin:0;border:0;padding:0;background:none;text-align:left;cursor:zoom-in;color:inherit;font:inherit}
.shot .im{display:block;border-radius:22px;overflow:hidden;background:var(--shot);border:1.5px solid var(--line);box-shadow:0 30px 60px -36px color-mix(in srgb,var(--pjc) 60%,transparent);transition:translate .35s var(--back),box-shadow .35s}
.shot:hover .im{translate:0 -4px;box-shadow:0 36px 70px -34px color-mix(in srgb,var(--pjc) 80%,transparent)}
.shot img{display:block;width:100%;height:auto}
.shot .lt{display:none}
:root[data-theme="light"] .shot .dk{display:none}
:root[data-theme="light"] .shot .lt{display:block}
@media (prefers-color-scheme:light){:root:not([data-theme="dark"]) .shot .dk{display:none}:root:not([data-theme="dark"]) .shot .lt{display:block}}
.see{margin-top:10px;font-weight:800;font-size:15px}.see a{color:var(--pjt)}
.shot figcaption{margin-top:12px;font-weight:800;font-size:15px}
.shot figcaption small{display:block;color:var(--mut);font-weight:700;font-size:13.5px}
.lb{border:0;padding:0;background:transparent;max-width:min(980px,94vw);max-height:92vh}
.lb::backdrop{background:rgba(5,5,30,.8)}
.lb img{display:block;max-width:100%;max-height:86vh;border-radius:20px}
.lb p{color:#fff;font-weight:800;text-align:center;margin-top:10px}
.cta-bot{position:absolute;right:28px;bottom:-6px;width:150px;pointer-events:none;filter:drop-shadow(0 20px 30px rgba(0,0,0,.35));animation:botBob 4s ease-in-out infinite}
@keyframes botBob{50%{translate:0 -10px}}
.cta.has-bot{padding-right:210px}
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
.tag{font-weight:900;font-size:14px;padding:3px 10px;border-radius:10px;border:1.5px solid color-mix(in srgb,var(--pjc) 55%,transparent);color:var(--pjt)}
.st{font-size:12px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;padding:4px 10px;border-radius:999px;background:rgba(160,150,255,.14);color:var(--mut)}
.st.live{background:rgba(79,224,166,.16);color:var(--ok)}
.st.flag{background:linear-gradient(145deg,var(--pjc),var(--pjd));color:var(--on)}
.sector{font-weight:800;color:var(--mut);font-size:14.5px}
.app-name{font-family:Fredoka,sans-serif;font-weight:600;font-size:22px}
.hero h1{font-size:clamp(36px,5.2vw,60px);margin-bottom:18px}
.hero h1 em{font-style:normal;background:linear-gradient(120deg,var(--pjt),var(--em2));-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{font-size:clamp(17px,1.6vw,19.5px);color:var(--mut);max-width:560px;margin-bottom:28px}
.note{margin-top:16px;font-size:14px;color:var(--mut);font-weight:700}
/* sections */
section{padding:56px 0}
.sh{max-width:720px;margin-bottom:32px}
.kick{display:inline-block;font-weight:900;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--pjt);margin-bottom:10px}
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
.feat .dot{width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:color-mix(in srgb,var(--pjc) 16%,transparent);color:var(--pjt);margin-bottom:14px}
.feat .dot svg{width:22px;height:22px}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chip{padding:10px 16px;border-radius:14px;background:color-mix(in srgb,var(--pjc) 12%,transparent);border:1px solid color-mix(in srgb,var(--pjc) 30%,transparent);font-weight:800;color:var(--chipc)}
/* demo frame */
.demo{position:relative;border-radius:28px;background:linear-gradient(180deg,var(--demo1),var(--demo2));border:1.5px solid var(--line2);box-shadow:0 40px 90px -40px color-mix(in srgb,var(--pjc) 70%,transparent),inset 0 1px 0 rgba(255,255,255,.06);padding:18px}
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
.x-toast{position:absolute;left:50%;bottom:18px;translate:-50% 12px;opacity:0;pointer-events:none;background:var(--toastbg);color:var(--toastfg);font-weight:900;font-size:14px;padding:10px 16px;border-radius:14px;box-shadow:0 18px 40px -16px rgba(0,0,0,.6);transition:opacity .3s,translate .4s var(--back);max-width:calc(100% - 36px);text-align:center;z-index:5}
.x-toast.on{opacity:1;translate:-50% 0}
/* faq */
.faq{display:grid;gap:12px;max-width:860px}
.faq details{background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:4px 20px}
.faq summary{cursor:pointer;list-style:none;font-weight:900;font-size:17px;padding:14px 0;display:flex;justify-content:space-between;gap:14px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-family:Fredoka,sans-serif;font-size:24px;line-height:1;color:var(--pjt);transition:rotate .3s var(--ease)}
.faq details[open] summary::after{rotate:45deg}
.faq details p{color:var(--mut);padding:0 0 16px}
/* final call */
.cta{position:relative;overflow:hidden;border-radius:32px;padding:48px;background:radial-gradient(600px 300px at 90% 0%,color-mix(in srgb,var(--pjc) 40%,transparent),transparent 70%),linear-gradient(160deg,var(--cta1),var(--cta2));border:1.5px solid color-mix(in srgb,var(--pjc) 40%,transparent);display:grid;grid-template-columns:minmax(0,1.3fr) auto;gap:30px;align-items:center}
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
  .hd .theme{margin-left:auto}
  .shots{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cta.has-bot{padding-right:34px}
  .cta-bot{display:none}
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
  .brand-t span{display:none}
  .shots{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;padding-bottom:8px;margin-inline:-16px;padding-inline:16px;scrollbar-width:none}
  .shot{flex:0 0 78%;scroll-snap-align:center}
  .demo{padding:14px;border-radius:24px}
  .mbar{display:flex;position:fixed;left:12px;right:12px;bottom:12px;z-index:30;gap:10px;padding:8px;border-radius:20px;background:var(--mbarbg);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid var(--line2);box-shadow:0 20px 40px -18px #000;transition:translate .4s var(--ease)}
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
  // light / dark: follow the system until the visitor picks one
  var de = document.documentElement, tb = document.querySelector('.theme');
  if (tb) tb.addEventListener('click', function () {
    var cur = de.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    var next = cur === 'light' ? 'dark' : 'light';
    de.setAttribute('data-theme', next);
    try { localStorage.setItem('xm-theme', next); } catch (e) {}
  });
  // the MaxBot logo opens the app switcher: on hover with a mouse, on tap or click anywhere
  var mb = document.querySelector('.mb-btn'), nav = document.getElementById('appnav'), scrim = document.querySelector('.scrim'), hideT = 0, pinned = false;
  var hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  function openNav(pin, focus) {
    clearTimeout(hideT);
    if (!nav.classList.contains('open')) nav.querySelectorAll('a').forEach(function (a, i) { a.classList.remove('appnav-anim'); void a.offsetWidth; a.style.animationDelay = (i * 35) + 'ms'; a.classList.add('appnav-anim'); });
    nav.classList.add('open'); mb.setAttribute('aria-expanded', 'true');
    if (pin) { pinned = true; scrim.classList.add('on'); }
    if (focus) { var cur = nav.querySelector('[aria-current]') || nav.querySelector('a'); cur.focus(); }
  }
  function closeNav(back) { nav.classList.remove('open'); scrim.classList.remove('on'); mb.setAttribute('aria-expanded', 'false'); pinned = false; if (back) mb.focus(); }
  function later() { clearTimeout(hideT); if (!pinned) hideT = setTimeout(function () { closeNav(false); }, 320); }
  if (mb && nav) {
    if (hover) {
      mb.addEventListener('mouseenter', function () { openNav(false, false); });
      mb.addEventListener('mouseleave', later);
      nav.addEventListener('mouseenter', function () { clearTimeout(hideT); });
      nav.addEventListener('mouseleave', later);
    }
    mb.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && pinned) closeNav(false); else openNav(true, e.detail === 0);
    });
    document.querySelectorAll('[data-close]').forEach(function (el) { el.addEventListener('click', function () { closeNav(true); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) closeNav(true); });
  }
  // screenshots open larger in a lightbox
  var lb = document.getElementById('lb');
  document.querySelectorAll('.shot').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!lb || !lb.showModal) return;
      var im = [].filter.call(b.querySelectorAll('img'), function (i) { return i.offsetParent !== null; })[0] || b.querySelector('img');
      lb.querySelector('img').src = im.currentSrc || im.src; lb.querySelector('img').alt = im.alt; lb.querySelector('p').textContent = b.querySelector('figcaption b').textContent;
      lb.showModal();
    });
  });
  if (lb) lb.addEventListener('click', function () { lb.close(); });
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
  print: '<path d="M7 9V3.5h10V9"/><rect x="3.5" y="9" width="17" height="8.5" rx="2"/><path d="M7 14h10v6.5H7z"/>',
  tree: '<circle cx="12" cy="5" r="2.4"/><circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M12 7.5V12M6 15.5V12h12v3.5"/>', cash: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>'
};
const fi = (k) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (FEAT_IC[k] || FEAT_IC.bolt) + '</svg>';

function render(a) {
  // an app with its own page design (a.page) supplies the whole <main>; it has no demo
  const demo = a.page ? { html: '', css: '', js: null } : require('./demos/' + a.key + '.js');
  const waMain = wa(a.waMsg), mailMain = mail(a.mailSubject, a.waMsg);
  const openApp = (label) => a.appUrl ? `<a class="btn btn-app" href="${a.appUrl}">${IC.out}${label || a.appLabel}</a>` : '';
  const others = family.filter((f) => f.key !== a.key);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'SoftwareApplication', name: a.name, alternateName: a.code, applicationCategory: a.category, operatingSystem: a.os, description: a.desc, url: pageUrl(a), publisher: { '@type': 'Organization', name: site.org, url: site.domain + '/' } },
      { '@type': 'FAQPage', mainEntity: a.faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })) }
    ]
  };
  const hasBot = fs.existsSync(path.join(ROOT, a.key, 'img', 'maxbot.webp'));
  const gallery = (x) => {
    const list = SHOTS[x.key]; if (!list || !list.length) return '';
    return sec('screens', 'Screens', x.shotsTitle || 'See it in action', 'Real screens from the demo above, in light and dark. Tap one to see it bigger.',
      `<div class="shots rv" style="--n:${list.length}">${list.map((sh) => `<button type="button" class="shot"><span class="im"><img class="dk" src="img/${sh.file}-dark.webp" alt="${esc(sh.title)}" width="${sh.w}" height="${sh.h}" loading="lazy"><img class="lt" src="img/${sh.file}-light.webp" alt="${esc(sh.title)}" width="${sh.w}" height="${sh.h}" loading="lazy"></span><figcaption><b>${sh.title}</b><small>${sh.sub}</small></figcaption></button>`).join('')}</div>`);
  };
  const sec = (id, kick, title, sub, inner, cls) => `<section id="${id}"${cls ? ' class="' + cls + '"' : ''}><div class="wrap"><div class="sh rv"><span class="kick">${kick}</span><h2>${title}</h2>${sub ? '<p>' + sub + '</p>' : ''}</div>${inner}</div></section>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(a.title)}</title>
<meta name="description" content="${esc(a.desc)}">
<link rel="canonical" href="${pageUrl(a)}">
<meta name="theme-color" content="#05052a" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#f6f5ff" media="(prefers-color-scheme: light)">
<script>try{var t=localStorage.getItem('xm-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<link rel="icon" href="${site.domain}/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${site.domain}/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.org)}">
<meta property="og:title" content="${esc(a.title)}">
<meta property="og:description" content="${esc(a.desc)}">
<meta property="og:url" content="${pageUrl(a)}">
<meta property="og:image" content="${site.domain}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Nunito:wght@600;700;800;900${a.fonts || ''}&display=swap">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>:root{--pjc:${a.c};--pjd:${a.d};--on:${a.on}${a.t ? ';--pjtd:' + a.t : ''}${a.tl ? ';--pjtl:' + a.tl : ''}}${CSS}${demo.css}${a.css || ''}</style>
</head>
<body>
<header class="hd"><div class="wrap">
  <button type="button" class="mb-btn" aria-label="Switch Max app" aria-expanded="false" aria-controls="appnav">${MB(true)}<span class="mb-badge" aria-hidden="true"><svg viewBox="0 0 12 12" fill="currentColor"><rect x="1" y="1" width="4" height="4" rx="1.2"/><rect x="7" y="1" width="4" height="4" rx="1.2"/><rect x="1" y="7" width="4" height="4" rx="1.2"/><rect x="7" y="7" width="4" height="4" rx="1.2"/></svg></span></button>
  <a class="brand-t" href="${site.domain}/" aria-label="xuMax interActive home"><b>xuMax</b><span>interActive</span></a>
  <nav aria-label="Page">${a.navAll ? a.navAll.map(([h, t]) => `<a href="#${h}">${t}</a>`).join('') : `<a href="#demo">Demo</a><a href="#how">How it works</a><a href="#features">Features</a>${(a.nav || []).map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}<a href="#faq">FAQ</a>`}</nav>
  <button type="button" class="theme" aria-label="Switch between light and dark mode"><svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>
  ${a.appUrl ? `<a class="btn btn-app" href="${a.appUrl}">${IC.out}<span>Open the app</span></a>` : `<a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}<span>WhatsApp us</span></a>`}
</div></header>
<div class="scrim" data-close></div>
<nav class="appnav" id="appnav" aria-label="Max apps">
  <div class="appnav-h">${MB(false).replace('class="mb"', 'class="mb" width="36" height="36"')}<div><b>Max apps</b><small>Jump to any app</small></div><button type="button" class="appnav-x" data-close aria-label="Close the app menu">×</button></div>
  ${family.map((f) => `<a href="${f.url}" style="--c:${f.c};--d:${f.d}"${f.key === a.key ? ' aria-current="page"' : ''}><i>${icon(f.key)}</i><span><b>${f.code}</b><small>${f.name}</small></span>${/^https:\/\/(mwm|myt)\.|\/mnm\/$/.test(f.url) ? '<svg class="ext" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>' : ''}</a>`).join('')}
  <div class="appnav-f"><a href="${site.domain}/" style="--c:#ff6b45;--d:#d9481f"><i>${MB(false)}</i><span><b>xuMax home</b><small>Custom software and AI tools</small></span></a></div>
</nav>
<main>
${a.page ? a.page({ a, fi, IC, esc, icon, openApp, waMain, mailMain, site, hasBot, others }) : `<section class="hero"><div class="wrap">
  <div class="rv">
    <div class="app-id"><span class="tile">${icon(a.key)}</span><div><div class="app-name">${esc(a.name)}</div><div class="meta"><span class="tag">${a.code}</span><span class="sector">${esc(a.sector)}</span>${(a.badges || []).map(([cls, t]) => `<span class="st ${cls}">${t}</span>`).join('')}</div></div></div>
    <h1>${a.h1}</h1>
    <p class="lead">${a.lead}</p>
    <div class="btns">${a.appUrl ? openApp() + `<a class="btn btn-gh" href="#demo">${IC.play}Try the demo</a><a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}${a.ctaWa || 'WhatsApp us'}</a>` : `<a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}${a.ctaWa || 'WhatsApp us'}</a><a class="btn btn-app" href="${mailMain}">${IC.mail}${a.ctaMail || 'Email us'}</a><a class="btn btn-gh" href="#demo">${IC.play}Try the demo</a>`}</div>
    <p class="note">${a.note}</p>
  </div>
  <div class="demo rv" id="demo" aria-label="Interactive demo of ${esc(a.name)}">
    <div class="demo-bar"><span class="live">Live demo · try it</span><button type="button" class="reset" data-reset>Start again</button></div>
    ${demo.html}
    <div class="x-toast" role="status" aria-live="polite"></div>
  </div>
</div></section>
${typeof a.before === 'function' ? a.before({ fi }) : a.before || ''}
${sec('how', 'How it works', a.howTitle, a.howSub, `<div class="grid g${a.steps.length === 3 ? 3 : 4}">${a.steps.map(([t, p], i) => `<div class="card step rv" style="transition-delay:${i * 70}ms"><span class="n">${i + 1}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>`)}
${gallery(a)}
${sec('features', 'Features', a.featTitle, a.featSub, `<div class="grid g3">${a.features.map(([ic, t, p], i) => `<div class="card feat rv" style="transition-delay:${(i % 3) * 70}ms"><span class="dot">${fi(ic)}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>`)}
${typeof a.after === 'function' ? a.after({ fi }) : a.after || ''}
${sec('who', 'Made for', a.whoTitle, '', `<div class="chips rv">${a.who.map((w) => `<span class="chip">${w}</span>`).join('')}</div>`)}
${sec('faq', 'Questions', 'Good to know', '', `<div class="faq rv">${a.faq.map(([q, ans]) => `<details><summary>${q}</summary><p>${ans}</p></details>`).join('')}</div>`)}
<section id="talk"><div class="wrap"><div class="cta rv${hasBot ? ' has-bot' : ''}">
  <div><h2>${a.ctaTitle}</h2><p>${a.ctaText}</p><p class="contact-line">WhatsApp <a href="${waMain}" target="_blank" rel="noopener">${site.phone}</a> · Email <a href="${mailMain}">${site.email}</a></p></div>
  <div class="btns">${a.appUrl ? openApp() + `<a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}${a.ctaWa || 'WhatsApp us'}</a>` : `<a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}${a.ctaWa || 'WhatsApp us'}</a><a class="btn btn-app" href="${mailMain}">${IC.mail}${a.ctaMail || 'Email us'}</a>`}</div>
  ${hasBot ? '<img class="cta-bot" src="img/maxbot.webp" alt="" width="150" height="177" loading="lazy">' : ''}
</div></div></section>
<section id="family"><div class="wrap"><div class="sh rv"><span class="kick">The Max family</span><h2>More apps from xuMax</h2><p>Each one is built around how a business already works, and they can share data with each other.</p>${a.seeAlso ? '<p class="see">Also see: ' + a.seeAlso.map(([h, t]) => `<a href="${site.domain}${h}">${t}</a>`).join(' · ') + '</p>' : ''}</div>
<div class="fam rv">${others.map((f) => `<a href="${f.url}" style="--c:${f.c};--d:${f.d}"${/^https:\/\/(mwm|myt)\.|\/mnm\/$/.test(f.url) ? ' target="_blank" rel="noopener"' : ''}><i>${icon(f.key)}</i><span><b>${f.code}</b><small>${f.name}</small></span></a>`).join('')}</div></div></section>`}
</main>
<footer><div class="wrap"><span>${a.name} is a product of <a href="${site.domain}/">xuMax interActive</a>.</span><span><a href="${waMain}" target="_blank" rel="noopener">WhatsApp ${site.phone}</a> · <a href="${mailMain}">${site.email}</a></span></div></footer>
<dialog class="lb" id="lb" aria-label="Screenshot"><img alt=""><p></p></dialog>
<div class="mbar">${a.appUrl ? openApp('Open the app') + `<a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}WhatsApp</a>` : `<a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}WhatsApp</a><a class="btn btn-app" href="${mailMain}">${IC.mail}Email</a>`}</div>
<script>(${SHARED_JS.toString()})();
${demo.js ? `(${demo.js.toString()})(document.getElementById('demo'));` : ''}</script>
</body>
</html>
`;
}

// An app that is live elsewhere (a.live.src) is shown on its own subdomain inside a full-window frame
// (a.frameFile, beside the landing page), so visitors keep seeing <app>.xumax.site in the address bar.
function frame(a) {
  const origin = new URL(a.live.src).origin;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(a.name)}</title>
<meta name="description" content="${esc(a.desc)}">
<link rel="canonical" href="${a.appUrl}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="${a.live.bg}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${site.domain}/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.org)}">
<meta property="og:title" content="${esc(a.name)}">
<meta property="og:description" content="${esc(a.desc)}">
<meta property="og:url" content="${a.appUrl}">
<meta property="og:image" content="${site.domain}/og-image.png">
<link rel="preconnect" href="${origin}">
<style>html,body{margin:0;height:100%;overflow:hidden;background:${a.live.bg}}iframe{position:fixed;inset:0;width:100%;height:100%;border:0;display:block}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}</style>
</head>
<body>
<h1 class="sr">${esc(a.name)}</h1>
<p class="sr">${esc(a.desc)} <a href="${pageUrl(a)}">About ${esc(a.name)}</a></p>
<iframe src="${a.live.src}" title="${esc(a.name)}" allow="clipboard-read; clipboard-write; fullscreen; web-share; camera"></iframe>
</body>
</html>
`;
}
// the app's own icon, on its colour, for the frame page's browser tab
const favicon = (a) => icon(a.key).replace('<svg viewBox="0 0 48 48"', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"').replace(/ aria-hidden="true">/, '>').replace('>', `><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a.c}"/><stop offset="1" stop-color="${a.d}"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#g)" stroke="none"/><g transform="translate(7.2 7.2) scale(.7)" color="${a.on}">`).replace(/<\/svg>$/, '</g></svg>') + '\n';

const put = (file, out) => { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== out) fs.writeFileSync(file, out); };
let n = 0;
for (const a of apps) {
  const dir = path.join(ROOT, a.key);
  fs.mkdirSync(dir, { recursive: true });
  put(path.join(dir, 'index.html'), render(a));
  if (a.live) {
    put(path.join(dir, a.frameFile), frame(a));
    put(path.join(dir, 'favicon.svg'), favicon(a));
    // the subdomain's own robots.txt and sitemap (its docroot is this folder)
    put(path.join(dir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', a.url).href}\n`);
    put(path.join(dir, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + [[pageUrl(a), '0.8']].map(([u, p]) => `  <url><loc>${u}</loc><priority>${p}</priority></url>`).join('\n') + '\n</urlset>\n');
  }
  n++;
}
module.exports = { built: n, appPages: apps.map((a) => ({ key: a.key, name: a.name, code: a.code, desc: a.desc, url: pageUrl(a), appUrl: a.appUrl })) };
if (require.main === module) console.log('built', n, 'app pages');
