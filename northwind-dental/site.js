/*
 * Northwind Dental Studio · site behavior
 * Each block only runs if the page contains its element.
 * Booking: the forms build a message and open it in WhatsApp (if configured) or in the visitor's
 * email app. Nothing is sent to any server by this script.
 */

/* ==========================================================================
   SITE CONFIG — edit your contact details here.
   whatsapp: full international number, digits only (e.g. '15550100100').
             Leave empty ('') to send booking requests by email instead.
   email:    address that receives booking requests (used for mailto: links).
   phone:    number used for "Call" buttons (tel: links).
   name:     practice name used in pre-filled messages.
   ========================================================================== */
var SITE_CONFIG = {
  whatsapp: '15550100100',
  email: 'hello@example.com',
  phone: '+15550100100',
  name: 'Northwind Dental Studio'
};

(function () {
  'use strict';
  var doc = document, html = doc.documentElement;
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return [].slice.call((el || doc).querySelectorAll(s)); };
  var calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SVGNS = 'http://www.w3.org/2000/svg';
  html.classList.remove('no-js');
  html.classList.add('js-pronto');

  /* ---------- short notice (toast) ---------- */
  var avisoEl = null, avisoT = 0;
  function aviso(txt) {
    if (!avisoEl) { avisoEl = doc.createElement('div'); avisoEl.className = 'aviso-t'; avisoEl.setAttribute('role', 'status'); doc.body.appendChild(avisoEl); }
    avisoEl.textContent = txt; avisoEl.classList.add('ver');
    clearTimeout(avisoT); avisoT = setTimeout(function () { avisoEl.classList.remove('ver'); }, 4200);
  }
  doc.addEventListener('click', function (e) {
    var a = e.target.closest('[data-aviso]'); if (!a) return;
    e.preventDefault(); aviso(a.getAttribute('data-aviso'));
  });

  /* ---------- send a message: WhatsApp if configured, otherwise email ---------- */
  function whats(msg) {
    var num = String(SITE_CONFIG.whatsapp || '').replace(/\D/g, '');
    if (num) {
      var link = doc.createElement('a');
      link.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
      link.target = '_blank'; link.rel = 'noopener';
      doc.body.appendChild(link); link.click(); link.remove();
    } else if (SITE_CONFIG.email) {
      location.href = 'mailto:' + SITE_CONFIG.email + '?subject=' + encodeURIComponent('Appointment request') + '&body=' + encodeURIComponent(msg);
    } else {
      aviso('Please contact us by phone to book your visit.');
    }
  }
  window.NW_SEND = whats;
  // any element with data-wa="message" opens the message channel with that text
  doc.addEventListener('click', function (e) {
    var a = e.target.closest('[data-wa]'); if (!a) return;
    e.preventDefault(); whats(a.getAttribute('data-wa'));
  });

  /* ---------- header ---------- */
  var topo = $('.topo');
  if (topo) {
    var marcarTopo = function () { topo.classList.toggle('rolou', scrollY > 12); };
    addEventListener('scroll', marcarTopo, { passive: true }); marcarTopo();
  }
  var menuBt = $('.menu-bt'), menu = $('#menu');
  if (menuBt && menu) {
    var fecharMenu = function () { menu.classList.remove('aberto'); menuBt.setAttribute('aria-expanded', 'false'); menuBt.setAttribute('aria-label', 'Open menu'); doc.body.classList.remove('menu-on'); };
    menuBt.addEventListener('click', function () {
      var abrir = !menu.classList.contains('aberto');
      menu.classList.toggle('aberto', abrir); menuBt.setAttribute('aria-expanded', String(abrir));
      menuBt.setAttribute('aria-label', abrir ? 'Close menu' : 'Open menu'); doc.body.classList.toggle('menu-on', abrir);
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) fecharMenu(); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('aberto')) { fecharMenu(); menuBt.focus(); } });
    addEventListener('resize', function () { if (innerWidth > 960) fecharMenu(); });
  }

  /* ---------- reveal on scroll ---------- */
  var alvos = $$('.rev, .cortina, .abre h1');
  if (calmo || !('IntersectionObserver' in window)) alvos.forEach(function (el) { el.classList.add('visto'); });
  else {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { (en.target.__alvo || en.target).classList.add('visto'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    // the curtain starts fully clipped (clip-path), so we observe its parent instead
    alvos.forEach(function (el) { var o = el.classList.contains('cortina') && el.parentElement ? el.parentElement : el; o.__alvo = el; io.observe(o); });
    // safety net: nothing stays hidden if the observer fails (e.g. printing, screenshots)
    setTimeout(function () { alvos.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('visto'); }); }, 1600);
  }

  /* ---------- 5-step method (tabs) ---------- */
  var trilho = $('.metodo-trilho');
  if (trilho) {
    var abas = $$('[role="tab"]', trilho);
    var ativar = function (bt, foco) {
      abas.forEach(function (b) {
        var on = b === bt; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
        var p = doc.getElementById(b.getAttribute('aria-controls')); if (p) p.hidden = !on;
      });
      if (foco) bt.focus();
    };
    abas.forEach(function (b, i) {
      b.addEventListener('click', function () { ativar(b); });
      b.addEventListener('keydown', function (e) {
        var k = e.key, n = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') n = abas[(i + 1) % abas.length];
        if (k === 'ArrowLeft' || k === 'ArrowUp') n = abas[(i - 1 + abas.length) % abas.length];
        if (n) { e.preventDefault(); ativar(n, true); }
      });
    });
    $$('[data-proxima]').forEach(function (b) {
      b.addEventListener('click', function () { var i = +b.getAttribute('data-proxima'); if (abas[i]) ativar(abas[i], true); });
    });
  }

  /* ---------- understand your options (modal) ---------- */
  var POSS = {
    apinhamento: { t: 'Crowded teeth', o: 'When there is not enough room in the dental arch, teeth overlap or rotate. Beyond appearance, this can make it harder to clean between the teeth.', c: 'It is usually treated with braces or clear aligners. In some cases space has to be created by gently reshaping the sides of the teeth, expanding the arch or, less often, extractions.', l: 'Timing and results depend on how much space is missing, the health of the gums and bone, and how consistently the appliance is worn. Severe crowding may not be suitable for aligners.', a: 'Only an evaluation with a clinical exam, photos and a digital scan (or X-rays, when needed) can show which path makes sense.' },
    diastema: { t: 'Gaps between teeth', o: 'A diastema is a gap between two teeth, most often between the two upper front teeth.', c: 'It can be closed with orthodontics (moving the teeth), with composite bonding or porcelain, or with a combination of both. Sometimes the lip frenum also needs to be evaluated.', l: 'Closing a gap with bonding or porcelain alone can make teeth look too wide. If the cause is not addressed, the gap may return. Not every diastema needs to be closed.', a: 'The choice depends on the size of the gap, the proportions of the teeth and the cause. It is decided at your visit, together with you.' },
    mordida: { t: 'How your teeth meet', o: 'Deep bite, open bite and crossbite are different ways the upper and lower teeth can fit together. They affect chewing, tooth wear and sometimes the jaw joint.', c: 'Treatment is orthodontic (braces, or aligners with auxiliary attachments). In adults with significant skeletal differences, surgery may be recommended after evaluation with other specialists.', l: 'Some bite problems come from how the jaws grew, not just from tooth position. In those cases, orthodontics alone may have limits.', a: 'A bite assessment uses a clinical exam, digital models and, when needed, X-rays. The conversation about options comes after that assessment.' },
    lentes: { t: 'Porcelain veneers', o: 'Thin porcelain shells bonded to the front of the teeth to change their shape, color or small imperfections.', c: 'Planning starts with photos, a digital scan and a temporary mock-up in your mouth. Depending on the case, minimal tooth preparation may be needed. It is often worth straightening the teeth first with orthodontics.', l: 'They are not right for everyone: heavy grinding, severely misaligned teeth, inflamed gums or thin enamel may rule them out. Porcelain can chip or come loose and requires maintenance and regular check-ups.', a: 'Every recommendation is individual. At your evaluation, we talk about what you hope for and what is possible and safe in your case.' },
    clareamento: { t: 'Teeth whitening', o: 'A procedure that lightens the teeth using peroxide-based gels, in the office, at home with custom trays, or a combination of both.', c: 'It starts with an evaluation and a cleaning. The protocol is chosen based on sensitivity, starting shade and each person\'s routine.', l: 'Results vary from person to person and the final shade cannot be predicted. Fillings, crowns and veneers do not whiten. Temporary sensitivity is possible. Teeth with certain internal stains respond less.', a: 'Cavities and gum problems need to be treated before whitening. That is why whitening always starts with a visit.' },
    planejamento: { t: 'Smile design', o: 'A study of the smile as a whole: teeth, gums, lips and face. It comes before any cosmetic procedure.', c: 'We use photos, short videos, a digital scan and, when it makes sense, a digital simulation and a temporary mock-up so you can see a proposal before deciding.', l: 'The simulation is a visual aid for discussion and does not guarantee the final result, which depends on each person\'s biology and on clinical execution.', a: 'Smile design is done after the evaluation and presented at a dedicated visit, with time for your questions.' }
  };
  var modal = $('#modal-poss');
  if (modal && typeof modal.showModal === 'function') {
    var cbt = null;
    doc.addEventListener('click', function (e) {
      var b = e.target.closest('[data-poss]'); if (!b) return;
      var d = POSS[b.getAttribute('data-poss')]; if (!d) return;
      cbt = b;
      var fig = $('.modal-fig-svg', modal); fig.innerHTML = ''; var s = $('svg', b); if (s) fig.appendChild(s.cloneNode(true));
      $('#modal-t', modal).textContent = d.t;
      $('[data-c="o"]', modal).textContent = d.o; $('[data-c="c"]', modal).textContent = d.c;
      $('[data-c="l"]', modal).textContent = d.l; $('[data-c="a"]', modal).textContent = d.a;
      $('[data-c="wa"]', modal).setAttribute('data-wa', 'Hi ' + SITE_CONFIG.name + '! I read about "' + d.t.toLowerCase() + '" on your website and would like to book an evaluation to understand my case.');
      modal.showModal();
    });
    modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.modal-x')) modal.close(); });
    modal.addEventListener('close', function () { if (cbt) cbt.focus(); });
    $('[data-c="wa"]', modal).addEventListener('click', function () { modal.close(); });
  }

  /* ---------- booking form ---------- */
  $$('form.form-agendar').forEach(function (f) {
    var tel = $('[name="telefone"]', f), resumo = $('.resumo', f), msgAtual = '';
    // US phone format: (555) 010-0100
    if (tel) tel.addEventListener('input', function () {
      var d = tel.value.replace(/\D/g, '');
      if (d.length === 11 && d.charAt(0) === '1') d = d.slice(1);
      d = d.slice(0, 10); var r = d;
      if (d.length > 3) r = '(' + d.slice(0, 3) + ') ' + d.slice(3);
      if (d.length > 6) r = '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6);
      tel.value = r;
    });
    var marcar = function (nome, txt) {
      var el = f.elements[nome]; if (!el) return;
      var c = (el.length && !el.tagName ? el[0] : el).closest('.campo'); if (!c) return;
      c.classList.toggle('invalido', !!txt);
      var e = $('.erro', c); if (e) e.textContent = txt || '';
    };
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nome = f.elements.nome.value.trim(), fone = f.elements.telefone.value.replace(/\D/g, ''), int = f.elements.interesse.value;
      var per = (f.querySelector('[name="periodo"]:checked') || {}).value || '', msg = f.elements.mensagem.value.trim();
      var ok = true;
      marcar('nome', nome.length < 2 ? 'Please enter your name.' : ''); if (nome.length < 2) ok = false;
      marcar('telefone', fone.length < 10 ? 'Please enter a phone number with area code.' : ''); if (fone.length < 10) ok = false;
      marcar('interesse', !int ? 'Please choose a topic.' : ''); if (!int) ok = false;
      marcar('periodo', !per ? 'Please choose a time.' : ''); if (!per) ok = false;
      if (!ok) { var inv = $('.invalido input, .invalido select', f); if (inv) inv.focus(); return; }
      msgAtual = 'Hi ' + SITE_CONFIG.name + '! I would like to book a consultation.\n• Name: ' + nome + '\n• Phone: ' + f.elements.telefone.value + '\n• Topic: ' + int + '\n• Preferred time: ' + per + (msg ? '\n• Message: ' + msg : '');
      var dl = $('dl', resumo);
      dl.innerHTML = '';
      [['Name', nome], ['Phone', f.elements.telefone.value], ['Topic', int], ['Time', per], ['Message', msg || '(no message)']].forEach(function (p) {
        var dt = doc.createElement('dt'), dd = doc.createElement('dd'); dt.textContent = p[0]; dd.textContent = p[1]; dl.appendChild(dt); dl.appendChild(dd);
      });
      resumo.hidden = false; $('.bt-enviar', f).hidden = true;
      $('h4', resumo).focus();
    });
    $('.resumo-wa', f).addEventListener('click', function () { whats(msgAtual); });
    $('.resumo-corrigir', f).addEventListener('click', function () { resumo.hidden = true; $('.bt-enviar', f).hidden = false; f.elements.nome.focus(); });
    // topic passed in the link (?topic=)
    try {
      var q = new URLSearchParams(location.search).get('topic');
      if (q) [].forEach.call(f.elements.interesse.options, function (o) { if (o.value && o.value.toLowerCase().indexOf(q.toLowerCase()) !== -1) f.elements.interesse.value = o.value; });
    } catch (e) {}
  });

  /* ---------- dental arch (used by the scan and aligner demos) ---------- */
  // upper arch teeth seen from above: angle along the arch and size (width x depth)
  var DENTES = [[-88, 46, 50], [-72, 44, 48], [-56, 34, 40], [-42, 30, 36], [-29, 26, 34], [-17, 24, 28], [-5.6, 30, 24], [5.6, 30, 24], [17, 24, 28], [29, 26, 34], [42, 30, 36], [56, 34, 40], [72, 44, 48], [88, 46, 50]];
  function noArco(graus, cx, cy, rx, ry) {
    var r = graus * Math.PI / 180;
    return { x: cx + rx * Math.sin(r), y: cy - ry * Math.cos(r), ang: Math.atan2(ry * Math.sin(r), rx * Math.cos(r)) * 180 / Math.PI };
  }
  // lays the teeth side by side along the arch (by arc length, without overlap)
  function distribuir(larguras, cx, cy, rx, ry, folga) {
    var tab = [], s = 0, ant = noArco(-120, cx, cy, rx, ry), sc = 0;
    for (var a = -120; a <= 120; a += .25) { var q = noArco(a, cx, cy, rx, ry); s += Math.hypot(q.x - ant.x, q.y - ant.y); tab.push([a, s]); ant = q; if (Math.abs(a) < .01) sc = s; }
    var total = larguras.reduce(function (t, w) { return t + w + folga; }, -folga), pos = sc - total / 2, out = [];
    larguras.forEach(function (w) {
      var alvo = pos + w / 2, k = 0; while (k < tab.length - 1 && tab[k][1] < alvo) k++;
      out.push(noArco(tab[k][0], cx, cy, rx, ry)); pos += w + folga;
    });
    return out;
  }
  function el(tag, at, pai) { var e = doc.createElementNS(SVGNS, tag); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }

  /* scan: illustrative plaster model -> digital model */
  var scan = $('#scan');
  if (scan) {
    var svg = $('svg', scan), W = 560, H = 420, cx = 280, cy = 372, rx = 205, ry = 300, ESC = 1.62;
    var defs = el('defs', {}, svg);
    var lg = el('linearGradient', { id: 'feixe-grad', x1: '0', x2: '1' }, defs);
    el('stop', { offset: '0', 'stop-color': '#2F5D5A', 'stop-opacity': '0' }, lg);
    el('stop', { offset: '1', 'stop-color': '#2F5D5A', 'stop-opacity': '.28' }, lg);
    var c1 = el('clipPath', { id: 'clip-gesso' }, defs), r1 = el('rect', { x: 0, y: 0, width: W, height: H }, c1);
    var c2 = el('clipPath', { id: 'clip-malha' }, defs), r2 = el('rect', { x: 0, y: 0, width: 0, height: H }, c2);
    var gesso = el('g', { 'class': 'gesso', 'clip-path': 'url(#clip-gesso)' }, svg);
    var malha = el('g', { 'class': 'malha', 'clip-path': 'url(#clip-malha)' }, svg);
    // horseshoe-shaped base
    var base = '';
    for (var a = -96; a <= 96; a += 4) { var q = noArco(a, cx, cy, rx, ry); base += (base ? ' L ' : 'M ') + q.x.toFixed(1) + ' ' + q.y.toFixed(1); }
    el('path', { d: base, 'class': 'base', fill: 'none', stroke: '#E4D8C6', 'stroke-width': 92, 'stroke-linecap': 'round' }, gesso).setAttribute('style', 'fill:none');
    el('path', { d: base, fill: 'none', stroke: '#2F5D5A', 'stroke-width': .8, 'stroke-dasharray': '3 5' }, malha);
    var pontos = [], lugares = distribuir(DENTES.map(function (d) { return d[1] * ESC; }), cx, cy, rx, ry, 3);
    DENTES.forEach(function (d, k) {
      var p = lugares[k], w = d[1] * ESC, h = d[2] * ESC;
      var tr = 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + p.ang.toFixed(1) + ')';
      var forma = 'M ' + (-w / 2) + ' 0 C ' + (-w / 2) + ' ' + (-h * .62) + ', ' + (w / 2) + ' ' + (-h * .62) + ', ' + (w / 2) + ' 0 C ' + (w / 2) + ' ' + (h * .62) + ', ' + (-w / 2) + ' ' + (h * .62) + ', ' + (-w / 2) + ' 0 Z';
      el('path', { d: forma, transform: tr }, gesso);
      var g = el('g', { transform: tr }, malha);
      el('path', { d: forma }, g);
      el('path', { d: forma, transform: 'scale(.62)' }, g);
      el('path', { d: forma, transform: 'scale(.28)' }, g);
      el('line', { x1: -w / 2, y1: 0, x2: w / 2, y2: 0 }, g);
      el('line', { x1: 0, y1: -h * .47, x2: 0, y2: h * .47 }, g);
      [[-w / 2, 0], [w / 2, 0], [0, -h * .47], [0, h * .47]].forEach(function (q) { el('circle', { cx: q[0], cy: q[1], r: 1.6, 'class': 'pt' }, g); });
      pontos.push(p);
    });
    for (var i = 0; i < pontos.length - 1; i++) el('line', { x1: pontos[i].x, y1: pontos[i].y, x2: pontos[i + 1].x, y2: pontos[i + 1].y, 'stroke-dasharray': '2 3' }, malha);
    var feixe = el('g', {}, svg);
    el('rect', { x: -60, y: 0, width: 60, height: H, 'class': 'feixe' }, feixe);
    el('line', { x1: 0, y1: 0, x2: 0, y2: H, 'class': 'feixe-linha' }, feixe);
    var rng = $('input[type="range"]', scan), etapa = $('.scan-etapa', scan), bt = $('.scan-play', scan), anim = 0;
    var desenhar = function (v) {
      var x = v / 100 * W;
      r1.setAttribute('x', x); r1.setAttribute('width', Math.max(0, W - x)); r2.setAttribute('width', x);
      feixe.setAttribute('transform', 'translate(' + x + ' 0)'); feixe.style.opacity = v <= 0 || v >= 100 ? 0 : 1;
      etapa.textContent = v < 5 ? 'Illustrative model, like a plaster cast' : v < 96 ? 'Scanning: the wand records the surface as points and lines' : 'Digital model ready for case review';
      rng.setAttribute('aria-valuetext', Math.round(v) + '% scanned');
    };
    rng.addEventListener('input', function () { cancelAnimationFrame(anim); desenhar(+rng.value); });
    bt.addEventListener('click', function () {
      cancelAnimationFrame(anim);
      if (calmo) { rng.value = 100; desenhar(100); return; }
      var t0 = null, de = +rng.value >= 100 ? 0 : +rng.value;
      var passo = function (t) { if (!t0) t0 = t; var v = Math.min(100, de + (t - t0) / 38); rng.value = v; desenhar(v); if (v < 100) anim = requestAnimationFrame(passo); };
      anim = requestAnimationFrame(passo);
    });
    desenhar(+rng.value);
    // plays once automatically when it scrolls into view
    if (!calmo && 'IntersectionObserver' in window) {
      var io2 = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io2.disconnect(); if (+rng.value === 0) bt.click(); } }, { threshold: .5 });
      io2.observe(scan);
    }
  }

  /* aligner sequence: illustrative position of the front teeth, tray by tray */
  var seq = $('#seq');
  if (seq) {
    var s2 = $('svg', seq), cx2 = 280, cy2 = 430, rx2 = 230, ry2 = 360;
    var ANT = DENTES.slice(3, 11);
    var DESV = [[4, 8, 12], [8, 18, -20], [-10, 30, 26], [12, -20, -28], [-8, 24, 22], [10, 26, -24], [-6, 12, 16], [0, 6, -10]]; // dx, dy, rotation at tray 1
    var guia = ''; for (var a2 = -62; a2 <= 62; a2 += 4) { var q2 = noArco(a2, cx2, cy2, rx2, ry2); guia += (guia ? ' L ' : 'M ') + q2.x.toFixed(1) + ' ' + q2.y.toFixed(1); }
    el('path', { d: guia, fill: 'none', stroke: '#2F5D5A', 'stroke-dasharray': '4 5', 'stroke-width': 1.2 }, s2);
    var lug2 = distribuir(ANT.map(function (d) { return d[1] * 1.9; }), cx2, cy2, rx2, ry2, 4);
    var gd = ANT.map(function (d, i) {
      var p = lug2[i], w = d[1] * 1.9, h = d[2] * 1.8;
      var forma = 'M ' + (-w / 2) + ' 0 C ' + (-w / 2) + ' ' + (-h * .62) + ', ' + (w / 2) + ' ' + (-h * .62) + ', ' + (w / 2) + ' 0 C ' + (w / 2) + ' ' + (h * .62) + ', ' + (-w / 2) + ' ' + (h * .62) + ', ' + (-w / 2) + ' 0 Z';
      var g = el('g', {}, s2);
      el('path', { d: forma, fill: '#FFFFFF', stroke: '#9C8466', 'stroke-width': 1.4 }, g);
      el('path', { d: forma, transform: 'scale(.45)', fill: 'none', stroke: '#D9CDBE', 'stroke-width': 1.2 }, g);
      return { g: g, p: p, d: DESV[i] };
    });
    var r3 = $('input[type="range"]', seq), nEl = $('.seq-n b', seq), txt = $('.seq-txt', seq);
    var pos = function (n) {
      var t = (n - 1) / 19, e = 1 - Math.pow(1 - t, 1.6);
      gd.forEach(function (o) {
        var k = 1 - e;
        o.g.setAttribute('transform', 'translate(' + (o.p.x + o.d[0] * k).toFixed(1) + ' ' + (o.p.y + o.d[1] * k).toFixed(1) + ') rotate(' + (o.p.ang + o.d[2] * k).toFixed(1) + ')');
      });
      nEl.textContent = n;
      txt.textContent = n === 1 ? 'First tray: the planned movement begins. Trays are usually changed every one to two weeks, as directed.' : n < 20 ? 'Each tray makes a small movement. Check-ups confirm that the teeth are following the plan.' : 'Last tray in this illustrative sequence. A retainer comes next, to hold the teeth in their new position.';
      r3.setAttribute('aria-valuetext', 'Tray ' + n + ' of 20');
    };
    r3.addEventListener('input', function () { pos(+r3.value); });
    pos(+r3.value);
  }

  /* ---------- shade guide (cosmetic) ---------- */
  var esc = $('.escala');
  if (esc) {
    var et = $('.escala-txt');
    $$('button', esc).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', esc).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        et.textContent = b.getAttribute('data-txt');
      });
    });
  }

  /* ---------- today's hours ---------- */
  var tab = $('.horario');
  if (tab) { var dia = new Date().getDay(), lin = $('tr[data-dia="' + dia + '"]', tab); if (lin) lin.classList.add('hoje'); }
})();

