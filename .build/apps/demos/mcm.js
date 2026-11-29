// MaxCampusManager demo: pick a campus, mark today's attendance, submit, and see who falls below 75%.
module.exports = {
  html: `
<div class="x-head"><span class="cm-camp" role="group" aria-label="Campus"></span></div>
<div class="x-head"><span class="cm-cls"></span><b class="cm-count"></b></div>
<div class="cm-grid"></div>
<p class="cm-hint">Tap a student to mark them absent today. The percentage is their attendance this term.</p>
<div class="cm-res" hidden></div>
<button type="button" class="x-btn cm-go" style="width:100%">Submit today’s attendance</button>`,
  css: `
.cm-camp{display:flex;flex-wrap:wrap;gap:6px}
.cm-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:10px}
.cm-st{border:1.5px solid var(--line2);border-radius:16px;background:rgba(160,150,255,.07);padding:10px 4px 8px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;transition:border-color .25s,background .25s,transform .25s var(--back)}
.cm-st:hover{transform:translateY(-2px)}
.cm-st i{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:900;font-size:13px;background:linear-gradient(145deg,var(--pjc),var(--pjd));color:var(--on);transition:filter .25s}
.cm-st b{font-size:12.5px;font-weight:900}
.cm-st small{font-size:11.5px;font-weight:900;color:var(--ok)}
.cm-st small.low{color:var(--warn)}
.cm-st.ab{border-color:rgba(255,107,129,.6);background:rgba(255,107,129,.1)}
.cm-st.ab i{filter:grayscale(1) brightness(.7)}
.cm-st.ab b::after{content:" · absent";color:var(--bad)}
.cm-hint{font-size:13px;color:var(--mut);font-weight:700;margin:0 0 12px}
.cm-res{border-radius:16px;padding:12px 14px;margin-bottom:12px;background:rgba(255,197,61,.1);border:1px solid rgba(255,197,61,.4);font-weight:800;font-size:14px}
.cm-res.ok{background:rgba(79,224,166,.1);border-color:rgba(79,224,166,.4)}
.cm-res b{color:var(--warn)}
.cm-res.ok b{color:var(--ok)}
@media (max-width:420px){.cm-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
`,
  js: function (root) {
    var CAMPUS = [
      { n: 'Medical College', c: 'MBBS · Year 3 · Group B', s: [['Ayesha K', 92], ['Saad R', 88], ['Bilal M', 81], ['Hina N', 95], ['Zain A', 75.6], ['Fatima T', 84], ['Usama Q', 77], ['Maryam I', 90], ['Rehan S', 86], ['Noor K', 79], ['Ali H', 93], ['Sana M', 75.4]] },
      { n: 'Nursing College', c: 'BSc Nursing · Year 2', s: [['Amna R', 89], ['Kiran S', 76], ['Hamza T', 91], ['Iqra N', 83], ['Laiba A', 75.8], ['Rabia K', 94], ['Tayyab M', 80], ['Mahnoor F', 87], ['Sidra J', 78], ['Hassan Z', 92], ['Aqsa B', 85], ['Umer D', 75.2]] },
      { n: 'University', c: 'BS Computer Science · Section A', s: [['Ahmed S', 90], ['Zoya R', 82], ['Danish K', 76.1], ['Mehak A', 95], ['Faizan T', 79], ['Hira Q', 88], ['Junaid M', 75.5], ['Areeba N', 91], ['Saim H', 84], ['Eman K', 87], ['Talha B', 78], ['Warda F', 93]] }
    ];
    var HELD = 40, camp = 0, ab = {}, done = false;
    var $ = function (s) { return root.querySelector(s); };
    var pct = function (p, absent) { return (p * HELD + (absent ? 0 : 100)) / (HELD + 1); };
    var ini = function (n) { return n.split(' ').map(function (w) { return w[0]; }).join(''); };
    function draw() {
      var C = CAMPUS[camp];
      $('.cm-camp').innerHTML = CAMPUS.map(function (x, i) { return '<button type="button" class="x-chip' + (i === camp ? ' on' : '') + '" data-camp="' + i + '">' + x.n + '</button>'; }).join('');
      $('.cm-cls').textContent = C.c;
      var absent = Object.keys(ab).length;
      $('.cm-count').textContent = (C.s.length - absent) + ' of ' + C.s.length + ' present';
      $('.cm-grid').innerHTML = C.s.map(function (s, i) {
        var p = done ? pct(s[1], ab[i]) : s[1];
        return '<button type="button" class="cm-st' + (ab[i] ? ' ab' : '') + '" data-st="' + i + '"' + (done ? ' disabled' : '') + ' aria-pressed="' + !!ab[i] + '"><i>' + ini(s[0]) + '</i><b>' + s[0].split(' ')[0] + '</b><small class="' + (p < 75 ? 'low' : '') + '">' + p.toFixed(1) + '%</small></button>';
      }).join('');
      var res = $('.cm-res'), btn = $('.cm-go');
      if (done) {
        var low = C.s.map(function (s, i) { return [s[0], pct(s[1], ab[i])]; }).filter(function (x) { return x[1] < 75; });
        res.hidden = false; res.className = 'cm-res' + (low.length ? '' : ' ok');
        res.innerHTML = low.length ? '<b>Below 75%:</b> ' + low.map(function (x) { return x[0] + ' (' + x[1].toFixed(1) + '%)'; }).join(', ') + '. Flagged for follow-up before it breaks the attendance rule.'
          : '<b>Saved.</b> Everyone is above 75%. Try marking Zain or Sana absent.';
        btn.textContent = 'Take tomorrow’s attendance';
      } else { res.hidden = true; btn.textContent = 'Submit today’s attendance'; }
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.reset != null) { ab = {}; done = false; camp = 0; draw(); }
      else if (b.dataset.camp) { camp = +b.dataset.camp; ab = {}; done = false; draw(); }
      else if (b.dataset.st) { var i = +b.dataset.st; if (ab[i]) delete ab[i]; else ab[i] = 1; draw(); }
      else if (b.classList.contains('cm-go')) {
        if (done) { ab = {}; done = false; draw(); return; }
        done = true; draw(); xToast(root, 'Attendance saved for ' + CAMPUS[camp].c);
      }
    });
    draw();
  }
};
