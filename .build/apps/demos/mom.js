// MaxOrderManager demo: an order arrives in a chat, the customer pays by link, and it moves to delivered.
module.exports = {
  html: `
<div class="x-head"><b class="om-id"></b><span class="om-ch" role="group" aria-label="Channel"></span></div>
<div class="om-chat"></div>
<div class="om-steps" aria-hidden="true"><span class="om-line"><i></i></span></div>
<div class="om-kpis"><div><b class="k-o">12</b><span>Orders today</span></div><div><b class="k-p">9</b><span>Paid</span></div><div><b class="k-d">4</b><span>To deliver</span></div></div>
<button type="button" class="x-btn om-go" style="width:100%"></button>`,
  css: `
.om-ch{display:flex;gap:6px;flex-wrap:wrap}
.om-chat{display:flex;flex-direction:column;gap:8px;min-height:120px;margin-bottom:14px;padding:12px;border-radius:16px;background:rgba(160,150,255,.06)}
.om-b{max-width:84%;padding:9px 13px;border-radius:16px;font-size:13.5px;font-weight:700;animation:omIn .45s var(--back) both}
.om-b.in{align-self:flex-start;background:rgba(255,255,255,.1);border-bottom-left-radius:5px}
.om-b.out{align-self:flex-end;background:linear-gradient(145deg,var(--pjc),var(--pjd));color:var(--on);border-bottom-right-radius:5px}
.om-pay{display:block;margin-top:8px;border:0;border-radius:12px;padding:9px 12px;width:100%;font-weight:900;font-size:13.5px;background:#fff;color:#b8238f;cursor:pointer}
.om-pay:disabled{background:rgba(255,255,255,.4);color:#fff;cursor:default}
@keyframes omIn{from{opacity:0;translate:0 10px}}
.om-steps{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));margin-bottom:14px}
.om-line{position:absolute;left:10%;right:10%;top:9px;height:4px;border-radius:4px;background:rgba(160,150,255,.2)}
.om-line i{display:block;height:100%;border-radius:4px;background:var(--pjc);width:0;transition:width .6s var(--ease)}
.om-st{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:800;color:var(--mut);text-align:center}
.om-st b{width:22px;height:22px;border-radius:50%;background:#2c2878;border:3px solid rgba(160,150,255,.4);transition:background .4s,border-color .4s,scale .4s var(--back)}
.om-st.on{color:var(--fg)}
.om-st.on b{background:var(--pjc);border-color:#fff}
.om-st.cur b{scale:1.2;box-shadow:0 0 0 6px color-mix(in srgb,var(--pjc) 30%,transparent)}
.om-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:12px}
.om-kpis div{border-radius:14px;background:rgba(160,150,255,.08);padding:8px;text-align:center}
.om-kpis b{display:block;font-family:Fredoka,sans-serif;font-weight:600;font-size:20px}
.om-kpis span{font-size:11.5px;font-weight:800;color:var(--mut)}
`,
  js: function (root) {
    var CH = [
      ['WhatsApp group', '2 lawn suits, size M please. How do I pay?', 6400],
      ['Instagram', 'Is the chocolate cake for 8 available Saturday?', 3200],
      ['Facebook', 'I’ll take the brass lamp. Can you deliver to Gulberg?', 4800]
    ];
    var STEPS = ['Order', 'Paid', 'Packed', 'On the way', 'Delivered'];
    var ch = 0, step = 0, no = 318, k = [12, 9, 4];
    var $ = function (s) { return root.querySelector(s); };
    var rs = function (v) { return 'Rs ' + v.toLocaleString('en-US'); };
    $('.om-steps').insertAdjacentHTML('beforeend', STEPS.map(function (s, i) { return '<span class="om-st" data-s="' + i + '"><b></b>' + s + '</span>'; }).join(''));
    function draw() {
      var c = CH[ch];
      $('.om-id').textContent = 'Order #' + no + ' · ' + c[0];
      $('.om-ch').innerHTML = CH.map(function (x, i) { return '<button type="button" class="x-chip' + (i === ch ? ' on' : '') + '" data-ch="' + i + '">' + x[0].split(' ')[0] + '</button>'; }).join('');
      var h = '<div class="om-b in">' + c[1] + '</div>';
      h += '<div class="om-b out">Thanks! Here’s your secure payment link.<button type="button" class="om-pay"' + (step >= 1 ? ' disabled' : '') + '>' + (step >= 1 ? '✓ Paid ' + rs(c[2]) : 'Pay ' + rs(c[2]) + ' online') + '</button></div>';
      if (step >= 2) h += '<div class="om-b out">Your order is packed 📦</div>';
      if (step >= 3) h += '<div class="om-b out">On the way with our rider. Track it here anytime.</div>';
      if (step >= 4) h += '<div class="om-b in">Received, thank you! ❤️</div>';
      $('.om-chat').innerHTML = h;
      root.querySelectorAll('.om-st').forEach(function (el, i) { el.classList.toggle('on', i <= step); el.classList.toggle('cur', i === step); });
      $('.om-line i').style.width = (step / 4 * 100) + '%';
      $('.k-o').textContent = k[0]; $('.k-p').textContent = k[1]; $('.k-d').textContent = k[2];
      $('.om-go').textContent = step === 0 ? 'Customer pays the link' : step === 1 ? 'Mark as packed' : step === 2 ? 'Hand to the rider' : step === 3 ? 'Mark as delivered' : 'Next order';
    }
    function next() {
      if (step >= 4) { ch = (ch + 1) % CH.length; no++; step = 0; k[0]++; draw(); return; }
      step++;
      if (step === 1) { k[1]++; k[2]++; xToast(root, 'Payment received: ' + rs(CH[ch][2]) + '. Order marked paid.'); }
      if (step === 4) { k[2]--; xToast(root, 'Delivered. Order #' + no + ' is complete.'); }
      draw();
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.reset != null) { ch = 0; step = 0; no = 318; k = [12, 9, 4]; return draw(); }
      if (b.dataset.ch) { ch = +b.dataset.ch; step = 0; return draw(); }
      if (b.classList.contains('om-pay') && step === 0) return next();
      if (b.classList.contains('om-go')) next();
    });
    draw();
  }
};
