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

// every Max app, in the order the homepage shows them (used for the cross-links at the foot of each page)
const family = [
  { key: 'mxp', code: 'mXp', name: 'MaxPerts', c: '#5aa8ff', d: '#2459d6', url: site.domain + '/mxp/' },
  { key: 'mwm', code: 'mWm', name: 'MaxWorkManager', c: '#ff7a4f', d: '#d9481f', url: 'https://mwm.xumax.site' },
  { key: 'mcm', code: 'mCm', name: 'MaxCampusManager', c: '#4fe0a6', d: '#0b8f63', url: site.domain + '/mcm/' },
  { key: 'mhm', code: 'mHm', name: 'MaxHospitalManager', c: '#ff6b81', d: '#c22f4b', url: site.domain + '/mhm/' },
  { key: 'mvm', code: 'mVm', name: 'MaxVehicleManager', c: '#a6e34f', d: '#5c9512', url: site.domain + '/mvm/' },
  { key: 'myt', code: 'mYt', name: 'MaxYoutify', c: '#b06bff', d: '#5b2bd6', url: 'https://myt.xumax.site' },
  { key: 'mft', code: 'mFt', name: 'MaxFamilyTree', c: '#ffc94f', d: '#d98a12', url: site.domain + '/mft/' },
  { key: 'mom', code: 'mOm', name: 'MaxOrderManager', c: '#ff5fc8', d: '#b8238f', url: site.domain + '/mom/' },
  { key: 'mam', code: 'mAm', name: 'MaxAppointmentManager', c: '#3dd6f5', d: '#1287b8', url: site.domain + '/mam/' }
];

const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const WA_IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.7-.3z"/></svg>';
const MAIL_IC = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>';