// ---------- booking side panel: step by step, without leaving the page ----------
(function () {
  'use strict';
  var PASSOS = [
    { chave: 'motivo', titulo: 'What are you looking for?', ops: ['Orthodontics (braces)', 'Clear aligners', 'Cosmetic dentistry', 'Not sure yet'] },
    { chave: 'quando', titulo: 'How soon?', ops: ['This week', 'Next week', 'No rush'] },
    { chave: 'periodo', titulo: 'What time of day?', ops: ['Morning', 'Afternoon', 'Saturday morning'] }
  ];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var painel, fundo, corpo, barra, voltar, ultimoFoco, passo = 0, resp = {};
  function monta() {
    fundo = document.createElement('div'); fundo.className = 'ag-fundo'; fundo.hidden = true;
    painel = document.createElement('aside'); painel.className = 'ag-painel'; painel.hidden = true;
    painel.setAttribute('role', 'dialog'); painel.setAttribute('aria-modal', 'true'); painel.setAttribute('aria-labelledby', 'ag-tit');
    painel.innerHTML = '<div class="ag-cab"><button type="button" class="ag-voltar" aria-label="Back">←</button><p class="ag-marca">Northwind <i>Dental</i></p><button type="button" class="ag-x" aria-label="Close">×</button></div>' +
      '<div class="ag-barra" aria-hidden="true"><span></span></div><div class="ag-corpo" aria-live="polite"></div>';
    document.body.appendChild(fundo); document.body.appendChild(painel);
    corpo = painel.querySelector('.ag-corpo'); barra = painel.querySelector('.ag-barra span'); voltar = painel.querySelector('.ag-voltar');
    fundo.addEventListener('click', fecha);
    painel.querySelector('.ag-x').addEventListener('click', fecha);
    voltar.addEventListener('click', function () { if (passo > 0) { passo--; mostra(); } });
    painel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') fecha();
      if (e.key === 'Tab') { var f = painel.querySelectorAll('button:not([hidden]), input, a[href]'); f = [].filter.call(f, function (x) { return x.offsetParent; }); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
  }
  function resumoMsg() {
    return 'Hi ' + SITE_CONFIG.name + '! I would like to book a consultation.\n• Name: ' + resp.nome + '\n• Phone: ' + resp.tel + '\n• Interested in: ' + resp.motivo + '\n• When: ' + resp.quando + ', ' + resp.periodo + '\n• Preferred contact: ' + resp.contato;
  }
  function mostra() {
    var total = PASSOS.length + 1;
    barra.style.width = Math.min(100, (passo + 1) / (total + 1) * 100) + '%';
    voltar.style.visibility = passo > 0 && passo <= PASSOS.length ? 'visible' : 'hidden';
    if (passo < PASSOS.length) {
      var p = PASSOS[passo];
      corpo.innerHTML = '<p class="ag-passo">Step ' + (passo + 1) + ' of ' + total + '</p><h2 id="ag-tit">' + p.titulo + '</h2><div class="ag-ops">' +
        p.ops.map(function (o) { return '<button type="button" class="ag-op' + (resp[p.chave] === o ? ' on' : '') + '">' + esc(o) + '</button>'; }).join('') + '</div>';
      [].forEach.call(corpo.querySelectorAll('.ag-op'), function (b) { b.addEventListener('click', function () { resp[p.chave] = b.textContent; passo++; mostra(); }); });
      var foco = corpo.querySelector('.ag-op.on') || corpo.querySelector('.ag-op'); if (foco) foco.focus();
    } else if (passo === PASSOS.length) {
      corpo.innerHTML = '<p class="ag-passo">Step ' + total + ' of ' + total + '</p><h2 id="ag-tit">Your details</h2>' +
        '<form class="ag-form" novalidate><label>Name<input name="nome" autocomplete="name" value="' + esc(resp.nome || '') + '"></label>' +
        '<label>Phone (with area code)<input name="tel" inputmode="tel" autocomplete="tel" value="' + esc(resp.tel || '') + '"></label>' +
        '<fieldset><legend>How should we contact you?</legend><div class="ag-ops ag-ops-linha"><button type="button" class="ag-op' + (resp.contato !== 'Phone call' ? ' on' : '') + '" data-c="Text message">Text message</button><button type="button" class="ag-op' + (resp.contato === 'Phone call' ? ' on' : '') + '" data-c="Phone call">Phone call</button></div></fieldset>' +
        '<p class="ag-erro" aria-live="polite"></p><button class="bt bt-cheio ag-enviar" type="submit">Request a time</button>' +
        '<p class="ag-nota">Your details are only used to confirm your appointment. The team usually replies within one business day.</p></form>';
      var form = corpo.querySelector('form'); resp.contato = resp.contato || 'Text message';
      [].forEach.call(form.querySelectorAll('[data-c]'), function (b) { b.addEventListener('click', function () { resp.contato = b.dataset.c; [].forEach.call(form.querySelectorAll('[data-c]'), function (x) { x.classList.toggle('on', x === b); }); }); });
      form.addEventListener('submit', function (e) {
        e.preventDefault(); var nome = form.nome.value.trim(), tel = form.tel.value.replace(/\D/g, '');
        var er = nome.length < 2 ? 'Please enter your name.' : tel.length < 10 ? 'Please check your phone number, including area code.' : '';
        form.querySelector('.ag-erro').textContent = er; if (er) { (nome.length < 2 ? form.nome : form.tel).focus(); return; }
        resp.nome = nome; resp.tel = form.tel.value.trim(); passo++; mostra();
      });
      form.nome.focus();
    } else {
      barra.style.width = '100%';
      corpo.innerHTML = '<div class="ag-ok"><span class="ag-selo" aria-hidden="true">✓</span><h2 id="ag-tit">Almost <em>done.</em></h2><p>Thank you, ' + esc(resp.nome.split(' ')[0]) + '. Here is your summary:</p>' +
        '<dl><div><dt>Interest</dt><dd>' + esc(resp.motivo) + '</dd></div><div><dt>When</dt><dd>' + esc(resp.quando) + ' · ' + esc(resp.periodo) + '</dd></div><div><dt>Contact</dt><dd>' + esc(resp.contato) + ' · <span class="ag-tel">' + esc(resp.tel) + '</span></dd></div></dl>' +
        '<p class="ag-nota">Press "Send request" to open your messaging or email app with these details filled in. The team will confirm your time by ' + esc(resp.contato.toLowerCase()) + ', usually within one business day.</p>' +
        '<button type="button" class="bt bt-cheio ag-send">Send request</button> <button type="button" class="bt bt-linha ag-fim">Close</button></div>';
      corpo.querySelector('.ag-send').addEventListener('click', function () { if (window.NW_SEND) window.NW_SEND(resumoMsg()); });
      corpo.querySelector('.ag-fim').addEventListener('click', fecha); corpo.querySelector('.ag-send').focus();
    }
  }
  function abre(e) {
    if (e) e.preventDefault();
    if (!painel) monta();
    ultimoFoco = document.activeElement;
    if (passo > PASSOS.length) { passo = 0; resp = {}; }
    fundo.hidden = false; painel.hidden = false; document.documentElement.classList.add('ag-aberto');
    requestAnimationFrame(function () { fundo.classList.add('on'); painel.classList.add('on'); });
    mostra();
  }
  function fecha() {
    if (!painel || painel.hidden) return;
    fundo.classList.remove('on'); painel.classList.remove('on'); document.documentElement.classList.remove('ag-aberto');
    setTimeout(function () { painel.hidden = true; fundo.hidden = true; }, 320);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#book"], a[href="contact.html#book"], [data-agendar]');
    if (a && document.querySelector('form.form-agendar') && !a.hasAttribute('data-agendar')) return;
    if (a) abre(e);
  });
})();

// ---------- method told on scroll: the photo follows the step being read ----------
(function () {
  var hist = document.querySelector('.mt-historia'); if (!hist || !('IntersectionObserver' in window)) return;
  var fotos = hist.querySelectorAll('.mt-palco img'), etapas = hist.querySelectorAll('.mt-etapas li');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (!e.isIntersecting) return; var k = e.target.getAttribute('data-p');
      [].forEach.call(etapas, function (li) { li.classList.toggle('on', li === e.target); });
      [].forEach.call(fotos, function (im) { im.classList.toggle('on', im.getAttribute('data-p') === k); }); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  [].forEach.call(etapas, function (li) { io.observe(li); });
})();
