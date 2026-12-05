/* Keystone · tenant portal (in-browser demo with sample data; nothing is sent). */
(function () {
  'use strict';
  var P = window.KEYSTONE, U = window.PR, $ = U.$, $$ = U.$$, esc = U.esc, brl = U.brl;
  var inq = P.inquilino();
  var CHAVE = 'keystone-tenant', CHAVE_C = 'keystone-requests';
  var ss = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }, del: function (k) { try { sessionStorage.removeItem(k); } catch (e) {} } };
  var DIA = +inq.vencimento || 5;
  var VENC = new Date(2026, 10, DIA), FIM = new Date(2027, 8, 14), INICIO = new Date(2025, 2, 15);
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var dataUS = function (d) { return pad(d.getMonth() + 1) + '/' + pad(d.getDate()) + '/' + d.getFullYear(); };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var lerData = function (v) { var p = String(v || '').split('-'); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; };
  var ordinal = function (n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };

  // ---------- login and tabs ----------
  var acesso = $('#acesso'), portal = $('#portal');
  var MAPA = { boleto: 'boleto', manutencao: 'manutencao', historico: 'historico', documentos: 'documentos' };
  function entrar(foco) {
    acesso.hidden = true; portal.hidden = false; ss.set(CHAVE, '1'); montar();
    var h = location.hash.replace('#', ''); abrirAba(MAPA[h] || 'resumo', false);
    if (foco) { var t = $('#portal h1'); t.setAttribute('tabindex', '-1'); t.focus(); }
  }
  $('#form-acesso').addEventListener('submit', function (e) { e.preventDefault(); if (U.validar(this)) { entrar(true); U.aviso('You are logged in as the sample tenant.'); } });
  $('#sair').addEventListener('click', function () { ss.del(CHAVE); portal.hidden = true; acesso.hidden = false; scrollTo(0, 0); $('#ac-email').focus(); U.aviso('You have logged out of the demo.'); });
  var abas = $$('[role="tab"]');
  function abrirAba(nome, foco) {
    abas.forEach(function (t) { var on = t.id === 't-' + nome; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; if (on && foco) t.focus(); });
    if (history.replaceState) history.replaceState(null, '', nome === 'resumo' ? location.pathname : '#' + nome);
  }
  abas.forEach(function (t, i) {
    t.addEventListener('click', function () { abrirAba(t.id.slice(2)); });
    t.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); abrirAba(abas[(i + d + abas.length) % abas.length].id.slice(2), true); });
  });
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-ir-aba]'); if (b) { abrirAba(b.dataset.irAba, true); scrollTo({ top: portal.offsetTop, behavior: 'smooth' }); } });
  addEventListener('hashchange', function () { var h = location.hash.replace('#', ''); if (MAPA[h] && !portal.hidden) abrirAba(MAPA[h], true); });

  var montado = false;
  function montar() { if (montado) return; montado = true; resumo(); boleto(); historico(); documentos(); manutencao(); }

  // ---------- overview ----------
  function resumo() {
    var pagos = inq.historico.filter(function (h) { return h.pago; }).length;
    $('#kpis-inq').innerHTML =
      '<div><span>Next due date</span><strong>' + dataUS(VENC) + '</strong><small>invoice open</small></div>' +
      '<div><span>This month</span><strong class="num">' + brl(inq.total) + '</strong><small>rent and charges</small></div>' +
      '<div><span>On-time payments</span><strong>' + (pagos - 1) + ' of ' + pagos + '</strong><small>1 paid late (Jul 2026)</small></div>' +
      '<div><span>Lease ends</span><strong>' + inq.fim + '</strong><small>' + inq.meses + '-month lease · CPI adjustment in March</small></div>';
    $('#venc-txt').textContent = 'Due ' + dataUS(VENC) + ' · pay online or by ACH transfer';
    $('#composicao').innerHTML = '<table class="demonstrativo"><thead><tr><th scope="col">Item</th><th scope="col">Amount</th></tr></thead><tbody>' +
      inq.valores.map(function (v) { return '<tr><th scope="row">' + v[0] + '</th><td class="num">' + brl(v[1]) + '</td></tr>'; }).join('') +
      '</tbody><tfoot><tr><th scope="row">Total</th><td class="num"><span class="liq">' + brl(inq.total) + '</span></td></tr></tfoot></table>' +
      '<p class="nota">No late fee if paid by the due date. After that: a 2% late fee plus 1% interest per month, prorated by the day.</p>';
    $('#contrato').innerHTML = [
      ['Property', inq.imovel], ['Lease term', inq.inicio + ' to ' + inq.fim + ' (' + inq.meses + ' months)'], ['Annual adjustment', inq.reajuste],
      ['Guaranty', inq.garantia], ['Rent due', 'the ' + ordinal(DIA) + ' of every month'], ['Manager', 'Keystone leasing team (example)']
    ].map(function (x) { return '<li><div><b>' + x[0] + '</b><small>' + esc(x[1]) + '</small></div></li>'; }).join('');

    var sd = $('#sd-data'), hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    var padrao = new Date(Math.max(hoje.getTime(), new Date(2026, 10, 8).getTime())); padrao.setDate(padrao.getDate() + 30);
    sd.value = iso(padrao); sd.min = iso(new Date(2026, 10, 8)); sd.max = iso(FIM);
    $('#form-saida').addEventListener('submit', function (e) {
      e.preventDefault(); if (!U.validar(this)) return;
      var d = lerData(sd.value);
      if (!d || d >= FIM || d < INICIO) { U.erroCampo(sd, 'Choose a date between today and ' + inq.fim + '.'); sd.focus(); return; }
      var diasTot = Math.round((FIM - INICIO) / 864e5), diasRest = Math.round((FIM - d) / 864e5);
      var multa = 3 * inq.valores[0][1] * diasRest / diasTot;
      $('#saida-res').innerHTML = '<div class="confirma" style="margin-top:16px"><p style="margin:0 0 6px"><b>Estimated early termination fee: ' + brl(multa) + '</b></p><p style="margin:0 0 6px">' + diasRest + ' of ' + diasTot + ' lease days would remain. Math: 3 × ' + brl(inq.valores[0][1]) + ' × ' + diasRest + ' ÷ ' + diasTot + '.</p><p style="margin:0 0 10px">You need to give 30 days\' written notice. A job relocation or military orders may qualify you for a fee waiver.</p><a class="bt bt-cla bt-peq" href="#" data-wa="Hi Keystone! This is Emily Parker (example), lease PR-0874. I plan to return the keys on ' + dataUS(d) + ' and would like to schedule the move-out inspection.">Notify Keystone and schedule the inspection</a></div>';
    });
  }

  // ---------- pay rent ----------
  var LINHA = 'KPM-0874-112026-' + String(Math.round(inq.total * 100)).padStart(8, '0').slice(-8);
  var REF = 'KEYSTONE-DEMO-NOT-PAYABLE|LEASE PR-0874|INVOICE 0874/112026|AMOUNT USD ' + inq.total.toFixed(2) + '|DUE ' + iso(VENC) + '|REF ' + LINHA;
  function barras(txt) {
    var d = txt.replace(/\D/g, ''), x = 0, s = '';
    for (var i = 0; i < d.length && x < 600; i++) { var n = +d[i]; var w1 = n % 3 + 1, w2 = (n + 1) % 2 + 1; s += '<rect x="' + x + '" y="0" width="' + w1 + '" height="56"/>'; x += w1 + w2 + 1; }
    return '<svg class="barras" viewBox="0 0 ' + x + ' 56" preserveAspectRatio="none" aria-label="Demo barcode">' + s + '</svg>';
  }
  function qr(txt) {
    var n = 25, c = 6, s = '', h = 0;
    for (var i = 0; i < txt.length; i++) h = (h * 31 + txt.charCodeAt(i)) >>> 0;
    var canto = function (x, y) { return '<rect x="' + x * c + '" y="' + y * c + '" width="' + 7 * c + '" height="' + 7 * c + '" fill="#1d2326"/><rect x="' + (x + 1) * c + '" y="' + (y + 1) * c + '" width="' + 5 * c + '" height="' + 5 * c + '" fill="#fff"/><rect x="' + (x + 2) * c + '" y="' + (y + 2) * c + '" width="' + 3 * c + '" height="' + 3 * c + '" fill="#1d2326"/>'; };
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      if ((x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)) continue;
      h = (h * 1103515245 + 12345) >>> 0; if ((h >> 16) & 1) s += '<rect x="' + x * c + '" y="' + y * c + '" width="' + c + '" height="' + c + '"/>';
    }
    return '<svg viewBox="-12 -12 ' + (n * c + 24) + ' ' + (n * c + 24) + '" width="190" height="190" role="img" aria-label="Demo QR code, not payable" style="background:#fff;border:1px solid var(--linha)">' + s.replace(/<rect /g, '<rect fill="#1d2326" ') + canto(0, 0) + canto(n - 7, 0) + canto(0, n - 7) + '</svg>';
  }
  function boleto() {
    $('#bol-venc').textContent = dataUS(VENC);
    $('#boleto').innerHTML = '<div class="boleto-cab"><b>Example Bank · ACH</b><span class="linha-dig">' + LINHA + '</span></div>' +
      '<div class="boleto-grade"><div><span>Payee</span><b>Keystone Property Mgmt. (example)</b></div><div><span>Due date</span><b>' + dataUS(VENC) + '</b></div><div><span>Invoice #</span><b>0874/112026</b></div><div><span>Amount</span><b class="num">' + brl(inq.total) + '</b></div></div>' +
      '<div class="boleto-grade"><div><span>Tenant</span><b>Emily Parker (example)</b></div><div><span>Lease</span><b>PR-0874</b></div><div><span>Period</span><b>Nov 2026</b></div><div><span>After due date</span><b>2% + 1%/mo</b></div></div>' +
      barras(LINHA) + '<p class="nota" style="margin-top:8px">Demo invoice with no value. Do not pay.</p>';
    $('#copiar-linha').setAttribute('data-copiar', LINHA);
    $('#pix').innerHTML = '<div style="display:flex;justify-content:center">' + qr(REF) + '</div><p class="nota" style="text-align:center">Demo QR code, not payable</p><div class="campo"><label for="pix-cc">Payment reference code</label><textarea id="pix-cc" readonly style="min-height:90px;font-size:13px">' + esc(REF) + '</textarea></div><button type="button" class="bt bt-pri" style="width:100%;margin-top:10px" data-copiar="' + esc(REF) + '">Copy reference code</button>';
    var at = $('#at-data'); var d2 = new Date(VENC); d2.setDate(d2.getDate() + 5); at.value = iso(d2); at.min = iso(VENC);
    $('#form-atualiza').addEventListener('submit', function (e) {
      e.preventDefault(); if (!U.validar(this)) return;
      var d = lerData(at.value); if (!d) return;
      var dias = Math.max(0, Math.round((d - VENC) / 864e5));
      if (!dias) { $('#atualiza-res').innerHTML = '<div class="confirma" style="margin-top:14px">If you pay by ' + dataUS(VENC) + ', the amount stays ' + brl(inq.total) + '.</div>'; return; }
      var multa = inq.total * 0.02, juros = inq.total * 0.01 * dias / 30;
      $('#atualiza-res').innerHTML = '<div class="confirma" style="margin-top:14px"><p style="margin:0 0 4px"><b>New amount for ' + dataUS(d) + ': ' + brl(inq.total + multa + juros) + '</b></p><p style="margin:0">Late fee ' + brl(multa) + ' + ' + dias + ' day' + (dias === 1 ? '' : 's') + ' of interest ' + brl(juros) + '. The system would issue an updated invoice (demo).</p></div>';
    });
  }

  // ---------- payment history ----------
  function historico() {
    var t = $('#historico');
    t.innerHTML = '<thead><tr><th scope="col">Period</th><th scope="col">Due date</th><th scope="col" class="dir">Amount</th><th scope="col">Paid on</th><th scope="col">Status</th><th scope="col"><span class="sr">Receipt</span></th></tr></thead><tbody>' +
      inq.historico.map(function (h, i) {
        var cls = h.status === 'Paid' ? 'selo-ok' : h.status === 'Due' ? 'selo-pend' : 'selo-neutro';
        return '<tr><td data-rot="Period"><b>' + h.ref + '</b></td><td data-rot="Due date">' + h.venc + '</td><td class="dir num" data-rot="Amount">' + brl(h.valor + h.multa) + (h.multa ? ' <small>(includes ' + brl(h.multa) + ' late fee and interest)</small>' : '') + '</td><td data-rot="Paid on">' + (h.pago || '—') + '</td><td><span class="selo ' + cls + '">' + h.status + '</span></td><td>' + (h.pago ? '<button type="button" class="bt bt-link nao-imprime" data-recibo="' + i + '">Receipt</button>' : '<button type="button" class="bt bt-link nao-imprime" data-ir-aba="boleto">Pay now</button>') + '</td></tr>';
      }).join('') + '</tbody>';
    t.addEventListener('click', function (e) {
      var b = e.target.closest('[data-recibo]'); if (!b) return; var h = inq.historico[+b.dataset.recibo];
      U.janela('Receipt for ' + h.ref, '<div class="doc-folha"><h3>Rent receipt · example</h3><p>Received from <b>Emily Parker (example)</b> the amount of <b>' + brl(h.valor + h.multa) + '</b> for rent and charges for ' + h.ref + ' at ' + esc(inq.imovel) + ', paid on ' + h.pago + '.</p><p>Keystone Property Management · EIN 00-0000000 (example)</p><p class="nota">Demo document.</p></div><div class="cta-linha"><button type="button" class="bt bt-pri" data-fecha-janela>Close</button></div>');
    });
  }

  // ---------- documents ----------
  var DOCS = [['Lease agreement', 'Signed electronically on 03/10/2025 · 30 months'], ['Move-in inspection report', '03/14/2025 · 48 dated photos'], ['Lease guaranty certificate', 'Coverage 03/2026 to 03/2027 · summary of coverage'], ['Renters insurance policy', 'Billed monthly with rent'], ['Community rules and regulations', '2024 edition'], ['Keystone tenant guide', 'Who fixes what: repairs, move-out inspection, renewal']];
  function documentos() {
    $('#docs-inq').innerHTML = DOCS.map(function (d, i) { return '<li><span class="tipo" aria-hidden="true">PDF</span><div><b>' + d[0] + '</b><small>' + d[1] + '</small></div><button type="button" class="bt bt-cla bt-peq" data-doc="' + i + '">Open</button></li>'; }).join('');
    $('#docs-inq').addEventListener('click', function (e) {
      var b = e.target.closest('[data-doc]'); if (!b) return; var d = DOCS[+b.dataset.doc];
      U.janela(d[0], '<div class="doc-folha"><h3>' + d[0] + '</h3><p><b>Lease:</b> PR-0874 · ' + esc(inq.imovel) + '<br><b>Details:</b> ' + d[1] + '</p><p>Demo preview. On the live site, the original PDF opens here, straight from the management company\'s system.</p></div><div class="cta-linha"><button type="button" class="bt bt-pri" data-fecha-janela>Close</button></div>', { largo: true });
    });
  }

  // ---------- maintenance (request tracker) ----------
  function manutencao() {
    var meus = []; try { meus = JSON.parse(ss.get(CHAVE_C) || '[]'); } catch (e) {}
    var ETAPAS = ['Received', 'Under review', 'Technician scheduled', 'Completed'];
    var TXT = ['Request logged in the portal.', 'Manager reviewed it: this repair is the owner\'s responsibility, at no cost to you.', 'Sample technician scheduled for your preferred time.', 'Job completed and photographed by the technician.'];
    var exemplo = inq.chamados.map(function (c) {
      var h = [{ e: 0, d: c.data, t: TXT[0] }];
      if (c.etapa >= 2) h.push({ e: 1, d: c.data, t: TXT[1] });
      if (c.etapa >= 3) h.push({ e: 2, d: c.data, t: 'Technician scheduled: ' + c.prev + '.' });
      if (c.etapa >= 4) h.push({ e: 3, d: String(c.prev).replace(/^(Resolved on|Resolvido em)\s*/i, ''), t: TXT[3] });
      return Object.assign({ ex: true, hist: h, nota: c.etapa >= 4 ? 5 : 0 }, c);
    });
    var filtro = 'todos';
    function salvar() { try { ss.set(CHAVE_C, JSON.stringify(meus)); } catch (e) { var semFoto = meus.map(function (c) { return Object.assign({}, c, { foto: null }); }); ss.set(CHAVE_C, JSON.stringify(semFoto)); } }
    function todos() { return meus.concat(exemplo); }
    function hoje() { return dataUS(new Date()); }
    function prazoUrg(u) { return (u === 'Emergency' || u === 'High') ? '24 hours' : u === 'Medium' ? '5 business days' : '10 business days'; }
    function desenhar() {
      var lista = todos(), ab = lista.filter(function (c) { return c.etapa < 4 && !c.cancelado; }).length;
      var vis = lista.filter(function (c) { return filtro === 'todos' || (filtro === 'abertos' ? c.etapa < 4 && !c.cancelado : c.etapa >= 4 || c.cancelado); });
      $('#chamados').innerHTML = '<div class="ch-filtro" role="group" aria-label="Filter requests">' +
        [['todos', 'All (' + lista.length + ')'], ['abertos', 'In progress (' + ab + ')'], ['fechados', 'Closed (' + (lista.length - ab) + ')']].map(function (b) { return '<button type="button" data-ch-filtro="' + b[0] + '" aria-pressed="' + (filtro === b[0]) + '">' + b[1] + '</button>'; }).join('') + '</div>' +
        (vis.length ? vis.map(cartao).join('') : '<p style="color:var(--suave)">No requests match this filter.</p>');
    }
    function cartao(c) {
      var st = c.cancelado ? 'Canceled' : ETAPAS[Math.min(3, c.etapa - 1)];
      var cls = c.cancelado ? 'selo-neutro' : c.etapa >= 4 ? 'selo-ok' : c.etapa === 1 ? 'selo-pend' : 'selo-pet';
      var datas = {}; (c.hist || []).forEach(function (h) { datas[h.e] = h.d; });
      var acoes = '';
      if (!c.cancelado && c.etapa < 4) {
        acoes = '<div class="ch-acoes"><button type="button" class="bt bt-cla bt-peq" data-ch-avanca="' + c.prot + '">See next step (simulation)</button>' +
          (c.etapa === 1 ? '<button type="button" class="bt bt-link" data-ch-cancela="' + c.prot + '">Cancel request</button>' : '') +
          '<a href="#" class="bt bt-link" data-wa="' + esc('Hi Keystone! About request ' + c.prot + ' (' + c.cat + ', ' + c.comodo + '): ') + '">Message Keystone</a></div>';
      }
      var nota = '';
      if (c.etapa >= 4 && !c.cancelado) {
        nota = '<div class="ch-nota" role="group" aria-label="Rate the service for request ' + c.prot + '"><span>' + (c.nota ? 'Your rating:' : 'How did we do?') + '</span>' +
          [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-ch-nota="' + c.prot + '" data-n="' + n + '" class="' + (n <= c.nota ? 'on' : '') + '" aria-label="' + n + ' of 5" aria-pressed="' + (n === c.nota) + '">★</button>'; }).join('') + '</div>';
      }
      return '<div class="chamado"><div class="chamado-cab"><b>' + esc(c.prot) + ' · ' + esc(c.cat) + '</b><span class="selo ' + cls + '">' + st + '</span></div>' +
        '<div class="chamado-corpo"><div><p><small>Opened ' + esc(c.data) + ' · ' + esc(c.comodo) + ' · ' + esc(c.urg).toLowerCase() + ' urgency' + (c.ex ? ' · example' : '') + '</small></p><p>' + esc(c.desc) + '</p><p><small>' + esc(c.prev) + '</small></p></div>' +
        (c.foto ? '<img class="ch-foto" src="' + c.foto + '" alt="Photo attached to request ' + esc(c.prot) + '" width="88" height="88">' : '') + '</div>' +
        '<ol class="linha-tempo">' + ETAPAS.map(function (e, i) { return '<li class="' + (i < c.etapa && !c.cancelado ? 'feito' : '') + '">' + e + (datas[i] && !c.cancelado ? '<small>' + datas[i] + '</small>' : '') + '</li>'; }).join('') + '</ol>' +
        ((c.hist || []).length ? '<ul class="ch-msgs">' + c.hist.slice().reverse().map(function (h) { return '<li><b>' + h.d + '</b> · ' + esc(h.t) + '</li>'; }).join('') + '</ul>' : '') +
        acoes + nota + '</div>';
    }
    desenhar();
    function achar(p) { return todos().filter(function (c) { return c.prot === p; })[0]; }
    $('#chamados').addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-ch-filtro]'))) { filtro = t.dataset.chFiltro; desenhar(); $('[data-ch-filtro="' + filtro + '"]').focus(); return; }
      if ((t = e.target.closest('[data-ch-avanca]'))) {
        var c = achar(t.dataset.chAvanca); if (!c) return;
        c.etapa = Math.min(4, c.etapa + 1); c.status = ETAPAS[c.etapa - 1];
        var txt = c.etapa === 3 ? 'Sample technician scheduled: ' + (c.turno || 'business hours') + ', within ' + prazoUrg(c.urg) + '.' : TXT[c.etapa - 1];
        c.hist = (c.hist || []).concat([{ e: c.etapa - 1, d: hoje(), t: txt }]);
        if (c.etapa >= 4) c.prev = 'Resolved on ' + hoje();
        salvar(); desenhar(); U.aviso(c.prot + ': ' + c.status.toLowerCase() + '. You get an email and WhatsApp update (demo).');
        var nb = $('[data-ch-avanca="' + c.prot + '"]') || $('[data-ch-nota="' + c.prot + '"]'); if (nb) nb.focus();
        return;
      }
      if ((t = e.target.closest('[data-ch-cancela]'))) {
        var k = achar(t.dataset.chCancela); if (!k) return;
        k.cancelado = true; k.hist = (k.hist || []).concat([{ e: 9, d: hoje(), t: 'Request canceled by you.' }]); salvar(); desenhar(); U.aviso(k.prot + ' canceled.');
        return;
      }
      if ((t = e.target.closest('[data-ch-nota]'))) {
        var n = achar(t.dataset.chNota); if (!n) return;
        n.nota = +t.dataset.n; salvar(); desenhar(); U.aviso('Thank you! Your ' + n.nota + '-of-5 rating was sent to the manager (demo).');
        var nf = $('[data-ch-nota="' + n.prot + '"][data-n="' + n.nota + '"]'); if (nf) nf.focus();
      }
    });
    var foto = $('#mn-foto'), prev = $('#mn-prev'), fotoDados = null;
    foto.addEventListener('change', function () {
      var f = foto.files && foto.files[0]; fotoDados = null;
      if (!f) { prev.hidden = true; $('#mn-foto-st').textContent = 'No photo'; return; }
      if (!/^image\//.test(f.type)) { U.aviso('Please choose an image file.', 'ruim'); foto.value = ''; return; }
      var url = URL.createObjectURL(f), img = new Image();
      img.onload = function () {
        var k = Math.min(1, 480 / Math.max(img.width, img.height)), cv = document.createElement('canvas');
        cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        try { fotoDados = cv.toDataURL('image/jpeg', 0.72); } catch (e) { fotoDados = null; }
        prev.src = fotoDados || url; prev.hidden = false; $('#mn-foto-st').textContent = 'Photo ready (stays on this device)';
        URL.revokeObjectURL(url);
      };
      img.onerror = function () { U.aviso('Could not read this image.', 'ruim'); URL.revokeObjectURL(url); };
      img.src = url;
    });
    $('#form-manut').addEventListener('submit', function (e) {
      e.preventDefault(); if (!U.validar(this)) return;
      var urg = this.querySelector('input[name="urg"]:checked').value;
      var prazo = urg === 'High' ? 'Callback within 2 hours and service within 24 hours.' : urg === 'Medium' ? 'Review within 1 business day and a visit within 5 business days.' : 'Review within 2 business days and a visit within 10 business days.';
      var prot = 'CH-' + (2420 + meus.length + 1);
      var c = { prot: prot, data: hoje(), cat: this.cat.value.split(' (')[0], comodo: this.comodo.value, desc: this.desc.value.trim(), urg: urg === 'High' ? 'Emergency' : urg, status: 'Received', etapa: 1, turno: this.turno.value.toLowerCase(), prev: prazo + ' Preferred time: ' + this.turno.value.toLowerCase() + '.', foto: fotoDados, hist: [{ e: 0, d: hoje(), t: TXT[0] + (fotoDados ? ' Photo attached.' : '') }], nota: 0 };
      meus.unshift(c); salvar(); filtro = 'todos'; desenhar();
      var ok = $('#manut-ok');
      ok.innerHTML = '<p style="margin:0 0 6px"><b>Request ' + prot + ' received.</b></p><p style="margin:0 0 6px">' + prazo + '</p><p style="margin:0">Track each step below and use "See next step" to simulate progress. Demo: nothing was sent; on the live site, the request goes into the management company\'s system and the owner is notified when the repair is theirs.</p>';
      ok.hidden = false; ok.focus();
      this.reset(); prev.hidden = true; fotoDados = null; $('#mn-foto-st').textContent = 'No photo';
    });
  }

  if (ss.get(CHAVE) === '1') entrar(false);
})();
