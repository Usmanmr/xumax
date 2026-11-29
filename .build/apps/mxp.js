// MaxPerts, the flagship: the full investor page, from the founder's business plan (15 Nov 2026).
// Figures are planning estimates from that plan; market figures carry their sources at the foot of the section.
module.exports = function ({ site, wa, mail, WA_IC, MAIL_IC }) {
  const INVEST = 'Hi xuMax, I’d like to talk about investing in MaxPerts. Please send me the details.';
  const waInv = wa(INVEST), mailInv = mail('Investing in MaxPerts', INVEST);
  const tick = (items, cls) => `<ul class="ticks${cls ? ' ' + cls : ''}">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  const table = (head, rows, cls) => `<div class="tbl rv${cls ? ' ' + cls : ''}"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const head = (kick, h, p) => `<div class="sh rv"><span class="kick">${kick}</span><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
  const section = (id, inner, cls) => `<section id="${id}"${cls ? ` class="${cls}"` : ''}><div class="wrap">${inner}</div></section>`;
  const cards = (items, cols) => `<div class="grid g${cols}">${items.map(([a, b, c], i) => `<div class="card step rv" style="transition-delay:${(i % cols) * 70}ms">${a}<h3>${b}</h3><p>${c}</p></div>`).join('')}</div>`;
  const n = (x) => `<span class="n">${x}</span>`;

  const before =
    section('problem', head('The problem', 'Finding a trusted tradesperson in Pakistan still runs on word of mouth',
      'And the workers who most need steady jobs have no digital storefront at all.') +
      `<div class="grid g3">
        <div class="card rv pb"><h3>Hirers today</h3>${tick(['No way to know who is nearby and free right now; calls to a known mistri go unanswered', 'No price reference, so every job starts with distrust and haggling', 'Letting an unknown worker into the home is a real worry, especially for women and elderly residents', 'No warranty, rating or record after the job'], 'bad')}</div>
        <div class="card rv pb" style="transition-delay:70ms"><h3>Workers today</h3>${tick(['Daily-wage workers wait at chowks for work; an idle day means no income', 'Managed platforms take a commission and set the price', 'Many have low literacy and basic Android phones, so text-heavy apps shut them out'], 'bad')}</div>
        <div class="card rv pb good" style="transition-delay:140ms"><h3>With MaxPerts</h3>${tick(['Verified MaxPerts nearby, online right now, on a live map', 'Transparent price offers, not a fixed menu', 'Live tracking, a start code and SOS on every job', 'Workers keep 100% of the agreed price', 'Icon-first Urdu and English screens with voice'])}</div>
      </div>`) +
    section('market', head('The opportunity', 'Pakistan is ready for app-booked home services',
      'Smartphone reach is now wide enough that most urban workers and nearly all hirers can use an app, and the largest player’s order count shows the demand is real.') +
      `<div class="grid g5 stats">
        <div class="card rv"><span class="num">210M</span><h3>Mobile subscribers</h3><p>Oct 2026</p></div>
        <div class="card rv" style="transition-delay:60ms"><span class="num">161.7M</span><h3>Mobile broadband users</h3><p>Oct 2026</p></div>
        <div class="card rv" style="transition-delay:120ms"><span class="num">~68%</span><h3>Smartphone adoption</h3><p>2025</p></div>
        <div class="card rv" style="transition-delay:180ms"><span class="num">60M+</span><h3>JazzCash customers</h3><p>Mar 2026</p></div>
        <div class="card rv" style="transition-delay:240ms"><span class="num">800K+</span><h3>Orders at the market leader</h3><p>Mahir Company, to date</p></div>
      </div>
      <p class="src rv">Sources: Radio Pakistan (subscribers, broadband), GSMA via PTA report on PhoneWorld (smartphones), Simpaisa (JazzCash), Mahir Company (orders). Consulted 15 Nov 2026.</p>
      <div class="grid g2" style="margin-top:22px">
        <div class="card rv"><h3>Who hires</h3><p class="mut">Urban homeowners and tenants aged 25–55, housing societies, small shops and offices.</p></div>
        <div class="card rv" style="transition-delay:70ms"><h3>Who works</h3><p class="mut">Independent tradespeople and daily-wage labourers aged 18–55 with an Android phone and a valid CNIC.</p></div>
      </div>`);

  const after =
    section('workers', head('For MaxPerts', 'Built for a worker who doesn’t read comfortably',
      'Every worker screen has one task, big icons, colour plus symbol for status, and a voice prompt that reads it out in Urdu. It runs on Android 8+ phones with 2 GB of RAM and stays under 30 MB.') +
      cards([
        [n('1'), 'Language', 'Pick Urdu or English by tapping a flag.'],
        [n('2'), 'Phone and OTP', 'Number pad, and the code fills itself in.'],
        [n('3'), 'CNIC scan', 'The camera captures the card when it is sharp; details fill in by themselves.'],
        [n('4'), 'Selfie', 'Blink to prove it is live; the face is matched to the CNIC photo.'],
        [n('5'), 'Trades and area', 'Tap trade icons and slide the work radius on a map.'],
        [n('6'), 'Approved', '“Under review” with a clock icon, then approval within 24 hours.']
      ], 3) +
      `<div class="card rv promise"><span class="kick">Our promise to workers</span><p class="big-q" lang="ur-Latn">“Aap ki kamai, poori aap ki.”</p><p class="mut">Your earnings, all yours. MaxPerts will never charge a worker: no commission, no paid placement, ever.</p></div>`) +
    section('trust', head('Trust &amp; safety', 'Trust is the product',
      'Every MaxPert is identity-checked before going live, every job is tracked, and both sides can raise an SOS or a dispute.') +
      `<div class="grid g2">
        <div class="card rv"><h3>How a MaxPert is verified</h3>${tick(['<b>Scan:</b> front and back of the CNIC photographed in the app', '<b>Read on the phone:</b> ML Kit OCR fills in name, father’s name, CNIC number, date of birth and expiry', '<b>Face match:</b> live selfie with a blink check, compared with the CNIC photo', '<b>Format checks:</b> 13-digit CNIC, expiry in the future, 18+, one account per CNIC', '<b>Manual review:</b> an admin approves within 24 hours, with a short Urdu call for first-timers', '<b>Next:</b> a licensed KYC partner with a NADRA agreement, once revenue allows'])}</div>
        <div class="card rv" style="transition-delay:70ms"><h3>How every job is protected</h3>${tick(['<b>Start code:</b> the hirer reads a 4-digit code on arrival; the job timer starts only then', '<b>Live location</b> shared only from “On my way” to “Job complete”, never off-duty', '<b>SOS on both sides</b> shares live location with an emergency contact and MaxPerts support; police (15) is one tap away', '<b>Before and after photos</b> as evidence', '<b>Disputes</b> within 7 days, first response within 4 working hours', '<b>7-day re-work guarantee</b> on jobs booked in the app'])}</div>
      </div>
      <h3 class="sub rv">Trust badges</h3>
      <div class="grid g4">
        <div class="card badge rv"><b class="bdg b1">ID verified</b><p>CNIC scan, selfie match and admin approval</p></div>
        <div class="card badge rv" style="transition-delay:60ms"><b class="bdg b2">Police verified</b><p>Police character certificate uploaded</p></div>
        <div class="card badge rv" style="transition-delay:120ms"><b class="bdg b3">Skill certified</b><p>Trade certificate or a skill test at a partner centre</p></div>
        <div class="card badge rv" style="transition-delay:180ms"><b class="bdg b4">Top MaxPert</b><p>4.7+ rating over 25+ in-app jobs</p></div>
      </div>
      <p class="mut rv" style="margin-top:14px">Women hirers can choose to see only MaxPerts with the Top and Police verified badges. Hirers sign in with Google and a phone OTP, and are rated by workers too.</p>`) +
    section('score', head('MaxPert Score', 'Ranked on quality and punctuality, not speed',
      'Rating on speed alone would push workers to rush jobs. The MaxPert Score blends what hirers think with what the app can measure.') +
      `<div class="card rv"><div class="wbar" role="img" aria-label="MaxPert Score weights: hirer stars 60%, on-time arrival 15%, finished within estimate 15%, reliability 10%"><i style="--w:60%;--c:var(--pjc)"></i><i style="--w:15%;--c:#4fe0a6"></i><i style="--w:15%;--c:#ffc53d"></i><i style="--w:10%;--c:#ff9a78"></i></div>
        <div class="wleg"><span><i style="--c:var(--pjc)"></i><b>60%</b> Hirer stars, last 50 jobs</span><span><i style="--c:#4fe0a6"></i><b>15%</b> On-time arrival (ETA + 10 min)</span><span><i style="--c:#ffc53d"></i><b>15%</b> Finished within the quoted time</span><span><i style="--c:#ff9a78"></i><b>10%</b> Reliability: no cancellations</span></div>
        <p class="mut" style="margin-top:16px">Offers are sorted by a blend of Score, distance and price, never by price alone. New MaxPerts get a small boost for their first 10 jobs; a Score below 3.5 after 20 jobs triggers a coaching call, below 3.0 a suspension review.</p></div>`) +
    section('compare', head('Competition', 'Nobody owns the open, worker-first, live-tracked marketplace yet',
      'The leaders run managed, menu-priced services in the biggest cities. MaxPerts is the open alternative, starting where competition is thin.') +
      table(['', 'Model', 'Coverage', 'The gap MaxPerts takes'], [
        ['Mahir Company', 'Managed bookings, fixed menu, subscriptions', 'Lahore, Karachi, Islamabad, Rawalpindi, Multan', 'Company sets the price; little choice of worker; tier-2 cities thin'],
        ['Supertasker', 'Broad task marketplace', 'National, general', 'Not built for on-demand trades or live tracking'],
        ['Karsaaz, Kam Kaj, HomX, Helpp', 'Smaller on-demand apps', 'Mainly big cities', 'Limited scale and worker supply'],
        ['Facebook, OLX, WhatsApp, chowks', 'Informal', 'Everywhere', 'No verification, tracking, ratings or recourse'],
        ['<span class="us">MaxPerts</span>', 'Open marketplace, 0% worker commission', 'Tier-2 first: Faisalabad', 'Choose your worker, live tracking, SOS, Urdu icon UI, heavy trades included']
      ], 'cmp')) +
    section('model', head('Business model', 'Workers keep everything. Hirers pay for protection.',
      'Revenue is a platform fee paid by the hirer, switched on city by city only after the free launch has built enough supply and demand.') +
      `<div class="grid g4 phases">
        <div class="card rv ph0"><span class="pn">Phase 0</span><h3>Free launch</h3><p>Months 0–6 in each city. Free for both sides, to build the install base and ratings history.</p></div>
        <div class="card rv" style="transition-delay:60ms"><span class="pn">Phase 1</span><h3>Soft fee</h3><p>5% intro fee for hirers, capped at Rs 500 a job, once the city hits its liquidity target.</p></div>
        <div class="card rv" style="transition-delay:120ms"><span class="pn">Phase 2</span><h3>Standard 10%</h3><p>Three months after Phase 1: the 10% platform fee on the agreed job price.</p></div>
        <div class="card rv" style="transition-delay:180ms"><span class="pn">Year 2+</span><h3>MaxPerts Plus</h3><p>Optional hirer membership: lower fees, priority matching, seasonal service reminders.</p></div>
      </div>
      <div class="grid g2" style="margin-top:18px">
        <div class="card rv"><h3>The liquidity gate</h3><p class="mut">No fee in a city until <b>80% of requests get an offer within 10 minutes</b> and <b>30%+ of hirers book again within 60 days</b>.</p><h3 style="margin-top:18px">How it is collected</h3>${tick(['The job price is paid hirer to MaxPert, in cash or digitally', 'The fee is always paid in-app by the hirer (JazzCash, Easypaisa, card or Raast) when they hire, so collection never depends on the worker', 'Refunded automatically if the MaxPert cancels or the job never starts'])}</div>
        <div class="card rv ex" style="transition-delay:70ms"><h3>Example: an AC service at Rs 3,000</h3>
          <div class="exrow"><span>Hirer pays the MaxPert</span><b>Rs 3,000</b></div>
          <div class="exrow"><span>Hirer pays the platform fee in-app</span><b>Rs 300</b></div>
          <div class="exrow hi"><span>MaxPert keeps</span><b>Rs 3,000</b></div>
          <div class="exrow"><span>MaxPerts nets after a ~2% gateway cost</span><b>≈ Rs 240</b></div>
          <p class="mut" style="margin-top:12px">Why hirers pay: a verified worker, live tracking, SOS, dispute support and the 7-day re-work guarantee. The fee buys protection, not a phone number.</p></div>
      </div>
      <h3 class="sub rv">More revenue from Year 2</h3>
      <div class="chips rv"><span class="chip">MaxPerts Plus membership</span><span class="chip">B2B accounts: societies, schools, hospitals, offices</span><span class="chip">Materials partner referrals</span><span class="chip">Sponsored training and certification</span></div>`) +
    section('gtm', head('Go-to-market', 'Supply first, on the ground',
      'A hirer who opens the app and finds nobody nearby will not come back, so 300 verified MaxPerts go live in the launch city before any hirer advertising starts.') +
      `<div class="grid g3">
        <div class="card rv"><span class="pn">Weeks 1–8 before launch</span><h3>Build supply</h3>${tick(['Field officers at labour chowks, hardware, paint and AC markets register workers on the spot', 'TEVTA and vocational graduates join with a Skill certified badge', 'Hardware and paint shops display QR standees and earn a referral', 'Rs 200 top-up when a referred MaxPert finishes 3 jobs', 'Welcome kit for the first 300: T-shirt or cap and ID holder'])}</div>
        <div class="card rv" style="transition-delay:70ms"><span class="pn">Months 1–3</span><h3>Build demand</h3>${tick(['Anchor client: ABWA Knowledge Village campuses and staff housing as the first B2B pilot', '10 housing societies: gate and mosque posters, WhatsApp broadcasts', 'Urdu and Punjabi short videos: “Ek din MaxPert ke saath”', 'Local Facebook and WhatsApp groups, seasonal ads by city radius'])}</div>
        <div class="card rv" style="transition-delay:140ms"><span class="pn">Month 7+</span><h3>New cities</h3>${tick(['An 8-week supply build, then the same launch sequence', 'Next: Lahore and Islamabad/Rawalpindi, then Multan and Gujranwala', 'Play Store optimisation in Urdu and English', 'PR on worker incomes and safety; B2B sales'])}</div>
      </div>
      <h3 class="sub rv">Seasonal campaigns</h3>
      <div class="grid g4 seas">
        <div class="card rv"><b>Mar–Apr</b><p>AC service and gas refill drive</p></div>
        <div class="card rv" style="transition-delay:60ms"><b>Jul–Aug</b><p>Roof leaks, gutters, tank cleaning, wiring safety</p></div>
        <div class="card rv" style="transition-delay:120ms"><b>Oct–Nov</b><p>Geyser and gas heater checks</p></div>
        <div class="card rv" style="transition-delay:180ms"><b>Eid &amp; weddings</b><p>Paint, decor lights, home touch-ups</p></div>
      </div>`) +
    section('numbers', head('Financial plan', 'Break-even in Year 3 across six cities',
      'About Rs 8.3 million runs the first year in one city. All figures are planning estimates in PKR, to be replaced with real numbers after the pilot.') +
      table(['Rs million', 'Year 1', 'Year 2', 'Year 3'], [
        ['Cities', '1', '3', '6'],
        ['Jobs completed', '14,000', '60,000', '240,000'],
        ['Gross job value (GMV)', '49.0', '210.0', '840.0'],
        ['Platform fee revenue', '3.3', '15.8', '71.4'],
        ['Net revenue after gateway', '2.5', '12.6', '57.1'],
        ['Total cost', '8.3', '26.0', '56.0'],
        ['<b>Net result</b>', '<b class="neg">−5.8</b>', '<b class="neg">−13.4</b>', '<b class="pos">+1.1</b>']
      ], 'fin') +
      `<p class="src rv">Assumes an average job of Rs 3,500; Year 1 free for 6 months, then 5%, then 10%; 75% of Year 2 and 85% of Year 3 jobs fee-bearing; about 2% gateway cost; founder salary excluded.</p>
      <div class="grid g2" style="margin-top:22px">
        <div class="card rv"><h3>Where Year 1’s Rs 8.3M goes</h3>
          <div class="wbar" role="img" aria-label="Year 1 costs: team 4.1, marketing 3.0, cloud 0.6, admin 0.6 million rupees"><i style="--w:49.4%;--c:var(--pjc)"></i><i style="--w:36.1%;--c:#ffc53d"></i><i style="--w:7.2%;--c:#4fe0a6"></i><i style="--w:7.2%;--c:#ff9a78"></i></div>
          <div class="wleg"><span><i style="--c:var(--pjc)"></i><b>4.1M</b> Team: developer, 2 field officers, 2 support agents</span><span><i style="--c:#ffc53d"></i><b>3.0M</b> Marketing and onboarding</span><span><i style="--c:#4fe0a6"></i><b>0.6M</b> Cloud, maps, SMS</span><span><i style="--c:#ff9a78"></i><b>0.6M</b> Admin, legal, office</span></div></div>
        <div class="card rv" style="transition-delay:70ms"><h3>Unit economics targets</h3>
          <div class="exrow"><span>Cost to acquire a verified MaxPert</span><b>&lt; Rs 300</b></div>
          <div class="exrow"><span>Cost to acquire an active hirer</span><b>&lt; Rs 400</b></div>
          <div class="exrow"><span>Jobs per active hirer per year</span><b>4+</b></div>
          <div class="exrow"><span>Net fee per job at 10%</span><b>≈ Rs 280</b></div>
          <div class="exrow hi"><span>Hirer payback</span><b>2 jobs</b></div></div>
      </div>`) +
    section('launch', head('Roadmap', 'From build to a paying marketplace in 12 months',
      'Each step has a gate that must be met before money is spent on the next. MaxPerts launches in Faisalabad through the ABWA Knowledge Village network.') +
      `<div class="card rv road">
        <div class="ro done"><b>Built</b><span>Hirer and worker modes, the trade grid, the nearby map, the MaxPert registration wizard and the full job flow: post, offers, tracking, rating</span></div>
        <div class="ro now"><b>0–4 mo</b><span>Firebase backend, closed beta with 50 MaxPerts and 200 hirers, company registration, field team <em>Gate: crash rate under 1%</em></span></div>
        <div class="ro"><b>3–4 mo</b><span>300 verified MaxPerts in Faisalabad <em>Gate: 300 approved, 150 online weekly</em></span></div>
        <div class="ro"><b>Month 4</b><span>Public pilot on Google Play, free for everyone</span></div>
        <div class="ro"><b>5–6 mo</b><span>4 more trades, payments, ABWA B2B pilot <em>Gate: 80% of requests get an offer in 10 minutes</em></span></div>
        <div class="ro"><b>7–9 mo</b><span>Soft fee, 5% capped <em>Gate: 30%+ repeat within 60 days; fee drop-off under 20%</em></span></div>
        <div class="ro"><b>10–12 mo</b><span>Standard 10% fee and city two <em>Gate: 2,500+ jobs a month; average Score 4.3+</em></span></div>
      </div>
      <h3 class="sub rv">Targets by month 12</h3>
      <div class="grid g4 kpis">
        <div class="card rv"><span class="num">500+</span><p>Verified MaxPerts</p></div>
        <div class="card rv" style="transition-delay:60ms"><span class="num">5,000+</span><p>Registered hirers</p></div>
        <div class="card rv" style="transition-delay:120ms"><span class="num">80%+</span><p>Requests get an offer in 10 min</p></div>
        <div class="card rv" style="transition-delay:180ms"><span class="num">90%+</span><p>Jobs completed</p></div>
        <div class="card rv"><span class="num">4.3+</span><p>Average MaxPert Score</p></div>
        <div class="card rv" style="transition-delay:60ms"><span class="num">85%+</span><p>On-time arrival</p></div>
        <div class="card rv" style="transition-delay:120ms"><span class="num">30%+</span><p>Hirers rebook within 60 days</p></div>
        <div class="card rv" style="transition-delay:180ms"><span class="num">&lt; 3</span><p>Disputes per 100 jobs</p></div>
      </div>
      <h3 class="sub rv">Trades by phase</h3>
      <div class="grid g3 trades">
        <div class="card rv"><span class="pn">Launch</span><p>Plumber · Electrician · AC technician · Carpenter · Painter · Mazdoor</p></div>
        <div class="card rv" style="transition-delay:60ms"><span class="pn">Month 4</span><p>Mason (raj mistri) · Gutter and tank cleaning · Welder · Appliance repair</p></div>
        <div class="card rv" style="transition-delay:120ms"><span class="pn">Month 6+</span><p>Construction contractor · Tile and marble · Solar installer · CCTV · Pest control</p></div>
      </div>`) +
    section('risks', head('Risks', 'What could go wrong, and the plan for it', '') +
      table(['Risk', 'Response'], [
        ['Too few workers online, so hirers leave', 'Supply-first launch, online-hours bonus tiers, automatic radius widening'],
        ['Hirer and worker go off-app after one job', 'Guarantee and safety only in-app, one-tap “Hire again”, ranking rewards in-app jobs'],
        ['A safety incident in a home', 'ID and selfie checks, police badge, live tracking, SOS, start code, fast suspension, an incident playbook'],
        ['Fake or borrowed CNICs', 'Selfie liveness match, one account per CNIC, manual review, a licensed KYC partner later'],
        ['Hirers resist the 10% fee', 'Phased intro with a cap, visible value (guarantee, support), B2B and Plus plans'],
        ['A competitor copies zero commission', 'Move fast in tier-2 cities and build worker loyalty and community'],
        ['Low-end phones or patchy data', 'A light app, SMS fallback for job alerts, WhatsApp support']
      ], 'risk')) +
    `<section id="invest"><div class="wrap"><div class="cta invest rv">
      <div><span class="kick">For investors</span><h2>MaxPerts is raising funding</h2><p>The app is built. The funding path is staged so every rupee follows proof:</p>
      <div class="fund">
        <div><b>1</b><span><strong>Pilot: Rs 3–4 million</strong> for the first 6 months in Faisalabad: backend, closed beta, field onboarding and the public launch.</span></div>
        <div><b>2</b><span><strong>Grants and programmes:</strong> Ignite / National Incubation Centres and university incubators for space, mentoring and small grants.</span></div>
        <div><b>3</b><span><strong>Pre-seed: about Rs 30–50 million</strong> once the pilot proves liquidity, to fund the Year 2 expansion to three cities.</span></div>
      </div>
      ${tick(['A real, daily problem in every Pakistani household', 'A worker-first model that rivals can’t copy without giving up their own commission', 'A launch network already in place through ABWA Knowledge Village', 'Built by xuMax interActive’s founder and CTO, with the product already working'])}</div>
      <div class="btns"><a class="btn btn-wa" href="${waInv}" target="_blank" rel="noopener">${WA_IC}Talk to us on WhatsApp</a><a class="btn btn-app" href="${mailInv}">${MAIL_IC}Email the founder</a></div>
    </div></div></section>`;

  const css = `
.g5{grid-template-columns:repeat(5,minmax(0,1fr))}
.mut{color:var(--mut)}
.ticks{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:10px}
.ticks li{position:relative;padding-left:32px;color:var(--fg);font-weight:700;font-size:15.5px}
.ticks li b{color:var(--fg)}
.ticks li::before{content:"";position:absolute;left:0;top:3px;width:21px;height:21px;border-radius:7px;background:var(--ok) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2305052a' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12.5 4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/14px no-repeat}
.ticks.bad li{color:var(--mut)}
.ticks.bad li::before{background:rgba(255,107,129,.9) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='3.2' stroke-linecap='round'%3E%3Cpath d='M7 7l10 10M17 7 7 17'/%3E%3C/svg%3E") center/12px no-repeat}
.pb h3{font-size:22px}
.pb.good{border-color:color-mix(in srgb,var(--pjc) 50%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--pjc) 16%,var(--card2)),var(--card))}
.num{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:clamp(34px,3.6vw,50px);line-height:1;margin-bottom:12px;background:linear-gradient(120deg,var(--pjc),#bfe0ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.stats h3{font-size:17px;margin-bottom:4px}
.stats p,.kpis p{color:var(--mut);font-size:14.5px;font-weight:700}
.src{margin-top:14px;font-size:13px;color:var(--mut);font-weight:700;opacity:.85}
.sub{font-size:22px;margin:34px 0 16px}
.promise{margin-top:18px;text-align:center;background:linear-gradient(160deg,color-mix(in srgb,var(--pjc) 18%,var(--card2)),var(--card))}
.big-q{font-family:Fredoka,sans-serif;font-weight:600;font-size:clamp(26px,3vw,36px);margin:4px 0 8px}
.card h3{margin-bottom:6px}
.card > .mut{font-size:15.5px}
.badge{text-align:left}
.bdg{display:inline-block;font-size:13px;font-weight:900;padding:5px 12px;border-radius:999px;margin-bottom:10px}
.bdg.b1{background:rgba(79,224,166,.16);color:var(--ok)}
.bdg.b2{background:rgba(90,168,255,.18);color:#9ccaff}
.bdg.b3{background:rgba(255,197,61,.16);color:var(--warn)}
.bdg.b4{background:linear-gradient(145deg,var(--pjc),var(--pjd));color:#fff}
.badge p{color:var(--mut);font-size:14.5px}
.wbar{display:flex;height:22px;border-radius:999px;overflow:hidden;gap:3px;margin:8px 0 16px}
.wbar i{flex:0 0 var(--w);background:var(--c)}
.wleg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 18px}
.wleg span{display:flex;align-items:baseline;gap:8px;font-size:14.5px;font-weight:700;color:var(--mut)}
.wleg i{flex:none;width:11px;height:11px;border-radius:4px;background:var(--c);translate:0 1px}
.wleg b{color:var(--fg);font-family:Fredoka,sans-serif;font-weight:600;font-size:17px}
.tbl{overflow-x:auto;border-radius:var(--r);border:1.5px solid var(--line);background:var(--card)}
.tbl table{width:100%;border-collapse:collapse;font-size:15px}
.tbl th,.tbl td{text-align:left;padding:13px 16px;border-bottom:1px solid var(--line);vertical-align:top}
.tbl thead th{font-size:12.5px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:var(--mut);background:rgba(160,150,255,.06)}
.tbl tbody th{font-weight:900;white-space:nowrap}
.tbl td{color:var(--mut);font-weight:700}
.tbl tr:last-child th,.tbl tr:last-child td{border-bottom:0}
.cmp tbody tr:last-child{background:linear-gradient(90deg,color-mix(in srgb,var(--pjc) 18%,transparent),transparent)}
.cmp tbody tr:last-child td{color:var(--fg)}
.us{color:var(--pjc)}
.cmp table{min-width:760px}
.fin td{font-family:Fredoka,sans-serif;font-weight:500;font-size:16.5px;color:var(--fg);text-align:right}
.fin thead th:not(:first-child){text-align:right}
.neg{color:#ff9aa8}
.pos{color:var(--ok)}
.risk tbody th{white-space:normal;width:34%}
.pn{display:inline-block;font-size:12px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:var(--pjc);margin-bottom:8px}
.phases p,.seas p,.trades p{color:var(--mut);font-size:15px}
.phases .ph0{border-color:color-mix(in srgb,var(--pjc) 50%,transparent)}
.seas b{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:19px;margin-bottom:4px}
.ex h3{margin-bottom:12px}
.exrow{display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-bottom:1px dashed var(--line);font-weight:700;color:var(--mut)}
.exrow b{font-family:Fredoka,sans-serif;font-weight:600;font-size:18px;color:var(--fg);white-space:nowrap}
.exrow.hi b{color:var(--ok)}
.road{display:grid;padding:10px 26px}
.ro{display:grid;grid-template-columns:104px minmax(0,1fr);gap:16px;align-items:center;padding:14px 0;border-bottom:1px dashed var(--line)}
.ro:last-child{border:0}
.ro b{font-size:12.5px;font-weight:900;letter-spacing:.05em;text-transform:uppercase;text-align:center;padding:5px 0;border-radius:999px;background:rgba(160,150,255,.12);color:var(--mut)}
.ro.done b{background:rgba(79,224,166,.16);color:var(--ok)}
.ro.now b{background:linear-gradient(145deg,var(--pjc),var(--pjd));color:#fff}
.ro span{font-weight:700}
.ro em{display:block;font-style:normal;font-size:13.5px;color:var(--mut);margin-top:2px}
.kpis .num{font-size:clamp(30px,3vw,40px);margin-bottom:6px}
.invest .kick{color:#bfe0ff}
.fund{display:grid;gap:12px;margin:18px 0 6px}
.fund div{display:flex;gap:14px;align-items:flex-start}
.fund b{flex:none;width:32px;height:32px;border-radius:11px;display:grid;place-items:center;font-family:Fredoka,sans-serif;font-weight:600;background:linear-gradient(145deg,var(--pjc),var(--pjd));color:#fff}
.fund span{color:var(--mut);font-weight:700}
.fund strong{color:var(--fg)}
@media (max-width:980px){.g5{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:640px){.g5{grid-template-columns:repeat(2,minmax(0,1fr))}.wleg{grid-template-columns:minmax(0,1fr)}.ro{grid-template-columns:78px minmax(0,1fr);gap:12px}.road{padding:6px 18px}.tbl th,.tbl td{padding:11px 12px}.sub{margin-top:28px}}
`;

  return {
    key: 'mxp', code: 'mXp', name: 'MaxPerts', c: '#5aa8ff', d: '#2459d6', on: '#fff',
    sector: 'Home services', category: 'LifestyleApplication', os: 'Android',
    badges: [['flag', 'Flagship'], ['', 'Coming to Android']],
    title: 'MaxPerts: verified plumbers, electricians and AC techs, minutes away | xuMax',
    desc: 'MaxPerts is an Uber-style Android marketplace for Pakistan: hire nearby verified plumbers, electricians, AC technicians, carpenters, painters and labourers, agree a price, track them live with SOS, and rate. 0% commission for workers, forever. Now raising funding.',
    h1: 'Skilled hands, <em>minutes away</em>',
    lead: 'MaxPerts connects households in Pakistan with nearby verified plumbers, electricians, AC technicians, carpenters, painters and labourers, the way Uber connects riders with drivers. Pick a trade, agree a price, track the worker live, and rate. Workers keep 100% of what they earn.',
    note: '<span lang="ur-Latn">“Kaam ka banda, minutes mein.”</span> Our flagship project, now raising funding.',
    waMsg: 'Hi xuMax, I saw MaxPerts and I’d like to know more.', mailSubject: 'MaxPerts',
    nav: [['model', 'Model'], ['numbers', 'Numbers'], ['invest', 'Invest']],
    before, after, css,
    howTitle: 'Booking a MaxPert takes a minute', howSub: 'One app, two modes. On first open you choose “I need work done” or “I am a MaxPert”.',
    steps: [
      ['Describe the job', 'Tap a trade, pick a problem tile like “AC not cooling” or record a 30-second voice note, and add photos.'],
      ['Get offers', 'The request goes to online MaxPerts within 5 km (10 km if needed). Offers arrive with photo, rating, distance, ETA and price.'],
      ['Hire and track', 'Hire one, watch them on a live map, and read out a 4-digit start code when they arrive.'],
      ['Complete and rate', 'Confirm the job, pay the agreed price, and rate with stars and quick tags. One tap to hire again.']
    ],
    featTitle: 'What makes MaxPerts different', featSub: 'An open marketplace, not a managed menu.',
    features: [
      ['cash', '0% worker commission', 'Workers keep 100% of the agreed price. That is the core reason good tradespeople will choose MaxPerts.'],
      ['users', 'Choose your worker', 'See real profiles, ratings, distance and a price offer, instead of being assigned someone.'],
      ['globe', 'Icon-first Urdu UI', 'Big icons, Urdu and English, voice prompts and voice notes for workers with limited literacy.'],
      ['map', 'Live tracking and SOS', 'Location shared only during the job, a start code on arrival, and SOS on both sides.'],
      ['shield', 'Verified and rated', 'CNIC scan, selfie match and admin approval, then a MaxPert Score built on quality and punctuality.'],
      ['truck', 'Heavy trades too', 'Masons, labourers and construction contractors, which managed platforms mostly skip.']
    ],
    whoTitle: 'For households, workers and the people backing them',
    who: ['Families who need a plumber today', 'Women and elderly residents who want verified, tracked workers', 'Electricians, plumbers, AC technicians, carpenters, painters', 'Daily-wage labourers at the chowk', 'Housing societies, schools, hospitals and offices', 'Investors backing Pakistani startups'],
    faq: [
      ['Is MaxPerts available now?', 'The app is built and working. The public pilot launches on Google Play in Faisalabad after a closed beta. Message us on WhatsApp to hear the day it goes live.'],
      ['How much do workers pay?', 'Nothing, ever. MaxPerts takes 0% commission from workers and will never charge them for placement.'],
      ['How does MaxPerts make money?', 'A platform fee paid in-app by the hirer: free for the first 6 months in each city, then 5% capped at Rs 500, then 10%. It only switches on once 80% of requests get an offer within 10 minutes and 30% of hirers rebook within 60 days.'],
      ['How are workers verified?', 'Each MaxPert scans their CNIC (read on the phone by OCR), takes a live selfie that is matched to the card, and is approved by our team within 24 hours. We do not claim NADRA database checks; a licensed KYC partner comes later.'],
      ['What keeps hirers safe?', 'Verified workers, a 4-digit start code on arrival, live tracking only during the job, SOS on both sides, disputes within 7 days and a 7-day re-work guarantee on in-app jobs.'],
      ['Where does it launch?', 'Faisalabad first, through the ABWA Knowledge Village network, with 300 verified MaxPerts live before hirer marketing starts. Lahore and Islamabad/Rawalpindi come next.'],
      ['I want to invest. What next?', 'Message us on WhatsApp or email ' + site.email + '. We will send the business plan and set up a call with the founder.']
    ],
    ctaTitle: 'Let’s put a MaxPert on every street', ctaText: 'Investor, partner, housing society, or a skilled worker who wants in early? Talk to us directly.'
  };
};
