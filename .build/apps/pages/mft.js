// MaxFamilyTree landing page (mft.xumax.site/, the front door; the app itself is framed at /maxfamilytree.html): its own design on the shared app-page
// shell (header, Max app menu, theme switch, footer). build.js calls this for the page's <main>.
// Hooks, in order: 1) keep your family off public social media, 2) teach the next generation their roots
// in Urdu and English, 3) know the relatives who live in other cities and countries.
// Keep every claim true to the live app (https://maxfamilytree.ai.studio).

// line icons, 24×24, drawn with currentColor
const I = {
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12.2 2.3 2.3 4.3-4.6"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/><path d="M12 14.5v2"/>',
  noads: '<path d="M4 10v4h3l7 4.5v-13L7 10z"/><path d="M17.5 9a4 4 0 0 1 0 6"/><path d="M3 3l18 18"/>',
  ads: '<path d="M4 10v4h3l7 4.5v-13L7 10z"/><path d="M17.5 9a4 4 0 0 1 0 6"/>',
  eye: '<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A9.6 9.6 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-2.6 3.4M6.5 6.6C3.9 8.3 2.5 12 2.5 12S6 19 12 19c1.8 0 3.4-.6 4.7-1.4"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.7-9 6 6 0 0 1 11.5 1.7 3.7 3.7 0 0 1-.3 7.3z"/><rect x="9.6" y="12.6" width="4.8" height="3.8" rx="1"/><path d="M10.6 12.6v-.9a1.4 1.4 0 0 1 2.8 0v.9"/>',
  crown: '<path d="M3.5 8.5 7.5 12 12 5.5l4.5 6.5 4-3.5-1.6 9.5H5.1z"/><path d="M5 20.5h14"/>',
  bot: '<rect x="5" y="8.5" width="14" height="10" rx="3"/><path d="M12 8.5V5.5"/><circle cx="12" cy="4.5" r="1"/><path d="M9.5 13h.01M14.5 13h.01"/><path d="M3 3l18 18"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.6 5.6 3.6 9s-1 6.4-3.6 9c-2.6-2.6-3.6-5.6-3.6-9s1-6.4 3.6-9z"/>',
  plane: '<path d="M21 15.5 13.5 11V5.5a1.5 1.5 0 0 0-3 0V11L3 15.5v2l7.5-2.2v3.4L8.5 20.5V22l3.5-1 3.5 1v-1.5l-2-1.8v-3.4L21 17.5z"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  cap: '<path d="m2.5 9 9.5-4.5L21.5 9 12 13.5z"/><path d="M6.5 11v5c2.8 2.3 8.2 2.3 11 0v-5"/><path d="M21.5 9v5"/>',
  lang: '<path d="M4 5h8M8 3v2M6 5c0 4 2.5 7 5.5 8.5M10 5c-.5 3-2.5 6-6 8"/><path d="m12.5 21 4-9 4 9M14 18h5"/>',
  heart: '<path d="M12 20s-7.5-4.5-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2A5 5 0 0 1 21.5 19"/>',
  tree: '<circle cx="12" cy="5" r="2.4"/><circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M12 7.5V12M6 15.5V12h12v3.5"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  camera: '<rect x="3" y="6.5" width="18" height="13" rx="3"/><path d="M8.5 6.5 10 4h4l1.5 2.5"/><circle cx="12" cy="13" r="3.4"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  print: '<path d="M7 9V3.5h10V9"/><rect x="3.5" y="9" width="17" height="8.5" rx="2"/><path d="M7 14h10v6.5H7z"/>',
  photo: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m20.5 16-5-5-8.5 8.5"/>',
  move: '<path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
  usercheck: '<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20a6.5 6.5 0 0 1 11.5-4"/><path d="m15.5 18 2 2 4-4"/>',
  question: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8"/><path d="M12 17h.01"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M10.5 18.5h3"/>',
  x: '<path d="M7 7l10 10M17 7 7 17"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
  book: '<path d="M5 4.5A2 2 0 0 1 7 2.5h12v15H7a2 2 0 0 0-2 2z"/><path d="M5 19.5a2 2 0 0 0 2 2h12"/>',
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  wa: null
};
const ic = (k, cls) => `<svg class="ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

// the hero tree: who is who, seen from "You"; some relatives live in other cities and countries
const NODES = [
  ['dada', 34, 13, 'D', 'Dada', 'دادا', 'Faisalabad'],
  ['dadi', 66, 13, 'D', 'Dadi', 'دادی', ''],
  ['chacha', 15, 42, 'C', 'Chacha', 'چچا', 'Dubai'],
  ['abbu', 50, 42, 'A', 'Abbu', 'ابو', ''],
  ['phupho', 85, 42, 'P', 'Phupho', 'پھوپھو', 'London'],
  ['ali', 13, 74, 'A', 'Ali', 'کزن', 'Toronto'],
  ['you', 38, 74, '★', 'You', 'آپ', ''],
  ['hira', 62, 74, 'H', 'Hira', 'بہن', ''],
  ['sara', 87, 74, 'S', 'Sara', 'کزن', 'Karachi']
];
const LINES = 'M34 13H66M50 13V28M15 28H85M15 28V34M50 28V34M85 28V34M50 50V60M38 60H62M38 60V66M62 60V66M15 50V60H13V66M85 50V60H87V66';

module.exports = function page({ a, fi, IC, esc, icon, openApp, waMain, site, hasBot, others }) {
  const MFT = a.appUrl;
  const sh = (kick, kIcon, title, sub, center) => `<div class="mf-sh rv${center ? ' c' : ''}"><span class="mf-kick">${ic(kIcon)}${kick}</span><h2>${title}</h2>${sub ? '<p>' + sub + '</p>' : ''}</div>`;
  const tree = `<div class="mf-tree" aria-hidden="true">
    <svg class="mf-lines" viewBox="0 0 100 88" preserveAspectRatio="none"><path pathLength="1" d="${LINES}"/></svg>
    ${NODES.map(([k, x, y, ini, en, ur, city], i) => `<div class="mf-node n-${k}" style="left:${x}%;top:${y / 0.88}%;--i:${i}"><span class="av">${ini}</span><b>${en}</b><span class="ur" lang="ur">${ur}</span>${city ? `<span class="city">${ic('pin')}${city}</span>` : ''}</div>`).join('')}
  </div>`;

  const social = [['Built to share your posts with as many people as possible', 'globe'], ['They earn money by using what you post to target ads', 'ads'], ['Strangers can find names, faces, schools and hometowns', 'eye'], ['An algorithm decides who sees your family', 'bot']];
  const ours = [['For your family only. Nothing is ever public', 'users'], ['No ads. Your family’s data is not sold or used for advertising', 'noads'], ['Stored on secure Google Cloud servers, encrypted in transit and at rest', 'cloud'], ['Kept by the head of the family, not an algorithm or an AI bot', 'crown']];
  const pillars = [['lock', 'Encrypted servers', 'Your tree lives on Google Cloud, encrypted in transit and at rest, not on a public profile.'], ['noads', 'No ads, ever', 'There is nothing to sell and no feed to fill. Your family is not someone else’s product.'], ['eyeoff', 'No prying eyes', 'Every tree is private to the account that made it. Strangers can’t search for it or stumble on it.'], ['crown', 'The head of the family decides', 'The tree belongs to the person who keeps it, usually the head of the family. No bot decides anything.']];
  const kin = [['دادا', 'Dada', 'Father’s father'], ['دادی', 'Dadi', 'Father’s mother'], ['نانا', 'Nana', 'Mother’s father'], ['نانی', 'Nani', 'Mother’s mother'], ['چچا', 'Chacha', 'Father’s brother'], ['پھوپھو', 'Phupho', 'Father’s sister'], ['ماموں', 'Mamu', 'Mother’s brother'], ['خالہ', 'Khala', 'Mother’s sister']];
  const branches = [['Faisalabad', 'Dada, Dadi and the family home', 'home', 'D·D·A'], ['Karachi', 'Sara and her brothers, your cousins', 'pin', 'S·Z·U'], ['Dubai', 'Chacha, Chachi and their twins', 'plane', 'C·N·R'], ['London', 'Phupho’s family, two generations', 'plane', 'P·F·M'], ['Toronto', 'Ali, the cousin you met once at a wedding', 'plane', 'A·M']];
  const steps = [['usercheck', 'Sign in with Google', 'Your Google account opens your own private space. Your trees belong only to that account.'], ['users', 'Add yourself and your parents', 'Create your own card first, then connect your father and mother to anchor the tree.'], ['tree', 'Grow it, branch by branch', 'Grandparents, siblings, spouses, children and cousins, each with a photo and the city they live in.'], ['print', 'Share it the old way', 'Search, filter by generation or city, and print the shajra for the elders at home.']];
  const feats = [['move', 'A canvas with a minimap', 'Pan across wide branches, zoom in or out, drag cards where they make sense, and keep your bearings with the corner map.'], ['shield', 'Private to your account', 'Every Google account gets its own separate trees, people and relationships. Nothing is public.'], ['users', 'Relations worked out', 'Link parents, spouses and children once. Siblings, uncles, aunts, nieces, nephews and cousins are summed up for you.'], ['lang', 'English and اردو', 'Use the app in English or Urdu. Write names in either or both; Urdu is shown in proper Nastaliq.'], ['photo', 'A face for every name', 'Add a portrait to each person’s card, and replace or remove it any time.'], ['search', 'Search and smart filters', 'Jump to anyone by name, filter by generation, city or gender, or switch to a tidy list.'], ['print', 'Print your shajra', 'Print straight from the toolbar, so elders can read the tree on paper.'], ['phone', 'Phone, tablet or computer', 'Open it in any modern browser. The layout adapts to the screen in your hand.'], ['globe', 'Nothing to install', 'It lives at mft.xumax.site. Bookmark it or add it to your home screen.']];
  const next = [['link', 'Connected families', 'Link your tree with your relatives’ trees so branches stay in step, with the head of each family deciding who joins.'], ['compass', 'Explore your roots', 'Trace villages, cities and branches across generations, and see where your family came from.'], ['camera', 'Memories', 'Share photos of weddings, Eid and family events here, instead of in WhatsApp groups or on public feeds.'], ['bell', 'Family updates', 'Births, weddings and milestones that only your family can see.']];

  return `<div class="mf">
