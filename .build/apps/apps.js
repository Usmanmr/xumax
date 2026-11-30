// Content for the Max app landing pages. build.js turns each entry into <key>/index.html.
// Facts here must stay true: statuses match the homepage cards, and MaxPerts facts come from the founder's notes.
const site = {
  org: 'xuMax interActive',
  domain: 'https://www.xumax.site',
  email: 'cto@xumax.site',
  phone: '+92 323 888 6848',
  whatsapp: '923238886848'
};
const wa = (msg) => 'https://wa.me/' + site.whatsapp + '?text=' + encodeURIComponent(msg);
const mail = (subject, body) => 'mailto:' + site.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

// MaxFamilyTree is live at its own subdomain (the app is framed there; its landing page sits beside it)
const MFT = 'https://mft.xumax.site/';

// every Max app, in the order the homepage shows them (used for the cross-links at the foot of each page)
const family = [
  { key: 'mxp', code: 'mXp', name: 'MaxPerts', c: '#1e9a52', d: '#0b5530', url: site.domain + '/mxp/' },
  { key: 'mwm', code: 'mWm', name: 'MaxWorkManager', c: '#2e63e6', d: '#142f8c', url: 'https://mwm.xumax.site' },
  { key: 'mcm', code: 'mCm', name: 'MaxCampusManager', c: '#4cc3ff', d: '#1784c7', url: site.domain + '/mcm/' },
  { key: 'mhm', code: 'mHm', name: 'MaxHospitalManager', c: '#d42a3c', d: '#85101f', url: site.domain + '/mhm/' },
  { key: 'mvm', code: 'mVm', name: 'MaxVehicleManager', c: '#62e3b1', d: '#13926a', url: site.domain + '/mvm/' },
  { key: 'myt', code: 'mYt', name: 'MaxYoutify', c: '#b9835a', d: '#6f4528', url: 'https://myt.xumax.site' },
  { key: 'mft', code: 'mFt', name: 'MaxFamilyTree', c: '#ffc94f', d: '#d98a12', url: MFT + 'maxfamilytree.html' },
  { key: 'mom', code: 'mOm', name: 'MaxOrderManager', c: '#ff5fc8', d: '#b8238f', url: site.domain + '/mom/' },
  { key: 'mam', code: 'mAm', name: 'MaxAppointmentManager', c: '#2bb3a0', d: '#0c6e62', url: site.domain + '/mam/' }
];

const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const WA_IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.7-.3z"/></svg>';
const MAIL_IC = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>';

// MaxPerts, the flagship, has its own content file with the investor story
const mxp = require('./mxp.js')({ site, wa, mail, WA_IC, MAIL_IC });

