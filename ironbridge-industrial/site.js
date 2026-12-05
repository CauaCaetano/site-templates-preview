/* Ironbridge Industrial · site behavior (static template: no data or files are sent to any server). */

/* ==========================================================================
   SITE CONFIG — edit these values for your business.
   whatsapp: international number, digits only (country code + number), e.g. '15550100100'.
             Leave empty ('') to fall back to email.
   email:    address used by the "Send by email" buttons (opens the visitor's mail app).
   ========================================================================== */
var SITE_CONFIG = {
  whatsapp: '15550100100',
  email: 'hello@example.com'
};

(function () {
  'use strict';
  var doc = document, VX = window.VX || { obras: [], etapas: [], categorias: [] };
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return [].slice.call((el || doc).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var num = function (n) { return Number(n).toLocaleString('en-US'); };
  var EMAIL = SITE_CONFIG.email;
  var sqft = function (m2) { return num(Math.round(m2 * 10.7639 / 100) * 100); };
  var seta = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg>';

  // Opens WhatsApp with a prefilled message; falls back to email when no number is configured.
  function enviarWA(msg) {
    var n = String(SITE_CONFIG.whatsapp || '').replace(/\D/g, '');
    if (n) window.open('https://wa.me/' + n + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    else location.href = mailto('Message from the website', msg);
  }
  // Links with data-wa="..." open WhatsApp with that message (the href stays as a no-JS fallback).
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-wa]');
    if (!a) return;
    e.preventDefault(); enviarWA(a.getAttribute('data-wa'));
  });
  function mailto(assunto, corpo) { return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo.slice(0, 1800)); }
  function copiar(txt, bt) {
    var ok = function () { var t = bt.textContent; bt.textContent = 'Message copied'; setTimeout(function () { bt.textContent = t; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () { fallback(); });
    else fallback();
    function fallback() { var a = doc.createElement('textarea'); a.value = txt; doc.body.appendChild(a); a.select(); try { doc.execCommand('copy'); ok(); } catch (e) {} a.remove(); }
  }

  // ---------- mobile menu ----------
  var bm = $('.bt-menu'), menu = $('#menu'), topo = $('.topo');
  function alturaTopo() { if (topo) doc.documentElement.style.setProperty('--topo-h', Math.max(0, topo.getBoundingClientRect().bottom) + 'px'); }
  if (bm && menu) {
    bm.addEventListener('click', function () {
      alturaTopo();
      var ab = bm.getAttribute('aria-expanded') !== 'true';
      bm.setAttribute('aria-expanded', ab); bm.setAttribute('aria-label', ab ? 'Close menu' : 'Open menu');
      menu.classList.toggle('aberto', ab); doc.body.style.overflow = ab ? 'hidden' : '';
    });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('aberto')) bm.click(); });
    addEventListener('resize', function () { if (innerWidth > 1080 && menu.classList.contains('aberto')) bm.click(); });
  }

  // ---------- reveal on scroll and counters ----------
  function contar(el) {
    var alvo = parseFloat(el.getAttribute('data-conta')), dur = 1600, t0 = null, suf = el.getAttribute('data-suf') || '';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.firstChild.nodeValue = num(alvo); return; }
    function passo(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.firstChild.nodeValue = num(Math.round(alvo * e)) + suf;
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (ents) {
    ents.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('vis');
      if (en.target.hasAttribute('data-conta')) contar(en.target);
      io.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function observar(els) { els.forEach(function (el) { if (io) io.observe(el); else { el.classList.add('vis'); if (el.hasAttribute('data-conta')) el.firstChild.nodeValue = num(el.getAttribute('data-conta')); } }); }

  // ---------- delivery model steps ----------
  var et = $('#etapas');
  if (et && VX.etapas.length) {
    var bts = VX.etapas.map(function (e, i) { return '<button type="button" class="etapa-bt" role="tab" id="et-' + i + '" aria-controls="et-painel" aria-selected="' + (i === 0) + '"><span class="no">' + String(i + 1).padStart(2, '0') + '</span><span class="nm">' + esc(e[0]) + '</span></button>'; }).join('');
    et.innerHTML = '<i class="barra" aria-hidden="true"></i>' + bts;
    et.setAttribute('role', 'tablist'); et.setAttribute('aria-label', 'Delivery model steps');
    var painel = $('#et-painel');
    var mostrar = function (i) {
      var e = VX.etapas[i];
      $$('.etapa-bt', et).forEach(function (b, k) { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
      $('.barra', et).style.width = (i / (VX.etapas.length - 1) * (100 - 100 / VX.etapas.length)) + '%';
      painel.setAttribute('aria-labelledby', 'et-' + i);
      painel.innerHTML = '<div><p class="cod claro"><b>' + String(i + 1).padStart(2, '0') + '/07</b> Step</p><h3>' + esc(e[0]) + '</h3><p>' + esc(e[1]) + '</p><p class="entrega">Step deliverable: ' + esc(e[3]) + '</p></div><ul>' + e[2].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    };
    et.addEventListener('click', function (ev) { var b = ev.target.closest('.etapa-bt'); if (b) mostrar($$('.etapa-bt', et).indexOf(b)); });
    et.addEventListener('keydown', function (ev) {
      var bs = $$('.etapa-bt', et), i = bs.indexOf(doc.activeElement); if (i < 0) return;
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { ev.preventDefault(); var n = (i + (ev.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length; mostrar(n); bs[n].focus(); }
    });
    mostrar(0);
    var mob = $('#etapas-mob');
    if (mob) mob.innerHTML = VX.etapas.map(function (e, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary><b>' + String(i + 1).padStart(2, '0') + '</b>' + esc(e[0]) + '</summary><div class="det">' + esc(e[1]) + '<ul>' + e[2].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></details>'; }).join('');
  }

  // ---------- project cards ----------
  function cartao(o) {
    return '<a class="obra-card rev" href="project.html?id=' + o.id + '"><figure><img src="' + pvimg(o.fotos[0][0]) + '" alt="' + esc(o.fotos[0][1]) + ' (illustrative photo)" width="800" height="600" loading="lazy"><span class="tag">' + esc(o.tag) + '</span><span class="cod-o">' + o.cod + '</span></figure>' +
      '<div class="obra-card-tx"><h3>' + esc(o.nome) + '</h3><p class="local">' + esc(o.local) + '</p><dl class="ficha-mini"><div><dt>Area</dt><dd>' + num(o.area) + ' m²</dd></div><div><dt>Steel</dt><dd>' + num(o.aco) + ' t</dd></div><div><dt>Schedule</dt><dd>' + o.prazo + ' months</dd></div></dl></div></a>';
  }
  var lista = $('#obras-lista');
  if (lista) {
    var lim = parseInt(lista.getAttribute('data-limite') || '0', 10), filtros = $('#filtros'), res = $('#filtros-res');
    var desenhar = function (cat) {
      var os = VX.obras.filter(function (o) { return !cat || cat === 'todas' || o.cats.indexOf(cat) >= 0; });
      if (lim) os = os.slice(0, lim);
      lista.innerHTML = os.length ? os.map(cartao).join('') : '<p class="vazio-msg">No sample projects in this category.</p>';
      if (res) res.textContent = os.length + (os.length === 1 ? ' illustrative project' : ' illustrative projects') + (cat && cat !== 'todas' ? ' in ' + (VX.categorias.filter(function (c) { return c.id === cat; })[0] || {}).nome : '');
      observar($$('.rev', lista));
    };
    if (filtros) {
      filtros.innerHTML = '<button type="button" class="filtro" data-cat="todas" aria-pressed="true">All <span>' + VX.obras.length + '</span></button>' + VX.categorias.map(function (c) {
        return '<button type="button" class="filtro" data-cat="' + c.id + '" aria-pressed="false">' + esc(c.nome) + ' <span>' + VX.obras.filter(function (o) { return o.cats.indexOf(c.id) >= 0; }).length + '</span></button>';
      }).join('');
      var aplicar = function (cat) {
        $$('.filtro', filtros).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cat') === cat); });
        desenhar(cat);
      };
      filtros.addEventListener('click', function (e) {
        var b = e.target.closest('.filtro'); if (!b) return;
        var c = b.getAttribute('data-cat'); aplicar(c);
        try { history.replaceState(null, '', c === 'todas' ? 'projects.html' : 'projects.html?cat=' + c); } catch (er) {}
      });
      var q = new URLSearchParams(location.search).get('cat');
      aplicar(VX.categorias.some(function (c) { return c.id === q; }) ? q : 'todas');
    } else desenhar();
  }

  // ---------- illustrative site plan (SVG generated from the data) ----------
  function planta(o) {
    var p = o.planta, W = p.larg, L = p.comp;
    var VW = 1000, VH = 560, mx = 90, my = 90, aw = VW - 2 * mx, ah = VH - 2 * my, k = Math.min(aw / L, ah / W);
    var bw = L * k, bh = W * k, x0 = (VW - bw) / 2, y0 = (VH - bh) / 2, s = [];
    s.push('<svg viewBox="0 0 ' + VW + ' ' + VH + '" role="img" aria-label="Illustrative site plan of ' + esc(o.nome) + ': ' + num(L) + ' by ' + num(W) + ' meters, ' + p.docas + ' dock doors"><defs><pattern id="hach" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#DCE2E3" stroke-width="3"/></pattern><pattern id="hach2" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#E77B36" stroke-width="1.4"/></pattern></defs>');
    s.push('<rect x="' + (x0 - 40) + '" y="' + (y0 - 40) + '" width="' + (bw + 80) + '" height="' + (bh + 80) + '" fill="url(#hach)"/>');
    s.push('<rect x="' + x0 + '" y="' + y0 + '" width="' + bw + '" height="' + bh + '" fill="#fff" stroke="#153746" stroke-width="3"/>');
    var i, x, y;
    for (i = 0; i <= p.modulos; i++) {
      x = x0 + bw * i / p.modulos;
      s.push('<line x1="' + x + '" y1="' + (y0 - 52) + '" x2="' + x + '" y2="' + (y0 + bh + 10) + '" stroke="#738188" stroke-width=".8" stroke-dasharray="10 4 2 4"/>');
      s.push('<circle cx="' + x + '" cy="' + (y0 - 62) + '" r="10" fill="#fff" stroke="#738188"/><text x="' + x + '" y="' + (y0 - 58) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#29343A">' + (i + 1) + '</text>');
    }
    for (i = 0; i <= p.vaos; i++) {
      y = y0 + bh * i / p.vaos;
      s.push('<line x1="' + (x0 - 52) + '" y1="' + y + '" x2="' + (x0 + bw + 10) + '" y2="' + y + '" stroke="#738188" stroke-width=".8" stroke-dasharray="10 4 2 4"/>');
      s.push('<circle cx="' + (x0 - 62) + '" cy="' + y + '" r="10" fill="#fff" stroke="#738188"/><text x="' + (x0 - 62) + '" y="' + (y + 4) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#29343A">' + String.fromCharCode(65 + i) + '</text>');
      for (var j = 0; j <= p.modulos; j++) s.push('<rect x="' + (x0 + bw * j / p.modulos - 3) + '" y="' + (y - 3) + '" width="6" height="6" fill="#153746"/>');
    }
    if (p.mezanino) s.push('<rect x="' + (x0 + 6) + '" y="' + (y0 + 6) + '" width="' + (bw / p.modulos * 2 - 12) + '" height="' + (bh / p.vaos * 2 - 12) + '" fill="url(#hach2)" stroke="#E77B36"/>');
    var porLado = Math.ceil(p.docas / p.docasLados), dw = Math.min(16, bw / porLado * .6);
    for (var l = 0; l < p.docasLados; l++) {
      var yy = l === 0 ? y0 + bh : y0 - 14, n = l === 0 ? porLado : p.docas - porLado;
      for (i = 0; i < n; i++) { x = x0 + bw * (i + .5) / porLado - dw / 2; s.push('<rect x="' + x + '" y="' + yy + '" width="' + dw + '" height="14" fill="#E77B36"/>'); }
    }
    s.push('<line x1="' + x0 + '" y1="' + (y0 + bh + 58) + '" x2="' + (x0 + bw) + '" y2="' + (y0 + bh + 58) + '" stroke="#29343A"/><line x1="' + x0 + '" y1="' + (y0 + bh + 50) + '" x2="' + x0 + '" y2="' + (y0 + bh + 66) + '" stroke="#29343A"/><line x1="' + (x0 + bw) + '" y1="' + (y0 + bh + 50) + '" x2="' + (x0 + bw) + '" y2="' + (y0 + bh + 66) + '" stroke="#29343A"/>');
    s.push('<text x="' + (x0 + bw / 2) + '" y="' + (y0 + bh + 76) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#29343A">' + num(L) + ' m</text>');
    s.push('<line x1="' + (x0 + bw + 40) + '" y1="' + y0 + '" x2="' + (x0 + bw + 40) + '" y2="' + (y0 + bh) + '" stroke="#29343A"/><text x="' + (x0 + bw + 52) + '" y="' + (y0 + bh / 2) + '" font-family="IBM Plex Mono, monospace" font-size="12" fill="#29343A" transform="rotate(90 ' + (x0 + bw + 52) + ' ' + (y0 + bh / 2) + ')" text-anchor="middle">' + num(W) + ' m</text>');
    s.push('<rect x="' + (x0 + bw / 2 - 190) + '" y="' + (y0 + bh / 2 - 22) + '" width="380" height="50" fill="#fff" stroke="#DCE2E3"/>');
    s.push('<text x="' + (x0 + bw / 2) + '" y="' + (y0 + bh / 2) + '" text-anchor="middle" font-family="Sora, sans-serif" font-size="16" font-weight="600" fill="#153746">' + esc(o.nome.toUpperCase()) + '</text>');
    s.push('<text x="' + (x0 + bw / 2) + '" y="' + (y0 + bh / 2 + 20) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#56636a">' + num(o.area) + ' m² · ' + p.vaos + ' bays · ' + p.docas + ' dock doors</text>');
    s.push('</svg>');
    return s.join('');
  }

  // ---------- project detail page ----------
  var raizObra = $('#obra');
  if (raizObra) {
    var id = new URLSearchParams(location.search).get('id');
    var o = VX.obras.filter(function (x) { return x.id === id; })[0];
    if (!o) {
      raizObra.innerHTML = '<section class="sec"><div class="caixa"><p class="cod"><b>404</b> Project not found</p><h1>This project is not on the list</h1><p class="lead">Choose one of the illustrative projects below.</p><div class="obras-grade">' + VX.obras.map(cartao).join('') + '</div></div></section>';
      observar($$('.rev', raizObra));
    } else {
      doc.title = o.nome + ' · Illustrative project · Ironbridge Industrial';
      var md = $('meta[name="description"]'); if (md) md.setAttribute('content', o.resumo + ' Illustrative project with fictitious data.');
      var outras = VX.obras.filter(function (x) { return x.id !== o.id; });
      var wa = 'Hi, Ironbridge Industrial! I saw the ' + o.nome + ' project on your website (' + o.cod + ', ' + num(o.area) + ' m², ' + o.modelo + ') and would like to discuss a similar project.';
      raizObra.innerHTML =
        '<section class="pag-topo"><div class="pag-topo-in"><div class="pag-topo-tx"><p class="trilha"><a href="index.html">Home</a> / <a href="projects.html">Projects</a> / ' + o.cod + '</p><p class="cod claro"><b>' + o.cod + '</b> ' + esc(o.tag) + '</p><h1>' + esc(o.nome) + '</h1><p>' + esc(o.resumo) + '</p><p><span class="selo-il">Illustrative project · fictitious data</span></p><div class="bts"><a class="bt bt-laranja" href="request-proposal.html?ref=' + o.id + '">Request a similar proposal' + seta + '</a><a class="bt bt-claro" href="contact.html" data-wa="' + esc(wa) + '">Talk to an engineer</a></div></div>' +
        '<figure class="pag-topo-foto" style="margin:0"><img src="' + pvimg(o.fotos[0][0]) + '" alt="' + esc(o.fotos[0][1]) + '" width="1600" height="1067" fetchpriority="high"><figcaption>Illustrative photo</figcaption></figure></div></section>' +
        '<div class="caixa"><dl class="obra-ficha"><div><dt>Building area</dt><dd>' + num(o.area) + ' m² (' + sqft(o.area) + ' sq ft)</dd></div><div><dt>Structural steel</dt><dd>' + num(o.aco) + ' t</dd></div><div><dt>Construction time</dt><dd>' + o.prazo + ' months</dd></div><div><dt>Delivery model</dt><dd>' + esc(o.modelo) + '</dd></div><div><dt>System</dt><dd>' + esc(o.sistema) + '</dd></div><div><dt>Location</dt><dd>' + esc(o.local) + '</dd></div><div><dt>Client</dt><dd>' + esc(o.cliente) + '</dd></div><div><dt>Code</dt><dd>' + o.cod + '</dd></div></dl></div>' +
        '<section class="sec"><div class="caixa duas"><div><p class="cod"><b>01</b> Scope delivered</p><h2>What Ironbridge delivered</h2><ul class="lista-tec">' + o.escopo.map(function (x) { return '<li><span>' + esc(x) + '</span></li>'; }).join('') + '</ul></div>' +
        '<div><p class="cod"><b>02</b> Challenges and solutions</p><h2>Where engineering made the difference</h2>' + o.desafios.map(function (d) { return '<div class="cartao" style="margin-bottom:16px"><h3>' + esc(d[0]) + '</h3><p>' + esc(d[1]) + '</p></div>'; }).join('') + '</div></div></section>' +
        '<section class="sec sec-branco"><div class="caixa"><div class="cab"><div><p class="cod"><b>03</b> Gallery</p><h2>Reference images</h2></div><p class="lead">Placeholder photos used to illustrate the type of project. Replace them with photos of your own projects.</p></div><div class="galeria">' +
        o.fotos.map(function (f, i) { return '<button type="button" data-i="' + i + '" aria-label="Enlarge photo: ' + esc(f[1]) + '"><img src="' + pvimg(f[0]) + '" alt="' + esc(f[1]) + '" width="800" height="600" loading="lazy"></button>'; }).join('') + '</div></div></section>' +
        '<section class="sec sec-malha"><div class="caixa"><div class="cab"><div><p class="cod"><b>04</b> Illustrative plan</p><h2>Schematic site layout</h2></div><p class="lead">Drawing generated from the sample data: gridlines, columns, dock doors and approximate dimensions. Not to scale and not for construction.</p></div><div class="planta-caixa"><p class="planta-dica">Swipe sideways to see the full plan</p><div class="planta-rolar">' + planta(o) + '</div><div class="planta-leg"><span><i style="background:#153746"></i>Columns</span><span><i style="background:#E77B36"></i>Dock doors</span>' + (o.planta.mezanino ? '<span><i style="background:repeating-linear-gradient(-45deg,#E77B36 0 2px,#fff 2px 5px)"></i>Mezzanine</span>' : '') + '<span><i style="background:#DCE2E3"></i>Yard and access</span></div></div>' +
        '<div class="cta-faixa"><div><h3>Running a similar operation?</h3><p>Send us your requirements and get a schedule and budget study.</p></div><a class="bt bt-laranja" href="request-proposal.html?ref=' + o.id + '">Request a proposal' + seta + '</a></div></div></section>' +
        '<section class="sec"><div class="caixa"><p class="cod"><b>05</b> Other projects</p><h2>More illustrative projects</h2><div class="obras-grade">' + outras.slice(0, 3).map(cartao).join('') + '</div><p style="margin-top:24px"><a class="bt bt-linha" href="projects.html">View all projects' + seta + '</a></p></div></section>';
      observar($$('.rev', raizObra));
      var gal = $('.galeria', raizObra); gal.classList.add('g' + o.fotos.length); galeria(gal, o.fotos);
    }
  }

  // ---------- lightbox ----------
  function galeria(g, fotos) {
    if (!g) return;
    var luz = doc.createElement('div'), i = 0, antes = null;
    luz.className = 'luz'; luz.hidden = true; luz.setAttribute('role', 'dialog'); luz.setAttribute('aria-modal', 'true'); luz.setAttribute('aria-label', 'Enlarged photo');
    luz.innerHTML = '<figure style="margin:0"><img alt=""><figcaption></figcaption></figure><button type="button" class="l-x" aria-label="Close">×</button><button type="button" class="l-ant" aria-label="Previous photo">‹</button><button type="button" class="l-prox" aria-label="Next photo">›</button>';
    doc.body.appendChild(luz);
    var ver = function (n) { i = (n + fotos.length) % fotos.length; $('img', luz).src = pvimg(fotos[i][0]); $('img', luz).alt = fotos[i][1]; $('figcaption', luz).textContent = (i + 1) + '/' + fotos.length + ' · ' + fotos[i][1] + ' · illustrative photo'; };
    var fechar = function () { luz.hidden = true; doc.body.style.overflow = ''; if (antes) antes.focus(); };
    g.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; antes = b; ver(+b.getAttribute('data-i')); luz.hidden = false; doc.body.style.overflow = 'hidden'; $('.l-x', luz).focus(); });
    luz.addEventListener('click', function (e) { if (e.target === luz || e.target.closest('.l-x')) fechar(); else if (e.target.closest('.l-ant')) ver(i - 1); else if (e.target.closest('.l-prox')) ver(i + 1); });
    doc.addEventListener('keydown', function (e) { if (luz.hidden) return; if (e.key === 'Escape') fechar(); if (e.key === 'ArrowLeft') ver(i - 1); if (e.key === 'ArrowRight') ver(i + 1); });
    var x0 = null;
    luz.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    luz.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) ver(i + (dx < 0 ? 1 : -1)); x0 = null; });
  }
  $$('.galeria[data-fotos]').forEach(function (g) {
    var fotos = $$('img', g).map(function (im) { return [im.getAttribute('src').replace(/^img\/|\.webp$/g, ''), im.alt]; });
    $$('button', g).forEach(function (b, k) { b.setAttribute('data-i', k); });
    galeria(g, fotos);
  });

  // ---------- shared form validation ----------
  function validar(campos) {
    var ok = true, primeiro = null;
    campos.forEach(function (el) {
      var c = el.closest('.campo'), msg = '', v = (el.value || '').trim();
      if (el.type === 'checkbox') { if (el.required && !el.checked) msg = 'Check this box to continue.'; }
      else if (el.required && !v) msg = 'Please fill out this field.';
      else if (v && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Please check the email address.';
      else if (v && el.getAttribute('data-tipo') === 'fone' && v.replace(/\D/g, '').length < 10) msg = 'Enter a 10-digit phone number.';
      else if (v && el.getAttribute('data-tipo') === 'cnpj' && v.replace(/\D/g, '').length !== 9) msg = 'An EIN has 9 digits.';
      else if (v && el.type === 'number' && el.min && +v < +el.min) msg = 'Minimum value: ' + el.min + '.';
      if (c) { c.classList.toggle('invalido', !!msg); var e = $('.erro', c); if (e) e.textContent = msg; }
      else if (msg) { el.setAttribute('aria-invalid', 'true'); }
      if (msg) { ok = false; el.setAttribute('aria-invalid', 'true'); if (!primeiro) primeiro = el; } else el.removeAttribute('aria-invalid');
    });
    if (primeiro) primeiro.focus();
    return ok;
  }
  function mascaraFone(el) { el.addEventListener('input', function () { var d = el.value.replace(/\D/g, '').slice(0, 10); el.value = d.length > 6 ? '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6) : d.length > 3 ? '(' + d.slice(0, 3) + ') ' + d.slice(3) : d; }); }
  // EIN mask: 00-0000000
  function mascaraCnpj(el) { el.addEventListener('input', function () { var d = el.value.replace(/\D/g, '').slice(0, 9); el.value = d.length > 2 ? d.slice(0, 2) + '-' + d.slice(2) : d; }); }
  $$('[data-tipo="fone"]').forEach(mascaraFone);
  $$('[data-tipo="cnpj"]').forEach(mascaraCnpj);
  function rotulo(el) { var c = el.closest('.campo'), l = c && $('label, .rot', c); return l ? l.childNodes[0].nodeValue.trim().replace(/\s*\*$/, '') : el.name; }
  function valor(el) { if (el.tagName === 'SELECT') return el.value ? el.options[el.selectedIndex].text : ''; return (el.value || '').trim(); }
  function painelResumo(alvo, titulo, pares, msg, assunto) {
    alvo.innerHTML = '<div class="resumo" tabindex="-1"><p class="cod"><b>OK</b> Summary checked</p><h3>' + esc(titulo) + '</h3><dl>' + pares.map(function (p) { return '<dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1]).replace(/\n/g, '<br>') + '</dd>'; }).join('') + '</dl><pre>' + esc(msg) + '</pre>' +
      '<div class="bts" style="margin-top:16px"><button type="button" class="bt bt-laranja r-wa">Send via WhatsApp' + seta + '</button><a class="bt bt-azul r-mail" href="' + mailto(assunto, msg) + '">Send by email</a><button type="button" class="bt bt-linha r-cop">Copy message</button></div>' +
      '<p class="aviso" style="margin-bottom:0"><b>Nothing has been sent yet.</b> This site does not store or transmit form data. WhatsApp opens with the message prefilled, and email opens in your own mail app, ready to send.</p></div>';
    alvo.hidden = false;
    $('.r-wa', alvo).addEventListener('click', function () { enviarWA(msg); });
    $('.r-cop', alvo).addEventListener('click', function () { copiar(msg, this); });
    $('.resumo', alvo).focus();
  }

  // ---------- contact form ----------
  var fc = $('form[data-form="contato"]');
  if (fc) {
    fc.addEventListener('submit', function (e) {
      e.preventDefault();
      var cs = $$('input, select, textarea', fc).filter(function (x) { return x.name; });
      if (!validar(cs)) return;
      var pares = cs.filter(function (x) { return x.type !== 'checkbox' && valor(x); }).map(function (x) { return [rotulo(x), valor(x)]; });
      var msg = 'Hi, Ironbridge Industrial! I found you through the website.\n' + pares.map(function (p) { return '• ' + p[0] + ': ' + p[1]; }).join('\n');
      painelResumo($('#contato-res'), 'Your message is ready', pares, msg, 'Website inquiry · ' + valor(fc.elements.empresa));
    });
  }

  // ---------- helper quiz: delivery model ----------
  var qz = $('#quiz');
  if (qz) {
    var MODELOS = {
      turnkey: ['Turnkey', 'You already have the site and want a single party responsible for design, permits, construction and handover, with a fixed price and schedule.', 'turnkey.html'],
      bts: ['Build-to-suit', 'You would rather not tie up capital: an investor buys the land and funds construction, and your company leases the custom building on a long-term lease.', 'build-to-suit.html'],
      estrutura: ['Steel or precast structure', 'You already have a design and a contractor, or prefer to buy by package: we furnish and erect the structure with our in-house engineering.', 'steel-structures.html'],
      pav: ['Paving and site infrastructure', 'The building already exists; the bottleneck is the yard, internal roads or drainage.', 'paving.html']
    };
    qz.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = qz.elements, t = f.terreno.value, c = f.capital.value, s = f.escopo.value, out = $('#quiz-res');
      if (!t || !c || !s) { out.hidden = false; out.innerHTML = '<p style="margin:0">Answer all three questions to see a recommendation.</p>'; return; }
      var k = s === 'pav' ? 'pav' : s === 'estrutura' ? 'estrutura' : (c === 'nao' || t === 'nao') ? 'bts' : 'turnkey';
      var m = MODELOS[k];
      out.hidden = false;
      out.innerHTML = '<p class="cod claro"><b>Result</b> Suggested model</p><h3>' + m[0] + '</h3><p>' + m[1] + '</p><div class="bts"><a class="bt bt-laranja" href="' + m[2] + '">Learn about this model' + seta + '</a><a class="bt bt-claro" href="request-proposal.html?modelo=' + k + '">Request a proposal</a></div><p style="margin:14px 0 0;font-size:14px;color:#a9bcc3">Automatic suggestion based on your answers. The final decision comes out of the discovery session with an engineer.</p>';
    });
  }

  // ---------- proposal request (RFP) ----------
  var rfp = $('#rfp');
  if (rfp) {
    var passo = 0, etapasR = $$('.rfp-etapa', rfp), lis = $$('.rfp-passos li'), barra = $('.rfp-barra i'), arquivos = [];
    var EXT = ['pdf', 'xlsx', 'xls', 'docx', 'dwg', 'zip'], MAX = 25 * 1024 * 1024, MAXT = 100 * 1024 * 1024, MAXN = 10;
    var q = new URLSearchParams(location.search), ref = q.get('ref'), mod = q.get('modelo');
    if (ref) { var ob = VX.obras.filter(function (x) { return x.id === ref; })[0]; if (ob && rfp.elements.descricao) rfp.elements.descricao.value = 'Reference: illustrative project ' + ob.nome + ' (' + ob.cod + ').\n'; }
    if (mod && rfp.elements.modelo) { var mp = { turnkey: 'Turnkey', bts: 'Build-to-suit', estrutura: 'Structure only (steel or precast)', pav: 'Paving and site infrastructure' }[mod]; if (mp) rfp.elements.modelo.value = mp; }
    var ir = function (n, inicial) {
      passo = n;
      etapasR.forEach(function (s, i) { s.hidden = i !== n; });
      lis.forEach(function (li, i) { li.classList.toggle('ativo', i === n); li.classList.toggle('feito', i < n); if (i === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
      barra.style.width = ((n + 1) / etapasR.length * 100) + '%';
      $('.rfp-prog').setAttribute('aria-label', 'Step ' + (n + 1) + ' of ' + etapasR.length);
      if (n === etapasR.length - 1) montarResumo();
      if (inicial) return;
      var h = $('h2', etapasR[n]); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
      rfp.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    };
    rfp.addEventListener('click', function (e) {
      if (e.target.closest('.r-prox')) {
        var cs = $$('input, select, textarea', etapasR[passo]).filter(function (x) { return x.name && x.type !== 'file'; });
        if (passo === 2 && !$$('input[name="escopo"]:checked', rfp).length) { var er = $('#escopo-erro'); er.textContent = 'Select at least one scope item.'; er.scrollIntoView({ block: 'center' }); return; }
        if (validar(cs)) ir(passo + 1);
      }
      if (e.target.closest('.r-volta')) ir(passo - 1);
    });
    rfp.addEventListener('change', function (e) { if (e.target.name === 'escopo') $('#escopo-erro').textContent = ''; });
    rfp.addEventListener('submit', function (e) { e.preventDefault(); });

    // attachments: local selection only, nothing is uploaded
    var zona = $('#solta'), inp = $('#anexos'), ul = $('#arquivos'), errs = $('#arq-erros'), tot = $('#arq-total');
    var tam = function (b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; };
    var listar = function () {
      ul.innerHTML = arquivos.map(function (f, i) { var x = f.name.split('.').pop().toUpperCase(); return '<li><span class="ext">' + esc(x) + '</span><span class="nome">' + esc(f.name) + '</span><span class="tam">' + tam(f.size) + '</span><button type="button" data-rm="' + i + '" aria-label="Remove ' + esc(f.name) + '">Remove</button></li>'; }).join('');
      var t = arquivos.reduce(function (a, f) { return a + f.size; }, 0);
      tot.textContent = arquivos.length ? arquivos.length + ' file(s) · ' + tam(t) + ' of 100 MB' : 'No files selected (optional).';
    };
    var somar = function (lista) {
      var msgs = [];
      [].forEach.call(lista, function (f) {
        var x = (f.name.split('.').pop() || '').toLowerCase(), t = arquivos.reduce(function (a, g) { return a + g.size; }, 0);
        if (EXT.indexOf(x) < 0) msgs.push(f.name + ': file type not accepted (use PDF, XLSX, XLS, DOCX, DWG or ZIP).');
        else if (f.size > MAX) msgs.push(f.name + ': ' + tam(f.size) + ' exceeds the 25 MB per-file limit.');
        else if (t + f.size > MAXT) msgs.push(f.name + ': the total would exceed 100 MB.');
        else if (arquivos.length >= MAXN) msgs.push(f.name + ': limit of 10 files.');
        else if (arquivos.some(function (g) { return g.name === f.name && g.size === f.size; })) msgs.push(f.name + ': already on the list.');
        else arquivos.push(f);
      });
      errs.innerHTML = msgs.map(esc).join('<br>');
      listar();
    };
    zona.addEventListener('click', function (e) { if (!e.target.closest('label')) inp.click(); });
    zona.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inp.click(); } });
    inp.addEventListener('change', function () { somar(inp.files); inp.value = ''; });
    ['dragenter', 'dragover'].forEach(function (t) { zona.addEventListener(t, function (e) { e.preventDefault(); zona.classList.add('sobre'); }); });
    ['dragleave', 'drop'].forEach(function (t) { zona.addEventListener(t, function (e) { e.preventDefault(); zona.classList.remove('sobre'); }); });
    zona.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files) somar(e.dataTransfer.files); });
    ul.addEventListener('click', function (e) { var b = e.target.closest('[data-rm]'); if (!b) return; arquivos.splice(+b.getAttribute('data-rm'), 1); listar(); });
    listar();
    window.VX_RFP_ADD = somar; // used by automated tests

    var montarResumo = function () {
      var grupos = etapasR.slice(0, 3).map(function (s) {
        return [($('h2', s) || {}).textContent, $$('input, select, textarea', s).filter(function (x) { return x.name && x.type !== 'file' && x.type !== 'checkbox' && valor(x); }).map(function (x) { return [rotulo(x), valor(x)]; })];
      });
      var esc2 = $$('input[name="escopo"]:checked', rfp).map(function (x) { return x.value; });
      var pares = [];
      grupos.forEach(function (g) { pares = pares.concat(g[1]); });
      pares.push(['Scope', esc2.join(', ')]);
      pares.push(['Attachments', arquivos.length ? arquivos.map(function (f) { return f.name + ' (' + tam(f.size) + ')'; }).join('\n') : 'None']);
      var msg = 'Hi, Ironbridge Industrial! I would like to request a proposal through the website.\n' + pares.map(function (p) { return '• ' + p[0] + ': ' + p[1].replace(/\n/g, '; '); }).join('\n') + (arquivos.length ? '\n\nI have ' + arquivos.length + ' drawing/specification file(s) to send.' : '');
      var alvo = $('#rfp-resumo');
      painelResumo(alvo, 'Review your request before sending', pares, msg, 'Proposal request · ' + valor(rfp.elements.empresa));
      var av = doc.createElement('p'); av.className = 'aviso';
      av.innerHTML = '<b>About attachments:</b> files stay in your browser and are not uploaded. Please attach them to your email, or we will send you a secure upload link after we receive your request.';
      $('.resumo', alvo).appendChild(av);
    };
    ir(0, true);
  }

  observar($$('.rev, [data-conta]'));
})();
