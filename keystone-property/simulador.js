/* Keystone · portfolio simulator: drag properties to "With Keystone" and drag the vacancy and fee handles on the chart.
   Mouse, touch (pointer events) and keyboard (Enter moves a property; arrow keys move the handles). Sample data. */
(function () {
  'use strict';
  var raiz = document.getElementById('simulador');
  if (!raiz) return;
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IMOVEIS = [
    { id: 'a', nome: '2-bed apartment', onde: 'Maple Heights', aluguel: 1850, valor: 310000 },
    { id: 'b', nome: 'Furnished studio', onde: 'College Hill', aluguel: 1250, valor: 195000 },
    { id: 'c', nome: '3-bed single-story house', onde: 'Willow Creek', aluguel: 2900, valor: 485000 },
    { id: 'd', nome: '650 sq ft office suite', onde: 'Lakeview', aluguel: 2200, valor: 360000 },
    { id: 'e', nome: '3-bed apartment', onde: 'Botanical Park', aluguel: 2600, valor: 440000 }
  ];
  var VAC_KEYSTONE = 0.8, INAD_PROPRIA = 0.035;
  var st = { keystone: { a: true, c: true }, vac: 2.5, taxa: 8 };
  var brl = function (v) { v = Math.round(v); return (v < 0 ? '−$' : '$') + Math.abs(v).toLocaleString('en-US'); };
  var pct = function (v) { return v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%'; };

  raiz.innerHTML =
    '<p class="sim-instr" id="sim-instr">Drag properties into the Keystone column (or tap them and press Enter). On the chart, drag the vacancy and fee handles; with a keyboard, use the arrow keys.</p>' +
    '<div class="sim">' +
      '<div class="sim-zonas"><div class="sim-zona" data-zona="proprio" aria-labelledby="z1"><h3 id="z1">Self-managed</h3><p class="mini">You advertise, collect and handle repairs</p><ul class="sim-lista"></ul></div>' +
      '<div class="sim-zona zona-prisma" data-zona="keystone" aria-labelledby="z2"><h3 id="z2">Managed by Keystone</h3><p class="mini">Rent collection, guaranty, payouts and maintenance</p><ul class="sim-lista"></ul></div></div>' +
      '<div class="sim-res">' +
        '<div class="sim-ctl"><svg class="sim-svg" viewBox="0 0 480 196" aria-hidden="false"></svg></div>' +
        '<div class="sim-num">' +
          '<div><span>Payout per month</span><strong data-s="mes">$0</strong></div>' +
          '<div><span>Annual yield</span><strong data-s="rend">0%</strong></div>' +
          '<div><span>Net per year</span><strong data-s="ano">$0</strong></div>' +
        '</div>' +
        '<div class="sim-comp" aria-live="polite">' +
          '<div class="sc-l"><span>Self-managed</span><i><em class="sc-b sc-prop"></em></i><b data-s="prop">$0</b></div>' +
          '<div class="sc-l"><span>With Keystone</span><i><em class="sc-b sc-pri"></em></i><b data-s="pri">$0</b></div>' +
          '<p class="sc-dif" data-s="dif"></p>' +
        '</div>' +
        '<a href="#" class="bt bt-pri" id="sim-cta">Have Keystone manage these</a>' +
        '<p class="nota">Sample simulation: vacancy with Keystone of 0.8 months per year, with the lease guaranty covering late payments; self-managed, an average 3.5% loss to late or unpaid rent. Not a guarantee of results.</p>' +
      '</div>' +
    '</div>';

  var $ = function (s) { return raiz.querySelector(s); };
  var listas = { proprio: raiz.querySelector('[data-zona="proprio"] .sim-lista'), keystone: raiz.querySelector('[data-zona="keystone"] .sim-lista') };

  function cartoes() {
    ['proprio', 'keystone'].forEach(function (z) {
      var itens = IMOVEIS.filter(function (i) { return !!st.keystone[i.id] === (z === 'keystone'); });
      listas[z].innerHTML = itens.map(function (i) {
        return '<li><button type="button" class="sim-card" data-id="' + i.id + '" aria-describedby="sim-instr" aria-label="' + i.nome + ', ' + i.onde + ', rent ' + brl(i.aluguel) + '. Press Enter to move to ' + (z === 'keystone' ? 'self-managed' : 'managed by Keystone') + '">' +
          '<span class="pega" aria-hidden="true">⠿</span><span class="sc-t"><b>' + i.nome + '</b><small>' + i.onde + ' · ' + brl(i.aluguel) + '/mo</small></span><span class="seta-c" aria-hidden="true">' + (z === 'keystone' ? '←' : '→') + '</span></button></li>';
      }).join('') || '<li class="vazio">' + (z === 'keystone' ? 'Drag a property here' : 'All properties are with Keystone') + '</li>';
    });
  }

  // ---------- control chart (vacancy and fee) ----------
  var G = { l: 16, r: 464, y1: 62, y2: 154 };
  var VAC = { min: 0, max: 6, passo: 0.5 }, TAX = { min: 5, max: 12, passo: 0.5 };
  function xDe(v, f) { return G.l + (G.r - G.l) * (v - f.min) / (f.max - f.min); }
  function svgCtl() {
    var sv = $('.sim-svg'), larg = sv.getBoundingClientRect().width || 480, W = larg < 460 ? 380 : 480;
    sv.setAttribute('viewBox', '0 0 ' + W + ' 196'); G.r = W - 16;
    var s = '', mesW = (G.r - G.l) / 12;
    s += '<text class="s-rot" x="' + G.l + '" y="22">Vacant when self-managed: <tspan class="s-val">' + st.vac.toLocaleString('en-US') + (st.vac === 1 ? ' month' : ' months') + ' per year</tspan></text>';
    for (var m = 0; m < 12; m++) {
      var vazio = Math.max(0, Math.min(1, st.vac - m));
      s += '<rect class="s-mes" x="' + (G.l + m * mesW + 1) + '" y="34" width="' + (mesW - 2) + '" height="26" rx="2"/>';
      if (vazio > 0) s += '<rect class="s-vazio" x="' + (G.l + m * mesW + 1) + '" y="34" width="' + ((mesW - 2) * vazio) + '" height="26" rx="2"/>';
    }
    var xv = G.l + mesW * st.vac;
    s += '<g class="s-pega" role="slider" tabindex="0" data-c="vac" aria-label="Vacant months per year, self-managed" aria-valuemin="0" aria-valuemax="6" aria-valuenow="' + st.vac + '" aria-valuetext="' + st.vac.toLocaleString('en-US') + (st.vac === 1 ? ' month' : ' months') + '"><rect class="s-hit" x="' + (xv - 22) + '" y="26" width="44" height="42"/><line x1="' + xv + '" x2="' + xv + '" y1="30" y2="64"/><circle cx="' + xv + '" cy="47" r="11"/><path d="M' + (xv - 4) + ' 43v8M' + (xv + 4) + ' 43v8"/></g>';
    var xt = xDe(st.taxa, TAX);
    s += '<text class="s-rot" x="' + G.l + '" y="112">Management fee: <tspan class="s-val">' + st.taxa.toLocaleString('en-US') + '%</tspan><tspan class="s-ref">' + (st.taxa === 8 ? '  · our rate' : '  · Keystone: 8%') + '</tspan></text>';
    s += '<line class="s-trilho" x1="' + G.l + '" x2="' + G.r + '" y1="' + G.y2 + '" y2="' + G.y2 + '"/><line class="s-trilho-on" x1="' + G.l + '" x2="' + xt + '" y1="' + G.y2 + '" y2="' + G.y2 + '"/>';
    for (var t = TAX.min; t <= TAX.max; t++) s += '<line class="s-tick" x1="' + xDe(t, TAX) + '" x2="' + xDe(t, TAX) + '" y1="' + (G.y2 + 9) + '" y2="' + (G.y2 + 14) + '"/><text class="s-tx" x="' + xDe(t, TAX) + '" y="' + (G.y2 + 30) + '" text-anchor="middle">' + t + '%</text>';
    s += '<line class="s-marco" x1="' + xDe(8, TAX) + '" x2="' + xDe(8, TAX) + '" y1="' + (G.y2 - 12) + '" y2="' + (G.y2 + 12) + '"/>';
    s += '<g class="s-pega" role="slider" tabindex="0" data-c="taxa" aria-label="Management fee" aria-valuemin="5" aria-valuemax="12" aria-valuenow="' + st.taxa + '" aria-valuetext="' + st.taxa.toLocaleString('en-US') + '%"><rect class="s-hit" x="' + (xt - 22) + '" y="' + (G.y2 - 22) + '" width="44" height="44"/><circle cx="' + xt + '" cy="' + G.y2 + '" r="11"/><path d="M' + (xt - 4) + ' ' + (G.y2 - 4) + 'v8M' + (xt + 4) + ' ' + (G.y2 - 4) + 'v8"/></g>';
    var svg = $('.sim-svg'), foco = document.activeElement && document.activeElement.closest && document.activeElement.closest('.s-pega');
    var qual = foco ? foco.getAttribute('data-c') : null;
    svg.innerHTML = s;
    if (qual) { var n = svg.querySelector('[data-c="' + qual + '"]'); if (n) n.focus(); }
  }

  // ---------- numbers ----------
  function contar(el, para, f) {
    var de = el._v || 0; el._v = para;
    if (reduz) { el.textContent = f(para); return; }
    cancelAnimationFrame(el._r); var t0 = performance.now();
    (function p(t) { var q = Math.min(1, (t - t0) / 650), e = 1 - Math.pow(1 - q, 3); el.textContent = f(de + (para - de) * e); if (q < 1) el._r = requestAnimationFrame(p); })(t0);
  }
  function calcular() {
    var sel = IMOVEIS.filter(function (i) { return st.keystone[i.id]; });
    var alug = sel.reduce(function (a, i) { return a + i.aluguel; }, 0), valor = sel.reduce(function (a, i) { return a + i.valor; }, 0);
    var prop = alug * (12 - st.vac) - alug * 12 * INAD_PROPRIA;
    var pri = alug * (12 - VAC_KEYSTONE) * (1 - st.taxa / 100);
    contar($('[data-s="mes"]'), pri / 12, brl);
    contar($('[data-s="ano"]'), pri, brl);
    contar($('[data-s="rend"]'), valor ? pri / valor * 100 : 0, pct);
    contar($('[data-s="prop"]'), Math.max(0, prop), brl);
    contar($('[data-s="pri"]'), pri, brl);
    var mx = Math.max(prop, pri, 1);
    $('.sc-prop').style.width = (sel.length ? 100 * Math.max(0, prop) / mx : 0) + '%';
    $('.sc-pri').style.width = (sel.length ? 100 * pri / mx : 0) + '%';
    var dif = pri - prop;
    $('[data-s="dif"]').innerHTML = !sel.length ? 'Drag at least one property into the Keystone column.' :
      (dif >= 0 ? 'With Keystone, <b class="sobe">' + brl(dif) + ' more</b> per year on ' + (sel.length > 1 ? 'these ' + sel.length + ' properties' : 'this property') + ', with no advertising or rent chasing.' :
        'Self-managing earns <b class="desce">' + brl(-dif) + ' more</b>, if vacancy stays at ' + st.vac.toLocaleString('en-US') + (st.vac === 1 ? ' month' : ' months') + ' and you handle everything yourself.');
    var msg = 'Hi Keystone! I ran the simulator on your website and I\'d like you to manage: ' + (sel.map(function (i) { return i.nome + ' (' + i.onde + ')'; }).join('; ') || 'my properties') + '. Estimated payout: ' + brl(pri / 12) + ' per month.';
    $('#sim-cta').setAttribute('data-wa', msg);
  }
  function tudo() { cartoes(); svgCtl(); calcular(); }

  // ---------- drag properties ----------
  function mover(id, paraKeystone, focar) {
    if (!!st.keystone[id] === paraKeystone) return;
    if (paraKeystone) st.keystone[id] = true; else delete st.keystone[id];
    cartoes(); calcular();
    var b = raiz.querySelector('.sim-card[data-id="' + id + '"]');
    if (b) { b.classList.add('chegou'); setTimeout(function () { b.classList.remove('chegou'); }, 400); if (focar) b.focus(); }
    var i = IMOVEIS.filter(function (x) { return x.id === id; })[0];
    if (window.PR) window.PR.aviso(i.nome + (paraKeystone ? ' is now with Keystone.' : ' is back to self-managed.'));
  }
  var arr = null, ignorar = false;
  raiz.addEventListener('pointerdown', function (e) {
    var c = e.target.closest('.sim-card'); if (!c || e.button > 0) return;
    arr = { id: c.dataset.id, el: c, x0: e.clientX, y0: e.clientY, ativo: false, fant: null, pid: e.pointerId };
  });
  addEventListener('pointermove', function (e) {
    if (!arr || e.pointerId !== arr.pid) return;
    var dx = e.clientX - arr.x0, dy = e.clientY - arr.y0;
    if (!arr.ativo) {
      if (Math.hypot(dx, dy) < 6) return;
      arr.ativo = true; var r = arr.el.getBoundingClientRect();
      arr.fant = arr.el.cloneNode(true); arr.fant.className = 'sim-card fantasma'; arr.fant.removeAttribute('data-id');
      arr.fant.style.width = r.width + 'px'; arr.fant.style.left = r.left + 'px'; arr.fant.style.top = r.top + 'px';
      document.body.appendChild(arr.fant); arr.el.classList.add('saiu'); raiz.classList.add('arrastando');
      var a0 = arr; a0.rolar = setInterval(function () { if (a0.y == null) return; var v = a0.y > innerHeight - 90 ? 14 : a0.y < 90 ? -14 : 0; if (v) { scrollBy(0, v); marcarZona(a0.x, a0.y); } }, 16);
    }
    e.preventDefault();
    arr.fant.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(1.5deg)';
    arr.x = e.clientX; arr.y = e.clientY; marcarZona(e.clientX, e.clientY);
  }, { passive: false });
  function marcarZona(x, y) { var z = zonaEm(x, y); raiz.querySelectorAll('.sim-zona').forEach(function (n) { n.classList.toggle('sobre', n === z); }); }
  function zonaEm(x, y) {
    var zs = raiz.querySelectorAll('.sim-zona');
    for (var i = 0; i < zs.length; i++) { var r = zs[i].getBoundingClientRect(); if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return zs[i]; }
    return null;
  }
  function soltar(e) {
    if (!arr || e.pointerId !== arr.pid) return;
    var a = arr; arr = null;
    if (!a.ativo) return;
    clearInterval(a.rolar);
    var z = zonaEm(e.clientX, e.clientY);
    a.fant.remove(); a.el.classList.remove('saiu'); raiz.classList.remove('arrastando');
    raiz.querySelectorAll('.sim-zona').forEach(function (n) { n.classList.remove('sobre'); });
    ignorar = true; setTimeout(function () { ignorar = false; }, 60);
    if (z) mover(a.id, z.dataset.zona === 'keystone', false);
  }
  addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
  raiz.addEventListener('click', function (e) {
    var c = e.target.closest('.sim-card'); if (!c) return;
    if (ignorar) return;
    mover(c.dataset.id, !st.keystone[c.dataset.id], true);
  });
  // prevent page scrolling on touch while a card is being dragged
  raiz.addEventListener('touchmove', function (e) { if (arr && arr.ativo) e.preventDefault(); }, { passive: false });

  // ---------- drag the chart handles ----------
  var svg = $('.sim-svg'), ctl = null;
  function valorDe(e, c) {
    var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    var p = pt.matrixTransform(svg.getScreenCTM().inverse());
    if (c === 'vac') { var v = (p.x - G.l) / ((G.r - G.l) / 12); return Math.max(VAC.min, Math.min(VAC.max, Math.round(v / VAC.passo) * VAC.passo)); }
    var t = TAX.min + (p.x - G.l) / (G.r - G.l) * (TAX.max - TAX.min); return Math.max(TAX.min, Math.min(TAX.max, Math.round(t / TAX.passo) * TAX.passo));
  }
  function ajustar(c, v) { if (st[c] === v) return; st[c] = v; svgCtl(); calcular(); }
  svg.addEventListener('pointerdown', function (e) {
    var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var y = p.matrixTransform(svg.getScreenCTM().inverse()).y;
    var g = e.target.closest('.s-pega'); ctl = g ? g.getAttribute('data-c') : (y < 90 ? 'vac' : 'taxa');
    svg.setPointerCapture(e.pointerId); svg.classList.add('pegando'); ajustar(ctl, valorDe(e, ctl)); e.preventDefault();
  });
  svg.addEventListener('pointermove', function (e) { if (ctl) ajustar(ctl, valorDe(e, ctl)); });
  function fim() { ctl = null; svg.classList.remove('pegando'); }
  svg.addEventListener('pointerup', fim); svg.addEventListener('pointercancel', fim);
  svg.addEventListener('keydown', function (e) {
    var g = e.target.closest('.s-pega'); if (!g) return;
    var c = g.getAttribute('data-c'), f = c === 'vac' ? VAC : TAX, v = st[c];
    var mapa = { ArrowRight: f.passo, ArrowUp: f.passo, ArrowLeft: -f.passo, ArrowDown: -f.passo, PageUp: 1, PageDown: -1 };
    if (e.key === 'Home') v = f.min; else if (e.key === 'End') v = f.max; else if (mapa[e.key] != null) v += mapa[e.key]; else return;
    e.preventDefault(); ajustar(c, Math.max(f.min, Math.min(f.max, v)));
  });

  tudo();
})();
