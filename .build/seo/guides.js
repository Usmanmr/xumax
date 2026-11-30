// Guides: practical articles that answer what business owners search for, each pointing to the tool that
// solves it. Built into /guides/<slug>/ by build.js. Paragraph strings may hold simple inline HTML
// (<b>, <a>); a section entry can also be { list: [...] } or { steps: [...] }.
// Keep every claim true: no invented statistics, clients or prices.
const guides = [
  {
    slug: 'maintenance-complaints-whatsapp-group',
    title: 'How to Stop Losing Maintenance Complaints in WhatsApp Groups',
    desc: 'Why maintenance requests get lost in WhatsApp groups, and a simple system to log, assign and close every complaint, for hospitals, campuses, societies and offices.',
    h1: 'How to stop losing maintenance complaints in <em>WhatsApp groups</em>',
    lead: 'If your maintenance team runs on a WhatsApp group, you already know the pattern: a complaint is posted, three people reply with a thumbs-up, and nobody is sure who is fixing it. Here is why it happens and how to fix it without a 200-page system.',
    date: '2026-11-30', read: 7,
    body: [
      ['Why WhatsApp groups break down', [
        'WhatsApp is brilliant for talking and terrible for tracking. A group chat has no owner for each message, no status, and no memory you can search by room, department or technician. Once a complaint scrolls off the screen, it is effectively gone.',
        { list: ['<b>No owner.</b> Everyone sees the complaint, so everyone assumes someone else has it.', '<b>No status.</b> “Done” is a message, not a state. Nobody can see which jobs are still open.', '<b>No history.</b> You can’t answer “how many times has the AC in room 214 failed this year?”', '<b>No proof.</b> A job marked done with no photo is a job you will hear about again tomorrow.'] },
        'The result is the familiar “Any update??” message, supervisors chasing technicians, and management with no idea how long repairs actually take.'
      ]],
      ['What a working complaint system needs', [
        'You do not need an enterprise CMMS to fix this. Most small and medium teams need five things, and nothing more:',
        { steps: ['<b>One way in.</b> A QR code in every room, ward, block or lift that opens a short form: what is wrong, where, and a photo.', '<b>An owner for every job.</b> The complaint goes to the right department, and a supervisor assigns it to one technician in one tap.', '<b>A status anyone can see.</b> New, assigned, in progress, done. No more asking.', '<b>Proof of the fix.</b> The technician closes the job with a photo, so “done” really means done.', '<b>Reports that write themselves.</b> Response times, repeat faults and workload by building, department and technician.'] }
      ]],
      ['Keep it to three buttons', [
        'The biggest reason maintenance software fails is that technicians won’t use it. If closing a job takes nine screens, they will go back to WhatsApp. That is why we design technician screens around three buttons in the order the work happens: <b>Start, Photo, Done</b>.',
        'Staff who report problems need even less: scan the QR, describe the problem, send. No login, no app to install.'
      ]],
      ['You can keep WhatsApp for talking', [
        'You don’t have to ban the group. Keep it for conversation and urgent calls, and move the tracking into a tool. Many teams find the group gets quieter on its own once people can see job status without asking.'
      ]],
      ['Where to start', [
        'Pick one building or department, put QR codes in it, and run it for two weeks. You will see more complaints, not fewer, because reporting got easy. Then the reports start showing you which unit keeps failing, and you fix the cause instead of the symptom.',
        'This is exactly what our <a href="/services/maintenance-management-software/">maintenance management software</a>, MaxWorkManager, does for hospitals, campuses, housing societies, malls and facility companies.'
      ]]
    ],
    tools: ['maintenance-management-software', 'hotel-housekeeping-app', 'factory-downtime-tracker'],
    faqs: [['Do technicians need smartphones?', 'A basic smartphone is enough. The technician screens are three buttons.'], ['Can residents or patients report problems?', 'Yes. Anyone can scan a QR code and report, without installing anything.']]
  },
  {
    slug: 'restaurant-whatsapp-ordering-without-commission',
    title: 'WhatsApp Food Ordering for Restaurants, Commission-Free',
    desc: 'How restaurants and cloud kitchens can take orders on WhatsApp without losing them, send them to a kitchen screen, and keep loyal customers off aggregator commission.',
    h1: 'WhatsApp ordering for restaurants, <em>without the chaos or the commission</em>',
    lead: 'Delivery apps are great at finding you new customers. They are expensive for the regulars who would happily order straight from you. Here is how to run your own WhatsApp ordering channel without orders going missing in the rush.',
    date: '2026-11-30', read: 6,
    body: [
      ['The problem with taking orders on WhatsApp today', [
        'Most restaurants already take some orders on WhatsApp. Usually it is a phone at the counter, someone typing the order into a notebook, and a waiter shouting it to the kitchen. It works on a quiet Tuesday. On a Friday night, or in the iftar rush, orders get missed, items get changed, and customers message every ten minutes asking where their food is.'
      ]],
      ['Aggregators for discovery, your own channel for regulars', [
        'You don’t have to choose. Keep the aggregators for customers who don’t know you yet. Then make it easy for the people who already love your food to order directly: a WhatsApp number on every bag and receipt, and a fast, reliable experience when they use it. Every order that moves to your own channel is an order with no commission per order.'
      ]],
      ['What a proper ordering flow looks like', [
        { steps: ['<b>The customer messages as usual</b>, in Urdu, Roman Urdu or English: “2 karahi, 1 extra spicy, raita alag se.”', '<b>The order becomes a ticket</b> on a kitchen screen, with every item and note, instead of a line in a notebook.', '<b>The kitchen taps three buttons</b> as it works: Accepted, Ready, Sent.', '<b>The customer is updated automatically</b> at each step, so the phone stops ringing.', '<b>You see the day’s sales</b> and best sellers without counting slips at closing.'] }
      ]],
      ['Payments', [
        'Cash on delivery still works. If you want online payment, it can be added through a local provider: in Pakistan that can include bank transfer and wallets such as JazzCash and Easypaisa; in the Gulf and the US, local card providers.'
      ]],
      ['Multi-branch and cloud kitchens', [
        'Chains can route each order to the nearest branch, and cloud kitchens running several brands from one kitchen can keep every order in one queue with the brand clearly marked, so nothing is cooked for the wrong label.'
      ]],
      ['Getting started', [
        'Start with your regulars: put your ordering number on packaging, run it alongside your current setup for two weeks, and watch which orders move across. Our <a href="/services/restaurant-ordering-app/">restaurant ordering app</a> is built for exactly this, in <a href="/pakistan/restaurant-ordering-app/">Pakistan</a>, <a href="/uae/restaurant-ordering-app/">the UAE</a>, <a href="/saudi-arabia/restaurant-ordering-app/">Saudi Arabia</a> and <a href="/usa/restaurant-ordering-app/">the USA</a>.'
      ]]
    ],
    tools: ['restaurant-ordering-app', 'whatsapp-order-management', 'websites-and-reels'],
    faqs: [['Do customers need to download an app?', 'No. They order on WhatsApp, which they already use.'], ['Will it slow the kitchen down?', 'No. The kitchen sees three buttons per order: Accepted, Ready, Sent.']]
  },
  {
    slug: 'custom-software-vs-off-the-shelf',
    title: 'Custom Software or Off-the-Shelf? A Practical Guide for SMEs',
    desc: 'When a small business should buy ready-made software and when custom software is worth it: cost, fit, training, ownership and a simple checklist to decide.',
    h1: 'Custom software or off-the-shelf? <em>A practical guide for small businesses</em>',
    lead: 'Ready-made software is cheaper to start and quicker to try. Custom software fits the way you actually work. Neither is always right. Here is how to decide for your business.',
    date: '2026-11-30', read: 7,
    body: [
      ['When off-the-shelf is the right answer', [
        'If your process is standard, buy it. Accounting, payroll, email and a basic point-of-sale are solved problems, and good products exist for them. You get updates, support and other users’ experience for a monthly fee.',
        { list: ['Your process looks like everyone else’s in your industry.', 'You are happy to change how you work to match the software.', 'A per-user monthly fee is affordable at your team size.', 'You need it running this week.'] }
      ]],
      ['When custom software is worth it', [
        'Off-the-shelf software is built for the average business. The trouble starts when your business is not average: your forms, your approval steps, your mix of branches, your staff who will never read a manual.',
        { list: ['Your team has tried software before and went back to WhatsApp and registers.', 'You are paying for 200 features and using 6.', 'Per-user fees grow every time you hire technicians, riders or teachers.', 'The process that costs you most money is specific to your business.', 'You want to own the tool and the data, not rent them.'] }
      ]],
      ['The hidden cost: training and adoption', [
        'The most expensive software is the one nobody uses. If staff need a week of training, many of them will quietly stop using it. A custom tool can be cut down to exactly the screens each person needs. We design every staff screen to pass a three-button test: if it needs training, we built it wrong.'
      ]],
      ['How to keep custom software affordable', [
        'Custom doesn’t have to mean a year-long project. The trick is to build one tool for one painful process first, not a system for everything.',
        { steps: ['<b>Find the most expensive mess.</b> The process that loses you the most time or money.', '<b>Scope it tightly.</b> Three buttons for the people who use it, one report for the person who pays for it.', '<b>Prototype before you build.</b> A clickable version your real staff test on their real phones.', '<b>Fix the price before the build.</b> No hourly meter running.', '<b>Grow it later.</b> Add the next tool once the first one is paying for itself.'] }
      ]],
      ['A quick checklist', [
        'If you answered yes to two or more of the “custom” points above, it is worth a conversation. Our <a href="/services/custom-business-software/">custom business software</a> starts with a free 30-minute Problem Hunt and a one-week audit that ends with three tool ideas, each with a fixed price, before you commit to anything.'
      ]]
    ],
    tools: ['custom-business-software', 'maintenance-management-software', 'sales-order-app'],
    faqs: [['Who owns custom software?', 'That should be agreed in writing before the build starts. With us, ownership, hosting and support are agreed up front.'], ['Can custom software connect to tools we already use?', 'Often, yes. It depends on whether the existing tool can share data; that is checked during the audit.']]
  },
  {
    slug: 'college-attendance-75-percent-rule',
    title: 'Tracking the 75% Attendance Rule in Colleges Without Spreadsheets',
    desc: 'How colleges can track minimum attendance in real time, warn students before they fall short and cover clinical rotations, without end-of-term spreadsheets.',
    h1: 'Tracking the <em>75% attendance rule</em> without end-of-term spreadsheets',
    lead: 'Many colleges and universities require students to attend a minimum share of classes, often 75%, before they can sit exams. The rule is simple. Tracking it across classes, sections, rotations and campuses is not.',
    date: '2026-11-30', read: 6,
    body: [
      ['Why attendance shortfalls are discovered too late', [
        'In most colleges, attendance is marked on paper or in separate spreadsheets per teacher, and only added up near the end of term. By then a student who is short has no way to recover, and the college faces difficult conversations with students, parents and regulators.',
        'Medical, dental and nursing colleges have an extra layer: clinical rotations in hospital wards, where attendance is often taken on loose sheets and entered later, if at all.'
      ]],
      ['What good attendance tracking looks like', [
        { steps: ['<b>Mark the class in a minute.</b> The teacher opens the class on a phone, taps the absentees and submits.', '<b>Percentages update instantly</b> for every student, per subject and overall.', '<b>Warnings come early.</b> Students heading below the minimum are flagged while there is still time to recover.', '<b>Rotations count too.</b> Group attendance for hospital rotations, taken on the ward, not typed up later.', '<b>Reports on demand.</b> Class, section and campus reports for principals, registrars and inspections.'] }
      ]],
      ['Multi-campus groups', [
        'Groups that run several colleges need each campus to keep its own data, with one combined view for management. That way a principal sees only their own students, and head office can compare campuses without collecting spreadsheets.'
      ]],
      ['Check the rule that applies to you', [
        'The exact minimum and how it is calculated depend on your regulator, your university and your own policy, so set it to match your rules rather than assuming 75% everywhere. A good system lets you configure the threshold per programme.'
      ]],
      ['See it working', [
        'MaxCampusManager is our <a href="/services/college-attendance-software/">college attendance and campus management software</a>, being built with a medical college, a nursing college and a university in Faisalabad. You can try marking a class in the <a href="/mcm/">live demo</a>.'
      ]]
    ],
    tools: ['college-attendance-software', 'school-admissions-software', 'staff-transport-software'],
    faqs: [['Can students see their own attendance?', 'Student access is one of the roles in MaxCampusManager, alongside admin and faculty.'], ['Does it work for clinical rotations?', 'Yes. Group attendance is designed for hospital rotations as well as classrooms.']]
  },
  {
    slug: 'reduce-clinic-no-shows',
    title: 'How Clinics Can Reduce No-Shows and Double Bookings',
    desc: 'How clinics, dentists and specialists can cut no-shows, stop double bookings and free the front desk, with WhatsApp confirmations, reminders and a live day view.',
    h1: 'How clinics can cut <em>no-shows and double bookings</em>',
    lead: 'An empty slot is lost income you can’t get back, and a double booking is an angry patient in the waiting room. Both usually come from the same place: a paper diary and a front desk living on the phone.',
    date: '2026-11-30', read: 5,
    body: [
      ['Why patients don’t show up', [
        { list: ['They booked weeks ago and simply forgot.', 'They meant to cancel but calling felt like a hassle.', 'They weren’t sure the appointment was confirmed.', 'The time no longer worked and there was no easy way to move it.'] },
        'Almost all of these are solved by one thing: an easy, timely message the patient can answer in one word.'
      ]],
      ['Confirm, remind, and make rescheduling easy', [
        { steps: ['<b>Confirm at booking.</b> A message with the doctor, date and time, so there is no doubt.', '<b>Remind the day before</b>, on the channel patients actually read, which for most clinics in Pakistan and the Gulf means WhatsApp.', '<b>Let them reply in one word.</b> “1 to confirm, 2 to reschedule.” A freed slot is better than an empty one.', '<b>Refill the gap.</b> The front desk sees the free slot immediately and can offer it to someone waiting.'] }
      ]],
      ['Stop double bookings at the source', [
        'Double bookings happen when there is more than one diary: the receptionist’s book, the doctor’s phone, the assistant’s notes. One live schedule that everyone sees, the front desk computer and the doctor’s phone alike, removes the problem entirely.'
      ]],
      ['Run the day from one screen', [
        'During clinic hours the doctor needs to see who is next, who has been seen, and what is free. Calling the next patient in should be one tap, and the list should move on by itself.'
      ]],
      ['Tools that do this', [
        'MaxAppointmentManager shows the whole day at a glance, books free slots in seconds and calls the next patient in; try it in the <a href="/mam/">live demo</a>. Our <a href="/services/clinic-appointment-app/">clinic appointment app</a> adds WhatsApp confirmations and reminders, and hospitals can go further with <a href="/services/hospital-management-software/">hospital management software</a>.'
      ]]
    ],
    tools: ['clinic-appointment-app', 'hospital-management-software', 'gym-member-app'],
    faqs: [['Can several doctors share one system?', 'Yes. Each doctor has their own schedule, and the front desk sees all of them.'], ['Do patients need an app?', 'No. Confirmations and reminders arrive on WhatsApp.']]
  },
  {
    slug: 'how-to-make-family-shajra-online',
    title: 'How to Make Your Family Shajra Online, in Urdu or English',
    desc: 'Build your family shajra online, step by step: what to ask your elders, kinship terms like Dada, Nani, Chacha and Khala, photos, and keeping it private.',
    h1: 'How to make your family <em>shajra</em> online',
    lead: 'A shajra-e-nasab is a family’s written record of lineage. For generations it lived in notebooks and framed charts. Here is how to put yours online so it is safe, easy to add to, and readable by every generation, in Urdu or English.',
    date: '2026-11-30', read: 6,
    body: [
      ['What a shajra is', [
        'Shajra-e-nasab (شجرۂ نسب) literally means a tree of ancestry. Families across Pakistan have kept them to preserve the names of elders and show how every branch connects. As relatives move between villages, cities and countries, spoken memories fade faster than anyone expects, and a clear shajra helps children and grandchildren know where they come from.'
      ]],
      ['Before you start: talk to your elders', [
        'The most valuable information is in the memories of the oldest people in your family. Sit with them and collect:',
        { list: ['Full names, including how each name is written in Urdu.', 'Who married whom, and in which order children were born.', 'The village or city each branch comes from.', 'Old photographs, which you can scan with a phone.'] },
        'Write down what you hear even when it is incomplete. A partial branch is easy to fill in later; a forgotten name is gone.'
      ]],
      ['Step by step', [
        { steps: ['<b>Start with yourself.</b> Your own card is the anchor of the tree.', '<b>Add your parents</b>, then their parents, and work outwards one generation at a time.', '<b>Link spouses and children</b> as you go, so every branch is connected correctly.', '<b>Add a photo for each person</b> where you have one.', '<b>Write names in both scripts</b> if your family reads both Urdu and English.', '<b>Print it</b> for the elders who prefer paper.'] }
      ]],
      ['Kinship terms, worked out for you', [
        'English has “uncle” and “aunt”. Urdu is far more precise: Chacha is your father’s brother, Phupho your father’s sister, Mamu your mother’s brother, Khala your mother’s sister; Dada and Dadi are your father’s parents, Nana and Nani your mother’s. A good family tree app works these out from the links you enter, so children can learn the right word for every relative.'
      ]],
      ['Keep it private', [
        'A family tree contains names, relationships, photos and hometowns. It belongs to your family, not to the public internet. Choose a tool where your tree is private to your own account by default.'
      ]],
      ['Try MaxFamilyTree', [
        '<a href="https://mft.xumax.site/maxfamilytree.html">MaxFamilyTree</a> is built for exactly this: a canvas you can pan and zoom, a photo for every person, relations named in Urdu and English, search, filters and printing, private to your Google account. Open it at <a href="https://mft.xumax.site/">mft.xumax.site</a>.'
      ]]
    ],
    tools: [],
    apps: [['MaxFamilyTree (mFt)', 'https://mft.xumax.site/maxfamilytree.html', 'Your family’s shajra online, in English or Urdu. Live at mft.xumax.site.']],
    faqs: [['Can I write names in Urdu?', 'Yes. In MaxFamilyTree names can be written in Urdu, English or both, and Urdu is shown in Nastaliq.'], ['Who can see my family tree?', 'In MaxFamilyTree, only you, when signed in to your own account.']]
  }
];

module.exports = { guides };
