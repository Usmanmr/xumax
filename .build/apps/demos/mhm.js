// MaxHospitalManager demo: live ward bed board, admissions, discharge and cleaning, plus an OPD token queue.
module.exports = {
  html: `
<div class="x-head"><span>Ward 3 · Medical · live</span><b class="hm-bpm">72 bpm</b></div>
<svg class="hm-ecg" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 24h40l6-11 8 23 7-30 7 18h46l6-11 8 23 7-30 7 18h46l6-11 8 23 7-30 7 18h30"/></svg>
<div class="hm-kpis"><div><b class="k-occ"></b><span>Occupied</span></div><div><b class="k-free"></b><span>Free</span></div><div><b class="k-cln"></b><span>Cleaning</span></div><div><b class="k-rate"></b><span>Occupancy</span></div></div>
<div class="hm-beds"></div>
<p class="hm-hint">Tap a bed: occupied → discharge → cleaning → free.</p>
<div class="hm-row"><button type="button" class="x-btn hm-admit">Admit a patient</button><div class="hm-opd"><span>OPD now serving</span><b class="hm-tok">Token 14</b><button type="button" class="x-btn soft hm-next">Call next</button></div></div>`,
  css: `
.hm-ecg{display:block;width:100%;height:40px;margin-bottom:12px}
.hm-ecg path{fill:none;stroke:var(--pjc);stroke-width:2.2;stroke-linejoin:round;stroke-dasharray:420;animation:hmEcg 2.6s linear infinite;filter:drop-shadow(0 0 5px var(--pjc))}
@keyframes hmEcg{from{stroke-dashoffset:840}to{stroke-dashoffset:0}}
.hm-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:12px}
.hm-kpis div{border-radius:14px;background:rgba(160,150,255,.08);padding:8px 6px;text-align:center}
.hm-kpis b{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:20px}
.hm-kpis span{font-size:11.5px;font-weight:800;color:var(--mut)}
.hm-beds{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.hm-bed{border:1.5px solid var(--line2);border-radius:16px;padding:10px 8px;text-align:left;cursor:pointer;background:rgba(160,150,255,.06);display:flex;flex-direction:column;gap:2px;min-height:74px;transition:background .3s,border-color .3s,transform .25s var(--back)}
.hm-bed:hover{transform:translateY(-2px)}
.hm-bed b{font-size:13px;font-weight:900}
.hm-bed span{font-size:11.5px;font-weight:900;text-transform:uppercase;letter-spacing:.04em}
.hm-bed small{font-size:12px;font-weight:700;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hm-bed.occ{border-color:color-mix(in srgb,var(--pjc) 60%,transparent);background:color-mix(in srgb,var(--pjc) 14%,transparent)}
.hm-bed.occ span{color:var(--pjt)}
.hm-bed.free span{color:var(--ok)}
.hm-bed.cln{border-color:rgba(255,197,61,.5);background:rgba(255,197,61,.08)}
.hm-bed.cln span{color:var(--warn)}
.hm-bed.pop{animation:hmPop .6s var(--back)}
@keyframes hmPop{40%{transform:scale(1.07)}}
.hm-hint{font-size:13px;color:var(--mut);font-weight:700;margin:10px 0 12px}
.hm-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
.hm-opd{display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:800;color:var(--mut)}
.hm-opd b{font-family:Fredoka,sans-serif;font-weight:600;font-size:17px;color:var(--fg)}
@media (max-width:420px){.hm-beds{grid-template-columns:repeat(2,minmax(0,1fr))}.hm-kpis b{font-size:17px}}
`,
  js: function (root) {
    var NAMES = ['M. Akram', 'Shazia B.', 'Tariq M.', 'Nasreen A.', 'Imran K.', 'Farzana R.', 'Yousaf H.', 'Rukhsana S.'];
    var START = [['occ', 'Rashid A.'], ['free'], ['occ', 'Parveen K.'], ['cln'], ['occ', 'Khalid M.'], ['occ', 'Saima T.'], ['free'], ['occ', 'Nadeem Z.']];
    var beds, tok, ni, popI = -1;
    var $ = function (s) { return root.querySelector(s); };
    function reset() { beds = START.map(function (b) { return b.slice(); }); tok = 14; ni = 0; draw(); }
    function draw() {
      var c = { occ: 0, free: 0, cln: 0 };
      beds.forEach(function (b) { c[b[0]]++; });
      $('.k-occ').textContent = c.occ; $('.k-free').textContent = c.free; $('.k-cln').textContent = c.cln;
      $('.k-rate').textContent = Math.round(c.occ / beds.length * 100) + '%';
      $('.hm-tok').textContent = 'Token ' + tok;
      var L = { occ: 'Occupied', free: 'Free', cln: 'Cleaning' };
      $('.hm-beds').innerHTML = beds.map(function (b, i) {
        return '<button type="button" class="hm-bed ' + b[0] + (i === popI ? ' pop' : '') + '" data-bed="' + i + '"><b>Bed ' + (i + 1) + '</b><span>' + L[b[0]] + '</span><small>' + (b[1] || (b[0] === 'cln' ? 'Housekeeping' : 'Ready')) + '</small></button>';
      }).join('');
      popI = -1;
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.reset != null) return reset();
      if (b.dataset.bed) {
        var i = +b.dataset.bed, bd = beds[i];
        if (bd[0] === 'occ') { xToast(root, bd[1] + ' discharged from Bed ' + (i + 1) + '. Sent for cleaning.'); beds[i] = ['cln']; }
        else if (bd[0] === 'cln') { beds[i] = ['free']; xToast(root, 'Bed ' + (i + 1) + ' is clean and free.'); }
        else { var n = NAMES[ni++ % NAMES.length]; beds[i] = ['occ', n]; xToast(root, n + ' admitted to Bed ' + (i + 1) + '.'); }
        popI = i; draw();
      } else if (b.classList.contains('hm-admit')) {
        var f = beds.findIndex(function (x) { return x[0] === 'free'; });
        if (f < 0) { var cl = beds.findIndex(function (x) { return x[0] === 'cln'; }); xToast(root, cl < 0 ? 'Ward full. Discharge a patient first.' : 'No free bed. Bed ' + (cl + 1) + ' is being cleaned.'); return; }
        var nm = NAMES[ni++ % NAMES.length]; beds[f] = ['occ', nm]; popI = f; draw(); xToast(root, nm + ' admitted to Bed ' + (f + 1) + '.');
      } else if (b.classList.contains('hm-next')) { tok++; draw(); xToast(root, 'Token ' + tok + ', please go to Room 4.'); }
    });
    reset();
  }
};
