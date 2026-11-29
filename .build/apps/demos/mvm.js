// MaxVehicleManager demo: a van runs the morning route; each stop is logged with time and passenger.
module.exports = {
  html: `
<div class="x-head"><span>Van 3 · Route A · morning shift</span><b class="vm-cnt">0 on board</b></div>
<svg class="vm-map" viewBox="0 0 300 150" aria-hidden="true">
  <path class="vm-grid" d="M0 30H300M0 75H300M0 120H300M50 0V150M125 0V150M200 0V150M265 0V150"/>
  <path class="vm-rd" d="M24 124 L92 46 L150 110 L214 40 L274 92"/>
  <path class="vm-done" pathLength="100" d="M24 124 L92 46 L150 110 L214 40 L274 92"/>
  <g transform="translate(24 124)"><rect x="-11" y="-11" width="22" height="22" rx="6" class="vm-depot"/><text y="26" class="vm-lb">Depot</text></g>
  <g class="vm-pin" data-i="1" transform="translate(92 46)"><circle r="11"/><text y="4" class="vm-in">A</text><text y="-17" class="vm-lb">Ali</text></g>
  <g class="vm-pin" data-i="2" transform="translate(150 110)"><circle r="11"/><text y="4" class="vm-in">B</text><text y="28" class="vm-lb">Sara</text></g>
  <g class="vm-pin" data-i="3" transform="translate(214 40)"><circle r="11"/><text y="4" class="vm-in">C</text><text y="-17" class="vm-lb">Umar</text></g>
  <g transform="translate(274 92)"><rect x="-13" y="-12" width="26" height="24" rx="4" class="vm-off"/><path d="M-6-5h4v4h-4zM2-5h4v4h-4zM-6 2h4v4h-4zM2 2h4v4h-4z" class="vm-win"/><text y="28" class="vm-lb">Office</text></g>
  <g class="vm-van"><rect x="-13" y="-9" width="26" height="15" rx="4"/><path d="M5-7h5l3 5v4H5z" class="vm-glass"/><circle cx="-6" cy="7" r="3" class="vm-ty"/><circle cx="7" cy="7" r="3" class="vm-ty"/></g>
</svg>
<ol class="vm-log"></ol>
<button type="button" class="x-btn vm-go" style="width:100%">Start the route</button>`,
  css: `
.vm-map{display:block;width:100%;height:auto;border-radius:16px;background:rgba(160,150,255,.06);margin-bottom:12px}
.vm-grid{stroke:rgba(160,150,255,.12);stroke-width:1}
.vm-rd{fill:none;stroke:rgba(160,150,255,.3);stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.vm-done{fill:none;stroke:var(--pjc);stroke-width:4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100;stroke-dashoffset:100;transition:stroke-dashoffset 1.4s var(--ease)}
.vm-depot{fill:#2c2878;stroke:var(--pjc);stroke-width:1.5}
.vm-pin circle{fill:#2c2878;stroke:var(--pjc);stroke-width:2;transition:fill .4s}
.vm-pin.got circle{fill:var(--pjc)}
.vm-pin.got .vm-in{fill:var(--on)}
.vm-in{font:900 11px Nunito,sans-serif;fill:#fff;text-anchor:middle}
.vm-lb{font:800 10.5px Nunito,sans-serif;fill:var(--mut);text-anchor:middle}
.vm-off{fill:#2c2878;stroke:var(--mut);stroke-width:1.5}
.vm-win{fill:var(--mut)}
.vm-van rect{fill:#fff;stroke:#14134a;stroke-width:1.2}
.vm-glass{fill:#9ccaff}
.vm-ty{fill:#14134a}
.vm-van{transition:transform 1.4s var(--ease)}
.vm-log{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:6px;min-height:40px}
.vm-log li{display:flex;gap:10px;align-items:baseline;font-size:13.5px;font-weight:700;animation:vmIn .5s var(--back) both}
.vm-log li b{font-family:Fredoka,sans-serif;font-weight:600;color:var(--pjt);min-width:46px}
.vm-log li.idle{color:var(--mut);animation:none}
@keyframes vmIn{from{opacity:0;translate:-10px 0}}
`,
  js: function (root) {
    var P = [[24, 124], [92, 46], [150, 110], [214, 40], [274, 92]];
    var FR = [0, 26.6, 49.8, 74.6, 100];
    var NAMES = ['', 'Ali (Nursing)', 'Sara (Pharmacy)', 'Umar (Radiology)'];
    var TIMES = ['07:30', '07:41', '07:49', '07:58', '08:09'];
    var at, log;
    var $ = function (s) { return root.querySelector(s); };
    var van = $('.vm-van');
    function place(i, instant) { if (instant) van.style.transition = 'none'; van.style.transform = 'translate(' + P[i][0] + 'px,' + (P[i][1] - 14) + 'px)'; if (instant) { van.getBoundingClientRect(); van.style.transition = ''; } }
    function reset() { at = -1; log = []; place(0, true); $('.vm-done').style.strokeDashoffset = 100; root.querySelectorAll('.vm-pin').forEach(function (p) { p.classList.remove('got'); }); draw(); }
    function draw() {
      $('.vm-log').innerHTML = log.length ? log.map(function (l) { return '<li><b>' + l[0] + '</b><span>' + l[1] + '</span></li>'; }).join('') : '<li class="idle">The log fills in as the driver taps each stop.</li>';
      var on = Math.max(0, Math.min(at, 3));
      $('.vm-cnt').textContent = (at >= 4 ? 0 : on) + ' on board';
      var b = $('.vm-go');
      b.textContent = at < 0 ? 'Start the route' : at < 3 ? 'Next stop: ' + 'ABC'[at] : at === 3 ? 'Drop everyone at the office' : 'Run it again';
    }
    function move(i) { place(i); $('.vm-done').style.strokeDashoffset = 100 - FR[i]; }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.reset != null) return reset();
      if (!b.classList.contains('vm-go')) return;
      if (at >= 4) return reset();
      if (at < 0) { at = 0; log.push([TIMES[0], 'Van 3 left the depot · driver Javed']); draw(); return; }
      at++; move(at);
      if (at <= 3) { log.push([TIMES[at], 'Picked up ' + NAMES[at] + ' at Stop ' + 'ABC'[at - 1]]); root.querySelector('.vm-pin[data-i="' + at + '"]').classList.add('got'); }
      else { log.push([TIMES[4], 'Dropped 3 staff at the office · route complete']); xToast(root, 'Route A complete. Every pickup and drop-off is logged.'); }
      if (log.length > 4) log = log.slice(-4);
      draw();
    });
    reset();
  }
};
