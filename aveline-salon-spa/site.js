/* Maison Aveline · site behavior.
   Services, prices and team members come from dados.js.
   Contact details used by every "WhatsApp" button, booking request and form live in SITE_CONFIG below. */

/* ===================== SITE CONFIG: edit your contact details here ===================== */
var SITE_CONFIG = {
  brand: 'Maison Aveline',
  // WhatsApp number in international format, digits only (country code + number). Leave '' to use email instead.
  whatsapp: '15550100100',
  // Fallback: when whatsapp is '', requests open the visitor's email app addressed to this inbox.
  email: 'hello@example.com'
};
/* ======================================================================================= */

(function () {
  'use strict';
  var D = window.SALON_DATA || { departamentos: [], servicos: [], profissionais: [], funcionamento: {} };
  var doc = document;
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return [].slice.call((el || doc).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var SETA = '<svg viewBox="0 0 26 12" aria-hidden="true"><path d="M1 6h23m-5-4 5 4-5 4"/></svg>';
  var MARCA = SITE_CONFIG.brand;

  function reais(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function duracao(m) { var h = Math.floor(m / 60), r = m % 60; return h ? h + ' hr' + (r ? ' ' + r + ' min' : '') : r + ' min'; }
  function serv(id) { for (var i = 0; i < D.servicos.length; i++) if (D.servicos[i][0] === id) return obj(D.servicos[i]); return null; }
  function obj(s) { return { id: s[0], dep: s[1], cat: s[2], nome: s[3], desc: s[4], dur: s[5], preco: s[6], aPartir: !!s[7] }; }
  function dep(id) { for (var i = 0; i < D.departamentos.length; i++) if (D.departamentos[i].id === id) return D.departamentos[i]; return null; }
  function pro(id) { for (var i = 0; i < D.profissionais.length; i++) if (D.profissionais[i].id === id) return D.profissionais[i]; return null; }
  function precoTxt(s) { return (s.aPartir ? 'from ' : '') + reais(s.preco); }
  // Link that opens WhatsApp (or an email draft when no WhatsApp number is configured) with the message filled in.
  function linkMsg(msg) {
    if (SITE_CONFIG.whatsapp) return 'https://wa.me/' + SITE_CONFIG.whatsapp + '?text=' + encodeURIComponent(msg);
    return 'mailto:' + SITE_CONFIG.email + '?subject=' + encodeURIComponent(MARCA + ' · website request') + '&body=' + encodeURIComponent(msg);
  }
  function enviar(msg) {
    var url = linkMsg(msg);
    if (url.indexOf('mailto:') === 0) { location.href = url; return; }
    var w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
  }
  // Any element with data-wa="message" becomes a WhatsApp/email link carrying that message.
  $$('[data-wa]').forEach(function (a) {
    a.setAttribute('href', linkMsg(a.getAttribute('data-wa')));
    if (SITE_CONFIG.whatsapp) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
  });
  // US phone mask: (555) 123-4567
  function mascara(inp) {
    inp.addEventListener('input', function () {
      var d = inp.value.replace(/\D/g, '');
      if (d.length === 11 && d.charAt(0) === '1') d = d.slice(1);
      d = d.slice(0, 10);
      var v = d;
      if (d.length > 3) v = '(' + d.slice(0, 3) + ') ' + d.slice(3);
      if (d.length > 6) v = '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6);
      inp.value = v;
    });
  }
  function validar(campo, ok) { campo.closest('.campo').classList.toggle('invalido', !ok); return ok; }
  function foneOk(v) { var n = v.replace(/\D/g, ''); return n.length === 10 || (n.length === 11 && n.charAt(0) === '1'); }

  /* ---------- header, menus ---------- */
  var topo = $('.topo');
  function medir() { if (topo) doc.documentElement.style.setProperty('--topo-h', topo.offsetHeight + 'px'); }
  medir(); addEventListener('resize', medir);
  addEventListener('scroll', function () { if (topo) topo.classList.toggle('rolou', scrollY > 10); }, { passive: true });

  $$('.dd').forEach(function (dd) {
    var bt = $('.dd-bt', dd), painel = $('.dd-painel', dd), t, hoverEm = 0;
    function abre(v) { bt.setAttribute('aria-expanded', v ? 'true' : 'false'); painel.classList.toggle('aberto', v); }
    // if the panel just opened on hover, the click does not close it (avoids opening and closing in one gesture)
    bt.addEventListener('click', function () { var aberto = bt.getAttribute('aria-expanded') === 'true'; abre(!aberto || Date.now() - hoverEm < 600); });
    dd.addEventListener('mouseenter', function () { if (matchMedia('(hover: hover)').matches) { clearTimeout(t); if (bt.getAttribute('aria-expanded') !== 'true') hoverEm = Date.now(); abre(true); } });
    dd.addEventListener('mouseleave', function () { if (matchMedia('(hover: hover)').matches) t = setTimeout(function () { abre(false); }, 180); });
    doc.addEventListener('click', function (e) { if (!dd.contains(e.target)) abre(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') abre(false); });
  });

  var hamb = $('.hamb'), mcel = $('#menu-cel');
  if (hamb && mcel) {
    hamb.addEventListener('click', function () {
      var abrir = hamb.getAttribute('aria-expanded') !== 'true';
      medir();
      hamb.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      hamb.setAttribute('aria-label', abrir ? 'Close menu' : 'Open menu');
      mcel.hidden = !abrir;
      doc.body.style.overflow = abrir ? 'hidden' : '';
    });
    $$('a', mcel).forEach(function (a) { a.addEventListener('click', function () { hamb.click(); }); });
  }

  /* ---------- reveal on scroll ---------- */
  // headings (h1/h2) stay still: a block with a heading does not slide in as a whole, only its other parts do
  $$('.rv').forEach(function (el) {
    if (!el.querySelector('h1, h2')) return;
    el.classList.remove('rv');
    [].forEach.call(el.children, function (f) { if (!f.matches('h1, h2') && !f.querySelector('h1, h2')) f.classList.add('rv'); });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv, .rv-img').forEach(function (el) { io.observe(el); });
  } else $$('.rv, .rv-img').forEach(function (el) { el.classList.add('vis'); });

  /* ---------- floating button: hides near the footer ---------- */
  var flu = $('.flutua'), rod = $('.rodape');
  if (flu && rod && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { flu.classList.toggle('some', es[0].isIntersecting); }).observe(rod);
  }

  /* ---------- prices and durations placed inline in the text ---------- */
  $$('[data-preco]').forEach(function (el) { var s = serv(el.dataset.preco); if (s) el.textContent = precoTxt(s); });
  $$('[data-dur]').forEach(function (el) { var s = serv(el.dataset.dur); if (s) el.textContent = duracao(s.dur); });

  /* ---------- department service lists ---------- */
  $$('[data-lista]').forEach(function (box) {
    var p = box.dataset.lista.split(':');
    box.innerHTML = D.servicos.map(obj).filter(function (s) { return s.dep === p[0] && s.cat === p[1]; }).map(function (s) {
      return '<div class="serv"><div><h3>' + esc(s.nome) + '</h3><p>' + esc(s.desc) + '</p></div>' +
        '<div class="meta"><b>' + esc(precoTxt(s)) + '</b><small>' + duracao(s.dur) + ' · sample price</small></div>' +
        '<a class="bt bt-p bt-linha" href="book.html?dep=' + s.dep + '&amp;serv=' + s.id + '">Book</a></div>';
    }).join('');
  });

  /* ---------- team member cards ---------- */
  function cardPro(p, rotulo) {
    var dnome = p.deps.map(function (d) { return d === 'bridal' ? 'Bridal' : (dep(d) || {}).nome; }).join(' · ');
    return '<article class="pro" data-deps="' + p.deps.join(' ') + '"><figure><img src="' + p.foto + '" alt="' + esc(p.nome) + ', ' + esc(p.cargo.split(' · ')[0].toLowerCase()) + ' (placeholder photo)" width="600" height="900" loading="lazy" style="object-position:' + p.pos + '"><span>' + esc(rotulo || dnome) + '</span></figure>' +
      '<div class="pro-txt"><h3>' + esc(p.nome) + '</h3><p class="cargo">' + esc(p.cargo) + '</p><ul class="esp">' + p.esp.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>' +
      '<p class="bio">' + esc(p.bio) + '</p><a class="bt bt-p" href="book.html?pro=' + p.id + '">Book with ' + esc(p.nome.split(' ')[0]) + '</a></div></article>';
  }
  $$('[data-pros]').forEach(function (box) {
    var f = box.dataset.pros;
    box.innerHTML = D.profissionais.filter(function (p) { return f === 'todos' || p.deps.indexOf(f) >= 0; }).map(function (p) { return cardPro(p); }).join('');
  });
  var vit = $('.vitrine');
  if (vit) {
    $$('.vit-ctrl button').forEach(function (b) {
      b.addEventListener('click', function () { vit.scrollBy({ left: (b.classList.contains('ant') ? -1 : 1) * (vit.clientWidth * .8), behavior: 'smooth' }); });
    });
  }
  // filter on the team page
  var filtros = $('#filtro-pros');
  if (filtros) {
    var grade = $('#pros-todos');
    function filtrar(f) {
      $$('.chip', filtros).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.f === f ? 'true' : 'false'); });
      var n = 0;
      $$('.pro', grade).forEach(function (c) { var ok = f === 'todos' || c.dataset.deps.split(' ').indexOf(f) >= 0; c.hidden = !ok; if (ok) n++; });
      $('#pros-conta').textContent = n + (n === 1 ? ' team member' : ' team members');
    }
    filtros.addEventListener('click', function (e) { var c = e.target.closest('.chip'); if (c) { filtrar(c.dataset.f); history.replaceState(null, '', c.dataset.f === 'todos' ? location.pathname : '?dep=' + c.dataset.f); } });
    var q0 = new URLSearchParams(location.search).get('dep');
    filtrar(q0 && $('.chip[data-f="' + q0 + '"]', filtros) ? q0 : 'todos');
  }

  /* ---------- category anchors (highlights the current one while scrolling) ---------- */
  var cats = $('.cats');
  if (cats && 'IntersectionObserver' in window) {
    var links = $$('a', cats);
    var ob = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { var ok = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('ativo', ok); if (ok) a.scrollIntoView({ block: 'nearest', inline: 'center' }); });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    links.forEach(function (a) { var alvo = $(a.getAttribute('href')); if (alvo) ob.observe(alvo); });
  }

  /* ---------- price list ---------- */
  var tPreco = $('#tabela-precos');
  if (tPreco) {
    var abas = $('#abas-precos'), busca = $('#busca-preco'), atual = 'todos';
    abas.innerHTML = '<button type="button" class="chip" role="tab" data-d="todos">All</button>' + D.departamentos.map(function (d) { return '<button type="button" class="chip" role="tab" data-d="' + d.id + '">' + esc(d.nome) + '</button>'; }).join('');
    function desenhar() {
      var termo = (busca.value || '').trim().toLowerCase(), html = '', n = 0;
      D.departamentos.forEach(function (d) {
        if (atual !== 'todos' && atual !== d.id) return;
        var linhas = '';
        d.cats.forEach(function (c) {
          var lista = D.servicos.map(obj).filter(function (s) { return s.dep === d.id && s.cat === c[0] && (!termo || (s.nome + ' ' + s.desc).toLowerCase().indexOf(termo) >= 0); });
          if (!lista.length) return;
          linhas += '<tr class="cat-linha"><td colspan="5">' + esc(d.nome) + ' · ' + esc(c[1]) + '</td></tr>';
          lista.forEach(function (s) {
            n++;
            linhas += '<tr><td>' + esc(s.nome) + '</td><td class="desc">' + esc(s.desc) + '</td><td class="num">' + duracao(s.dur) + '</td><td class="preco">' + esc(precoTxt(s)) + '</td><td class="acao"><a class="bt bt-p bt-linha" href="book.html?dep=' + s.dep + '&amp;serv=' + s.id + '">Book</a></td></tr>';
          });
        });
        if (linhas) html += '<tbody>' + linhas + '</tbody>';
      });
      tPreco.innerHTML = '<caption>' + (atual === 'todos' ? 'All departments' : esc(dep(atual).nome)) + '</caption><thead><tr><th>Service</th><th>Description</th><th>Duration</th><th>Sample price</th><th><span class="sr">Book</span></th></tr></thead>' + (html || '<tbody><tr><td colspan="5">No services found for “' + esc(termo) + '”.</td></tr></tbody>');
      $('#conta-precos').textContent = n + (n === 1 ? ' service' : ' services');
      $$('.chip', abas).forEach(function (c) { c.setAttribute('aria-selected', c.dataset.d === atual ? 'true' : 'false'); });
    }
    abas.addEventListener('click', function (e) { var c = e.target.closest('.chip'); if (!c) return; atual = c.dataset.d; history.replaceState(null, '', atual === 'todos' ? location.pathname : '#' + atual); desenhar(); });
    busca.addEventListener('input', desenhar);
    var h = location.hash.slice(1); if (dep(h)) atual = h;
    addEventListener('hashchange', function () { var x = location.hash.slice(1); if (dep(x)) { atual = x; desenhar(); } });
    desenhar();
  }

  /* ---------- booking ---------- */
  // The booking markup lives here (not fetched from book.html) so it also works when the site is opened from disk (file://).
  var ARROW = '<svg aria-hidden="true"><use href="#i-seta"/></svg>';
  var BACK = '<div class="nav-etapa"><button type="button" class="bt bt-linha bt-p voltar">Back</button></div>';
  var BOOKING_STEPS =
    '<ol class="passos" id="passos" aria-label="Booking steps"></ol>' +
    '<div class="etapa"><h2>Which <em>department?</em></h2><p>Pick where to start. You can add other services in the final message.</p><div class="opcoes" id="op-dep"></div></div>' +
    '<div class="etapa" hidden><h2 id="t-serv">Which service?</h2><p>Sample prices and durations.</p><div class="opcoes opc-lista" id="op-serv"></div>' + BACK + '</div>' +
    '<div class="etapa" hidden><h2>With <em>whom?</em></h2><p>Choose a team member or take the first available time.</p><div class="opcoes opc-lista opc-pro" id="op-pro"></div>' + BACK + '</div>' +
    '<div class="etapa" hidden><h2>Which <em>day?</em></h2><p>Closed on Sundays. Booking is open for the next 60 days.</p>' +
      '<div class="cal"><div class="cal-topo"><button type="button" id="cal-ant" aria-label="Previous month">‹</button><strong id="cal-mes" aria-live="polite"></strong><button type="button" id="cal-prox" aria-label="Next month">›</button></div><div class="cal-grade" id="cal-grade"></div></div>' + BACK + '</div>' +
    '<div class="etapa" hidden><h2 id="t-hora">What time?</h2><p>Crossed-out times are already taken (simulated).</p><div class="horas" id="op-hora"></div>' + BACK + '</div>' +
    '<div class="etapa" hidden><h2>Your <em>details.</em></h2><p>Only what the front desk needs to confirm.</p>' +
      '<form id="form-dados" novalidate style="max-width:520px;margin-top:20px">' +
        '<div class="campo"><label for="ag-nome">Name</label><input id="ag-nome" autocomplete="name" required><span class="erro">Please enter your name.</span></div>' +
        '<div class="campo"><label for="ag-tel">Mobile / WhatsApp number</label><input id="ag-tel" inputmode="tel" autocomplete="tel" placeholder="(555) 123-4567" required><span class="erro">Please check the number: 10 digits including the area code.</span></div>' +
        '<div class="campo"><label for="ag-obs">Notes (optional)</label><textarea id="ag-obs" placeholder="E.g. I would like a mani-pedi in the same appointment"></textarea></div>' +
        '<div class="nav-etapa"><button type="button" class="bt bt-linha bt-p voltar">Back</button><button type="submit" class="bt">Review request ' + ARROW + '</button></div>' +
      '</form></div>' +
    '<div class="etapa" hidden><h2>Review <em>and send.</em></h2><p>This is the message the front desk will receive. Your appointment is booked once the team replies to confirm.</p>' +
      '<div class="msg-previa" id="previa"></div>' +
      '<div class="nav-etapa"><button type="button" class="bt bt-linha bt-p voltar">Back</button><button type="button" class="bt" id="ag-enviar">Send request ' + ARROW + '</button></div>' +
      '<div class="ok-msg" id="ag-ok" hidden role="status"><p style="margin:0 0 10px"><b>Request ready.</b> Your message opened in WhatsApp (or your email app). Send it there and the team will confirm your time.</p><button type="button" class="bt bt-linha bt-p" id="ag-recomecar">Book another service</button></div>' +
    '</div>' +
    '<p class="aviso-demo"><b>Template demo.</b> On a live site, this flow can connect to the salon\'s scheduling software and show real availability. Here, time slots are simulated and the team confirms each request by message.</p>';
  var BOOKING_SUMMARY =
    '<aside class="resumo" aria-label="Booking summary"><h3>Summary</h3>' +
    '<dl><dt>Department</dt><dd id="r-dep">Not chosen yet</dd><dt>Service</dt><dd id="r-serv">Not chosen yet</dd><dt>Team member</dt><dd id="r-pro">Not chosen yet</dd><dt>Date and time</dt><dd id="r-dia">Not chosen yet</dd></dl>' +
    '<div class="total"><span>List price</span><b id="r-total">—</b></div>' +
    '<p style="font-size:14px;color:var(--tinta-2);margin:14px 0 0">Prefer to talk to us? <a href="' + esc(linkMsg('Hi, ' + MARCA + '! I would like to book an appointment. Can you help me?')) + '" target="_blank" rel="noopener">Message the front desk</a>.</p></aside>';

  // the same flow runs on book.html and in the side panel opened by any "Book" link
  function iniciaAgenda(ag, qs, rola) {
    var NOMES = ['Department', 'Service', 'Team member', 'Date', 'Time', 'Your details', 'Summary'];
    var st = { dep: null, serv: null, pro: null, data: null, hora: null }, passo = 0, mesVer = null;
    function sobe() { if (rola) rola(); else ag.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    var limite = new Date(hoje); limite.setDate(limite.getDate() + 60);
    var MESES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var SEM = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    if (pro(qs.get('pro'))) st.pro = qs.get('pro');
    var s0 = serv(qs.get('serv'));
    if (s0) { st.dep = s0.dep; st.serv = s0.id; }
    else if (dep(qs.get('dep'))) st.dep = qs.get('dep');
    if (st.pro && !st.dep) { var pd = pro(st.pro).deps.filter(function (d) { return dep(d); }); if (pd.length === 1) st.dep = pd[0]; }
    if (st.pro && st.dep && pro(st.pro).deps.indexOf(st.dep) < 0) st.pro = null;
    passo = st.serv ? (st.pro ? 3 : 2) : st.dep ? 1 : 0;

    $('#passos').innerHTML = NOMES.map(function (n) { return '<li>' + n + '</li>'; }).join('');

    function dataTxt(d) { return SEM[d.getDay()] + ', ' + MESES[d.getMonth()].slice(0, 3) + ' ' + d.getDate(); }
    function horaTxt(m) { var h = Math.floor(m / 60), mm = m % 60; return ((h + 11) % 12 + 1) + ':' + String(mm).padStart(2, '0') + (h < 12 ? ' am' : ' pm'); }
    function prosDoServ() { return D.profissionais.filter(function (p) { return p.deps.indexOf(st.dep) >= 0; }); }
    function aberto(d) { return !!D.funcionamento[d.getDay()]; }
    function semente(t) { var h = 0; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return h; }
    function horarios() {
      var f = D.funcionamento[st.data.getDay()], s = serv(st.serv), lista = [];
      if (!f) return lista;
      var agora = new Date(), base = semente(st.data.toDateString() + (st.pro || 'q'));
      for (var m = f[0] * 60; m + s.dur <= f[1] * 60; m += 30) {
        var dt = new Date(st.data); dt.setHours(0, m, 0, 0);
        var passado = dt <= agora;
        var ocupado = ((base >> (m / 30 % 24)) & 3) === 0;
        lista.push({ t: horaTxt(m), off: passado || ocupado });
      }
      return lista;
    }

    function render() {
      $$('#passos li').forEach(function (li, i) { li.className = i < passo ? 'feito' : i === passo ? 'agora' : ''; if (i === passo) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
      $$('.etapa', ag).forEach(function (e, i) { e.hidden = i !== passo; });
      var e = $$('.etapa', ag)[passo];
      if (passo === 0) {
        var permit = st.pro ? pro(st.pro).deps : null;
        $('#op-dep').innerHTML = D.departamentos.filter(function (d) { return !permit || permit.indexOf(d.id) >= 0; }).map(function (d) {
          return '<button type="button" class="opc" data-v="' + d.id + '" aria-pressed="' + (st.dep === d.id) + '"><img src="' + d.foto + '" alt="" width="400" height="300" loading="lazy"><span class="t"><strong>' + esc(d.nome) + '</strong><small>' + d.cats.map(function (c) { return c[1]; }).join(', ') + '</small></span></button>';
        }).join('');
      }
      if (passo === 1) {
        var dd = dep(st.dep);
        $('#t-serv').textContent = 'Which ' + dd.nome + ' service?';
        $('#op-serv').innerHTML = dd.cats.map(function (c) {
          var l = D.servicos.map(obj).filter(function (s) { return s.dep === st.dep && s.cat === c[0]; });
          return '<p class="rotulo" style="margin:14px 0 2px">' + esc(c[1]) + '</p>' + l.map(function (s) {
            return '<button type="button" class="opc" data-v="' + s.id + '" aria-pressed="' + (st.serv === s.id) + '"><span class="t"><strong>' + esc(s.nome) + '</strong><em>' + esc(precoTxt(s)) + '</em><small>' + duracao(s.dur) + ' · ' + esc(s.desc) + '</small></span></button>';
          }).join('');
        }).join('');
      }
      if (passo === 2) {
        var lista = prosDoServ();
        $('#op-pro').innerHTML = '<button type="button" class="opc" data-v="qualquer" aria-pressed="' + (st.pro === 'qualquer') + '"><span class="t"><strong>Any team member</strong><small>The first available time on the ' + esc(dep(st.dep).nome) + ' team.</small></span></button>' +
          lista.map(function (p) { return '<button type="button" class="opc" data-v="' + p.id + '" aria-pressed="' + (st.pro === p.id) + '"><img src="' + p.foto + '" alt="" width="76" height="92" loading="lazy" style="object-position:' + p.pos + '"><span class="t"><strong>' + esc(p.nome) + '</strong><small>' + esc(p.cargo) + '</small></span></button>'; }).join('');
      }
      if (passo === 3) cal();
      if (passo === 4) {
        var hs = horarios();
        $('#t-hora').textContent = 'Times on ' + dataTxt(st.data);
        $('#op-hora').innerHTML = hs.length ? hs.map(function (h) { return '<button type="button" data-v="' + h.t + '" aria-pressed="' + (st.hora === h.t) + '"' + (h.off ? ' disabled aria-label="' + h.t + ', taken"' : '') + '>' + h.t + '</button>'; }).join('') : '<p>No times on this day.</p>';
        if (!hs.some(function (h) { return !h.off; })) $('#op-hora').insertAdjacentHTML('beforeend', '<p style="grid-column:1/-1">This day is fully booked. Go back and pick another date.</p>');
      }
      if (passo === 6) $('#previa').textContent = mensagem();
      resumo();
      var t = $('h2', e); if (t && render.foco) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
      render.foco = true;
    }

    function cal() {
      if (!mesVer) mesVer = new Date((st.data || hoje).getFullYear(), (st.data || hoje).getMonth(), 1);
      $('#cal-mes').textContent = MESES[mesVer.getMonth()] + ' ' + mesVer.getFullYear();
      $('#cal-ant').disabled = mesVer <= new Date(hoje.getFullYear(), hoje.getMonth(), 1);
      $('#cal-prox').disabled = new Date(mesVer.getFullYear(), mesVer.getMonth() + 1, 1) > limite;
      var html = SEM.map(function (s) { return '<span class="sem" aria-hidden="true">' + s + '</span>'; }).join('');
      var ini = mesVer.getDay(), dias = new Date(mesVer.getFullYear(), mesVer.getMonth() + 1, 0).getDate();
      for (var i = 0; i < ini; i++) html += '<span></span>';
      for (var d = 1; d <= dias; d++) {
        var dt = new Date(mesVer.getFullYear(), mesVer.getMonth(), d), off = dt < hoje || dt > limite || !aberto(dt);
        var sel = st.data && dt.getTime() === st.data.getTime();
        html += '<button type="button" data-d="' + dt.getTime() + '" aria-pressed="' + !!sel + '"' + (off ? ' disabled' : '') + ' aria-label="' + MESES[dt.getMonth()] + ' ' + dt.getDate() + (off ? ', closed' : '') + '">' + d + '</button>';
      }
      $('#cal-grade').innerHTML = html;
    }

    function resumo() {
      var s = st.serv && serv(st.serv), p = st.pro && st.pro !== 'qualquer' && pro(st.pro);
      $('#r-dep').textContent = st.dep ? dep(st.dep).nome : 'Not chosen yet';
      $('#r-serv').textContent = s ? s.nome + ' · ' + duracao(s.dur) : 'Not chosen yet';
      $('#r-pro').textContent = p ? p.nome : st.pro === 'qualquer' ? 'Any team member' : 'Not chosen yet';
      $('#r-dia').textContent = st.data ? dataTxt(st.data) + (st.hora ? ' at ' + st.hora : '') : 'Not chosen yet';
      $('#r-total').textContent = s ? precoTxt(s) : '—';
    }

    function mensagem() {
      var s = serv(st.serv), p = st.pro && st.pro !== 'qualquer' ? pro(st.pro).nome : 'any team member';
      return 'Hi, ' + MARCA + '! I would like to request an appointment through your website.\n' +
        '• Name: ' + $('#ag-nome').value.trim() + '\n' +
        '• Service: ' + s.nome + ' (' + dep(st.dep).nome + ')\n' +
        '• Team member: ' + p + '\n' +
        '• Day: ' + dataTxt(st.data) + ' at ' + st.hora + '\n' +
        '• Duration: ' + duracao(s.dur) + '\n' +
        '• List price: ' + precoTxt(s) + '\n' +
        '• Phone: ' + $('#ag-tel').value.trim() +
        ($('#ag-obs').value.trim() ? '\n• Notes: ' + $('#ag-obs').value.trim() : '') +
        '\nCould you confirm whether this time is available?';
    }

    ag.addEventListener('click', function (e) {
      var o = e.target.closest('[data-v]'), d = e.target.closest('[data-d]');
      if (o && !o.disabled) {
        var box = o.parentNode.id;
        if (box === 'op-dep') { if (st.dep !== o.dataset.v) { st.serv = null; if (st.pro === 'qualquer' || (st.pro && pro(st.pro).deps.indexOf(o.dataset.v) < 0)) st.pro = null; } st.dep = o.dataset.v; passo = 1; }
        else if (box === 'op-serv') { st.serv = o.dataset.v; st.hora = null; passo = 2; }
        else if (box === 'op-pro') { st.pro = o.dataset.v; st.hora = null; passo = 3; }
        else if (box === 'op-hora') { st.hora = o.dataset.v; passo = 5; }
        render(); sobe();
        return;
      }
      if (d && !d.disabled) { st.data = new Date(+d.dataset.d); st.hora = null; passo = 4; render(); sobe(); return; }
      if (e.target.closest('.voltar')) { passo = Math.max(0, passo - 1); render(); }
    });
    $('#cal-ant').addEventListener('click', function () { mesVer = new Date(mesVer.getFullYear(), mesVer.getMonth() - 1, 1); cal(); });
    $('#cal-prox').addEventListener('click', function () { mesVer = new Date(mesVer.getFullYear(), mesVer.getMonth() + 1, 1); cal(); });
    mascara($('#ag-tel'));
    $('#form-dados').addEventListener('submit', function (e) {
      e.preventDefault();
      var a = validar($('#ag-nome'), $('#ag-nome').value.trim().length >= 2), b = validar($('#ag-tel'), foneOk($('#ag-tel').value));
      if (!a) { $('#ag-nome').focus(); return; } if (!b) { $('#ag-tel').focus(); return; }
      passo = 6; render();
    });
    $('#ag-enviar').addEventListener('click', function () { enviar(mensagem()); $('#ag-ok').hidden = false; });
    $('#ag-recomecar').addEventListener('click', function () { st = { dep: null, serv: null, pro: null, data: null, hora: null }; mesVer = null; passo = 0; $('#ag-ok').hidden = true; if (!rola) history.replaceState(null, '', location.pathname); render(); });
    render.foco = false; render();
  }
  // book.html: an empty <div class="ag-wrap" data-booking> receives the steps and the summary
  var agWrap = $('[data-booking]');
  if (agWrap) agWrap.innerHTML = '<div id="agendamento" style="scroll-margin-top:110px">' + BOOKING_STEPS + '</div>' + BOOKING_SUMMARY;
  var ag = $('#agendamento');
  if (ag) iniciaAgenda(ag, new URLSearchParams(location.search));

  /* ---------- booking side panel: opens over the current page, step by step, without leaving it ---------- */
  var painel = null, painelAntes = null, molde = null;
  function fechaPainel() {
    if (!painel || painel.hidden) return;
    painel.classList.remove('aberto'); document.body.style.overflow = '';
    setTimeout(function () { painel.hidden = true; }, semMovP ? 0 : 320);
    if (painelAntes && painelAntes.focus) painelAntes.focus();
  }
  var semMovP = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function montaPainel(qs) {
    var corpo = $('.pa-corpo', painel);
    corpo.innerHTML = '';
    var a = molde.cloneNode(true); a.removeAttribute('style'); a.classList.add('no-painel');
    corpo.appendChild(a);
    iniciaAgenda(a, qs, function () { corpo.scrollTop = 0; });
  }
  function abrePainel(qs) {
    painelAntes = document.activeElement;
    if (!painel) {
      painel = document.createElement('div'); painel.className = 'painel-ag'; painel.hidden = true;
      painel.innerHTML = '<div class="pa-fundo" data-fecha></div><aside class="pa-caixa" role="dialog" aria-modal="true" aria-labelledby="pa-t"><div class="pa-topo"><p class="rotulo" id="pa-t">Book an appointment</p><button type="button" class="pa-x" data-fecha aria-label="Close">×</button></div><div class="pa-corpo"></div></aside>';
      document.body.appendChild(painel);
      painel.addEventListener('click', function (e) { if (e.target.closest('[data-fecha]')) fechaPainel(); });
      document.addEventListener('keydown', function (e) {
        if (painel.hidden) return;
        if (e.key === 'Escape') fechaPainel();
        if (e.key === 'Tab') { var f = $$('button:not([disabled]), a[href], input, textarea, select', painel).filter(function (x) { return x.offsetParent; }), ult = f[f.length - 1]; if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); ult.focus(); } else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); f[0].focus(); } }
      });
    }
    painel.hidden = false; document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { painel.classList.add('aberto'); });
    setTimeout(function () { var x = $('.pa-x', painel); if (x) x.focus(); }, 60);
    if (!molde) {
      // steps + summary in a single block, with the same ids (the panel is the only place on the page that has them)
      molde = document.createElement('div'); molde.className = 'pa-ag'; molde.id = 'agendamento';
      molde.innerHTML = BOOKING_STEPS + BOOKING_SUMMARY;
    }
    montaPainel(qs);
  }
  if (!ag) document.addEventListener('click', function (e) {
    var l = e.target.closest('a[href^="book.html"]');
    if (!l || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    var mc = $('.menu-cel'); if (mc && !mc.hidden && l.closest('.menu-cel')) { var hb = $('[aria-controls="' + mc.id + '"]'); if (hb) hb.click(); }
    abrePainel(new URLSearchParams((l.getAttribute('href').split('?')[1] || '').replace(/&amp;/g, '&')));
  });

  /* ---------- "your visit": scrolling walks through the process (consultation, care, result) and swaps the sticky photo ---------- */
  var proc = $('.processo');
  if (proc) {
    var pFotos = $$('.pr-fotos img', proc), pPassos = $$('.pr-passo', proc);
    var ativaP = function (i) {
      pFotos.forEach(function (f, k) { f.classList.toggle('on', k === i); });
      pPassos.forEach(function (x, k) { x.classList.toggle('on', k === i); });
    };
    if ('IntersectionObserver' in window) {
      var ioP = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) ativaP(+e.target.dataset.i); }); }, { rootMargin: '-45% 0px -45% 0px' });
      pPassos.forEach(function (x) { ioP.observe(x); });
    }
  }

  /* ---------- bridal: gallery with lightbox ---------- */
  var gal = $('.galeria'), lb = $('#lb');
  if (gal && lb) {
    var itens = $$('button', gal), i0 = 0, antes = null;
    function mostra(i) { i0 = (i + itens.length) % itens.length; var im = $('img', itens[i0]); $('img', lb).src = im.src; $('img', lb).alt = im.alt; $('figcaption', lb).textContent = (i0 + 1) + ' / ' + itens.length + ' · ' + im.alt; }
    itens.forEach(function (b, i) { b.addEventListener('click', function () { antes = b; mostra(i); lb.hidden = false; doc.body.style.overflow = 'hidden'; $('.lb-x', lb).focus(); }); });
    function fecha() { lb.hidden = true; doc.body.style.overflow = ''; if (antes) antes.focus(); }
    $('.lb-x', lb).addEventListener('click', fecha);
    $('.lb-ant', lb).addEventListener('click', function () { mostra(i0 - 1); });
    $('.lb-prox', lb).addEventListener('click', function () { mostra(i0 + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) fecha(); });
    doc.addEventListener('keydown', function (e) { if (lb.hidden) return; if (e.key === 'Escape') fecha(); if (e.key === 'ArrowLeft') mostra(i0 - 1); if (e.key === 'ArrowRight') mostra(i0 + 1); });
  }

  /* ---------- bridal: quote builder ---------- */
  var orc = $('#orcamento');
  if (orc) {
    var PAC = { bride: ['Aveline Bride', 1100, 'bride'], celebration: ['Celebration', 1500, 'bride and mother'], signature: ['Signature', 2650, 'bride, two mothers and up to 4 bridesmaids'] };
    var EXTRA_PESSOA = 190, n = 0;
    function dataUS(v) { var p = v.split('-'); return p[1] + '/' + p[2] + '/' + p[0]; }
    var dataInp = $('#o-data'); var min = new Date(); min.setDate(min.getDate() + 14); dataInp.min = min.toISOString().slice(0, 10);
    mascara($('#o-tel'));
    function calc() {
      var p = (orc.querySelector('input[name="pacote"]:checked') || {}).value, base = p ? PAC[p][1] : 0;
      var extras = $$('input[name="extra"]:checked', orc).map(function (c) { return { n: c.dataset.nome, v: +c.value }; });
      var local = $('#o-local'), lv = +local.selectedOptions[0].dataset.v || 0, consulta = local.value === 'fora';
      var total = base + n * EXTRA_PESSOA + extras.reduce(function (a, x) { return a + x.v; }, 0) + lv;
      $('#or-pac').textContent = p ? PAC[p][0] + ' · ' + reais(base) : 'Choose a package';
      $('#or-acomp').textContent = n ? n + ' × ' + reais(EXTRA_PESSOA) + ' = ' + reais(n * EXTRA_PESSOA) : 'None';
      $('#or-extras').textContent = extras.length ? extras.map(function (x) { return x.n; }).join(', ') : 'None';
      $('#or-local').textContent = local.selectedOptions[0].textContent;
      $('#or-data').textContent = dataInp.value ? dataUS(dataInp.value) : 'To be decided';
      $('#or-total').textContent = p ? reais(total) + (consulta ? ' + travel fee' : '') : '—';
      return { p: p, total: total, extras: extras, consulta: consulta };
    }
    $('#o-menos').addEventListener('click', function () { n = Math.max(0, n - 1); $('#o-n').value = n; calc(); });
    $('#o-mais').addEventListener('click', function () { n = Math.min(12, n + 1); $('#o-n').value = n; calc(); });
    orc.addEventListener('change', calc); orc.addEventListener('input', calc);
    $$('[data-pacote]').forEach(function (b) {
      b.addEventListener('click', function () { var r = orc.querySelector('input[value="' + b.dataset.pacote + '"]'); r.checked = true; calc(); $('#monte').scrollIntoView({ behavior: 'smooth' }); setTimeout(function () { r.focus({ preventScroll: true }); }, 500); });
    });
    var ultima = '';
    orc.addEventListener('submit', function (e) {
      e.preventDefault();
      var c = calc();
      var okP = !!c.p; $('#o-pac-erro').hidden = okP;
      var okD = validar(dataInp, !!dataInp.value && dataInp.value >= dataInp.min);
      var okN = validar($('#o-nome'), $('#o-nome').value.trim().length >= 2);
      var okT = validar($('#o-tel'), foneOk($('#o-tel').value));
      if (!okP) { orc.querySelector('input[name="pacote"]').focus(); return; }
      if (!okD) { dataInp.focus(); return; } if (!okN) { $('#o-nome').focus(); return; } if (!okT) { $('#o-tel').focus(); return; }
      ultima = 'Hi, ' + MARCA + '! I would like a Bridal Day quote.\n' +
        '• Name: ' + $('#o-nome').value.trim() + '\n' +
        '• Package: ' + PAC[c.p][0] + ' (' + PAC[c.p][2] + ')\n' +
        '• Extra guests: ' + n + '\n' +
        '• Add-on services: ' + (c.extras.length ? c.extras.map(function (x) { return x.n; }).join(', ') : 'none') + '\n' +
        '• Wedding date: ' + dataUS(dataInp.value) + '\n' +
        '• Getting ready at: ' + $('#o-local').selectedOptions[0].textContent + '\n' +
        '• Estimate: ' + reais(c.total) + (c.consulta ? ' + travel fee to be quoted' : '') + '\n' +
        '• Phone: ' + $('#o-tel').value.trim() + '\n' +
        'Could you confirm whether the date is available?';
      $('#o-previa').textContent = ultima;
      $('#o-resumo').hidden = false;
      $('#o-resumo').scrollIntoView({ behavior: 'smooth', block: 'center' });
      $('#o-enviar').focus({ preventScroll: true });
    });
    $('#o-enviar').addEventListener('click', function () { if (ultima) enviar(ultima); });
    calc();
  }

  /* ---------- contact ---------- */
  var fc = $('#form-contato');
  if (fc) {
    mascara($('#c-tel'));
    fc.addEventListener('submit', function (e) {
      e.preventDefault();
      var a = validar($('#c-nome'), $('#c-nome').value.trim().length >= 2), b = validar($('#c-tel'), foneOk($('#c-tel').value)), c = validar($('#c-msg'), $('#c-msg').value.trim().length >= 5);
      if (!a) return $('#c-nome').focus(); if (!b) return $('#c-tel').focus(); if (!c) return $('#c-msg').focus();
      enviar('Hi, ' + MARCA + '!\n• Name: ' + $('#c-nome').value.trim() + '\n• Subject: ' + $('#c-ass').value + '\n• Phone: ' + $('#c-tel').value.trim() + '\n' + $('#c-msg').value.trim());
      $('#c-ok').hidden = false; fc.reset();
    });
  }

  /* ---------- highlight today's opening hours ---------- */
  var hj = $('.horario tr[data-dia="' + new Date().getDay() + '"]'); if (hj) hj.classList.add('hoje');

  /* ---------- videos ----------
     The template ships with still images (img.vid-poster) where the original design had short looping clips.
     To add your own clip, replace an <img class="vid-poster"> in the HTML with
       <video muted loop playsinline autoplay poster="video/xxx.webp"><source src="video/your-clip.mp4" type="video/mp4"></video>
     The CSS styles both elements the same way, and muted autoplay needs no script. */
})();
