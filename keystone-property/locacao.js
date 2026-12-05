/* Keystone · online rental application (demo). Everything stays in this tab's memory: nothing is saved or sent. */
(function () {
  'use strict';
  var P = window.KEYSTONE, U = window.PR, $ = U.$, $$ = U.$$, esc = U.esc, brl = U.brl, brl0 = U.brl0;
  var dados = {}, etapa = 1, feitas = {};
  var imoveis = P.carregarImoveis();
  $('#prot').textContent = String(Math.floor(4000 + Math.random() * 5000));
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var us = function (v) { var p = String(v).split('-'); return p[1] + '/' + p[2] + '/' + p[0]; };
  var hoje = new Date(); hoje.setHours(0, 0, 0, 0);

  function ir(n, foco) {
    etapa = n;
    $$('[data-e]').forEach(function (el) { el.hidden = +el.dataset.e !== n; });
    $$('#passos li').forEach(function (li) { var p = +li.dataset.p; li.className = p === n ? 'atual' : (feitas[p] ? 'feito' : ''); if (p === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    var nFeitas = Object.keys(feitas).length;
    $('#prog').style.width = Math.round(nFeitas / 7 * 100) + '%';
    $('#status-txt').textContent = nFeitas === 7 ? 'application complete' : 'step ' + n + ' of 7: ' + $('#passos li[data-p="' + n + '"] b').textContent + ' · ' + nFeitas + ' completed';
    if (foco !== false) { var h = $('[data-e="' + n + '"] h2'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); var caixa = $('[data-e="' + n + '"]'); if (caixa.getBoundingClientRect().top < 60 || innerWidth < 1060) caixa.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-volta]')) ir(etapa - 1); });

  // 1 · applicant
  $('#e1').addEventListener('submit', function (e) {
    e.preventDefault(); if (!U.validar(this)) return;
    if (!/^\d{4}$/.test(this.ssn4.value.trim())) { U.erroCampo(this.ssn4, 'Enter exactly 4 digits.'); this.ssn4.focus(); U.aviso('Check the highlighted fields.', 'ruim'); return; }
    dados.nome = this.nome.value.trim(); dados.renda = U.num(this.renda.value); dados.ocup = this.ocup.value; dados.ocupTxt = this.ocup.options[this.ocup.selectedIndex].text;
    feitas[1] = true; montarDocs(); ir(2);
  });

  // 2 · home and offer
  var sel = $('#l-imovel');
  sel.innerHTML = '<option value="">Choose a home</option>' + imoveis.map(function (i) { return '<option value="' + i.cod + '">' + i.cod + ' · ' + esc(i.titulo) + ' · ' + esc(i.bairro) + ' · ' + brl0(i.aluguel) + '/mo</option>'; }).join('');
  try { var c0 = new URLSearchParams(location.search).get('c'); if (c0 && P.obterImovel(c0)) sel.value = c0.toUpperCase(); } catch (e) {}
  function resumoImovel() {
    var im = P.obterImovel(sel.value), box = $('#l-resumo-imovel');
    if (!im) { box.innerHTML = '<p class="ajuda" style="margin:0">Haven\'t picked one yet? <a href="rentals.html">See available homes</a>.</p>'; return; }
    box.innerHTML = '<div class="cartao" style="display:grid;grid-template-columns:120px 1fr;gap:16px;align-items:center;padding:14px"><img src="' + pvimg(im.fotos[0][0]) + '" width="' + im.fotos[0][1] + '" height="' + im.fotos[0][2] + '" alt="" style="aspect-ratio:4/3;object-fit:cover;width:120px"><div><b>' + esc(im.titulo) + '</b><br><span style="color:var(--suave);font-size:15px">' + esc(im.bairro) + ' · ' + Number(im.area).toLocaleString('en-US') + ' sq ft · ' + brl0(im.total) + ' total per month (rent ' + brl0(im.aluguel) + ' + HOA fee, property tax share and renters insurance)</span></div></div>';
    $('#l-valor').value = im.aluguel.toLocaleString('en-US');
  }
  sel.addEventListener('change', resumoImovel); resumoImovel();
  var mud = $('#l-mudanca'), d15 = new Date(hoje); d15.setDate(d15.getDate() + 15); mud.value = iso(d15); mud.min = iso(hoje);
  $('#e2').addEventListener('submit', function (e) {
    e.preventDefault(); if (!U.validar(this)) return;
    if (this.mudanca.value < iso(hoje)) { U.erroCampo(this.mudanca, 'Choose today or a later date.'); this.mudanca.focus(); return; }
    var im = P.obterImovel(sel.value);
    dados.imovel = im; dados.valor = U.num(this.valor.value); dados.prazo = +this.prazo.value; dados.mudanca = this.mudanca.value;
    dados.total = dados.valor + im.cond + im.iptu + im.seguro;
    feitas[2] = true; ir(3);
  });

  // 3 · documents
  var DOCS_BASE = [['id', 'Driver\'s license or passport (front and back)'], ['res', 'Recent proof of address (e.g., a utility bill)']];
  var DOCS_RENDA = { clt: 'Last 3 pay stubs', aut: 'Last 3 months of bank statements', emp: 'Most recent tax return or profit and loss statement', apo: 'Social Security or pension benefit letter', est: 'Guarantor\'s ID and proof of income' };
  function montarDocs() {
    var lista = DOCS_BASE.slice(0, 1).concat([['renda', DOCS_RENDA[dados.ocup] || 'Proof of income']]).concat(DOCS_BASE.slice(1));
    $('#lista-docs').innerHTML = lista.map(function (d) {
      return '<div class="campo"><label for="doc-' + d[0] + '">' + d[1] + '</label><div class="arquivo"><input id="doc-' + d[0] + '" type="file" accept="image/*,application/pdf" data-doc="' + d[0] + '"><span class="st" data-st="' + d[0] + '">Not uploaded yet</span></div></div>';
    }).join('');
  }
  $('#lista-docs').addEventListener('change', function (e) {
    var inp = e.target.closest('[data-doc]'); if (!inp) return;
    var f = inp.files && inp.files[0], st = $('[data-st="' + inp.dataset.doc + '"]');
    if (!f) { st.textContent = 'Not uploaded yet'; delete dados['doc_' + inp.dataset.doc]; return; }
    if (!/^image\/|pdf$/.test(f.type)) { st.textContent = 'Use a photo or PDF'; inp.value = ''; return; }
    if (f.size > 10 * 1024 * 1024) { st.textContent = 'File is over 10 MB'; inp.value = ''; return; }
    dados['doc_' + inp.dataset.doc] = f.name; st.textContent = 'Ready · ' + f.name.slice(0, 22) + ' (on this device only)'; st.style.color = 'var(--bom)';
    $('#docs-erro').hidden = true;
  });
  $('#docs-exemplo').addEventListener('click', function () {
    $$('[data-st]').forEach(function (st) { dados['doc_' + st.dataset.st] = 'sample.pdf'; st.textContent = 'Ready · sample file'; st.style.color = 'var(--bom)'; });
    $('#docs-erro').hidden = true; U.aviso('Sample files selected. Nothing was sent.');
  });
  $('#e3').addEventListener('submit', function (e) {
    e.preventDefault();
    var faltam = $$('[data-st]').filter(function (st) { return !dados['doc_' + st.dataset.st]; });
    if (faltam.length) { var er = $('#docs-erro'); er.textContent = faltam.length + ' document' + (faltam.length > 1 ? 's are' : ' is') + ' still missing. Upload ' + (faltam.length > 1 ? 'them' : 'it') + ' or use the sample files.'; er.hidden = false; U.aviso('Some documents are missing.', 'ruim'); return; }
    feitas[3] = true; ir(4); analisar();
  });

  // 4 · simulated screening
  function analisar() {
    var r = dados.renda / dados.total, ul = $('#checagem'), res = $('#analise-res');
    $('#ir-garantia').disabled = true; res.innerHTML = '';
    var itens = [
      ['Identity verified, no evictions or collections on file (simulated)', 'ok'],
      ['Documents are legible and the names match', 'ok'],
      ['Income of ' + brl0(dados.renda) + ' against a monthly cost of ' + brl0(dados.total) + ' (' + r.toLocaleString('en-US', { maximumFractionDigits: 1 }) + '×)', r >= 3 ? 'ok' : 'alerta'],
      ['Pre-approval for the available guaranty options', 'ok']
    ];
    ul.innerHTML = itens.map(function (it) { return '<li><span class="ic" aria-hidden="true"></span><span>' + esc(it[0]) + '</span></li>'; }).join('');
    var lis = $$('li', ul), k = 0;
    (function prox() {
      if (k > 0) { var a = lis[k - 1]; a.className = itens[k - 1][1]; $('.ic', a).textContent = itens[k - 1][1] === 'ok' ? '✓' : '!'; }
      if (k === lis.length) { fim(); return; }
      lis[k].className = 'rodando'; k++; setTimeout(prox, matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 650);
    })();
    function fim() {
      dados.aprov = r >= 3 ? 'aprovado' : r >= 2.5 ? 'condicional' : 'complemento';
      var txt = dados.aprov === 'aprovado' ? '<b>Application approved.</b> Your income is more than 3 times the monthly cost. All guaranty options are available.'
        : dados.aprov === 'condicional' ? '<b>Conditionally approved.</b> Your income is between 2.5 and 3 times the monthly cost. The lease guaranty service and a co-signer may need extra review; the surety bond and security deposit are available.'
        : '<b>Income is short for this home.</b> Your income is less than 2.5 times the monthly cost. Add another occupant\'s income, choose a less expensive home, or use a surety bond or security deposit.';
      res.innerHTML = '<div class="' + (dados.aprov === 'complemento' ? 'demo' : 'confirma') + '" style="margin-top:8px"><p style="margin:0">' + txt + '</p></div>';
      $('#ir-garantia').disabled = false; feitas[4] = true; ir(4, false);
    }
  }
  $('#ir-garantia').addEventListener('click', function () { montarGarantias(); ir(5); });

  // 5 · guaranty options
  function montarGarantias() {
    var t = dados.total, a = dados.valor, restrita = dados.aprov !== 'aprovado';
    var G = [
      ['seguro', 'Lease guaranty service', 'A partner company guarantees your rent and charges if a payment is late, so you don\'t tie up a large deposit.', Math.round(t * 12 * 0.07), 'per year, or 12 payments of ' + brl(t * 12 * 0.07 / 12), restrita],
      ['titulo', 'Surety bond', 'A bonding company backs your lease in place of a cash deposit.', Math.round(a * 0.18), 'one-time, non-refundable premium', false],
      ['fiador', 'Co-signer (guarantor)', 'A co-signer with steady income signs the lease with you and is screened too.', 0, 'no fee; co-signer must earn at least 4× the rent', restrita],
      ['caucao', 'Security deposit', 'A cash deposit refunded at move-out if there are no outstanding charges.', a, 'one-time deposit equal to 1 month\'s rent', false]
    ];
    $('#garantias').innerHTML = G.map(function (g, i) {
      return '<label><input type="radio" name="garantia" value="' + g[0] + '"' + (i === 0 && !g[5] || (g[0] === 'titulo' && restrita) ? ' checked' : '') + (i === 0 ? ' required' : '') + '><b>' + g[1] + '</b><span>' + g[2] + '</span><span class="custo">' + brl0(g[3]) + ' <small style="font-weight:400">' + g[4] + '</small></span>' + (g[5] ? '<span class="selo selo-pend" style="margin-top:8px">May need extra review</span>' : '') + '</label>';
    }).join('');
    dados.G = G;
  }
  $('#e5').addEventListener('submit', function (e) {
    e.preventDefault(); if (!U.validar(this)) return;
    var v = this.querySelector('input[name="garantia"]:checked').value;
    dados.garantia = dados.G.filter(function (g) { return g[0] === v; })[0];
    montarContrato(); feitas[5] = true; ir(6);
  });

  // 6 · signing
  function montarContrato() {
    var im = dados.imovel;
    $('#contrato-prev').innerHTML = '<h4>Residential lease agreement · sample draft</h4>' +
      '<p><b>Landlord:</b> the owner, represented by Keystone Property Management (example).<br><b>Tenant:</b> ' + esc(dados.nome) + '.<br><b>Premises:</b> ' + im.cod + ', ' + esc(im.titulo) + ', ' + esc(im.bairro) + ', Springfield.</p>' +
      '<p><b>1. Term.</b> ' + dados.prazo + ' months, starting ' + us(dados.mudanca) + '.</p>' +
      '<p><b>2. Rent.</b> ' + brl(dados.valor) + ' per month, due on the 5th of each month, plus HOA fee (' + brl(im.cond) + '), property tax share (' + brl(im.iptu) + ') and renters insurance (' + brl(im.seguro) + ').</p>' +
      '<p><b>3. Annual adjustment.</b> Once a year, based on the Consumer Price Index (CPI).</p>' +
      '<p><b>4. Guaranty.</b> ' + dados.garantia[1] + ', under the partner\'s terms.</p>' +
      '<p><b>5. Early termination.</b> A fee of three months\' rent, prorated for the remaining term.</p>' +
      '<p><b>6. Inspections.</b> A move-in inspection report with dated photos, signed by both parties, and a move-out inspection for comparison.</p>' +
      '<p><b>7. Maintenance.</b> Minor repairs from everyday use are the tenant\'s responsibility; structural and pre-existing defects are the landlord\'s.</p>' +
      '<p style="color:var(--suave)">Demo draft, not legally binding.</p>';
    $('#l-assina').value = '';
  }
  $('#e6').addEventListener('submit', function (e) {
    e.preventDefault(); if (!U.validar(this)) return;
    var a = this.assina.value.trim().toLowerCase().replace(/\s+/g, ' '), n = dados.nome.toLowerCase().replace(/\s+/g, ' ');
    if (a !== n) { U.erroCampo(this.assina, 'Type your name exactly as on your application: ' + dados.nome); this.assina.focus(); return; }
    var agora = new Date(), cod = (Math.random().toString(16).slice(2, 10) + Math.random().toString(16).slice(2, 10)).toUpperCase();
    $('#assinatura-ok').innerHTML = '<div class="confirma" style="margin-bottom:18px"><p style="margin:0 0 4px"><b>Lease signed electronically.</b></p><p style="margin:0">' + esc(dados.nome) + ' · ' + us(iso(agora)) + ' at ' + agora.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) + ' · verification code ' + cod + '. On a live site, signing runs through a legally binding e-signature platform.</p></div>';
    var v = $('#l-vist'), dv = new Date(dados.mudanca.replace(/-/g, '/')); dv.setDate(dv.getDate() - 1); if (dv < hoje) dv = new Date(hoje);
    v.value = iso(dv); v.min = iso(hoje);
    feitas[6] = true; ir(7);
  });

  // 7 · keys
  $('#e7').addEventListener('submit', function (e) {
    e.preventDefault(); if (!U.validar(this)) return;
    if (this.vist.value < iso(hoje)) { U.erroCampo(this.vist, 'Choose today or a later date.'); this.vist.focus(); return; }
    feitas[7] = true; ir(7, false);
    var im = dados.imovel, msg = 'Hi Keystone! I just finished my online rental application.\n• Name: ' + dados.nome + '\n• Home: ' + im.cod + ' (' + im.bairro + ')\n• Guaranty: ' + dados.garantia[1] + '\n• Move-in: ' + us(this.vist.value) + ' at ' + this.turno.value + '\n• Application: LC-' + $('#prot').textContent;
    $('#final').innerHTML = '<div class="confirma" style="margin-top:20px" tabindex="-1" id="final-ok"><p style="margin:0 0 6px"><b>All set. Move-in inspection and keys on ' + us(this.vist.value) + ' at ' + this.turno.value + '.</b></p><p style="margin:0 0 6px">Address: 100 Example Street, Suite 12, Springfield (example). Bring a photo ID. Your first invoice, prorated by the day, arrives by email and in the tenant portal.</p><p style="margin:0 0 12px">Application LC-' + $('#prot').textContent + '. Demo: nothing was saved or sent.</p><div style="display:flex;flex-wrap:wrap;gap:8px"><a class="bt bt-pri bt-peq" href="#" data-wa="' + esc(msg) + '">Confirm on WhatsApp</a><a class="bt bt-cla bt-peq" href="tenant-portal.html">Preview the tenant portal</a></div></div>';
    $('#final-ok').focus();
  });

  ir(1, false);
})();