<section class="mf-hero"><div class="wrap">
  <div class="mf-hero-t rv">
    <div class="mf-id"><span class="tile">${icon(a.key)}</span><div><b>MaxFamilyTree</b><span class="meta"><span class="tag">${a.code}</span><span class="live"><i></i>Live</span></span></div></div>
    <span class="mf-eyebrow">${ic('shield')}For families only · <span lang="ur">صرف خاندان کے لیے</span></span>
    <h1>Your family is not <em>content</em> for social media</h1>
    <p class="lead">Don’t put your family on Facebook, Instagram or Snapchat. MaxFamilyTree keeps your shajra on encrypted servers, with no ads, no strangers and no algorithm. Just your family, kept by the head of the family.</p>
    <div class="btns">${openApp()}<a class="btn btn-gh" href="#private">${ic('down')}Why it’s private</a></div>
    <ul class="mf-trust">${[['lock', 'Encrypted'], ['noads', 'No ads'], ['eyeoff', 'No strangers'], ['lang', 'English & اردو']].map(([k, t]) => `<li>${ic(k)}${t}</li>`).join('')}</ul>
  </div>
  <div class="mf-hero-v rv">
    <div class="mf-frame">
      <div class="mf-frame-h"><span>${ic('lock')}Only your family can see this tree</span></div>
      ${tree}
    </div>
    <span class="mf-float f1">${ic('noads')}No ads</span>
    <span class="mf-float f2">${ic('cloud')}Encrypted</span>
    <span class="mf-float f3"><span lang="ur">دادا</span> · Dada</span>
  </div>
