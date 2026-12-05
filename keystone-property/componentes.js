/* Keystone · shared building blocks: listing card, statement table and SVG bar chart. */
(function () {
  'use strict';
  var PR = window.PR, esc = PR.esc, brl = PR.brl, brl0 = PR.brl0;

  function cartao(im, lazy) {
    var f = im.fotos[0];
    var carac = [];
    if (im.quartos) carac.push(im.quartos + ' bd');
    if (im.banheiros) carac.push(im.banheiros + ' ba');
    carac.push(im.area.toLocaleString('en-US') + ' sq ft');
    carac.push(im.vagas ? im.vagas + ' parking' : 'no parking');
    var selos = (im.pet ? '<span class="selo selo-pet">Pets OK</span> ' : '') + (im.mobiliado ? '<span class="selo selo-neutro">Furnished</span> ' : '') + (im.novo ? '<span class="selo selo-ok">New</span>' : '');
    return '<article class="imovel">' +
      '<a class="imovel-foto" href="listing.html?c=' + im.cod + '" tabindex="-1" aria-hidden="true"><img src="' + pvimg(f[0]) + '" width="' + f[1] + '" height="' + f[2] + '" alt="' + esc(f[3]) + '"' + (lazy ? ' loading="lazy"' : '') + '><span class="imovel-cod">' + im.cod + '</span></a>' +
      '<div class="imovel-corpo">' +
        '<p class="imovel-tipo">' + esc(im.tipo) + '</p>' +
        '<h3><a href="listing.html?c=' + im.cod + '">' + esc(im.titulo) + '</a></h3>' +
        '<p class="imovel-bairro">' + esc(im.bairro) + ' · ' + esc(im.regiao) + '</p>' +
        '<ul class="imovel-carac">' + carac.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
        (selos ? '<div>' + selos + '</div>' : '') +
        '<div class="imovel-custos">' +
          '<div><span>Rent</span><span class="alug num">' + brl0(im.aluguel) + '</span></div>' +
          '<div><span>HOA + tax + insurance</span><span class="num">' + brl0(im.cond + im.iptu + im.seguro) + '</span></div>' +
          '<div class="tot"><span>Total per month</span><span class="num">' + brl0(im.total) + '</span></div>' +
        '</div>' +
        '<div class="imovel-acoes"><button type="button" class="bt bt-lin" data-painel="alugar" data-imovel="' + im.cod + '">Schedule a showing</button><a class="bt bt-cla" href="apply.html?c=' + im.cod + '">Apply now</a></div>' +
      '</div></article>';
  }

  var SIT = {
    repassado: function (l) { return '<span class="selo selo-ok">Paid out on ' + l.data + '</span>'; },
    aguardando: function () { return '<span class="selo selo-pend">Awaiting tenant payment</span>'; },
    descontado: function () { return '<span class="selo selo-neutro">Deducted from another payout</span>'; },
    sem: function () { return '<span class="selo selo-neutro">No activity</span>'; }
  };
  function tabelaExtrato(c, completo) {
    var lin = c.linhas.filter(function (l) { return l.bruto || l.despesa; });
    var h = '<table class="demonstrativo resp"><caption class="sr">Statement for ' + esc(c.rotulo) + '</caption><thead><tr><th scope="col">Property</th><th scope="col">Gross rent</th><th scope="col">Mgmt fee</th><th scope="col">Expenses</th>' + (completo ? '<th scope="col">Reserve</th>' : '') + '<th scope="col">Net</th>' + (completo ? '<th scope="col">Payout</th>' : '') + '</tr></thead><tbody>';
    lin.forEach(function (l) {
      h += '<tr><th scope="row">' + l.cod + '<small>' + esc(l.nome) + ' · ' + esc(l.bairro) + '</small>' + (l.despesaDesc && completo ? '<small>Expense: ' + esc(l.despesaDesc) + '</small>' : '') + '</th>' +
        '<td class="num" data-rot="Gross rent">' + brl(l.bruto) + '</td><td class="num' + (l.taxa ? ' menos' : '') + '" data-rot="Management fee">' + (l.taxa ? '− ' + brl(l.taxa) : brl(0)) + '</td><td class="num' + (l.despesa ? ' menos' : '') + '" data-rot="Expenses">' + (l.despesa ? '− ' + brl(l.despesa) : brl(0)) + '</td>' +
        (completo ? '<td class="num' + (l.imposto ? ' menos' : '') + '" data-rot="Reserve">' + (l.imposto ? '− ' + brl(l.imposto) : brl(0)) + '</td>' : '') +
        '<td class="num" data-rot="Net"><b>' + brl(l.liquido) + '</b></td>' + (completo ? '<td data-rot="Payout">' + SIT[l.situacao](l) + '</td>' : '') + '</tr>';
    });
    h += '</tbody><tfoot><tr><th scope="row">Month total</th><td class="num" data-rot="Gross rent">' + brl(c.bruto) + '</td><td class="num menos" data-rot="Management fee">− ' + brl(c.taxa) + '</td><td class="num menos" data-rot="Expenses">' + (c.despesa ? '− ' : '') + brl(c.despesa) + '</td>' +
      (completo ? '<td class="num menos" data-rot="Reserve">' + (c.imposto ? '− ' : '') + brl(c.imposto) + '</td>' : '') + '<td class="num" data-rot="Net"><span class="liq">' + brl(c.liquido) + '</span></td>' + (completo ? '<td></td>' : '') + '</tr></tfoot></table>';
    return h;
  }

  // bar chart: gross (light) and net (dark) per month
  function grafico(cs, largura, alto) {
    var W = Math.max(300, Math.min(760, Math.round(largura || 640))), H = alto || (W < 420 ? 220 : 240), m = { t: 14, r: 8, b: 30, l: 52 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
    var max = Math.max.apply(null, cs.map(function (c) { return c.bruto; })) || 1;
    var passo = Math.pow(10, Math.floor(Math.log10(max))) / 2, topo = Math.ceil(max / passo) * passo;
    var bw = iw / cs.length, s = '<svg class="grafico" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Chart of gross and net rent by month">';
    for (var k = 0; k <= 4; k++) {
      var v = topo * k / 4, y = m.t + ih - ih * k / 4;
      s += '<line class="ref" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + y + '" y2="' + y + '"/><text x="' + (m.l - 6) + '" y="' + (y + 4) + '" text-anchor="end">' + (v >= 1000 ? '$' + (v / 1000).toLocaleString('en-US', { maximumFractionDigits: 1 }) + 'k' : v) + '</text>';
    }
    cs.forEach(function (c, i) {
      var x = m.l + i * bw, hb = ih * c.bruto / topo, hl = ih * Math.max(0, c.liquido) / topo;
      s += '<rect class="barra-b" x="' + (x + bw * .14) + '" y="' + (m.t + ih - hb) + '" width="' + (bw * .72) + '" height="' + hb + '"/>';
      s += '<rect class="barra-l" tabindex="0" data-i="' + i + '" x="' + (x + bw * .3) + '" y="' + (m.t + ih - hl) + '" width="' + (bw * .4) + '" height="' + hl + '"><title>' + c.rotulo + ': gross ' + brl(c.bruto) + ', net ' + brl(c.liquido) + '</title></rect>';
      s += '<text x="' + (x + bw / 2) + '" y="' + (H - 10) + '" text-anchor="middle">' + (W < 420 ? c.curto.charAt(0).toUpperCase() : c.curto.split('/')[0]) + '</text>';
    });
    s += '</svg><div class="legenda"><span><i style="background:#c9d9dc"></i>Gross rent</span><span><i style="background:var(--acc)"></i>Net paid out</span></div>';
    s += '<p class="dica-grafico" aria-live="polite"></p>';
    return s;
  }
  function ligarGrafico(caixa, cs) {
    var dica = caixa.querySelector('.dica-grafico');
    var mostra = function (e) { var r = e.target.closest('.barra-l'); if (!r) return; var c = cs[+r.dataset.i]; dica.textContent = c.rotulo.charAt(0).toUpperCase() + c.rotulo.slice(1) + ': gross ' + brl(c.bruto) + ' · net ' + brl(c.liquido); };
    caixa.addEventListener('mouseover', mostra); caixa.addEventListener('focusin', mostra);
  }

  window.PRC = { cartao: cartao, tabelaExtrato: tabelaExtrato, grafico: grafico, ligarGrafico: ligarGrafico, SIT: SIT };
})();