// ---------------- MaxPerts: the flagship, with the investor story ----------------
const MXP_INVEST = 'Hi xuMax, I’d like to talk about investing in MaxPerts. Please send me the details.';
const mxpBefore = `
<section id="problem"><div class="wrap">
  <div class="sh rv"><span class="kick">The problem</span><h2>Finding a trusted tradesperson in Pakistan is still a gamble</h2><p>When a tap bursts or the AC dies in June, most families still call numbers passed around in WhatsApp groups. Nobody checks who is coming to the door.</p></div>
  <div class="grid g2">
    <div class="card rv pb"><h3>Today</h3><ul class="ticks bad">
      <li>Calling unknown numbers and hoping someone picks up</li>
      <li>No ID checks on the person coming into your home</li>
      <li>No safety net if something goes wrong on the job</li>
      <li>Apps that fix the price and take a cut from the worker</li>
      <li>Apps that are hard to use without good English</li>
    </ul></div>
    <div class="card rv pb good"><h3>With MaxPerts</h3><ul class="ticks">
      <li>Nearby, verified pros on a live map, Uber-style</li>
      <li>Every MaxPert checked by CNIC scan, selfie match and an admin</li>
      <li>Live GPS tracking and an SOS button during every job</li>
      <li>Open price: you offer, pros reply with their own price</li>
      <li>Icon-first screens in Urdu and English</li>
    </ul></div>
  </div>
</div></section>`;
const mxpAfter = `
<section id="trust"><div class="wrap">
  <div class="sh rv"><span class="kick">Trust &amp; safety</span><h2>Nobody works on MaxPerts without being checked</h2><p>Safety is the product. A worker goes live only after three checks, and every job stays visible until it is closed.</p></div>
  <div class="grid g4">
    <div class="card step rv"><span class="n">1</span><h3>CNIC scan</h3><p>The worker scans their national ID card. On-device OCR reads the name and number, so nothing is typed by hand.</p></div>
    <div class="card step rv" style="transition-delay:70ms"><span class="n">2</span><h3>Selfie match</h3><p>A live selfie is matched to the CNIC photo, with a liveness check, so the person on the card is the person on the phone.</p></div>
    <div class="card step rv" style="transition-delay:140ms"><span class="n">3</span><h3>Admin approval</h3><p>The MaxPerts team reviews every profile before it can receive a single job.</p></div>
    <div class="card step rv" style="transition-delay:210ms"><span class="n">4</span><h3>Tracked jobs</h3><p>Live GPS from acceptance to arrival, an SOS button for the household, and ratings on both sides after the job.</p></div>
  </div>
</div></section>
<section id="model"><div class="wrap">
  <div class="sh rv"><span class="kick">Business model</span><h2>Workers keep everything they earn. Forever.</h2><p>MaxPerts earns from the hirer, and only once the service in a city is good enough to deserve it.</p></div>
  <div class="grid g3 model">
    <div class="card rv big"><span class="num">0%</span><h3>Commission for MaxPerts</h3><p>Workers never pay a commission. That is a promise, not a launch offer, and it is why good tradespeople will choose MaxPerts first.</p></div>
    <div class="card rv big" style="transition-delay:70ms"><span class="num">10%</span><h3>Fee from the hirer, later</h3><p>A 10% booking fee on the hirer’s side. At launch it is free for both sides, to build the install base.</p></div>
    <div class="card rv big" style="transition-delay:140ms"><span class="num">2</span><h3>Gates before any fee</h3><p>The fee switches on city by city, only when <b>80% of requests get an offer within 10 minutes</b> and <b>30%+ of hirers rebook within 60 days</b>.</p></div>
  </div>
</div></section>
<section id="launch"><div class="wrap">
  <div class="sh rv"><span class="kick">Launch plan</span><h2>Starting in Faisalabad, with a network ready on day one</h2><p>MaxPerts launches in Faisalabad through the ABWA Knowledge Village network: a hospital, colleges and a university whose staff and families need trades every week.</p></div>
  <div class="grid g3 stats">
    <div class="card rv"><span class="num">500</span><h3>Verified workers</h3><p>Target in the first 6 months</p></div>
    <div class="card rv" style="transition-delay:70ms"><span class="num">5,000</span><h3>Hirers</h3><p>Target in the first 6 months</p></div>
    <div class="card rv" style="transition-delay:140ms"><span class="num">1</span><h3>City first</h3><p>Prove the two gates in Faisalabad, then copy the playbook city by city</p></div>
  </div>
  <div class="card rv road">
    <div class="ro done"><b>Built</b><span>Hirer and worker apps, the role choice, the 6-trade home screen and the nearby map</span></div>
    <div class="ro done"><b>Built</b><span>MaxPert registration wizard with CNIC and selfie checks</span></div>
    <div class="ro done"><b>Built</b><span>The full hirer flow: post a job, get offers, track the worker, rate the job</span></div>
    <div class="ro now"><b>Next</b><span>Publish on Google Play and onboard the first verified workers in Faisalabad</span></div>
    <div class="ro"><b>Then</b><span>Reach 500 workers and 5,000 hirers, hit both gates, switch on the hirer fee, open the next city</span></div>
  </div>
</div></section>
<section id="invest"><div class="wrap"><div class="cta invest rv">
  <div><span class="kick">For investors</span><h2>MaxPerts is raising funding</h2><p>The app works. Funding takes it from a working build to a live marketplace: publishing on Google Play, verifying the first 500 workers and reaching the first 5,000 hirers in Faisalabad, then opening the next cities.</p>
  <ul class="ticks" style="margin-top:16px"><li>A real problem in every Pakistani household</li><li>A worker-first model competitors can’t copy without losing their revenue</li><li>A launch network already in place</li><li>Built and run by xuMax interActive’s founder and CTO</li></ul></div>
  <div class="btns"><a class="btn btn-wa" href="${wa(MXP_INVEST)}" target="_blank" rel="noopener">${WA_IC}Talk to us on WhatsApp</a><a class="btn btn-app" href="${mail('Investing in MaxPerts', MXP_INVEST)}">${MAIL_IC}Email the founder</a></div>
</div></div></section>`;
const mxpCss = `
.ticks{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:10px}
.ticks li{position:relative;padding-left:32px;color:var(--fg);font-weight:700}
.ticks li::before{content:"";position:absolute;left:0;top:3px;width:21px;height:21px;border-radius:7px;background:var(--ok) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2305052a' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12.5 4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/14px no-repeat}
.ticks.bad li{color:var(--mut)}
.ticks.bad li::before{background:rgba(255,107,129,.9) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='3.2' stroke-linecap='round'%3E%3Cpath d='M7 7l10 10M17 7 7 17'/%3E%3C/svg%3E") center/12px no-repeat}
.pb h3{font-size:22px}
.pb.good{border-color:color-mix(in srgb,var(--pjc) 50%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--pjc) 16%,var(--card2)),var(--card))}
.num{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:clamp(44px,5vw,60px);line-height:1;margin-bottom:12px;background:linear-gradient(120deg,var(--pjc),#bfe0ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.model .card,.stats .card{position:relative;overflow:hidden}
.model h3,.stats h3{font-size:20px;margin-bottom:6px}
.model p,.stats p{color:var(--mut);font-size:15.5px}
.model p b{color:var(--fg)}
.road{margin-top:18px;display:grid;gap:0;padding:10px 26px}
.ro{display:grid;grid-template-columns:90px minmax(0,1fr);gap:16px;align-items:center;padding:14px 0;border-bottom:1px dashed var(--line)}
.ro:last-child{border:0}
.ro b{font-size:12.5px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;text-align:center;padding:5px 0;border-radius:999px;background:rgba(160,150,255,.12);color:var(--mut)}
.ro.done b{background:rgba(79,224,166,.16);color:var(--ok)}
.ro.now b{background:linear-gradient(145deg,var(--pjc),var(--pjd));color:#fff}
.ro span{font-weight:700}
.invest .kick{color:#bfe0ff}
@media (max-width:640px){.ro{grid-template-columns:70px minmax(0,1fr);gap:12px}.road{padding:6px 18px}}
`;

