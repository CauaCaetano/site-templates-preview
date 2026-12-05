/* Keystone · owner portal (in-browser demo with sample data). */
(function () {
  'use strict';
  var P = window.KEYSTONE, C = window.PRC, U = window.PR, $ = U.$, $$ = U.$$, esc = U.esc, brl = U.brl;
  var prop = P.proprietario(), cs = P.competencias();
  var CHAVE = 'keystone-owner', CHAVE_S = 'keystone-owner-requests';
  var ss = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }, del: function (k) { try { sessionStorage.removeItem(k); } catch (e) {} } };
  var hoje = function () { return new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }); };
  var cap = function (s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); };

  // sample figures read from the data, so the copy always matches the statements
  function linhaDe(ano, mes, cod) {
    var c = cs.filter(function (x) { return x.ano === ano && x.mes === mes; })[0];
    return (c && c.linhas.filter(function (l) { return l.cod === cod; })[0]) || { bruto: 0, despesa: 0 };
  }
  var r50 = function (n) { return Math.round(n / 50) * 50; };
  var anuncio = P.obterImovel('PR-1073'), pedido = anuncio ? anuncio.aluguel : 2600;
  var oferta = r50(pedido * 0.952), contra = r50((pedido + oferta) / 2);

  // ---------- sign-in ----------
  var acesso = $('#acesso'), portal = $('#portal');
  function entrar(foco) {
    acesso.hidden = true; portal.hidden = false; ss.set(CHAVE, '1');
    montar();
    var h = location.hash.replace('#', '');
    abrirAba(['extrato', 'informe', 'docs', 'solic'].indexOf(h) >= 0 ? h : 'geral', false);
    if (foco) $('#portal h1').setAttribute('tabindex', '-1'), $('#portal h1').focus();
  }
  $('#form-acesso').addEventListener('submit', function (e) { e.preventDefault(); if (U.validar(this)) { entrar(true); U.aviso('You are signed in as the sample owner.'); } });
  $('#sair').addEventListener('click', function () { ss.del(CHAVE); portal.hidden = true; acesso.hidden = false; scrollTo(0, 0); $('#ac-email').focus(); U.aviso('You have signed out of the demo.'); });

  // ---------- tabs ----------
  var abas = $$('[role="tab"]');
  function abrirAba(nome, foco) {
    abas.forEach(function (t) {
      var on = t.id === 't-' + nome; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
      if (on && foco) t.focus();
    });
    if (history.replaceState) history.replaceState(null, '', nome === 'geral' ? location.pathname : '#' + nome);
    if (nome === 'extrato' && montado) $('#ext-comp').dispatchEvent(new Event('change'));
  }
  abas.forEach(function (t, i) {
    t.addEventListener('click', function () { abrirAba(t.id.slice(2), false); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      e.preventDefault(); abrirAba(abas[(i + d + abas.length) % abas.length].id.slice(2), true);
    });
  });
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-ir-aba]'); if (b) { abrirAba(b.dataset.irAba, true); scrollTo({ top: portal.offsetTop, behavior: 'smooth' }); } });

  var montado = false;
  function montar() {
    if (montado) return; montado = true;
    $$('.hoje').forEach(function (el) { el.textContent = hoje(); });
    geral(); extrato(); informe(); documentos(); solicitacoes();
  }

  // ---------- overview ----------
  function geral() {
    var ano = cs.filter(function (c) { return c.ano === 2026; });
    var soma = function (k) { return ano.reduce(function (a, c) { return a + c[k]; }, 0); };
    var atual = cs[cs.length - 1], sala = atual.linhas.filter(function (l) { return l.cod === 'PR-0655'; })[0];
    var casa = atual.linhas.filter(function (l) { return l.cod === 'PR-1073'; })[0];
    $('#kpis-prop').innerHTML =
      '<div><span>Properties</span><strong>3</strong><small>2 leased · 1 listed</small></div>' +
      '<div><span>Collected in 2026</span><strong class="num">' + brl(soma('bruto')) + '</strong><small>gross rent, Jan–Nov</small></div>' +
      '<div><span>Next payout</span><strong class="num">' + brl(sala.liquido) + '</strong><small>PR-0655 · by 11/12, once the tenant pays</small></div>' +
      '<div><span>Expenses in 2026</span><strong class="num">' + brl(soma('despesa')) + '</strong><small>every one with an invoice in the portal</small></div>';

    var pend = [
      { id: 'orc', ic: '!', t: 'Repair quote waiting for your approval', d: 'PR-0412 · leaking gas water heater (ticket CH-2401) · $380.00 · sample technician', bts: '<button type="button" class="bt bt-pri bt-peq" data-pend="aprovar">Approve</button><button type="button" class="bt bt-cla bt-peq" data-pend="ver-orc">View quote</button><button type="button" class="bt bt-link" data-pend="recusar">Decline</button>' },
      { id: 'prop', ic: '$', t: 'Offer to lease the house in Willow Creek', d: 'PR-1073 · sample applicant offers ' + U.brl0(oferta) + '/mo (listed at ' + U.brl0(pedido) + '), 30-month lease, lease guaranty service, screening approved', bts: '<button type="button" class="bt bt-pri bt-peq" data-pend="aceitar">Accept</button><button type="button" class="bt bt-cla bt-peq" data-pend="contra">Counteroffer</button>' },
      { id: 'reaj', ic: '%', t: 'Annual rent adjustment in January', d: 'PR-0655 · estimated CPI adjustment of 4.4%: from ' + brl(sala.bruto) + ' to about ' + brl(sala.bruto * 1.044), bts: '<button type="button" class="bt bt-cla bt-peq" data-pend="ciente">Got it</button>' }
    ];
    $('#pendencias').innerHTML = pend.map(function (p) { return '<li data-id="' + p.id + '"><span class="ic" aria-hidden="true">' + p.ic + '</span><p><b>' + p.t + '</b>' + p.d + '</p><div class="acoes-p">' + p.bts + '</div></li>'; }).join('');
    $('#pendencias').addEventListener('click', function (e) {
      var b = e.target.closest('[data-pend]'); if (!b) return;
      var li = b.closest('li'), a = b.dataset.pend;
      var resolve = function (txt, cls) { li.querySelector('.acoes-p').innerHTML = '<span class="selo ' + (cls || 'selo-ok') + '">' + txt + '</span>'; li.querySelector('.ic').style.background = 'var(--bom-cl)'; li.querySelector('.ic').style.color = 'var(--bom)'; };
      if (a === 'aprovar') { resolve('Approved · technician scheduled'); U.aviso('Quote approved. The tenant gets the appointment time (demo).'); }
      else if (a === 'recusar') { resolve('Declined · your manager will call', 'selo-neutro'); U.aviso('Decline recorded. Your manager will reach out with another option.'); }
      else if (a === 'ver-orc') U.janela('Quote for ticket CH-2401', '<div class="doc-folha"><h3>Repair quote · sample</h3><p><b>Property:</b> PR-0412 · 2-bed apartment · Maple Heights</p><table class="demonstrativo"><tbody><tr><th scope="row">Replace water heater coil</th><td class="num">$290.00</td></tr><tr><th scope="row">Labor and leak test</th><td class="num">$90.00</td></tr></tbody><tfoot><tr><th scope="row">Total</th><td class="num"><span class="liq">$380.00</span></td></tr></tfoot></table><p style="margin-top:12px">Owner\'s responsibility (normal wear and tear, under the lease and state landlord-tenant law). Photos of the problem attached by the technician.</p><p class="nota">Demo document.</p></div><div class="cta-linha"><button type="button" class="bt bt-pri" data-fecha-janela>Close</button></div>');
      else if (a === 'aceitar') { resolve('Offer accepted · lease being prepared'); U.aviso('Offer accepted. The applicant moves on to e-signing the lease (demo).'); }
      else if (a === 'contra') {
        var corpo = U.janela('Counteroffer for PR-1073', '<form class="form" id="form-contra" novalidate><div class="campo"><label for="cp-valor">Monthly rent ($)</label><input id="cp-valor" type="text" inputmode="numeric" data-tipo="dinheiro" required value="' + contra + '"></div><div class="campo"><label for="cp-obs">Note to the applicant (optional)</label><textarea id="cp-obs" placeholder="E.g., I\'ll have the carpets professionally cleaned before move-in."></textarea></div><button type="submit" class="bt bt-pri">Send counteroffer</button></form>');
        corpo.querySelector('form').addEventListener('submit', function (ev) { ev.preventDefault(); if (!U.validar(this)) return; var v = +String(this.querySelector('#cp-valor').value).replace(/[^\d]/g, ''); U.fecharJanela(); resolve('Counteroffer of ' + U.brl0(v) + ' sent', 'selo-pend'); U.aviso('Counteroffer sent to the applicant (demo).'); });
      }
      else if (a === 'ciente') { resolve('Acknowledged', 'selo-neutro'); }
    });

    var ult = cs.slice(-13, -1), g = $('#graf-geral'); g.innerHTML = C.grafico(ult, g.clientWidth); C.ligarGrafico(g, ult);

    $('#meus-imoveis').innerHTML = prop.imoveis.map(function (im) {
      var vago = im.situacao !== 'Leased';
      return '<li><div><b>' + im.cod + ' · ' + esc(im.nome) + '</b><small>' + esc(im.bairro) + ' · ' + esc(im.inquilino) + '</small>' +
        (vago ? '<small>Listing: 312 views · 4 showings · 1 offer · <a href="listing.html?c=PR-1073">view listing</a></small>' : '<small>Lease ' + im.inicio + ' to ' + im.fim + ' · adjustment: ' + esc(im.reajuste) + ' · ' + esc(im.garantia) + '</small>') +
        '</div><span class="selo ' + (vago ? 'selo-pend' : 'selo-ok') + '">' + esc(im.situacao) + '</span></li>';
    }).join('');
    var atualL = atual.linhas;
    $('#proximos').innerHTML = atualL.filter(function (l) { return l.bruto; }).map(function (l) {
      return '<li><div><b>' + l.cod + ' · ' + brl(l.liquido) + '</b><small>' + (l.situacao === 'repassado' ? 'Paid out on ' + l.data + ' by direct deposit (ACH)' : 'Expected by 11/12/2026, 2 business days after the tenant pays (due 11/10)') + '</small></div>' + C.SIT[l.situacao](l) + '</li>';
    }).join('') + '<li><div><b>PR-1073 · − ' + brl(casa ? casa.despesa : 0) + '</b><small>This month\'s property tax on the vacant home, deducted from the PR-0412 payout</small></div><span class="selo selo-neutro">Deduction</span></li>';
  }

  // ---------- statement ----------
  function extrato() {
    var sel = $('#ext-comp'), selIm = $('#ext-imovel');
    sel.innerHTML = cs.slice().reverse().map(function (c, i) { return '<option value="' + (cs.length - 1 - i) + '">' + cap(c.rotulo) + (i === 0 ? ' (open)' : '') + '</option>'; }).join('');
    sel.value = String(cs.length - 2); // October 2026, the last closed month
    selIm.innerHTML += prop.imoveis.map(function (im) { return '<option value="' + im.cod + '">' + im.cod + ' · ' + esc(im.nome) + '</option>'; }).join('');
    $('#doc-filtro').innerHTML += prop.imoveis.map(function (im) { return '<option value="' + im.cod + '">' + im.cod + ' · ' + esc(im.nome) + '</option>'; }).join('');
    $('#so-imovel').innerHTML = '<option value="">Choose</option>' + prop.imoveis.map(function (im) { return '<option>' + im.cod + ' · ' + esc(im.nome) + '</option>'; }).join('') + '<option>All properties</option>';
    function filtrada(c) {
      var cod = selIm.value; if (!cod) return c;
      var l = c.linhas.filter(function (x) { return x.cod === cod; });
      var soma = function (k) { return l.reduce(function (a, x) { return a + x[k]; }, 0); };
      return { rotulo: c.rotulo, curto: c.curto, linhas: l, bruto: soma('bruto'), taxa: soma('taxa'), despesa: soma('despesa'), imposto: soma('imposto'), liquido: soma('liquido') };
    }
    function desenhar() {
      var i = +sel.value, c = filtrada(cs[i]);
      $('#ext-titulo').textContent = 'Statement for ' + cap(c.rotulo);
      var lin = c.linhas.filter(function (l) { return l.bruto || l.despesa; });
      $('#ext-tabela').innerHTML = lin.length ? C.tabelaExtrato(c, true) : '<div class="vazio"><p><b>No activity for this property in the selected month.</b></p><p style="margin:0">The property was vacant with no expenses posted. Pick another month or view all properties.</p></div>';
      var ini = Math.max(0, i - 11), serie = cs.slice(ini, i + 1).map(filtrada), g = $('#graf-extrato');
      g.innerHTML = C.grafico(serie, g.clientWidth); C.ligarGrafico(g, serie);
    }
    sel.addEventListener('change', desenhar); selIm.addEventListener('change', desenhar); desenhar();

    $('#ext-csv').addEventListener('click', function () {
      var c = filtrada(cs[+sel.value]), n = function (v) { return v.toFixed(2); };
      var linhas = [['Month', 'Property', 'Description', 'Gross rent', 'Management fee', 'Expenses', 'Expense description', 'Reserve', 'Net', 'Payout status']];
      var st = { repassado: 'Paid out', aguardando: 'Awaiting tenant payment', descontado: 'Deducted from another payout', sem: 'No activity' };
      c.linhas.forEach(function (l) { linhas.push([cap(c.rotulo), l.cod, l.nome, n(l.bruto), n(l.taxa), n(l.despesa), l.despesaDesc, n(l.imposto), n(l.liquido), l.situacao === 'repassado' ? 'Paid out on ' + l.data : (st[l.situacao] || l.situacao)]); });
      linhas.push([cap(c.rotulo), 'TOTAL', '', n(c.bruto), n(c.taxa), n(c.despesa), '', n(c.imposto), n(c.liquido), '']);
      var csv = '﻿' + linhas.map(function (r) { return r.map(function (x) { return '"' + String(x).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
      var url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = 'keystone-statement-' + String(c.curto).toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-sample.csv'; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
      U.aviso('Sample spreadsheet downloaded (opens in Excel or Google Sheets).');
    });
    $('#ext-comprov').addEventListener('click', function () {
      var c = cs[+sel.value], rep = c.linhas.filter(function (l) { return l.situacao === 'repassado'; });
      if (!rep.length) { U.aviso('No payout has been made for this month yet.'); return; }
      U.janela('Payout receipt · ' + cap(c.rotulo), '<div class="doc-folha"><h3>Transfer receipt · sample</h3>' + rep.map(function (l) { return '<p><b>' + l.cod + '</b> · ' + brl(l.liquido) + ' · direct deposit (ACH) on ' + l.data + ' at 10:14 am<br><small>From: Keystone PM · owner trust account (example) · To: Example Bank checking ****0007 · Trace no. 0000' + l.cod.slice(3) + ' (example)</small></p>'; }).join('') + '<p class="nota">Demo document with no banking value. On a live site, the receipt comes from the bank or your property management software.</p></div><div class="cta-linha"><button type="button" class="bt bt-pri" data-fecha-janela>Close</button></div>');
    });
  }

  // ---------- year-end 1099 statement ----------
  function informe() {
    var sel = $('#inf-ano');
    function desenhar() {
      var ano = +sel.value, linhas = P.informe(ano);
      $('#inf-titulo').textContent = 'Year-end 1099 statement · tax year ' + ano + (ano === 2026 ? ' (partial)' : '');
      var t = { bruto: 0, taxa: 0, imposto: 0, despesa: 0 };
      var h = '<table class="demonstrativo resp"><thead><tr><th scope="col">Property and tenant</th><th scope="col">Gross rent received</th><th scope="col">Management fees paid</th><th scope="col">Reserve held</th><th scope="col">Owner expenses</th></tr></thead><tbody>';
      linhas.forEach(function (l) {
        ['bruto', 'taxa', 'imposto', 'despesa'].forEach(function (k) { t[k] += l[k]; });
        h += '<tr><th scope="row">' + l.cod + '<small>' + esc(l.nome) + '</small><small>' + esc(l.inquilino) + (l.pj ? ' · EIN 00-0000000 (example)' : '') + '</small></th><td class="num" data-rot="Gross rent received">' + brl(l.bruto) + '</td><td class="num" data-rot="Management fees">' + brl(l.taxa) + '</td><td class="num" data-rot="Reserve held">' + brl(l.imposto) + '</td><td class="num" data-rot="Expenses">' + brl(l.despesa) + '</td></tr>';
      });
      h += '</tbody><tfoot><tr><th scope="row">Total for the year</th><td class="num" data-rot="Gross rent received"><span class="liq">' + brl(t.bruto) + '</span></td><td class="num" data-rot="Management fees">' + brl(t.taxa) + '</td><td class="num" data-rot="Reserve held">' + brl(t.imposto) + '</td><td class="num" data-rot="Expenses">' + brl(t.despesa) + '</td></tr></tfoot></table>';
      $('#inf-tabela').innerHTML = h;
    }
    sel.addEventListener('change', desenhar); desenhar();
  }

  // ---------- documents ----------
  var pintura = linhaDe(2026, 9, 'PR-1073').despesa, chuveiro = linhaDe(2026, 6, 'PR-0412').despesa, novoAluguel = linhaDe(2026, 1, 'PR-0655').bruto;
  var DOCS = [
    ['PR-0412', 'Residential lease agreement', 'E-signed on 02/28/2024 · 14 pages'],
    ['PR-0412', 'Move-in inspection report', '03/02/2024 · 54 time-stamped photos'],
    ['PR-0412', 'Lease guaranty policy 2026/2027', 'Valid through 02/2027 · partner insurer (example)'],
    ['PR-0412', 'Invoice · shower valve repair', 'June 2026 · ' + brl(chuveiro)],
    ['PR-0655', 'Commercial lease agreement', 'Signed on 01/05/2023 · 18 pages'],
    ['PR-0655', 'Addendum · annual CPI rent adjustment', 'January 2026 · new rent ' + brl(novoAluguel)],
    ['PR-0655', 'Surety bond (lease guaranty)', 'Equal to 6 months\' rent · released at lease end'],
    ['PR-1073', 'Move-out inspection report', '08/04/2026 · 61 photos · compared with move-in'],
    ['PR-1073', 'Invoice · interior painting', 'September 2026 · ' + brl(pintura)],
    ['', 'Management agreement with Keystone', '8% fee · repairs over $300 only with your approval'],
    ['', 'Year-end 1099 statement 2025', 'Issued on 01/31/2026']
  ];
  function documentos() {
    var sel = $('#doc-filtro');
    function desenhar() {
      var f = sel.value;
      $('#docs').innerHTML = DOCS.map(function (d, i) { return [d, i]; }).filter(function (x) { return !f || x[0][0] === f || !x[0][0]; }).map(function (x) {
        var d = x[0]; return '<li><span class="tipo" aria-hidden="true">PDF</span><div><b>' + esc(d[1]) + '</b><small>' + (d[0] || 'General') + ' · ' + esc(d[2]) + '</small></div><button type="button" class="bt bt-cla bt-peq" data-doc="' + x[1] + '">Open</button></li>';
      }).join('');
    }
    sel.addEventListener('change', desenhar); desenhar();
    $('#docs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-doc]'); if (!b) return; var d = DOCS[+b.dataset.doc];
      U.janela(d[1], '<div class="doc-folha"><h3>' + esc(d[1]) + '</h3><p><b>Property:</b> ' + (d[0] || 'all of the owner\'s properties') + '<br><b>Owner:</b> David Carter (example)<br><b>Details:</b> ' + esc(d[2]) + '</p><p>Demo preview. On a live site, the original PDF is stored in the management company\'s software and opens here with the same login, with no need to request it by email.</p></div><div class="cta-linha"><button type="button" class="bt bt-pri" data-fecha-janela>Close</button></div>', { largo: true });
    });
  }

  // ---------- requests ----------
  function solicitacoes() {
    var base = [
      { prot: 'SP-1187', data: '10/21/2026', tipo: 'Request a rent review', imovel: 'PR-0412 · 2-bed apartment', status: 'Answered', det: 'Your manager sent a comparison of 6 nearby rentals: the current rent is right at the market average.' },
      { prot: 'SP-1152', data: '09/02/2026', tipo: 'Authorize a repair', imovel: 'PR-1073 · 3-bed single-story house', status: 'Completed', det: 'Interior painting done 09/08–09/15. Invoice under Documents.' }
    ];
    var minhas = []; try { minhas = JSON.parse(ss.get(CHAVE_S) || '[]'); } catch (e) {}
    function desenhar() {
      $('#lista-solic').innerHTML = minhas.concat(base).map(function (s) {
        var cls = s.status === 'Received' ? 'selo-pend' : s.status === 'Completed' ? 'selo-ok' : 'selo-neutro';
        return '<div class="chamado"><div class="chamado-cab"><b>' + esc(s.prot) + ' · ' + esc(s.tipo) + '</b><span class="selo ' + cls + '">' + esc(s.status) + '</span></div><p><small>' + esc(s.data) + ' · ' + esc(s.imovel) + '</small></p><p>' + esc(s.det) + '</p></div>';
      }).join('');
    }
    desenhar();
    $('#form-solic').addEventListener('submit', function (e) {
      e.preventDefault(); if (!U.validar(this)) return;
      var prot = 'SP-' + (1200 + minhas.length + 1);
      var s = { prot: prot, data: hoje(), tipo: this.tipo.value, imovel: this.imovel.value, status: 'Received', det: this.desc.value.trim() + ' · reply by ' + this.querySelector('input[name="retorno"]:checked').value + ' within 1 business day.' };
      minhas.unshift(s); ss.set(CHAVE_S, JSON.stringify(minhas)); desenhar(); this.reset();
      U.aviso('Request ' + prot + ' logged. Reply within 1 business day (demo).');
    });
  }

  if (ss.get(CHAVE) === '1') entrar(false);
  else if (location.hash) { /* keep the target tab for after sign-in */ }
})();