const apps = [
  mxp,
  {
    key: 'mcm', code: 'mCm', name: 'MaxCampusManager', c: '#4cc3ff', d: '#1784c7', on: '#03223a', tl: '#16618f',
    seeAlso: [['/services/college-attendance-software/', 'College attendance software'], ['/guides/college-attendance-75-percent-rule/', 'Guide: tracking the 75% rule']],
    sector: 'Education', category: 'EducationalApplication', os: 'Web, Android, iOS',
    badges: [['', 'In development']],
    title: 'MaxCampusManager: attendance and student records for colleges | xuMax',
    desc: 'MaxCampusManager is campus management for colleges and universities: student records, classes and sections, daily attendance with 75% alerts, staff and HR, across many campuses in one system.',
    h1: 'Every campus, every class, <em>one register</em>',
    lead: 'Campus management for colleges and universities: student records, classes and daily attendance in one place, with an alert before any student falls below the attendance rule.',
    note: 'Being built with a medical college, nursing college and university in Faisalabad.',
    waMsg: 'Hi xuMax, I’d like to know more about MaxCampusManager for our college.', mailSubject: 'MaxCampusManager',
    howTitle: 'Attendance that takes a minute, not a period', howSub: '',
    steps: [
      ['Set up campuses', 'Each college keeps its own data, while management sees every campus together.'],
      ['Add classes', 'Students, batches and sections, built around how your programmes are organised.'],
      ['Take attendance', 'Teachers mark the class on a phone. Group attendance works for clinical rotations too.'],
      ['Act early', 'Students heading below 75% are flagged before it becomes a problem.']
    ],
    featTitle: 'What it handles', featSub: '',
    features: [
      ['users', 'Multi-campus', 'Separate data for each college, one combined view for management.'],
      ['list', 'Daily attendance', 'Mark a class in seconds, with live percentages for every student.'],
      ['bell', '75% alerts', 'Warnings for the minimum attendance that regulators such as PM&DC and HEC require.'],
      ['clock', 'Clinical rotations', 'Group attendance for hospital rotations, not just classrooms.'],
      ['chart', 'Reports', 'Class, section and campus reports without building a spreadsheet.'],
      ['lock', 'Roles', 'Admin, faculty and student access, plus staff registration, attendance and approvals.']
    ],
    whoTitle: 'For colleges that still count on paper',
    who: ['Medical colleges', 'Nursing and paramedical colleges', 'Universities', 'Schools with many branches', 'Principals and registrars'],
    faq: [
      ['Is it ready to use?', 'MaxCampusManager is in development with partner colleges. Message us to see it on your own classes.'],
      ['Can each campus keep its data separate?', 'Yes. Every college sees only its own students and staff; management can see all of them together.'],
      ['Does it work on phones?', 'Yes. Attendance is designed to be taken on a teacher’s phone.'],
      ['Can it be customised?', 'Yes. Like every xuMax app, it is shaped around how your institution already works.']
    ],
    ctaTitle: 'Want it for your campus?', ctaText: 'Tell us how attendance works today and we will show you how it would look in MaxCampusManager.'
  },
  {
    key: 'mhm', code: 'mHm', name: 'MaxHospitalManager', c: '#d42a3c', d: '#85101f', on: '#fff', t: '#ff8a96',
    seeAlso: [['/services/hospital-management-software/', 'Hospital management software'], ['/guides/reduce-clinic-no-shows/', 'Guide: cutting clinic no-shows']],
    sector: 'Healthcare', category: 'MedicalApplication', os: 'Web',
    badges: [['', 'In development']],
    title: 'MaxHospitalManager: OPD, wards, beds and reports for hospitals | xuMax',
    desc: 'MaxHospitalManager is hospital management built around how hospital teams already work: patient registration, OPD, admissions and discharge, live bed occupancy, OT scheduling, pharmacy stock and automatic reports.',
    h1: 'The whole hospital, <em>on one live screen</em>',
    lead: 'The Max family’s hospital management app: patient registration, OPD and wards, live bed occupancy, theatre schedules and daily reports, built around how hospital teams already work.',
    note: 'Built from real hospital operations in Faisalabad.',
    waMsg: 'Hi xuMax, I’d like to know more about MaxHospitalManager for our hospital.', mailSubject: 'MaxHospitalManager',
    howTitle: 'From the front desk to the ward', howSub: '',
    steps: [
      ['Register', 'Reception registers the patient once and assigns the doctor’s room.'],
      ['Treat', 'OPD and IPD notes, admissions and transfers follow the patient.'],
      ['Track beds', 'Every ward, room and bed shows live: occupied, free or being cleaned.'],
      ['Report', 'Daily, weekly and monthly OPD, IPD, occupancy and stock reports arrive by themselves.']
    ],
    featTitle: 'What it covers', featSub: '',
    features: [
      ['users', 'OPD and IPD', 'Registration, doctor room allocation, admissions and discharge.'],
      ['bed', 'Live bed board', 'Ward, room and bed occupancy at a glance for every floor.'],
      ['clock', 'Theatre schedule', 'OT bookings with equipment and consumables tracked.'],
      ['list', 'Pharmacy and stores', 'Stock levels and reports so nothing runs out unnoticed.'],
      ['chart', 'Management reports', 'Automatic OPD, IPD, occupancy and inventory reports.'],
      ['chat', 'WhatsApp and SMS', 'Messages to patients and staff where it helps.']
    ],
    whoTitle: 'For hospitals that run on registers and phone calls',
    who: ['Private hospitals', 'Teaching hospitals', 'Clinics with wards', 'Medical superintendents', 'Hospital administrators'],
    faq: [
      ['Is it ready to use?', 'MaxHospitalManager is in development. Message us and we will walk you through it with your own departments.'],
      ['Does it connect to other Max apps?', 'Yes. MaxVehicleManager handles staff pick and drop, and MaxWorkManager handles maintenance complaints.'],
      ['Can it match our forms?', 'Yes. Every xuMax app is shaped around how your hospital already works.']
    ],
    ctaTitle: 'Bring your hospital onto one screen', ctaText: 'Tell us how your OPD and wards run today. We will show you what changes.'
  },
  {
    key: 'mvm', code: 'mVm', name: 'MaxVehicleManager', c: '#62e3b1', d: '#13926a', on: '#032a1c', tl: '#0f6b4c',
    seeAlso: [['/services/staff-transport-software/', 'Staff transport software']],
    sector: 'Fleet & transport', category: 'BusinessApplication', os: 'Web, Android',
    badges: [['', 'Built']],
    title: 'MaxVehicleManager: company vehicles and staff pick and drop | xuMax',
    desc: 'MaxVehicleManager runs a company’s vehicles and staff pick and drop, logging where and when every person is picked up and dropped off. Plugs into MaxHospitalManager or MaxCampusManager.',
    h1: 'Know where <em>every van and every passenger</em> is',
    lead: 'Run your company vehicles and staff pick and drop, with a log of where and when every person was picked up and dropped off.',
    note: 'Plugs into MaxHospitalManager or MaxCampusManager.',
    waMsg: 'Hi xuMax, I’d like to know more about MaxVehicleManager for our transport.', mailSubject: 'MaxVehicleManager',
    howTitle: 'Routes in, a clean log out', howSub: '',
    steps: [
      ['Set routes', 'Add vehicles, drivers, routes and the staff on each one.'],
      ['Drive', 'The driver taps each stop as passengers get on or off.'],
      ['Log', 'Every pickup and drop-off is saved with time and place.'],
      ['Review', 'Managers see who travelled, when, and in which vehicle.']
    ],
    featTitle: 'What it does', featSub: '',
    features: [
      ['truck', 'Vehicles and drivers', 'Every vehicle, driver and route in one list.'],
      ['users', 'Staff pick and drop', 'Who rides which route, and who was picked up today.'],
      ['clock', 'Time-stamped log', 'Where and when each person was picked up and dropped off.'],
      ['map', 'Route view', 'Stops in order, so drivers and managers see the same plan.'],
      ['link', 'Connects', 'Plugs into MaxHospitalManager and MaxCampusManager staff lists.'],
      ['chart', 'Reports', 'Trips, passengers and vehicle use at a glance.']
    ],
    whoTitle: 'For anyone who moves staff every day',
    who: ['Hospitals with night shifts', 'Colleges and universities', 'Factories', 'Schools', 'Transport managers'],
    faq: [
      ['Is it ready?', 'Yes, MaxVehicleManager is built. Message us to set it up for your routes.'],
      ['Do drivers need training?', 'No. Drivers tap a stop when people get on or off; that is the whole job.'],
      ['Can it use our staff list?', 'Yes, from MaxHospitalManager, MaxCampusManager or your own list.']
    ],
    ctaTitle: 'Put your routes on autopilot', ctaText: 'Tell us how many vehicles and routes you run, and we will set it up.'
  },
  {
    key: 'mft', code: 'mFt', name: 'MaxFamilyTree', c: '#ffc94f', d: '#d98a12', on: '#2b1800',
    seeAlso: [['/guides/how-to-make-family-shajra-online/', 'Guide: how to make your family shajra online']],
    // live on its own subdomain: mft.xumax.site frames the app, the landing page is maxfamilytree.html
    file: 'maxfamilytree.html', url: MFT + 'maxfamilytree.html', appUrl: MFT, appLabel: 'Open MaxFamilyTree',
    live: { src: 'https://maxfamilytree.ai.studio/', bg: '#FBF8F1' },
    fonts: '&family=Noto+Nastaliq+Urdu:wght@500;600',
    sector: 'Family & heritage', category: 'LifestyleApplication', os: 'Web: phone, tablet and computer',
    badges: [['live', 'Live']],
    title: 'MaxFamilyTree: build your family shajra online, in English and Urdu | xuMax',
    desc: 'MaxFamilyTree is a private online family tree for your shajra: a canvas you can pan and zoom, a photo for every person, relations named for you (Dada, Nani, Chacha, Khala), search, filters and print, in English or Urdu. Live at mft.xumax.site.',
    h1: 'Your family’s <em>shajra</em>, safe for every generation',
    lead: 'Build your family tree on a canvas you can pan and zoom, add a photo for every person, and let MaxFamilyTree work out who is Dada, Nani, Chacha or Khala. In English or Urdu, and private to your own account.',
    note: 'Live now at <a href="' + MFT + '">mft.xumax.site</a>. All you need is a Google account.',
    waMsg: 'Hi xuMax, I’m using MaxFamilyTree and I have a question.', mailSubject: 'MaxFamilyTree',
    nav: [['live', 'The app'], ['shajra', 'Shajra']],
    before: `<section id="live"><div class="wrap"><div class="sh rv"><span class="kick">The live app</span><h2>Open it, sign in, start your tree</h2><p>Real screens from MaxFamilyTree at <a href="${MFT}">mft.xumax.site</a>. Tap one to see it bigger.</p></div>
<div class="lv rv">
  <button type="button" class="shot lv-a"><span class="im"><img src="img/live-home.webp" alt="MaxFamilyTree opening screen with a sample family tree" width="1920" height="1080" loading="lazy"></span><figcaption><b>Trace anyone back to you</b><small>Pick a card and the line to you lights up, with the relation named</small></figcaption></button>
  <button type="button" class="shot lv-p"><span class="im"><img src="img/live-phone.webp" alt="MaxFamilyTree on a phone" width="780" height="1688" loading="lazy"></span><figcaption><b>On your phone</b><small>The same tree, sized for a small screen</small></figcaption></button>
  <button type="button" class="shot lv-u"><span class="im"><img src="img/live-urdu.webp" alt="MaxFamilyTree in Urdu" width="1920" height="1080" loading="lazy"></span><figcaption><b>اردو میں بھی</b><small>Switch the whole app to Urdu, written in Nastaliq</small></figcaption></button>
  <button type="button" class="shot lv-k"><span class="im"><img src="img/live-kin.webp" alt="Photo and kinship features of MaxFamilyTree" width="1848" height="365" loading="lazy"></span><figcaption><b>Photos and kinship terms</b><small>One portrait per person; Chacha, Phupho, Mamu and Khala worked out for you</small></figcaption></button>
</div>
<div class="lv-go rv"><a class="btn btn-app" href="${MFT}">Open MaxFamilyTree</a><span>mft.xumax.site · nothing to install</span></div>
</div></section>`,
    howTitle: 'Start with yourself. Add your parents. <em>The rest follows.</em>', howSub: 'Start in minutes with the people closest to you, then grow the tree whenever you have time.',
    steps: [
      ['Sign in with Google', 'Your Google account opens your own private space. The trees you make belong only to that account.'],
      ['Add yourself and your parents', 'Create your own card first, then connect your father and mother to anchor the tree.'],
      ['Add relatives and photos', 'Grandparents, siblings, spouses and children across generations, each with one clear photo.'],
      ['Find, filter and print', 'Search by name, narrow by generation, city or gender, switch to a list, or print the shajra for the elders.']
    ],
    featTitle: 'What you can do today', featSub: 'Built around the everyday work of recording a real family, with nothing extra.',
    features: [
      ['tree', 'A canvas with a minimap', 'Pan across wide branches, zoom in for detail or out to see every generation, drag cards where they make sense, and keep your bearings with the corner map.'],
      ['lock', 'Private to your account', 'Every Google account gets its own separate trees, people and relationships. Nothing is public, and nobody else can view or change them.'],
      ['users', 'Relations worked out', 'Link parents, spouses and children once. Each card counts direct relatives and sums up siblings, uncles, aunts, nieces, nephews and cousins.'],
      ['globe', 'English and اردو', 'Use the app in English or Urdu. Write names in either or both; Urdu is shown in proper Nastaliq.'],
      ['star', 'A photo for everyone', 'One portrait per person, JPG, PNG or WEBP under 1 MB, added from their card and replaced or removed any time.'],
      ['list', 'Search, filters and a list', 'Jump to anyone by name, filter by generation, city or gender, or switch from the canvas to a tidy directory.'],
      ['print', 'Print your shajra', 'Print straight from the toolbar, so elders at home can read the tree on paper.'],
      ['phone', 'Phone, tablet or computer', 'Open it in any modern browser. The layout adapts to the screen in your hand.'],
      ['link', 'Nothing to install', 'It lives at mft.xumax.site. Bookmark it or add it to your home screen.']
    ],
    after: ({ fi }) => `<section id="kin"><div class="wrap"><div class="sh rv"><span class="kick">Kinship, the way we say it</span><h2>It knows who is <em>who</em></h2><p>Connect parents, spouses and children once. MaxFamilyTree names the relation for you, in the words your family actually uses.</p></div>
<div class="kin rv">${[['دادا', 'Dada', 'Father’s father'], ['دادی', 'Dadi', 'Father’s mother'], ['نانا', 'Nana', 'Mother’s father'], ['نانی', 'Nani', 'Mother’s mother'], ['چچا', 'Chacha', 'Father’s brother'], ['پھوپھو', 'Phupho', 'Father’s sister'], ['ماموں', 'Mamu', 'Mother’s brother'], ['خالہ', 'Khala', 'Mother’s sister']].map(([u, r, e]) => `<div class="card kc"><span class="ur" lang="ur" dir="rtl">${u}</span><b>${r}</b><small>${e}</small></div>`).join('')}</div>
</div></section>
<section id="shajra"><div class="wrap"><div class="sj rv">
  <div class="sh"><span class="kick">What is a shajra?</span><h2>A tree of ancestry, <em>kept for the next generation</em></h2><p class="ur-t" lang="ur" dir="rtl">شجرۂ نسب</p></div>
  <div class="sj-t"><p>A <b>shajra-e-nasab</b>, often just called a shajra, is a written record of lineage: literally, a tree of ancestry. For generations, families across Pakistan have kept them in notebooks, family registers and framed charts, to preserve the names of elders and how every branch connects.</p><p>When relatives move between villages, cities and countries, spoken memories fade faster than anyone expects. A clear shajra helps children and grandchildren know their grandparents, aunts, uncles and cousins, and the family story they belong to. MaxFamilyTree keeps that record safe, searchable and easy to add to.</p></div>
</div></div></section>
<section id="next"><div class="wrap"><div class="sh rv"><span class="kick">Made for family, not for followers</span><h2>Coming <em>next</em></h2><p>What you add is for your family only: not friends, not the public. These are planned and not available yet.</p></div>
<div class="grid g4">${[['link', 'Connected families', 'Link your tree with your relatives’ trees so branches stay in step.'], ['map', 'Explore your roots', 'Trace villages, cities and branches across generations.'], ['star', 'Memories', 'Share photos of weddings, Eid and family events here instead of in WhatsApp groups.'], ['bell', 'Family updates', 'News and milestones only your family can see.']].map(([ic, t, p], i) => `<div class="card feat soon rv" style="transition-delay:${i * 70}ms"><span class="dot">${fi(ic)}</span><span class="st">Coming soon</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
</div></section>`,
    css: `.lv{display:grid;grid-template-columns:minmax(0,2.6fr) minmax(0,1fr);gap:18px;align-items:start}.lv .shot .im{background:#FBF8F1}.lv-p{grid-row:span 2}.lv-k{grid-column:1}.lv-go{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-top:26px}.lv-go span{color:var(--mut);font-weight:800;font-size:14.5px}
.shot figcaption small{display:block;color:var(--mut);font-weight:700;font-size:13.5px;margin-top:3px}
.kin{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.kc{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:20px 22px}.kc .ur,.ur-t{font-family:'Noto Nastaliq Urdu',serif;font-weight:600;line-height:2;color:var(--pjt)}.kc .ur{font-size:26px;align-self:flex-end;margin:-6px 0 0}.kc b{font-size:18px}.kc small{color:var(--mut);font-weight:700;font-size:14px}
.sj{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:44px;align-items:start}.sj .sh{margin:0}.sj h2{margin-bottom:6px}.sh .ur-t{font-size:34px;margin:4px 0 0;text-align:left}.sj-t p{color:var(--mut);font-size:16.5px;margin-bottom:14px}.sj-t b{color:var(--fg)}
.soon .st{display:inline-block;margin:0 0 10px}.soon .dot{margin-bottom:14px}
@media (max-width:900px){.lv{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.lv-a,.lv-u,.lv-k{grid-column:1 / -1}.lv-p{grid-row:auto;grid-column:1 / -1;max-width:300px;justify-self:center}.kin{grid-template-columns:repeat(2,minmax(0,1fr))}.sj{grid-template-columns:minmax(0,1fr);gap:18px}}`,
    whoTitle: 'For families who want to remember',
    who: ['Families keeping a shajra', 'Elders who know the old names', 'Children and grandchildren learning the family story', 'Relatives spread across cities and countries', 'Anyone planning a wedding or a family reunion'],
    faq: [
      ['Where do I open it?', 'At mft.xumax.site, in any modern browser on a phone, tablet or computer. There is nothing to install.'],
      ['What do I need to start?', 'Just a Google account. Sign in, add yourself and your parents, and build out the rest at your own pace.'],
      ['Who can see my tree?', 'Only you, when you are signed in to your own account. Every tree is private to the Google account that created it.'],
      ['Can I write names in Urdu?', 'Yes. You can write names in Urdu, English, or both, and Urdu text is displayed in Nastaliq with clean spacing on your cards.'],
      ['How many photos can I add?', 'One photo per person, in JPG, PNG or WEBP format under 1 MB. You can replace or remove a photo any time.'],
      ['Can my relatives see my tree?', 'Not yet. Right now your tree is strictly private to your own account. Connected families is coming soon.'],
      ['Can I print it?', 'Yes. Print your shajra straight from the toolbar, so elders can read it on paper without a screen.'],
      ['Can xuMax build something like this for us?', 'Yes. MaxFamilyTree is one of the Max apps xuMax builds. If your clan, community or organisation needs a private family or member register, message us.']
    ],
    ctaTitle: 'Start your family tree today', ctaText: 'Open MaxFamilyTree, sign in with Google and add the first three cards: you and your parents. Questions or ideas? Message us.'
  },
  {
    key: 'mom', code: 'mOm', name: 'MaxOrderManager', c: '#ff5fc8', d: '#b8238f', on: '#fff',
    seeAlso: [['/services/whatsapp-order-management/', 'WhatsApp order management'], ['/guides/restaurant-whatsapp-ordering-without-commission/', 'Guide: WhatsApp ordering']],
    sector: 'Social selling', category: 'BusinessApplication', os: 'Web, Android',
    badges: [['', 'Built']],
    title: 'MaxOrderManager: orders, delivery and payments for social sellers | xuMax',
    desc: 'MaxOrderManager is online order tracking and delivery management for small businesses that sell on social media and WhatsApp groups, with a built-in payment gateway so customers pay online.',
    h1: 'Sell on WhatsApp. <em>Run it like a real shop.</em>',
    lead: 'Online order tracking and delivery management for small businesses that sell on social media and WhatsApp groups, with a built-in payment gateway so customers pay online.',
    note: 'No more lost orders in chat threads.',
    waMsg: 'Hi xuMax, I sell online and I’d like to know more about MaxOrderManager.', mailSubject: 'MaxOrderManager',
    howTitle: 'From “DM for price” to delivered', howSub: '',
    steps: [
      ['Order comes in', 'From WhatsApp, Instagram or Facebook, logged in one place.'],
      ['Customer pays', 'Send a secure payment link; the order turns paid by itself.'],
      ['Pack and send', 'Mark it packed and hand it to delivery.'],
      ['Delivered', 'The customer sees each step, and you see every order’s status.']
    ],
    featTitle: 'Everything a social seller needs', featSub: '',
    features: [
      ['chat', 'Every channel', 'WhatsApp groups, Instagram and Facebook orders in one list.'],
      ['card', 'Payment gateway', 'Secure payment links so customers pay online.'],
      ['truck', 'Delivery tracking', 'Order, paid, packed, on the way, delivered.'],
      ['bell', 'Customer updates', 'Customers know where their order is without asking.'],
      ['chart', 'Sales at a glance', 'Today’s orders, payments and deliveries.'],
      ['list', 'No lost orders', 'Every order has a number and a status.']
    ],
    whoTitle: 'For small businesses that sell in chats',
    who: ['Clothing and lawn sellers', 'Home bakers and cooks', 'Handmade and craft shops', 'Resellers in WhatsApp groups', 'Instagram boutiques'],
    faq: [
      ['Is it ready?', 'Yes, MaxOrderManager is built. Message us to set it up for your shop.'],
      ['Do customers need an app?', 'No. They order where they already are and pay through a link.'],
      ['Which channels work?', 'WhatsApp, Instagram and Facebook orders all land in the same list.']
    ],
    ctaTitle: 'Ready to stop losing orders?', ctaText: 'Tell us what you sell and where, and we will set MaxOrderManager up for you.'
  },
  {
    key: 'mam', code: 'mAm', name: 'MaxAppointmentManager', c: '#2bb3a0', d: '#0c6e62', on: '#02241f',
    seeAlso: [['/services/clinic-appointment-app/', 'Clinic appointment app'], ['/guides/reduce-clinic-no-shows/', 'Guide: cutting clinic no-shows']],
    sector: 'Clinics & doctors', category: 'MedicalApplication', os: 'Web, Android',
    badges: [['', 'Built']],
    title: 'MaxAppointmentManager: easy appointments for doctors | xuMax',
    desc: 'MaxAppointmentManager is an easy appointment system for doctors to keep track of their schedule and their patients: see the whole day at a glance, book free slots and call the next patient in.',
    h1: 'The doctor will see you now. <em>Actually now.</em>',
    lead: 'An easy appointment system for doctors to keep track of their schedule and their patients: see the whole day at a glance, book free slots and call the next patient in.',
    note: 'Made for busy clinics and their front desks.',
    waMsg: 'Hi xuMax, I’d like to know more about MaxAppointmentManager for my clinic.', mailSubject: 'MaxAppointmentManager',
    howTitle: 'A calmer waiting room in three steps', howSub: '',
    steps: [
      ['See the day', 'Every slot of the day, booked or free, on one screen.'],
      ['Book', 'The front desk fills a free slot in a tap.'],
      ['Call in', 'The doctor calls the next patient and the list moves on.']
    ],
    featTitle: 'What it does', featSub: '',
    features: [
      ['clock', 'Day at a glance', 'Booked, free and seen slots, all on one screen.'],
      ['users', 'Patient list', 'Who is coming, who has been seen, who is next.'],
      ['bell', 'Call next', 'One tap calls the next patient in.'],
      ['list', 'Easy booking', 'Fill a free slot in seconds.'],
      ['phone', 'On any screen', 'Front desk computer or the doctor’s phone.'],
      ['chart', 'History', 'Keep track of each patient’s visits.']
    ],
    whoTitle: 'For doctors and the people who run their day',
    who: ['Private clinics', 'Specialist doctors', 'Dentists', 'Front-desk staff', 'Hospital OPDs'],
    faq: [
      ['Is it ready?', 'Yes, MaxAppointmentManager is built. Message us to set it up for your clinic.'],
      ['Can more than one doctor use it?', 'Yes. Tell us how your clinic works and we will set it up around it.']
    ],
    ctaTitle: 'Give your clinic a calmer day', ctaText: 'Tell us how appointments work today and we will set it up for you.'
  }
];

module.exports = { site, family, apps };
