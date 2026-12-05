/* Keystone · "How much could your property earn?" calculator (sample estimate, runs in the browser). */
(function () {
  'use strict';
  var P = window.KEYSTONE, U = window.PR, $ = U.$, brl0 = U.brl0;
  var B = P.bairros(), f = $('#form-calc');
  // [multiplier, label used in the summary sentence]
  var TIPO = { ap: [1, 'apartment'], casa: [0.9, 'house'], cond: [1.05, 'gated-community home'], studio: [1.25, 'studio'], sala: [1.05, 'office suite'] };
  var AREA_MIN = 150, AREA_MAX = 10000, AREA_BASE = 750; // sq ft
  var PRECO_ALUGUEL = 0.0055; // estimated value = monthly rent / 0.55% (when the owner leaves it blank)
  var minM2 = Math.min.apply(null, B.map(function (b) { return b[1]; })), maxM2 = Math.max.apply(null, B.map(function (b) { return b[1]; }));
  var porPe = function (v) { return '$' + Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var pes = function (v) { return Number(v).toLocaleString('en-US') + ' sq ft'; };
  $('#c-bairro').innerHTML = B.map(function (b) { return '<option value="' + b[1] + '"' + (b[0] === 'Botanical Park' ? ' selected' : '') + '>' + b[0] + '</option>'; }).join('');
  // values passed from another page (?bairro=&area=&tipo=), area in sq ft
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('area')) f.area.value = Math.min(AREA_MAX, Math.max(AREA_MIN, parseInt(q.get('area'), 10) || AREA_BASE));
    if (q.get('tipo') && TIPO[q.get('tipo')]) f.tipo.value = q.get('tipo');
    if (q.get('bairro')) [].forEach.call(f.bairro.options, function (o) { if (o.text === q.get('bairro')) f.bairro.value = o.value; });
  } catch (e) {}

  function calcular() {
    var area = Math.round(Math.min(AREA_MAX, Math.max(AREA_MIN, +f.area.value || 0)));
    var m2 = +f.bairro.value, tipo = TIPO[f.tipo.value], quartos = +f.quartos.value, vagas = +f.vagas.value;
    var cons = +(f.querySelector('input[name="cons"]:checked') || { value: 1 }).value;
    var extra = ['mob', 'lazer', 'pet'].reduce(function (a, n) { return a * (f[n].checked ? +f[n].value : 1); }, 1);
    var tam = Math.pow(AREA_BASE / area, 0.18); // smaller units rent for more per sq ft
    var qAj = f.tipo.value === 'sala' ? 1 : 1 + Math.max(-0.04, Math.min(0.06, (quartos - Math.round(area / 375)) * 0.03));
    var vAj = 1 + Math.min(vagas, 3) * 0.035 - (vagas === 0 && f.tipo.value !== 'studio' ? 0.04 : 0);
    var medio = area * m2 * tipo[0] * tam * qAj * vAj * cons * extra;
    medio = Math.round(medio / 10) * 10;
    var min = Math.round(medio * 0.93 / 10) * 10, max = Math.round(medio * 1.07 / 10) * 10;
    var valorInf = +String(f.valor.value || '').replace(/\D/g, '') || 0, valor = valorInf > 0 ? valorInf : medio / PRECO_ALUGUEL;
    var liq = medio * (1 - P.TAXA_ADM), rend = liq * 12 / valor * 100;
    $('#r-faixa').innerHTML = brl0(min) + ' to ' + brl0(max) + '<small>per month, excluding HOA fee and property tax</small>';
    $('#r-medio').textContent = brl0(medio); $('#r-ano').textContent = brl0(medio * 12);
    $('#r-liq').textContent = brl0(liq); $('#r-rend').textContent = rend.toLocaleString('en-US', { maximumFractionDigits: 1 }) + '%';
    var pos = (m2 - minM2) / (maxM2 - minM2 || 1); var r = $('#r-regua'); r.style.left = Math.max(0, pos * 85) + '%'; r.style.width = '15%';
    var bairro = f.bairro.options[f.bairro.selectedIndex].text;
    $('#r-texto').textContent = 'For ' + (/^8/.test(String(area)) ? 'an ' : 'a ') + pes(area) + ' ' + tipo[1] + ' in ' + bairro + '. Net annual yield ' + (valorInf > 0 ? 'based on the value you entered' : 'based on an estimated property value of ' + brl0(valor)) + '.';
    var msg = 'Hi Keystone! I\'d like a free rental analysis.\n• Type: ' + f.tipo.options[f.tipo.selectedIndex].text + '\n• Neighborhood: ' + bairro + '\n• Area: ' + pes(area) + '\n• Bedrooms: ' + f.quartos.options[f.quartos.selectedIndex].text + ' · Parking: ' + f.vagas.options[f.vagas.selectedIndex].text + '\n• Website estimate: ' + brl0(min) + ' to ' + brl0(max) + ' per month';
    $('#r-cta').setAttribute('data-wa', msg);
  }
  f.addEventListener('input', function (e) { if (e.target.name !== 'area' || f.area.value.length >= 3) calcular(); });
  f.addEventListener('change', calcular);
  f.addEventListener('submit', function (e) { e.preventDefault(); if (!U.validar(f)) return; calcular(); U.aviso('Estimate updated.'); if (innerWidth < 860) $('#calc-res').scrollIntoView({ behavior: 'smooth' }); });
  calcular();

  var t = $('#tabela-bairros');
  var ROT_AP = '750 sq ft apartment', ROT_CASA = '1,500 sq ft house';
  t.innerHTML += '<thead><tr><th scope="col">Neighborhood</th><th scope="col">$/sq ft per month</th><th scope="col">' + ROT_AP + '</th><th scope="col">' + ROT_CASA + '</th></tr></thead><tbody>' +
    B.map(function (b) { return '<tr><th scope="row">' + b[0] + '</th><td class="num" data-rot="$/sq ft per month">' + porPe(b[1]) + '</td><td class="num" data-rot="' + ROT_AP + '">' + brl0(Math.round(750 * b[1] / 10) * 10) + '</td><td class="num" data-rot="' + ROT_CASA + '">' + brl0(Math.round(1500 * b[1] * 0.9 * Math.pow(0.5, 0.18) / 10) * 10) + '</td></tr>'; }).join('') + '</tbody>';
})();
