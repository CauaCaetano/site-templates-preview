/* Keystone · team dashboard (demo with sample data). */
(function () {
  'use strict';
  var P = window.KEYSTONE, U = window.PR, $ = U.$, $$ = U.$$, esc = U.esc, brl = U.brl;
  var D = P.painel();

  // owner payouts
  var tr = $('#t-repasses');
  tr.innerHTML = '<thead><tr><th scope="col"><span class="sr">Select</span></th><th scope="col">Lease</th><th scope="col">Owner</th><th scope="col" class="dir">Net</th><th scope="col">Date</th><th scope="col">Status</th></tr></thead><tbody>' +
    D.repasses.map(function (r, i) {
      var feito = r[0] === 'PR-0412';
      return '<tr' + (feito ? ' class="feito"' : '') + '><td><input type="checkbox" aria-label="Select payout ' + r[0] + '" data-rep="' + i + '"' + (feito ? ' disabled' : ' checked') + ' style="width:20px;height:20px;accent-color:var(--acc)"></td><td data-rot="Lease"><b>' + r[0] + '</b></td><td data-rot="Owner">' + esc(r[1]) + '</td><td class="dir num" data-rot="Net">' + brl(r[2]) + '</td><td data-rot="Date">' + r[3] + '</td><td><span class="selo ' + (feito ? 'selo-ok">Paid out' : 'selo-pend">Pending') + '</span></td></tr>';
    }).join('') + '</tbody>';
  $('#aprovar-lote').addEventListener('click', function () {
    var sel = $$('input[data-rep]:checked', tr);
    if (!sel.length) { U.aviso('Select at least one payout.', 'ruim'); return; }
    var tot = 0;
    sel.forEach(function (c) { var r = D.repasses[+c.dataset.rep]; tot += r[2]; var linhaT = c.closest('tr'); linhaT.className = 'feito'; c.checked = false; c.disabled = true; $('.selo', linhaT).className = 'selo selo-ok'; $('.selo', linhaT).textContent = 'Sent to bank'; });
    U.aviso(sel.length + (sel.length === 1 ? ' payout' : ' payouts') + ' approved: ' + brl(tot) + ' in one ACH batch (demo). Owners will see it on their statements.');
  });

  // maintenance requests
  var tc = $('#t-chamados');
  function chamados() {
    var f = $('#f-cham').value;
    tc.innerHTML = '<thead><tr><th scope="col">Request</th><th scope="col">Lease</th><th scope="col">Category</th><th scope="col">Urgency</th><th scope="col">Status</th><th scope="col"><span class="sr">Action</span></th></tr></thead><tbody>' +
      D.chamados.filter(function (c) { return !f || c[4] === f; }).map(function (c) {
        var cls = c[4] === 'Completed' ? 'selo-ok' : c[4] === 'Open' ? 'selo-ruim' : 'selo-pend';
        return '<tr><td data-rot="Request"><b>' + c[0] + '</b><br><small>' + esc(c[5]) + '</small></td><td data-rot="Lease">' + c[1] + '</td><td data-rot="Category">' + c[2] + '</td><td data-rot="Urgency">' + c[3] + '</td><td><span class="selo ' + cls + '">' + c[4] + '</span></td><td>' + (c[4] === 'Completed' ? '' : '<button type="button" class="bt bt-link" data-cham="' + c[0] + '">Next step</button>') + '</td></tr>';
      }).join('') + '</tbody>';
  }
  $('#f-cham').addEventListener('change', chamados); chamados();
  var FLUXO = ['Open', 'Technician scheduled', 'Completed'];
  tc.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cham]'); if (!b) return;
    D.chamados.forEach(function (c) { if (c[0] === b.dataset.cham) { var i = FLUXO.indexOf(c[4]); c[4] = c[4] === 'Quote sent to owner' ? 'Technician scheduled' : FLUXO[Math.min(FLUXO.length - 1, i + 1)]; U.aviso(c[0] + ': ' + c[4].toLowerCase() + '. The tenant is notified in the portal (demo).'); } });
    chamados();
  });

  // leases ending soon
  $('#t-vencendo').innerHTML = '<thead><tr><th scope="col">Lease</th><th scope="col">Tenant</th><th scope="col">Ends on</th><th scope="col">Status</th><th scope="col"><span class="sr">Action</span></th></tr></thead><tbody>' +
    D.vencendo.map(function (v) {
      var cls = v[4] === 'Moving out' ? 'selo-ruim' : v[4] === 'No response' ? 'selo-pend' : 'selo-neutro';
      var msg = 'Hi! This is Keystone Property Management. Lease ' + v[0] + ' (' + v[1] + ') ends on ' + v[3] + '. Could we talk about renewing?';
      return '<tr><td data-rot="Lease"><b>' + v[0] + '</b><br><small>' + esc(v[1]) + '</small></td><td data-rot="Tenant">' + esc(v[2]) + '</td><td data-rot="Ends on">' + v[3] + '</td><td><span class="selo ' + cls + '">' + v[4] + '</span></td><td><a href="#" class="bt bt-link" data-wa="' + esc(msg) + '">Message on WhatsApp</a></td></tr>';
    }).join('') + '</tbody>';

  // applicants and delinquent accounts
  $('#interessados').innerHTML = D.interessados.map(function (i) { return '<li><div><b>' + esc(i[0]) + ' · ' + i[1] + '</b><small>source: ' + i[3] + '</small></div><span class="selo selo-neutro">' + i[2] + '</span></li>'; }).join('');
  $('#inadimplentes').innerHTML = D.inadimplentes.map(function (i) {
    var msg = 'Hi! This is Keystone Property Management. Our records show an unpaid rent balance of ' + brl(i[2]) + ' on lease ' + i[0] + ', now ' + i[3] + ' days past due. Can we help with a copy of the invoice or a payment plan?';
    return '<li><div><b>' + i[0] + ' · ' + brl(i[2]) + '</b><small>' + esc(i[1]) + ' · ' + i[3] + ' days late' + (i[3] > 10 ? ' · guaranty claim filed' : '') + '</small></div><a href="#" class="bt bt-cla bt-peq" data-wa="' + esc(msg) + '">Follow up</a></li>';
  }).join('');

  // demo sync
  $('#sincronizar').addEventListener('click', function () {
    var b = this; b.disabled = true; b.textContent = 'Syncing…'; $('#sinc-hora').textContent = 'just now';
    setTimeout(function () {
      b.disabled = false; b.textContent = 'Sync now';
      $('#sinc-hora').textContent = 'at ' + new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); $('#sinc-n').textContent = '813';
      U.aviso('Synced: 1 new lease, 6 rent payments received, 2 new maintenance requests (demo).');
    }, 1300);
  });
})();
