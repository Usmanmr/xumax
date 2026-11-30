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
  { key: 'mxp', code: 'mXp', name: 'MaxPerts', c: '#1e9a52', d: '#0b5530', url: site.domain + '/mxp/' },
  { key: 'mwm', code: 'mWm', name: 'MaxWorkManager', c: '#2e63e6', d: '#142f8c', url: 'https://mwm.xumax.site' },
  { key: 'mcm', code: 'mCm', name: 'MaxCampusManager', c: '#4cc3ff', d: '#1784c7', url: site.domain + '/mcm/' },
  { key: 'mhm', code: 'mHm', name: 'MaxHospitalManager', c: '#d42a3c', d: '#85101f', url: site.domain + '/mhm/' },
  { key: 'mvm', code: 'mVm', name: 'MaxVehicleManager', c: '#62e3b1', d: '#13926a', url: site.domain + '/mvm/' },
  { key: 'myt', code: 'mYt', name: 'MaxYoutify', c: '#b9835a', d: '#6f4528', url: 'https://myt.xumax.site' },
  { key: 'mft', code: 'mFt', name: 'MaxFamilyTree', c: '#ffc94f', d: '#d98a12', url: site.domain + '/mft/' },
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
    key: 'mam', code: 'mAm', name: 'MaxAppointmentManager', c: '#2bb3a0', d: '#0c6e62', on: '#02241f',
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