const apps = [
  {
    key: 'mxp', code: 'mXp', name: 'MaxPerts', c: '#5aa8ff', d: '#2459d6', on: '#fff',
    sector: 'Home services', category: 'LifestyleApplication', os: 'Android',
    badges: [['flag', 'Flagship'], ['', 'Coming to Android']],
    title: 'MaxPerts: hire verified plumbers, electricians and AC techs nearby | xuMax',
    desc: 'MaxPerts is an Uber-style Android app for Pakistan: hire nearby verified plumbers, electricians and AC technicians with open pricing, live GPS tracking, SOS and Urdu/English screens. Always free for workers. Now raising funding.',
    h1: 'Trusted tradespeople, <em>one tap away</em>',
    lead: 'MaxPerts connects Pakistani households with verified plumbers, electricians, AC technicians and other trades nearby, Uber-style. You name your price, pros reply with offers, and you track the job live. Workers keep 100% of what they earn.',
    note: 'Our flagship project, now raising funding. Built by xuMax interActive.',
    waMsg: 'Hi xuMax, I saw MaxPerts and I’d like to know more.', mailSubject: 'MaxPerts',
    ctaWa: 'WhatsApp us', ctaMail: 'Email us',
    nav: [['model', 'Model'], ['invest', 'Invest']],
    before: mxpBefore, after: mxpAfter, css: mxpCss,
    howTitle: 'From “the tap is leaking” to “job done” in four steps', howSub: 'Two apps in one: hirers post jobs, MaxPerts (the workers) answer them.',
    steps: [
      ['Pick a trade', 'Tap one of the trade icons: plumber, electrician, AC repair, mason and more. The icons mean nobody needs English to use it.'],
      ['Name your price', 'Describe the job and offer a price. It is an open price, not a fixed rate card.'],
      ['Get offers', 'Verified MaxPerts nearby see the job and reply: accept your price or counter with their own. You see rating, distance and ID check.'],
      ['Track, pay, rate', 'Follow the worker on a live map with an SOS button, pay the agreed price, and rate each other when the job is done.']
    ],
    featTitle: 'Built for how Pakistan actually hires', featSub: 'Every screen is designed for a first-time smartphone user as much as for a busy family.',
    features: [
      ['map', 'Nearby matching', 'Jobs go to verified pros closest to you first, on a live map.'],
      ['cash', 'Open price', 'You offer, workers accept or counter. Fair for both sides, no fixed rate card.'],
      ['shield', 'Verified workers', 'CNIC scan with OCR, selfie liveness match and admin approval before anyone gets a job.'],
      ['bell', 'Live GPS and SOS', 'Track the worker to your door, with an SOS button for the household during the job.'],
      ['globe', 'Urdu and English', 'Icon-first screens that switch between Urdu and English with one tap.'],
      ['star', 'Ratings both ways', 'Hirers rate workers and workers rate hirers, so good people rise to the top.']
    ],
    whoTitle: 'For households, and for the people who fix things',
    who: ['Families who need a plumber today', 'Electricians, plumbers and AC technicians', 'Masons and contractors', 'Landlords and property managers', 'Offices and small businesses', 'Investors backing Pakistani startups'],
    faq: [
      ['Is MaxPerts available now?', 'MaxPerts is built and working, and is coming to Android on Google Play. Message us on WhatsApp to hear the day it launches.'],
      ['How much do workers pay?', 'Nothing. MaxPerts takes 0% commission from workers, forever.'],
      ['How does MaxPerts make money?', 'A 10% booking fee paid by the hirer. It is switched off at launch and turns on in a city only when 80% of requests get an offer within 10 minutes and 30% or more of hirers rebook within 60 days.'],
      ['How are workers verified?', 'Each MaxPert scans their CNIC (read by on-device OCR), takes a live selfie that is matched to the card, and is approved by our team before receiving jobs.'],
      ['Where does it launch?', 'In Faisalabad first, through the ABWA Knowledge Village network, with a target of 500 workers and 5,000 hirers in the first six months.'],
      ['I want to invest. What next?', 'Message us on WhatsApp or email ' + site.email + ' and we will send you the details and set up a call with the founder.']
    ],
    ctaTitle: 'Let’s put a MaxPert on every street', ctaText: 'Investor, partner, or a skilled worker who wants in early? Talk to us directly.'
  },
  {
    key: 'mcm', code: 'mCm', name: 'MaxCampusManager', c: '#4fe0a6', d: '#0b8f63', on: '#032a1c',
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
    key: 'mhm', code: 'mHm', name: 'MaxHospitalManager', c: '#ff6b81', d: '#c22f4b', on: '#fff',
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
    key: 'mvm', code: 'mVm', name: 'MaxVehicleManager', c: '#a6e34f', d: '#5c9512', on: '#142400',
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
    sector: 'Family & heritage', category: 'LifestyleApplication', os: 'Web, Android, iOS',
    badges: [['', 'In development']],
    title: 'MaxFamilyTree: build and view your whole family tree | xuMax',
    desc: 'MaxFamilyTree lets you sort and view your entire family tree with ease, on your phone or on your computer.',
    h1: 'Your whole family, <em>every generation</em>, in one tree',
    lead: 'Sort and view your entire family tree with ease, on your phone or on your computer.',
    note: 'In development. Message us to try it early.',
    waMsg: 'Hi xuMax, I’d like to try MaxFamilyTree early.', mailSubject: 'MaxFamilyTree',
    howTitle: 'Start with yourself, grow it together', howSub: '',
    steps: [
      ['Add people', 'Start with yourself and add parents, children and spouses.'],
      ['Grow it', 'Each generation fits neatly below the last.'],
      ['View anywhere', 'The same tree reads well on a phone or a big computer screen.']
    ],
    featTitle: 'What it’s for', featSub: '',
    features: [
      ['tree', 'Clear generations', 'The tree arranges itself generation by generation.'],
      ['phone', 'Phone and computer', 'A layout for each screen, so it never feels cramped.'],
      ['users', 'Relationships', 'Parents, children and spouses linked correctly.'],
      ['list', 'Easy sorting', 'Find anyone quickly, however big the family gets.'],
      ['lock', 'Private', 'Your family’s data stays with your family.'],
      ['star', 'Made to share', 'Show the whole family where everyone fits.']
    ],
    whoTitle: 'For families who want to remember',
    who: ['Big families', 'Elders keeping the family history', 'Anyone planning a family event', 'People reconnecting with relatives'],
    faq: [
      ['Can I use it now?', 'MaxFamilyTree is in development. Message us to join the early testers.'],
      ['Does it work on phones?', 'Yes. It has a phone view and a computer view.']
    ],
    ctaTitle: 'Want to try it early?', ctaText: 'Message us and we will add you to the first testers.'
  },
  {
    key: 'mom', code: 'mOm', name: 'MaxOrderManager', c: '#ff5fc8', d: '#b8238f', on: '#fff',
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
    key: 'mam', code: 'mAm', name: 'MaxAppointmentManager', c: '#3dd6f5', d: '#1287b8', on: '#03222c',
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
