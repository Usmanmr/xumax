// MaxAppointmentManager demo: the day's slots; book a free slot, call the next patient in.
module.exports = {
  html: `
<div class="x-head"><span>Dr. Saima's clinic · today</span><b class="am-cnt"></b></div>
<div class="am-now"><span>Now seeing</span><b class="am-cur">—</b><span class="am-nx"></span></div>
<div class="am-slots"></div>
<p class="am-hint">Tap a free slot to book the next caller.</p>
<button type="button" class="x-btn am-go" style="width:100%">Call the next patient in</button>`,
  css: `
.am-now{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px;padding:12px 14px;border-radius:16px;margin-bottom:12px;background:linear-gradient(135deg,color-mix(in srgb,var(--pjc) 22%,transparent),transparent);border:1px solid color-mix(in srgb,var(--pjc) 40%,transparent);font-size:12.5px;font-weight:800;color:var(--mut)}
.am-now b{font-family:Fredoka,sans-serif;font-weight:600;font-size:20px;color:var(--fg)}
.am-nx{margin-left:auto}
.am-slots{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.am-s{border:1.5px solid var(--line2);border-radius:14px;padding:9px 10px;text-align:left;background:rgba(160,150,255,.08);cursor:pointer;display:flex;flex-direction:column;gap:2px;min-height:60px;transition:background .3s,border-color .3s,transform .25s var(--back)}
.am-s:hover{transform:translateY(-2px)}
.am-s span{font-size:11.5px;font-weight:900;color:var(--mut)}
.am-s b{font-size:13.5px;font-weight:900}
.am-s.free{border-style:dashed;background:transparent}
.am-s.free b{color:var(--mut);font-weight:800}
.am-s.seen{opacity:.55}
.am-s.seen b{text-decoration:line-through}
.am-s.cur{border-color:var(--pjc);background:color-mix(in srgb,var(--pjc) 18%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--pjc) 25%,transparent)}
.am-s.pop{animation:amPop .6s var(--back)}
@keyframes amPop{40%{transform:scale(1.08)}}
.am-hint{font-size:13px;color:var(--mut);font-weight:700;margin:10px 0 12px}
@media (max-width:420px){.am-slots{grid-template-columns:repeat(2,minmax(0,1fr))}}
`,
  js: function (root) {
    var TIMES = ['9:00', '9:20', '9:40', '10:00', '10:20', '10:40', '11:00', '11:20'];
    var START = ['Ahmed', 'Fatima', '', 'Zara', '', 'Hina', 'Bilal', ''];
    var CALLERS = ['Nadia', 'Kashif', 'Amina', 'Sohail', 'Rida'];
    var slots, cur, ci, pop = -1;
    var $ = function (s) { return root.querySelector(s); };
    function reset() { slots = START.map(function (n) { return { n: n, seen: false }; }); cur = -1; ci = 0; draw(); }
    function nextIdx(from) { for (var i = from + 1; i < slots.length; i++) if (slots[i].n && !slots[i].seen) return i; return -1; }
    function draw() {
      var booked = slots.filter(function (s) { return s.n; }).length;
      $('.am-cnt').textContent = booked + ' patients · ' + (slots.length - booked) + ' free';
      $('.am-cur').textContent = cur >= 0 ? slots[cur].n + ' · ' + TIMES[cur] : 'Not started';
      var nx = nextIdx(cur);
      $('.am-nx').textContent = nx >= 0 ? 'Next: ' + slots[nx].n + ', ' + TIMES[nx] : 'No one waiting';
      $('.am-slots').innerHTML = slots.map(function (s, i) {
        var cls = !s.n ? 'free' : i === cur ? 'cur' : s.seen ? 'seen' : '';
        return '<button type="button" class="am-s ' + cls + (i === pop ? ' pop' : '') + '" data-slot="' + i + '"' + (s.n ? ' aria-disabled="true"' : '') + '><span>' + TIMES[i] + '</span><b>' + (s.n || 'Free') + '</b></button>';
      }).join('');
      pop = -1;
      $('.am-go').textContent = cur < 0 ? 'Start the day: call the first patient' : nx >= 0 ? 'Call ' + slots[nx].n + ' in' : 'Day finished · start again';
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.reset != null) return reset();
      if (b.dataset.slot) {
        var i = +b.dataset.slot;
        if (slots[i].n) { xToast(root, TIMES[i] + ' is already booked for ' + slots[i].n + '.'); return; }
        if (i < cur) { xToast(root, 'That time has passed. Pick a later slot.'); return; }
        slots[i].n = CALLERS[ci++ % CALLERS.length]; pop = i; draw(); xToast(root, slots[i].n + ' booked for ' + TIMES[i] + '.'); return;
      }
      if (b.classList.contains('am-go')) {
        var nx = nextIdx(cur);
        if (nx < 0) { if (cur >= 0) slots[cur].seen = true; return reset(); }
        if (cur >= 0) slots[cur].seen = true;
        cur = nx; pop = nx; draw(); xToast(root, slots[nx].n + ', the doctor will see you now.');
      }
    });
    reset();
  }
};
