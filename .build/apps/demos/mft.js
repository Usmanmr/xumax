// MaxFamilyTree demo: grow the tree a generation at a time, switch phone/computer view, tap a person for details.
module.exports = {
  html: `
<div class="x-head"><span class="ft-seg" role="group" aria-label="View"><button type="button" class="x-chip" data-view="phone">Phone</button><button type="button" class="x-chip on" data-view="pc">Computer</button></span><b class="ft-cnt"></b></div>
<div class="ft-frame"><svg class="ft-tree" viewBox="0 0 300 170" aria-hidden="true"></svg></div>
<div class="ft-info">Tap anyone in the tree to see where they fit.</div>
<button type="button" class="x-btn ft-go" style="width:100%">Add the next generation</button>`,
  css: `
.ft-frame{margin:0 auto 12px;border-radius:18px;border:1.5px solid var(--line2);background:rgba(160,150,255,.05);padding:10px;transition:max-width .6s var(--ease);max-width:100%}
.ft-frame.phone{max-width:260px;border-width:6px;border-color:#2c2878;border-radius:26px}
.ft-tree{display:block;width:100%;height:auto}
.ft-e{fill:none;stroke:rgba(160,150,255,.45);stroke-width:1.6;stroke-dasharray:300;stroke-dashoffset:300;transition:stroke-dashoffset .9s var(--ease)}
.ft-e.on{stroke-dashoffset:0}
.ft-n{cursor:pointer;opacity:0;transform-box:fill-box;transform-origin:center;scale:.3;transition:opacity .4s,scale .5s var(--back)}
.ft-n.on{opacity:1;scale:1}
.ft-n circle{fill:#2c2878;stroke:var(--pjc);stroke-width:2;transition:fill .25s}
.ft-n.sel circle,.ft-n:hover circle{fill:var(--pjc)}
.ft-n text{font:900 10px Nunito,sans-serif;fill:#fff;text-anchor:middle;pointer-events:none}
.ft-n.sel text{fill:var(--on)}
.ft-n .nm{font:800 8.5px Nunito,sans-serif;fill:var(--mut)}
.ft-info{min-height:44px;border-radius:14px;padding:10px 12px;background:rgba(160,150,255,.08);font-size:13.5px;font-weight:700;color:var(--mut);margin-bottom:12px}
.ft-info b{color:var(--fg)}
`,
  js: function (root) {
    var PEOPLE = [
      { id: 'D', n: 'Dada Rahim', g: 1, x: 128, y: 22 }, { id: 'N', n: 'Dadi Noor', g: 1, x: 172, y: 22 },
      { id: 'A', n: 'Aslam', g: 2, x: 60, y: 82, p: 'DN' }, { id: 'S', n: 'Shahid', g: 2, x: 150, y: 82, p: 'DN' }, { id: 'R', n: 'Rubina', g: 2, x: 240, y: 82, p: 'DN' },
      { id: 'Z', n: 'Zara', g: 3, x: 34, y: 142, p: 'A' }, { id: 'H', n: 'Hamza', g: 3, x: 86, y: 142, p: 'A' }, { id: 'M', n: 'Mahnoor', g: 3, x: 128, y: 142, p: 'S' },
      { id: 'I', n: 'Ibrahim', g: 3, x: 172, y: 142, p: 'S' }, { id: 'F', n: 'Fiza', g: 3, x: 218, y: 142, p: 'R' }, { id: 'U', n: 'Usman', g: 3, x: 262, y: 142, p: 'R' }
    ];
    var gen, sel = null;
    var $ = function (s) { return root.querySelector(s); };
    var by = {}; PEOPLE.forEach(function (p) { by[p.id] = p; });
    var svg = $('.ft-tree');
    // edges: couple line, then elbow lines from each couple/parent down to children
    var edges = '<path class="ft-e" data-g="1" d="M137 22H163"/>' +
      '<path class="ft-e" data-g="2" d="M150 22V52H60V73M150 52V73M150 52H240V73"/>' +
      '<path class="ft-e" data-g="3" d="M60 91V112H34V133M60 112H86V133M150 91V112H128V133M150 112H172V133M240 91V112H218V133M240 112H262V133"/>';
    svg.innerHTML = edges + PEOPLE.map(function (p) {
      return '<g class="ft-n" data-id="' + p.id + '" data-g="' + p.g + '" tabindex="0" role="button" aria-label="' + p.n + '"><circle cx="' + p.x + '" cy="' + p.y + '" r="' + (p.g === 3 ? 9 : 10) + '"/><text x="' + p.x + '" y="' + (p.y + 3.5) + '">' + p.n.split(' ').pop()[0] + '</text><text class="nm" x="' + p.x + '" y="' + (p.y + (p.g === 1 ? -14 : 21)) + '">' + p.n.split(' ').pop() + '</text></g>';
    }).join('');
    function draw() {
      svg.querySelectorAll('[data-g]').forEach(function (el) { el.classList.toggle('on', +el.dataset.g <= gen); });
      svg.querySelectorAll('.ft-n').forEach(function (el) { el.classList.toggle('sel', el.dataset.id === sel); });
      var shown = PEOPLE.filter(function (p) { return p.g <= gen; }).length;
      $('.ft-cnt').textContent = shown + ' people · ' + gen + (gen === 1 ? ' generation' : ' generations');
      $('.ft-go').textContent = gen < 3 ? 'Add the next generation' : 'Start again';
      var info = $('.ft-info');
      if (!sel) { info.innerHTML = 'Tap anyone in the tree to see where they fit.'; return; }
      var p = by[sel], kids = PEOPLE.filter(function (k) { return k.p && k.p.indexOf(p.id) >= 0 && k.g <= gen; });
      var par = p.p ? p.p.split('').map(function (i) { return by[i].n; }).join(' & ') : null;
      info.innerHTML = '<b>' + p.n + '</b> · generation ' + p.g + (par ? ' · child of ' + par : '') + (kids.length ? ' · parent of ' + kids.map(function (k) { return k.n; }).join(', ') : '');
    }
    root.addEventListener('click', function (e) {
      var n = e.target.closest('.ft-n'); if (n && n.classList.contains('on')) { sel = n.dataset.id; return draw(); }
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.reset != null) { gen = 1; sel = null; return draw(); }
      if (b.dataset.view) { root.querySelectorAll('[data-view]').forEach(function (x) { x.classList.toggle('on', x === b); }); $('.ft-frame').classList.toggle('phone', b.dataset.view === 'phone'); return; }
      if (b.classList.contains('ft-go')) { if (gen >= 3) { gen = 1; sel = null; } else gen++; draw(); }
    });
    root.addEventListener('keydown', function (e) { var n = e.target.closest && e.target.closest('.ft-n'); if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); n.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
    gen = 1; draw();
  }
};
