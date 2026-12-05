/* Keystone · listing detail page (?c=<listing ID>). */
(function () {
  'use strict';
  var P = window.KEYSTONE, C = window.PRC, U = window.PR, $ = U.$, esc = U.esc, brl = U.brl, brl0 = U.brl0;
  var cod = ''; try { cod = new URLSearchParams(location.search).get('c') || ''; } catch (e) {}
  var im = P.obterImovel(cod) || P.carregarImoveis()[0];
  document.title = im.titulo + ' in ' + im.bairro + ' · ' + im.cod + ' · Keystone';
  var local = im.bairro === im.regiao ? im.bairro : im.bairro + ', ' + im.regiao;
  $('#trilha-cod').textContent = im.cod; $('#im-tipo').textContent = im.tipo + ' · ' + im.cod;
  $('#im-titulo').textContent = im.titulo; $('#im-local').textContent = local + ' · Springfield';
  $('#im-cod').textContent = im.cod; $('#im-desc').textContent = im.desc;
  $('#im-itens').innerHTML = im.itens.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
  $('#mapa-bairro').textContent = im.bairro; $('#im-mapa-txt').textContent = local + ', Springfield.';
  $('#galeria').innerHTML = im.fotos.map(function (f, i) { return '<button type="button" data-foto="' + i + '" aria-label="Enlarge photo ' + (i + 1) + '"><img src="' + pvimg(f[0]) + '" width="' + f[1] + '" height="' + f[2] + '" alt="' + esc(f[3]) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + '></button>'; }).join('');
  $('#carac').innerHTML = [['Area', Number(im.area).toLocaleString('en-US') + ' sq ft'], ['Bedrooms', im.quartos ? im.quartos + (im.suites ? ' (' + im.suites + ' en-suite)' : '') : '—'],
    ['Baths', im.banheiros], ['Parking', im.vagas || 'None']].map(function (c) { return '<div><span>' + c[0] + '</span><b>' + c[1] + '</b></div>'; }).join('');
  $('#custos').innerHTML = '<table class="demonstrativo"><tbody><tr><th scope="row">Rent</th><td class="num">' + brl(im.aluguel) + '</td></tr><tr><th scope="row">HOA fee</th><td class="num">' + brl(im.cond) + '</td></tr><tr><th scope="row">Property tax (monthly)</th><td class="num">' + brl(im.iptu) + '</td></tr><tr><th scope="row">Renters insurance</th><td class="num">' + brl(im.seguro) + '</td></tr></tbody><tfoot><tr><th scope="row">Total per month</th><td class="num"><span class="liq">' + brl(im.total) + '</span></td></tr></tfoot></table><p class="nota">Suggested income to qualify: ' + brl0(im.total * 3) + ' per month or more.</p>';
  $('#bt-alugar').href = 'apply.html?c=' + im.cod;
  $('#bt-visita').setAttribute('data-imovel', im.cod);
  $('#im-topo').innerHTML = '<span class="selo selo-ok">Available now</span><span class="im-preco"><b class="num">' + brl0(im.aluguel) + '</b>rent per month</span><span class="im-total">Total per month <b class="num">' + brl0(im.total) + '</b> incl. HOA fee, property tax and insurance</span>';
  var par = P.carregarImoveis().filter(function (x) { return x.cod !== im.cod; }).sort(function (a, b) { return (a.tipo === im.tipo ? 0 : 1) - (b.tipo === im.tipo ? 0 : 1) || Math.abs(a.total - im.total) - Math.abs(b.total - im.total); }).slice(0, 3);
  $('#parecidos').innerHTML = par.map(function (x) { return C.cartao(x, true); }).join('');

  // full-screen photo viewer with arrows, keyboard and swipe
  var fc = $('#foto-cheia'), img = $('img', fc), atual = 0, antes = null;
  function mostra(i) { atual = (i + im.fotos.length) % im.fotos.length; var f = im.fotos[atual]; img.src = pvimg(f[0]); img.alt = f[3]; }
  function abre(i) { antes = document.activeElement; mostra(i); fc.hidden = false; document.body.classList.add('com-janela'); $('.x', fc).focus(); }
  function fecha() { fc.hidden = true; document.body.classList.remove('com-janela'); if (antes) antes.focus(); }
  $('#galeria').addEventListener('click', function (e) { var b = e.target.closest('[data-foto]'); if (b) abre(+b.dataset.foto); });
  fc.addEventListener('click', function (e) { if (e.target.closest('.x') || e.target === fc) fecha(); else if (e.target.closest('.ant')) mostra(atual - 1); else if (e.target.closest('.prox')) mostra(atual + 1); });
  document.addEventListener('keydown', function (e) { if (fc.hidden) return; if (e.key === 'Escape') fecha(); if (e.key === 'ArrowLeft') mostra(atual - 1); if (e.key === 'ArrowRight') mostra(atual + 1); });
  var x0 = null; fc.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  fc.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) mostra(atual + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });
})();