</div></section>

<section class="mf-sec" id="private"><div class="wrap">
  ${sh('Your family, not their feed', 'shield', 'Don’t hand your family <em>to public social media</em>', 'Social platforms are built to share with the world and paid for by advertising. Your parents’ names, your children’s faces and your family home don’t belong there.')}
  <div class="mf-vs rv">
    <div class="mf-col bad"><h3>${ic('globe')}Public social media</h3><small>Facebook · Instagram · Snapchat</small><ul>${social.map(([t, k]) => `<li><span class="mk">${ic('x')}</span>${t}</li>`).join('')}</ul></div>
    <div class="mf-col good"><h3>${icon(a.key)}MaxFamilyTree</h3><small>For families only</small><ul>${ours.map(([t, k]) => `<li><span class="mk">${ic('check')}</span>${t}</li>`).join('')}</ul></div>
  </div>
  <div class="mf-pillars">${pillars.map(([k, t, p], i) => `<div class="mf-pill rv" style="transition-delay:${i * 80}ms"><span class="mf-ico">${ic(k)}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
</div></section>

<section class="mf-sec alt" id="roots"><div class="wrap mf-two">
  <div>
    ${sh('For the next generation', 'cap', 'Teach your children <em>where they come from</em>', 'Our grandparents knew every relation by name. Our children often don’t. MaxFamilyTree names every relation for them in Urdu and English, so the next generation learns their roots and the family values we once cherished.')}
    <ul class="mf-points rv">${[['cap', 'Learn the relations', 'Tap anyone and see exactly how they’re related to you.'], ['lang', 'In Urdu and English', 'Dada and دادا side by side, so both words stick.'], ['heart', 'Keep the values alive', 'Elders’ names and stories, saved for the grandchildren.']].map(([k, t, p]) => `<li><span class="mf-ico sm">${ic(k)}</span><span><b>${t}</b>${p}</span></li>`).join('')}</ul>
  </div>
  <div class="mf-kin rv">${kin.map(([u, r, e], i) => `<div class="mf-kc" style="--i:${i}"><span class="ur" lang="ur" dir="rtl">${u}</span><b>${r}</b><small>${e}</small></div>`).join('')}</div>
</div></section>

<section class="mf-sec" id="far"><div class="wrap mf-two rev">
  <div class="mf-map rv" aria-hidden="true">
    <svg class="mf-arcs" viewBox="0 0 400 440" preserveAspectRatio="none"><path d="M60 330C140 250 230 120 330 45M60 330C150 300 240 230 330 185M60 330C160 340 250 330 330 320M60 330C40 250 50 170 80 120"/></svg>
    ${branches.map(([c, who, k, ini], i) => `<div class="mf-br b${i}"><span class="mf-ico sm">${ic(k)}</span><span><b>${c}</b><small>${who}</small></span><span class="avs">${ini.split('·').map((x) => `<i>${x}</i>`).join('')}</span></div>`).join('')}
  </div>
  <div>
    ${sh('Family everywhere', 'globe', 'Cousins in Karachi. Chacha in Dubai. <em>Phupho in London.</em>', 'Families are spread across cities and countries now. MaxFamilyTree keeps track of every aunt, uncle and cousin and where they live, so your children grow up knowing their relatives, not just their names.')}
    <ul class="mf-points rv">${[['pin', 'Know who lives where', 'Add the city for each person and filter the tree by city.'], ['users', 'Meet the cousins', 'Faces and names before the next wedding, not after it.'], ['plane', 'Across borders', 'One tree for the whole family, wherever life has taken them.']].map(([k, t, p]) => `<li><span class="mf-ico sm">${ic(k)}</span><span><b>${t}</b>${p}</span></li>`).join('')}</ul>
  </div>
</div></section>

<section class="mf-sec alt" id="live"><div class="wrap">
  ${sh('The live app', 'sparkle', 'Open it, sign in, <em>start your tree</em>', 'Real screens from MaxFamilyTree at <a href="' + MFT + '">mft.xumax.site</a>. Tap one to see it bigger.', true)}
  <div class="lv rv">
    <button type="button" class="shot lv-a"><span class="im"><img src="img/live-home.webp" alt="MaxFamilyTree opening screen with a sample family tree" width="1920" height="1080" loading="lazy"></span><figcaption><b>Trace anyone back to you</b><small>Pick a card and the line to you lights up, with the relation named</small></figcaption></button>
    <button type="button" class="shot lv-p"><span class="im"><img src="img/live-phone.webp" alt="MaxFamilyTree on a phone" width="780" height="1688" loading="lazy"></span><figcaption><b>On your phone</b><small>The same tree, sized for a small screen</small></figcaption></button>
    <button type="button" class="shot lv-u"><span class="im"><img src="img/live-urdu.webp" alt="MaxFamilyTree in Urdu" width="1920" height="1080" loading="lazy"></span><figcaption><b lang="ur">اردو میں بھی</b><small>Switch the whole app to Urdu, written in Nastaliq</small></figcaption></button>
    <button type="button" class="shot lv-k"><span class="im"><img src="img/live-kin.webp" alt="Photo and kinship features of MaxFamilyTree" width="1848" height="365" loading="lazy"></span><figcaption><b>Faces and kinship terms</b><small>Chacha, Phupho, Mamu and Khala worked out for you</small></figcaption></button>
  </div>
</div></section>

<section class="mf-sec" id="how"><div class="wrap">
  ${sh('How it works', 'tree', 'Start with yourself. Add your parents. <em>The rest follows.</em>', 'Start in minutes with the people closest to you, then grow the tree whenever you have time.', true)}
  <ol class="mf-steps">${steps.map(([k, t, p], i) => `<li class="rv" style="transition-delay:${i * 80}ms"><span class="mf-ico">${ic(k)}<i>${i + 1}</i></span><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>
</div></section>

<section class="mf-sec alt" id="features"><div class="wrap">
  ${sh('What you can do today', 'sparkle', 'Everything a family tree needs, <em>nothing it doesn’t</em>', '', true)}
  <div class="mf-feats">${feats.map(([k, t, p], i) => `<div class="mf-feat rv" style="transition-delay:${(i % 3) * 70}ms"><span class="mf-ico">${ic(k)}</span><div><h3>${t}</h3><p>${p}</p></div></div>`).join('')}</div>
</div></section>

<section class="mf-sec" id="next"><div class="wrap">
  ${sh('Coming next', 'bell', 'Made for family, <em>not for followers</em>', 'What you add is for your family only: not friends, not the public. These are planned and not available yet.', true)}
  <div class="mf-next">${next.map(([k, t, p], i) => `<div class="mf-nx rv" style="transition-delay:${i * 80}ms"><span class="mf-big">${ic(k)}</span><span class="soon">Coming soon</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
</div></section>

<section class="mf-sec alt" id="shajra"><div class="wrap"><div class="mf-sj rv">
  <div class="mf-sj-t"><span class="mf-kick">${ic('book')}What is a shajra?</span><p class="mf-sj-ur" lang="ur" dir="rtl">شجرۂ نسب</p><h2>A tree of ancestry, <em>kept for the next generation</em></h2></div>
  <div class="mf-sj-b"><p>A <b>shajra-e-nasab</b>, often just called a shajra, is a written record of lineage: literally, a tree of ancestry. For generations, families across Pakistan have kept them in notebooks, family registers and framed charts, to preserve the names of elders and how every branch connects.</p><p>When relatives move between villages, cities and countries, spoken memories fade faster than anyone expects. A clear shajra helps children and grandchildren know their grandparents, aunts, uncles and cousins, and the family story they belong to. MaxFamilyTree keeps that record safe, private and easy to add to.</p></div>
</div></div></section>

<section class="mf-sec" id="faq"><div class="wrap mf-faqw">
  ${sh('Questions', 'question', 'Good to know', '', true)}
  <div class="mf-faq rv">${a.faq.map(([q, ans, k]) => `<details><summary><span class="mf-ico sm">${ic(k || 'question')}</span><span class="q">${q}</span><span class="pm" aria-hidden="true"></span></summary><p>${ans}</p></details>`).join('')}</div>
</div></section>

<section id="talk" class="mf-sec"><div class="wrap"><div class="cta mf-cta rv">
  <span class="mf-cta-ic">${ic('heart')}</span>
  <h2>${a.ctaTitle}</h2><p>${a.ctaText}</p>
  <div class="btns">${openApp()}<a class="btn btn-wa" href="${waMain}" target="_blank" rel="noopener">${IC.wa}WhatsApp us</a></div>
  <p class="contact-line">${ic('lock')}Private · No ads · English & اردو</p>
</div></div></section>

<section id="family" class="mf-sec"><div class="wrap"><div class="mf-sh rv c"><span class="mf-kick">${ic('sparkle')}The Max family</span><h2>More apps from xuMax</h2><p>Each one is built around how people already work.${a.seeAlso ? ' Also see: ' + a.seeAlso.map(([h, t]) => `<a href="${site.domain}${h}">${t}</a>`).join(' · ') + '.' : ''}</p></div>
<div class="fam rv">${others.map((f) => `<a href="${f.url}" style="--c:${f.c};--d:${f.d}"${/^https:\/\/(mwm|myt)\./.test(f.url) ? ' target="_blank" rel="noopener"' : ''}><i>${icon(f.key)}</i><span><b>${f.code}</b><small>${f.name}</small></span></a>`).join('')}</div></div></section>
</div>`;
};

// heritage palette (cream, forest and gold, like the app itself) over the shared navy theme, then the page
const LIGHT = '--ink:#fbf8f1;--navy:#fff;--card:#fff;--card2:#fffdf7;--line:rgba(31,61,43,.12);--line2:rgba(31,61,43,.22);--fg:#17231c;--mut:#566252;--hdbg:rgba(251,248,241,.86);--navbg:#fffdf7;--glow2:rgba(31,61,43,.06);--cta1:#f6eedb;--cta2:#fffdf7;--mbarbg:rgba(255,253,247,.94);--leaf:#1d6a44;--leafbg:rgba(29,106,68,.09);--goldt:#94600a;--bad:#c0392f;--shadow:rgba(60,45,10,.28)';
module.exports.css = `
:root{--ink:#0b1510;--navy:#10201a;--card:#12231b;--card2:#172c22;--line:rgba(236,220,170,.12);--line2:rgba(236,220,170,.24);--fg:#f6f0e2;--mut:#c0b9a4;--hdbg:rgba(11,21,16,.8);--navbg:#10201a;--glow2:rgba(255,201,79,.08);--cta1:#1a3426;--cta2:#10201a;--mbarbg:rgba(16,32,26,.92);--leaf:#86d9a6;--leafbg:rgba(134,217,166,.11);--goldt:#ffd36e;--bad:#ff8f8a;--shadow:rgba(0,0,0,.6)}
:root[data-theme="light"]{${LIGHT}}
@media (prefers-color-scheme:light){:root:not([data-theme="dark"]){${LIGHT}}}
body{background:radial-gradient(1000px 620px at 92% -12%,color-mix(in srgb,var(--pjc) 15%,transparent),transparent 62%),radial-gradient(900px 600px at -14% 26%,var(--leafbg),transparent 62%),var(--ink);background-repeat:no-repeat}
.mf .ic{width:22px;height:22px;flex:none}
.mf [lang="ur"]{font-family:'Noto Nastaliq Urdu',serif;font-weight:600}
.mf h1,.mf h2{font-family:Fraunces,Georgia,serif;font-weight:600;letter-spacing:-.02em;font-optical-sizing:auto}
.mf h1{font-size:clamp(40px,5.4vw,66px);line-height:1.03}
.mf h2{font-size:clamp(30px,3.7vw,48px);line-height:1.08}
.mf h1 em,.mf h2 em{font-style:italic;color:var(--goldt)}
.mf h3{font-size:19px}
.mf-sec{padding:88px 0}
.mf-sec.alt{background:color-mix(in srgb,var(--card) 55%,transparent);border-block:1px solid var(--line)}
.mf-sh{max-width:760px;margin-bottom:42px}
.mf-sh.c{text-align:center;margin-inline:auto}
.mf-sh p{color:var(--mut);font-size:18px;margin-top:16px}
.mf-sh p a{color:var(--goldt)}
.mf-kick{display:inline-flex;align-items:center;gap:8px;font-weight:900;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--leaf);margin-bottom:14px}
.mf-kick .ic{width:18px;height:18px}
.mf-ico{position:relative;width:52px;height:52px;flex:none;border-radius:17px;display:grid;place-items:center;color:var(--leaf);background:var(--leafbg);border:1.5px solid color-mix(in srgb,var(--leaf) 24%,transparent)}
.mf-ico .ic{width:26px;height:26px}
.mf-ico.sm{width:42px;height:42px;border-radius:13px}
.mf-ico.sm .ic{width:21px;height:21px}
.mf .btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.mf .btn-gh{background:var(--card);border:1.5px solid var(--line2);color:var(--fg)}
/* hero */
.mf-hero{padding:56px 0 84px}
.mf-hero .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.02fr);gap:60px;align-items:center}
.mf-id{display:flex;align-items:center;gap:14px;margin-bottom:24px}
.mf-id .tile{width:60px;height:60px;border-radius:19px;display:grid;place-items:center;color:var(--on);background:linear-gradient(145deg,var(--pjc),var(--pjd));box-shadow:0 16px 30px -14px var(--pjd)}
.mf-id .tile svg{width:34px;height:34px}
.mf-id b{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:21px;line-height:1.2}
.mf-id .meta{display:flex;gap:8px;align-items:center;margin-top:4px}
.mf-id .tag{font-size:12px;font-weight:900;padding:2px 9px;border-radius:8px;border:1.5px solid color-mix(in srgb,var(--pjc) 55%,transparent);color:var(--goldt)}
.mf-id .live{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:900;letter-spacing:.07em;text-transform:uppercase;color:var(--leaf);background:var(--leafbg);padding:3px 10px;border-radius:999px}
.mf-id .live i{width:7px;height:7px;border-radius:50%;background:currentColor;animation:mfPulse 2s infinite}
@keyframes mfPulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--leaf) 60%,transparent)}100%{box-shadow:0 0 0 8px transparent}}
.mf-eyebrow{display:inline-flex;align-items:center;gap:8px;padding:6px 15px 6px 12px;border-radius:999px;background:var(--leafbg);color:var(--leaf);font-weight:800;font-size:14px;margin-bottom:20px;line-height:1.5}
.mf-eyebrow .ic{width:18px;height:18px}
.mf-eyebrow [lang="ur"]{font-size:13px;line-height:2}
.mf .lead{font-size:clamp(17px,1.55vw,20px);color:var(--mut);margin-top:22px;max-width:590px}
.mf-trust{list-style:none;padding:0;margin:28px 0 0;display:flex;flex-wrap:wrap;gap:10px 20px}
.mf-trust li{display:inline-flex;align-items:center;gap:7px;font-weight:800;font-size:14.5px;color:var(--mut)}
.mf-trust .ic{width:18px;height:18px;color:var(--leaf)}
.mf-hero-v{position:relative}
.mf-frame{position:relative;background:linear-gradient(180deg,var(--card2),var(--card));border:1.5px solid var(--line2);border-radius:32px;padding:16px 14px 8px;box-shadow:0 44px 90px -46px var(--shadow),0 0 0 9px color-mix(in srgb,var(--card) 45%,transparent)}
.mf-frame-h{display:flex;justify-content:center}
.mf-frame-h span{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:800;color:var(--leaf);background:var(--leafbg);padding:6px 13px;border-radius:999px}
.mf-frame-h .ic{width:16px;height:16px}
.mf-tree{position:relative;aspect-ratio:100/88}
.mf-lines{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.mf-lines path{fill:none;stroke:color-mix(in srgb,var(--pjc) 60%,var(--line2));stroke-width:2;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;animation:mfDraw 2.4s .5s var(--ease) forwards}
@keyframes mfDraw{to{stroke-dashoffset:0}}
.mf-node{position:absolute;translate:-50% -50%;width:21%;display:flex;flex-direction:column;align-items:center;padding:8px 3px 6px;border-radius:16px;background:var(--card);border:1.5px solid var(--line2);text-align:center;box-shadow:0 12px 24px -18px var(--shadow);opacity:0;animation:mfPop .6s calc(var(--i) * 90ms + .15s) var(--back) forwards}
@keyframes mfPop{from{opacity:0;scale:.8}to{opacity:1;scale:1}}
.mf-node .av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-family:Fredoka,sans-serif;font-weight:600;font-size:15px;background:var(--leafbg);color:var(--leaf);border:2px solid color-mix(in srgb,var(--leaf) 40%,transparent)}
.mf-node b{font-size:13.5px;line-height:1.2;margin-top:4px}
.mf-node .ur{font-size:12px;line-height:1.75;color:var(--goldt)}
.mf-node .city{display:inline-flex;align-items:center;gap:2px;font-size:10.5px;font-weight:800;color:var(--mut);line-height:1.2}
.mf-node .city .ic{width:11px;height:11px}
.mf-node.n-you{border-color:var(--pjc);background:color-mix(in srgb,var(--pjc) 13%,var(--card))}
.mf-node.n-you .av{background:linear-gradient(145deg,var(--pjc),var(--pjd));color:var(--on);border-color:transparent}
.mf-node.n-you::after{content:"";position:absolute;inset:-6px;border-radius:21px;border:2px solid var(--pjc);opacity:0;animation:mfRing 2.6s 1.8s infinite}
@keyframes mfRing{0%{opacity:.8;scale:.96}100%{opacity:0;scale:1.14}}
.mf-float{position:absolute;z-index:2;display:inline-flex;align-items:center;gap:7px;padding:9px 14px;border-radius:15px;background:var(--card2);border:1.5px solid var(--line2);font-weight:900;font-size:14px;box-shadow:0 18px 36px -20px var(--shadow);animation:mfBob 6s ease-in-out infinite}
.mf-float .ic{width:18px;height:18px;color:var(--leaf)}
.mf-float.f1{left:-26px;top:16%}
.mf-float.f2{right:7%;bottom:-20px;animation-delay:-2s}
.mf-float.f3{left:10%;bottom:-20px;animation-delay:-4s;color:var(--goldt)}
.mf-float.f3 [lang="ur"]{line-height:1.4}
@keyframes mfBob{50%{translate:0 -8px}}
/* privacy */
.mf-vs{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:22px}
.mf-col{border-radius:28px;padding:30px;border:1.5px solid var(--line)}
.mf-col h3{display:flex;align-items:center;gap:11px;font-size:23px}
.mf-col h3 svg{width:28px;height:28px;flex:none}
.mf-col small{display:block;color:var(--mut);font-weight:800;font-size:14px;margin:6px 0 18px}
.mf-col ul{list-style:none;padding:0;margin:0;display:grid;gap:13px}
.mf-col li{display:flex;gap:12px;align-items:flex-start;font-weight:700;font-size:16.5px;line-height:1.45}
.mf-col .mk{flex:none;width:27px;height:27px;border-radius:9px;display:grid;place-items:center;margin-top:-1px}
.mf-col .mk .ic{width:16px;height:16px;stroke-width:2.8}
.mf-col.bad{background:color-mix(in srgb,var(--bad) 5%,var(--card))}
.mf-col.bad h3 .ic{color:var(--bad)}
.mf-col.bad li{color:var(--mut)}
.mf-col.bad .mk{background:color-mix(in srgb,var(--bad) 15%,transparent);color:var(--bad)}
.mf-col.good{background:linear-gradient(160deg,color-mix(in srgb,var(--leaf) 12%,var(--card)),var(--card) 70%);border-color:color-mix(in srgb,var(--leaf) 38%,transparent);box-shadow:0 30px 60px -40px color-mix(in srgb,var(--leaf) 50%,transparent)}
.mf-col.good h3>svg{color:var(--goldt)}
.mf-col.good .mk{background:var(--leaf);color:var(--ink)}
.mf-pillars{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.mf-pill{padding:26px 24px;border-radius:24px;background:var(--card);border:1.5px solid var(--line);transition:translate .35s var(--back),border-color .3s}
.mf-pill:hover,.mf-feat:hover{translate:0 -4px;border-color:color-mix(in srgb,var(--leaf) 40%,transparent)}
.mf-pill h3{margin:16px 0 6px}
.mf-pill p,.mf-feat p,.mf-steps p,.mf-nx p{color:var(--mut);font-size:15.5px}
/* roots and family everywhere */
.mf-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:60px;align-items:center}
.mf-two .mf-sh{margin-bottom:26px}
.mf-points{list-style:none;padding:0;margin:0;display:grid;gap:18px}
.mf-points li{display:flex;gap:14px;align-items:flex-start}
.mf-points li>span:last-child{color:var(--mut);font-size:15.5px}
.mf-points b{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:18px;color:var(--fg)}
.mf-kin{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.mf-kc{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:16px;align-items:center;padding:12px 18px;border-radius:20px;background:var(--card);border:1.5px solid var(--line);transition:translate .35s var(--back),border-color .3s}
.mf-kc:hover{translate:0 -3px;border-color:var(--pjc)}
.mf-kc .ur{grid-row:span 2;font-size:28px;line-height:2;color:var(--goldt);min-width:76px;text-align:center;padding:0 6px;border-radius:14px;background:color-mix(in srgb,var(--pjc) 9%,transparent)}
.mf-kc b{font-family:Fredoka,sans-serif;font-weight:600;font-size:19px;align-self:end}
.mf-kc small{color:var(--mut);font-weight:700;font-size:14px;align-self:start}
.mf-map{position:relative;min-height:440px;border-radius:32px;overflow:hidden;border:1.5px solid var(--line2);background:radial-gradient(circle at 16% 84%,color-mix(in srgb,var(--pjc) 16%,transparent),transparent 42%),radial-gradient(color-mix(in srgb,var(--fg) 9%,transparent) 1px,transparent 1.5px) 0 0/18px 18px,linear-gradient(180deg,var(--card2),var(--card))}
.mf-arcs{position:absolute;inset:0;width:100%;height:100%}
.mf-arcs path{fill:none;stroke:var(--pjc);stroke-width:2;stroke-dasharray:3 8;stroke-linecap:round;vector-effect:non-scaling-stroke;opacity:.75;animation:mfDash 40s linear infinite}
@keyframes mfDash{to{stroke-dashoffset:-600}}
.mf-br{position:absolute;width:47%;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:17px;background:var(--card);border:1.5px solid var(--line2);box-shadow:0 16px 32px -20px var(--shadow)}
.mf-br>span:nth-child(2){min-width:0}
.mf-br b{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:16px;line-height:1.2}
.mf-br small{display:block;color:var(--mut);font-size:12.5px;font-weight:700;line-height:1.3}
.mf-br .avs{margin-left:auto;display:flex;padding-left:6px}
.mf-br .avs i{width:24px;height:24px;margin-left:-7px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:10.5px;font-weight:900;color:var(--leaf);background:var(--leafbg);border:2px solid var(--card)}
.mf-br.b0{left:3%;top:68%;border-color:color-mix(in srgb,var(--pjc) 55%,transparent)}
.mf-br.b0 .mf-ico{color:var(--on);background:linear-gradient(145deg,var(--pjc),var(--pjd));border:0}
.mf-br.b1{left:3%;top:20%}
.mf-br.b2{right:3%;top:5%}
.mf-br.b3{right:3%;top:39%}
.mf-br.b4{right:3%;top:73%}
/* live screens */
.lv{display:grid;grid-template-columns:minmax(0,2.6fr) minmax(0,1fr);gap:18px;align-items:start}
.lv .shot .im{background:#FBF8F1;box-shadow:0 30px 60px -36px var(--shadow)}
.lv-p{grid-row:span 2}
.lv-k{grid-column:1}
.shot figcaption small{display:block;color:var(--mut);font-weight:700;font-size:13.5px;margin-top:3px}
/* steps, features, next */
.mf-steps{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.mf-steps li{padding:28px 24px;border-radius:26px;background:var(--card);border:1.5px solid var(--line)}
.mf-steps h3{margin:18px 0 6px}
.mf-steps .mf-ico i{position:absolute;right:-8px;top:-8px;width:23px;height:23px;border-radius:8px;display:grid;place-items:center;font:600 12.5px Fredoka,sans-serif;color:var(--on);background:linear-gradient(145deg,var(--pjc),var(--pjd))}
.mf-feats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.mf-feat{display:flex;gap:16px;align-items:flex-start;padding:24px;border-radius:24px;background:var(--card);border:1.5px solid var(--line);transition:translate .35s var(--back),border-color .3s}
.mf-feat h3{font-size:18px;margin-bottom:5px}
.mf-next{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.mf-nx{position:relative;padding:30px 24px 26px;border-radius:28px;background:linear-gradient(170deg,color-mix(in srgb,var(--pjc) 11%,var(--card)),var(--card) 62%);border:1.5px dashed color-mix(in srgb,var(--pjc) 45%,transparent);overflow:hidden}
.mf-big{width:66px;height:66px;border-radius:21px;display:grid;place-items:center;color:var(--on);background:linear-gradient(145deg,var(--pjc),var(--pjd));box-shadow:0 18px 32px -16px var(--pjd);transition:rotate .4s var(--back),scale .4s var(--back)}
.mf-big .ic{width:32px;height:32px}
.mf-nx:hover .mf-big{rotate:-7deg;scale:1.07}
.mf-nx .soon{position:absolute;top:20px;right:18px;font-size:11px;font-weight:900;letter-spacing:.07em;text-transform:uppercase;padding:4px 10px;border-radius:999px;background:color-mix(in srgb,var(--pjc) 16%,transparent);color:var(--goldt)}
.mf-nx h3{font-size:20px;margin:20px 0 7px}
/* shajra */
.mf-sj{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:50px;align-items:center;padding:48px;border-radius:34px;background:radial-gradient(500px 300px at 0% 0%,color-mix(in srgb,var(--pjc) 12%,transparent),transparent 70%),var(--card);border:1.5px solid var(--line2)}
.mf-sj-ur{font-size:clamp(44px,5vw,64px);line-height:1.9;color:var(--goldt);margin:-10px 0 4px;text-align:left}
.mf-sj-b p{color:var(--mut);font-size:17px;margin-bottom:14px}
.mf-sj-b b{color:var(--fg)}
/* questions */
.mf-faq{max-width:840px;margin-inline:auto;display:grid;gap:12px}
.mf-faq details{border-radius:22px;background:var(--card);border:1.5px solid var(--line);transition:border-color .3s}
.mf-faq details[open]{border-color:color-mix(in srgb,var(--leaf) 42%,transparent)}
.mf-faq summary{display:flex;align-items:center;gap:15px;padding:13px 16px;cursor:pointer;list-style:none;font-family:Fredoka,sans-serif;font-weight:600;font-size:18px;line-height:1.3}
.mf-faq summary::-webkit-details-marker{display:none}
.mf-faq .q{flex:1}
.mf-faq .pm{position:relative;width:30px;height:30px;flex:none;border-radius:10px;border:1.5px solid var(--line2)}
.mf-faq .pm::before,.mf-faq .pm::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:2px;border-radius:2px;background:currentColor;translate:-50% -50%;transition:rotate .3s var(--ease)}
.mf-faq .pm::after{rotate:90deg}
.mf-faq details[open] .pm::after{rotate:0deg}
.mf-faq details p{padding:0 22px 18px 73px;color:var(--mut)}
/* call to action */
.mf .mf-cta{display:block;text-align:center;padding:60px 32px;border-radius:36px;background:radial-gradient(620px 320px at 50% 0%,color-mix(in srgb,var(--pjc) 24%,transparent),transparent 72%),linear-gradient(180deg,var(--cta1),var(--cta2));border:1.5px solid color-mix(in srgb,var(--pjc) 38%,transparent)}
.mf-cta-ic{width:62px;height:62px;border-radius:20px;display:inline-grid;place-items:center;color:var(--on);background:linear-gradient(145deg,var(--pjc),var(--pjd));margin-bottom:20px;box-shadow:0 18px 32px -16px var(--pjd)}
.mf-cta-ic .ic{width:30px;height:30px}
.mf .mf-cta h2{font-size:clamp(30px,3.7vw,46px)}
.mf .mf-cta p{max-width:640px;margin:12px auto 0;font-size:18px}
.mf .mf-cta .btns{flex-direction:row;justify-content:center}
.mf .mf-cta .contact-line{display:inline-flex;align-items:center;gap:8px;font-weight:800;margin-top:24px}
.mf .mf-cta .contact-line .ic{width:16px;height:16px;color:var(--leaf)}
#family{padding-top:20px}
@media (max-width:1060px){
  .mf-hero .wrap,.mf-two,.mf-sj,.mf-vs{grid-template-columns:minmax(0,1fr)}
  .mf-hero .wrap{gap:48px}
  .mf-hero-v{max-width:600px;width:100%;justify-self:center}
  .mf-pillars,.mf-steps,.mf-next,.mf-feats{grid-template-columns:repeat(2,minmax(0,1fr))}
  .mf-two.rev .mf-map{order:2}
  .mf-float.f1{left:-8px}
  .lv{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.lv-a,.lv-u,.lv-k{grid-column:1 / -1}.lv-p{grid-row:auto;grid-column:1 / -1;max-width:300px;justify-self:center}
}
@media (max-width:640px){
  .mf-sec{padding:60px 0}
  .mf-hero{padding:26px 0 56px}
  .mf-pillars,.mf-steps,.mf-next,.mf-feats{grid-template-columns:minmax(0,1fr)}
  .mf-tree{aspect-ratio:100/114}
  .mf-frame{padding:12px 8px 6px;border-radius:26px}
  .mf-node{width:23%;padding:6px 1px 5px;border-radius:12px}
  .mf-node .av{width:26px;height:26px;font-size:12px}
  .mf-node b{font-size:11.5px}
  .mf-node .ur{font-size:10.5px}
  .mf-node .city{font-size:9px}
  .mf-node .city .ic{width:9px;height:9px}
  .mf-float{font-size:12.5px;padding:7px 11px}
  .mf-float.f1{left:-6px;top:-18px}.mf-float.f2{right:4%;bottom:-18px}.mf-float.f3{left:4%;bottom:-18px}
  .mf-col{padding:22px}
  .mf-pill{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:14px;padding:20px}
  .mf-pill .mf-ico{grid-row:span 2}
  .mf-pill h3{margin:2px 0 4px}
  .mf-kc{padding:10px 12px;column-gap:10px}
  .mf-kc .ur{font-size:22px;min-width:58px}
  .mf-kc b{font-size:16.5px}.mf-kc small{font-size:12.5px}
  .mf-kin{grid-template-columns:minmax(0,1fr)}
  .mf-map{min-height:0;display:grid;gap:10px;padding:14px}
  .mf-arcs{display:none}
  .mf-br{position:static;width:auto}
  .mf-sj{padding:26px;gap:16px}
  .mf-faq summary{font-size:16.5px;gap:12px}
  .mf-faq details p{padding:0 18px 16px}
  .mf .mf-cta{padding:40px 20px}
}
@media (prefers-reduced-motion:reduce){.mf *{animation:none!important}.mf-node{opacity:1}.mf-lines path{stroke-dashoffset:0}}
`;
