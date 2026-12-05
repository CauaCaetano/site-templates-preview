/* Basalt Criminal Defense · site behavior (no libraries, no external requests) */

/* ===================== SITE CONFIG =====================
   Edit these values for your firm. They are used by the 24/7 line dialog,
   WhatsApp buttons, the contact form and profile pages.
   The same placeholder phone/email also appear as plain text in the HTML pages:
   search-and-replace "(555) 010-0100", "+15550100100" and "hello@example.com" there too.
   - brand:           firm name used in page titles and prefilled messages
   - phone:           number for tel: links (E.164 format)
   - phoneDisplay:    how the phone number is shown to visitors
   - whatsapp:        WhatsApp number, digits only with country code (used in https://wa.me/<number>)
   - whatsappDisplay: how the WhatsApp number is shown
   - email:           address used by the contact form's "Send by email" option
   ======================================================= */
var SITE_CONFIG = {
  brand: 'Basalt Criminal Defense',
  phone: '+15550100100',
  phoneDisplay: '(555) 010-0100',
  whatsapp: '15550100100',
  whatsappDisplay: '(555) 010-0100',
  email: 'hello@example.com'
};

(function () {
  'use strict';
  var CFG = SITE_CONFIG;
  var doc = document, B = window.BASALTO || { areas: {}, equipe: [], artigos: [] };
  doc.documentElement.classList.add('js');
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return [].slice.call((el || doc).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var MARCA = doc.body.dataset.marca || CFG.brand;
  var TEL = CFG.phone;
  var ICO_TEL = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var ICO_WA = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.3 18.4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 9.2c.3 2.4 2.4 4.5 4.8 4.8l1-1.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  function wa(msg) { location.href = 'https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(msg); }
  function data(iso) { var p = iso.split('-'); var m = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.']; return m[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0]; }
  function pessoa(id) { return B.equipe.filter(function (e) { return e.id === id; })[0]; }

  // ---------- solid header on scroll ----------
  var topo = $('.topo'), pend = false;
  function rolar() {
    pend = false;
    if (topo) topo.classList.toggle('solido', scrollY > 30);
  }
  addEventListener('scroll', function () { if (!pend) { pend = true; requestAnimationFrame(rolar); } }, { passive: true });
  rolar();

  // ---------- mobile menu ----------
  var menu = $('#menu'), focoMenu = null;
  function abrirMenu() { if (!menu) return; focoMenu = doc.activeElement; menu.hidden = false; doc.body.style.overflow = 'hidden'; $$('.menu-bt').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); }); $('.menu-fecha', menu).focus(); }
  function fecharMenu() { if (!menu || menu.hidden) return; menu.hidden = true; doc.body.style.overflow = ''; $$('.menu-bt').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); if (focoMenu) focoMenu.focus(); }
  $$('.menu-bt').forEach(function (b) { b.addEventListener('click', abrirMenu); });
  if (menu) {
    $('.menu-fecha', menu).addEventListener('click', fecharMenu);
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { if (a.hash && a.pathname === location.pathname) fecharMenu(); }); });
  }

  // ---------- 24/7 defense line (dialog) ----------
  var pl = doc.createElement('div');
  pl.className = 'plantao'; pl.hidden = true;
  pl.setAttribute('role', 'dialog'); pl.setAttribute('aria-modal', 'true'); pl.setAttribute('aria-labelledby', 'pl-t');
  pl.innerHTML = '<div class="plantao-caixa">' +
    '<button type="button" class="plantao-x" aria-label="Close">×</button>' +
    '<p class="rotulo">24/7 Defense Line</p>' +
    '<h2 id="pl-t">Call or message on WhatsApp</h2>' +
    '<p>For arrests, urgent subpoenas and warrants being executed. Share only your name, the city and where the person is. Case details are discussed by phone, in confidence.</p>' +
    '<div class="plantao-acoes">' +
    '<a class="bt bt-cheio" href="tel:' + esc(TEL) + '">' + ICO_TEL + 'Call <small>' + esc(CFG.phoneDisplay) + ' · example</small></a>' +
    '<a class="bt bt-linha" href="#" data-plantao-wa>' + ICO_WA + 'WhatsApp <small>' + esc(CFG.whatsappDisplay) + ' · example</small></a>' +
    '</div>' +
    '<p class="plantao-nota">The 24/7 line provides initial legal guidance only; it does not create an attorney-client relationship or promise an arrival time or outcome. <span class="nota-demo">Template note: only advertise a 24/7 line if one is actually staffed.</span></p>' +
    '</div>';
  doc.body.appendChild(pl);
  var focoPl = null;
  function abrirPl() { fecharMenu(); focoPl = doc.activeElement; pl.hidden = false; $('.plantao-x', pl).focus(); }
  function fecharPl() { if (pl.hidden) return; pl.hidden = true; if (focoPl && focoPl.focus) focoPl.focus(); }
  pl.addEventListener('click', function (e) { if (e.target === pl || e.target.closest('.plantao-x')) fecharPl(); });
  $('[data-plantao-wa]', pl).addEventListener('click', function (e) {
    e.preventDefault(); fecharPl();
    wa('Hello, ' + MARCA + '. I need guidance from your 24/7 criminal defense line. Can I explain by phone?');
  });
  doc.addEventListener('click', function (e) { var b = e.target.closest('[data-plantao]'); if (b) { e.preventDefault(); abrirPl(); } });
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!pl.hidden) fecharPl(); else fecharMenu();
  });
  pl.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = $$('a,button', pl), pri = f[0], ult = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === pri) { e.preventDefault(); ult.focus(); }
    else if (!e.shiftKey && doc.activeElement === ult) { e.preventDefault(); pri.focus(); }
  });

  // ---------- reveal on scroll (side light) ----------
  // headings (h1/h2) stay still: a block containing a heading is not animated as a whole, only its parts without headings
  $$('.revela, .sobe').forEach(function (el) {
    if (!el.querySelector('h1, h2')) return;
    var cls = el.classList.contains('revela') ? 'revela' : 'sobe';
    el.classList.remove('revela', 'sobe');
    [].forEach.call(el.children, function (f) { if (!f.matches('h1, h2') && !f.querySelector('h1, h2')) f.classList.add(cls); });
  });
  var alvos = $$('.revela, .sobe');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('vista'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    alvos.forEach(function (a) { io.observe(a); });
  } else alvos.forEach(function (a) { a.classList.add('vista'); });

  // ---------- page index highlights the current section ----------
  var links = $$('.indice a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) links.forEach(function (l) { l.classList.toggle('ativo', l.getAttribute('href') === '#' + x.target.id); }); });
    }, { rootMargin: '-30% 0px -60% 0px' });
    links.forEach(function (l) { var s = doc.getElementById(l.getAttribute('href').slice(1)); if (s) io2.observe(s); });
  }

  // ---------- WhatsApp buttons with a neutral message ----------
  $$('[data-msg]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); wa(b.getAttribute('data-msg').split('{marca}').join(MARCA)); });
  });

  // ---------- print and share (if-arrested guide) ----------
  $$('[data-imprimir]').forEach(function (b) { b.addEventListener('click', function () { print(); }); });
  $$('[data-compartilhar]').forEach(function (b) {
    b.addEventListener('click', function () {
      var dados = { title: doc.title, url: location.href.split('#')[0] };
      var ok = function (t) { b.textContent = t; setTimeout(function () { b.textContent = 'Send this guide to family'; }, 2600); };
      if (navigator.share) navigator.share(dados).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(dados.url).then(function () { ok('Link copied'); }, function () { ok('Copy the page address'); });
      else ok('Copy the page address');
    });
  });

  // ---------- article card ----------
  function cartao(a) {
    var p = pessoa(a.autor);
    return '<a class="pub" href="article.html?id=' + esc(a.id) + '">' +
      '<div class="pub-img"><img src="' + esc(a.img) + '" alt="" width="600" height="375" loading="lazy"></div>' +
      '<div class="pub-tx"><span class="pub-cat">' + esc(a.cat) + '</span><h3>' + esc(a.titulo) + '</h3><p class="pub-meta">' + (p ? esc(p.nome) + ' · ' : '') + data(a.data) + ' · ' + a.min + ' min read</p></div></a>';
  }
  var ultimas = $('[data-ultimas]');
  if (ultimas) {
    var filtroArea = ultimas.getAttribute('data-ultimas');
    var lista = B.artigos.filter(function (a) { return !filtroArea || a.area === filtroArea; });
    B.artigos.forEach(function (a) { if (lista.indexOf(a) < 0) lista.push(a); });
    ultimas.innerHTML = lista.slice(0, 3).map(cartao).join('');
  }

  // ---------- insights library (search and filter) ----------
  var central = $('#central');
  if (central) {
    var q = $('#busca'), chips = $('#cats'), grade = $('#lista-pubs'), cont = $('#contagem');
    var cats = []; B.artigos.forEach(function (a) { if (cats.indexOf(a.cat) < 0) cats.push(a.cat); });
    var params = new URLSearchParams(location.search), atual = params.get('cat') || '';
    if (cats.indexOf(atual) < 0) atual = '';
    chips.innerHTML = ['All'].concat(cats).map(function (c) { var v = c === 'All' ? '' : c; return '<button type="button" class="chip" data-cat="' + esc(v) + '" aria-pressed="' + (v === atual) + '">' + esc(c) + '</button>'; }).join('');
    if (params.get('q')) q.value = params.get('q');
    var norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    var desenhar = function () {
      var termo = norm(q.value.trim());
      var r = B.artigos.filter(function (a) {
        if (atual && a.cat !== atual) return false;
        if (!termo) return true;
        var p = pessoa(a.autor);
        return norm([a.titulo, a.resumo, a.cat, p ? p.nome : '', a.refs.map(function (x) { return x.join(' '); }).join(' '), a.corpo.map(function (x) { return x[1]; }).join(' ')].join(' ')).indexOf(termo) >= 0;
      });
      cont.textContent = r.length === 1 ? '1 article found' : r.length + ' articles found';
      grade.innerHTML = r.length ? r.map(cartao).join('') : '<div class="vazio" style="grid-column:1/-1"><p>No articles match that search in this topic.</p><button type="button" class="bt bt-linha" id="limpar">Clear search and filter</button></div>';
      var lp = $('#limpar'); if (lp) lp.addEventListener('click', function () { q.value = ''; atual = ''; marcar(); desenhar(); q.focus(); });
    };
    var marcar = function () { $$('.chip', chips).forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-cat') === atual)); }); };
    chips.addEventListener('click', function (e) { var c = e.target.closest('.chip'); if (!c) return; atual = c.getAttribute('data-cat'); marcar(); desenhar(); });
    q.addEventListener('input', desenhar);
    $('#form-busca').addEventListener('submit', function (e) { e.preventDefault(); desenhar(); });
    desenhar();
  }

  // ---------- article page ----------
  var art = $('#artigo');
  if (art) {
    var id = new URLSearchParams(location.search).get('id');
    var a = B.artigos.filter(function (x) { return x.id === id; })[0] || B.artigos[0];
    var p = pessoa(a.autor);
    doc.title = a.titulo + ' · ' + CFG.brand;
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', a.resumo);
    $('#a-cat').textContent = a.cat;
    $('#a-cat-link').href = 'insights.html?cat=' + encodeURIComponent(a.cat);
    $('#a-titulo').textContent = a.titulo;
    $('#a-resumo').textContent = a.resumo;
    $('#a-meta').innerHTML = '<span>By <a href="attorney.html?id=' + esc(a.autor) + '">' + esc(p ? p.nome : '') + '</a> (example)</span><span>' + data(a.data) + '</span><span>' + a.min + ' min read</span>';
    $('#a-capa').innerHTML = '<img src="' + esc(a.img) + '" alt="" width="1400" height="600">';
    $('#a-corpo').innerHTML = a.corpo.map(function (b) { return b[0] === 'h2' ? '<h2>' + esc(b[1]) + '</h2>' : '<p>' + esc(b[1]) + '</p>'; }).join('') +
      '<h2>Legal references</h2><ul class="refs">' + a.refs.map(function (r) { return '<li><b>' + esc(r[0]) + '</b>, ' + esc(r[1]) + '</li>'; }).join('') + '</ul>' +
      '<div class="aviso"><span>General information, current as of the publication date. It is not legal advice, does not replace an analysis of a specific case and does not promise any outcome. Laws and case law vary by jurisdiction and may change.</span></div>';
    var areaLink = $('#a-area'); if (areaLink && B.areas[a.area]) { areaLink.href = a.area + '.html'; areaLink.textContent = 'View practice area: ' + B.areas[a.area]; }
    var rel = B.artigos.filter(function (x) { return x.id !== a.id && (x.area === a.area || x.cat === a.cat); });
    B.artigos.forEach(function (x) { if (x.id !== a.id && rel.indexOf(x) < 0) rel.push(x); });
    $('#a-rel').innerHTML = rel.slice(0, 3).map(cartao).join('');
    $('#a-copiar').addEventListener('click', function (e) {
      var bt = e.currentTarget, url = location.href;
      var ok = function (t) { bt.textContent = t; setTimeout(function () { bt.textContent = 'Copy link'; }, 2400); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { ok('Link copied'); }, function () { ok('Copy the page address'); }); else ok('Copy the page address');
    });
  }

  // ---------- team (filter by practice area) ----------
  var eq = $('#lista-equipe');
  if (eq) {
    var fe = $('#filtro-area'), ce = $('#contagem-eq');
    fe.innerHTML = '<option value="">All practice areas</option>' + Object.keys(B.areas).map(function (k) { return '<option value="' + k + '">' + esc(B.areas[k]) + '</option>'; }).join('');
    var fa = new URLSearchParams(location.search).get('area'); if (fa && B.areas[fa]) fe.value = fa;
    var desEq = function () {
      var v = fe.value, r = B.equipe.filter(function (e) { return !v || e.areas.indexOf(v) >= 0; });
      ce.textContent = r.length + (r.length === 1 ? ' attorney' : ' attorneys');
      eq.innerHTML = r.map(function (e) {
        return '<a class="adv" href="attorney.html?id=' + esc(e.id) + '"><div class="placa"><img src="' + esc(e.foto) + '" alt="" width="500" height="400" loading="lazy"><small>Example</small><b>' + e.ini + '</b></div>' +
          '<div class="tx"><span class="cargo">' + esc(e.cargo) + '</span><h2>' + esc(e.nome) + '</h2><span class="oab">' + esc(e.oab) + '</span><span class="areas-adv">' + e.areas.map(function (k) { return esc(B.areas[k]); }).join(' · ') + '</span><span class="mais seta">View profile </span></div></a>';
      }).join('') + (r.length % 3 ? '<a class="adv adv-cta" href="contact.html' + (v ? '?assunto=' + v : '') + '"><div class="tx"><span class="cargo">First conversation</span><h2>Not sure who to talk to?</h2><p>Share only the general topic. We will refer you to the attorney responsible for that area and set up a confidential meeting.</p><span class="mais seta">Book a consultation </span></div></a>' : '');
    };
    fe.addEventListener('change', desEq); desEq();
  }

  // ---------- attorney profile ----------
  var pf = $('#perfil');
  if (pf) {
    var e = pessoa(new URLSearchParams(location.search).get('id')) || B.equipe[0];
    doc.title = e.nome + ' (example) · ' + CFG.brand;
    $('#p-nome').textContent = e.nome;
    $('#p-trilha').textContent = e.nome;
    $('#p-cargo').textContent = e.cargo;
    $('#p-placa').innerHTML = '<img src="' + esc(e.foto) + '" alt="" width="500" height="600"><small>Example</small><b>' + e.ini + '</b>';
    $('#p-ficha').innerHTML = '<li><span>Position</span>' + esc(e.cargo) + '</li><li><span>Bar admission</span>' + esc(e.oab) + '</li>' +
      '<li><span>Practice areas</span><div>' + e.areas.map(function (k) { return '<a href="' + k + '.html">' + esc(B.areas[k]) + '</a>'; }).join('<br>') + '</div></li>' +
      '<li><span>Education</span><div>' + e.formacao.map(esc).join('<br>') + '</div></li><li><span>Languages</span>' + esc(e.idiomas) + '</li>';
    $('#p-bio').innerHTML = e.bio.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
    var pubsDele = B.artigos.filter(function (x) { return x.autor === e.id; });
    $('#p-pubs').innerHTML = pubsDele.length ? pubsDele.map(cartao).join('') : '<p>No example articles for this profile.</p>';
    $('#p-falar').setAttribute('data-msg', 'Hello, ' + MARCA + '. I would like to book a confidential consultation with ' + e.nome + '.');
    $('#p-falar').addEventListener('click', function (ev) { ev.preventDefault(); wa(this.getAttribute('data-msg')); });
  }

  // ---------- contact form ----------
  var f = $('#form-contato');
  if (f) {
    var area0 = new URLSearchParams(location.search).get('assunto');
    if (area0 && f.assunto.querySelector('option[value="' + area0 + '"]')) f.assunto.value = area0;
    var erro = function (campo, msg) {
      var el = f[campo], box = $('#e-' + campo);
      if (el && el.setAttribute) el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (box) box.textContent = msg || '';
      return !msg;
    };
    var validar = function () {
      var ok = true, nome = f.nome.value.trim(), tel = f.telefone.value.replace(/\D/g, ''), mail = f.email.value.trim();
      ok = erro('nome', nome.length < 3 ? 'Please enter your name.' : '') && ok;
      ok = erro('telefone', tel.length < 10 || tel.length > 15 ? 'Please enter a phone number with area code.' : '') && ok;
      ok = erro('email', mail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail) ? 'Please check the email address.' : (f.retorno.value === 'Email' && !mail ? 'Please enter an email address so we can reply.' : '')) && ok;
      ok = erro('assunto', !f.assunto.value ? 'Please choose a general topic.' : '') && ok;
      ok = erro('aceite', !f.aceite.checked ? 'Please confirm to continue.' : '') && ok;
      return ok;
    };
    f.telefone.addEventListener('input', function () {
      // US-style mask (555) 010-0100; international (+) or longer numbers are left as typed
      var raw = f.telefone.value;
      if (/^\s*\+/.test(raw)) return;
      var d = raw.replace(/\D/g, '');
      if (d.length > 10) return;
      f.telefone.value = d.length > 6 ? '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6) : d.length > 3 ? '(' + d.slice(0, 3) + ') ' + d.slice(3) : d;
    });
    var mensagem = function () {
      var assunto = f.assunto.options[f.assunto.selectedIndex].text;
      return 'Hello, ' + MARCA + '. I would like to book a confidential consultation.\n• Name: ' + f.nome.value.trim() + '\n• Phone: ' + f.telefone.value.trim() +
        (f.email.value.trim() ? '\n• Email: ' + f.email.value.trim() : '') + '\n• General topic: ' + assunto + '\n• Preferred contact method: ' + f.retorno.value + '\n• Best time: ' + f.periodo.value;
    };
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!validar()) { var inv = $('[aria-invalid="true"]', f); if (inv) inv.focus(); return; }
      var r = $('#retorno');
      if (ev.submitter && ev.submitter.value === 'email') {
        var link = 'mailto:' + CFG.email + '?subject=' + encodeURIComponent('Confidential consultation request') + '&body=' + encodeURIComponent(mensagem().replace(/• /g, ''));
        r.hidden = false;
        r.innerHTML = 'We opened your email app with the message ready to send (example address). If it did not open, <a href="' + esc(link) + '">click here</a>. Nothing is stored on this website.';
        location.href = link;
      } else {
        r.hidden = false;
        r.textContent = 'Your message was prepared for the firm’s WhatsApp. Nothing is stored on this website.';
        wa(mensagem());
      }
    });
    $$('input,select', f).forEach(function (el) { el.addEventListener('change', function () { if (el.getAttribute('aria-invalid') === 'true') validar(); }); });
  }
})();
