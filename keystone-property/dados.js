/*
 * Keystone Property Management · SAMPLE data for the demo.
 * On a live site none of this is typed by hand: the portals read leases, statements, invoices and
 * maintenance requests straight from your property management software (via API or data export).
 * Here everything is generated in the browser and nothing is saved to a server.
 */
(function () {
  'use strict';

  var MESES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MES_C = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var TAXA_ADM = 0.08;

  // ---------- rental listings (catalog) · areas in sq ft, amounts in USD per month ----------
  var IMOVEIS = [
    { cod: 'PR-1021', tipo: 'Apartment', titulo: '2-bedroom apartment with primary suite', bairro: 'Maple Heights', regiao: 'South Side', area: 730, quartos: 2, suites: 1, banheiros: 2, vagas: 1, aluguel: 1850, cond: 120, iptu: 45, pet: true, mobiliado: false, usp: false, novo: true,
      fotos: [['pr1021-fachada', 1200, 799, 'Building facade with glass balconies'], ['pr1021-cozinha', 1200, 801, 'Kitchen with a wooden table and light cabinets']],
      desc: 'Building with a 24-hour front desk, two blocks from Main Street. Living room with balcony, kitchen with cabinets, primary suite with glass shower and a separate laundry area.', itens: ['24-hour front desk', 'Balcony', 'Kitchen cabinets', 'Community pool', 'Pets OK'] },
    { cod: 'PR-1034', tipo: 'Apartment', titulo: '3-bedroom apartment near the park', bairro: 'Botanical Park', regiao: 'South Side', area: 1030, quartos: 3, suites: 1, banheiros: 2, vagas: 2, aluguel: 2600, cond: 180, iptu: 70, pet: true, mobiliado: false, usp: false, novo: false,
      fotos: [['pr1034-fachada', 1200, 800, 'Residential building with balconies and greenery'], ['pr1034-estar', 1200, 800, 'Spacious living room with a large window, curtains and a blue sofa']],
      desc: '1,030 sq ft with an open living and dining room and a balcony. Two covered parking spaces, fitness center and party room. Walk to Botanical Park.', itens: ['Balcony', '2 covered parking spaces', 'Fitness center', 'Party room', 'Pets OK'] },
    { cod: 'PR-1047', tipo: 'Studio', titulo: 'Furnished studio 8 minutes from campus', bairro: 'College Hill', regiao: 'West Side', area: 345, quartos: 1, suites: 0, banheiros: 1, vagas: 1, aluguel: 1250, cond: 60, iptu: 20, pet: false, mobiliado: true, usp: true, novo: true,
      fotos: [['pr1047-studio', 1200, 801, 'Studio with open kitchen and sofa'], ['pr1047-ambientes', 1200, 801, 'Studio with a counter and sliding doors']],
      desc: 'Move-in ready: bed, closets, refrigerator, cooktop, microwave and a study desk. Building Wi-Fi included in the fees. Ideal for a student or medical resident.', itens: ['Furnished', 'Wi-Fi included', 'Shared laundry', 'Near campus', 'Bike storage'] },
    { cod: 'PR-1052', tipo: 'Apartment', titulo: '2-bedroom apartment downtown', bairro: 'Downtown', regiao: 'Downtown', area: 800, quartos: 2, suites: 0, banheiros: 1, vagas: 0, aluguel: 1400, cond: 90, iptu: 35, pet: true, mobiliado: false, usp: false, novo: false,
      fotos: [['pr1052-predio', 1200, 800, 'Residential building with many windows'], ['pr1052-cozinha', 1200, 800, 'Kitchen with a round table and a large window']],
      desc: 'Large bedrooms and high ceilings, one block from Oak Avenue. Bus stop at the door and shops within walking distance. No on-site parking; partner garage next door.', itens: ['High ceilings', 'Walk to shops', 'Daytime front desk', 'Pets OK'] },
    { cod: 'PR-1066', tipo: 'Gated-community home', titulo: '3-bedroom home in a gated community', bairro: 'Fairway Estates', regiao: 'South Side', area: 1940, quartos: 3, suites: 3, banheiros: 4, vagas: 2, aluguel: 3400, cond: 220, iptu: 110, pet: true, mobiliado: false, usp: false, novo: false,
      fotos: [['pr1066-condominio', 1200, 801, 'Homes in a gated community with lawns and a stone path'], ['pr1066-quarto', 1200, 800, 'Bedroom suite with a queen bed and a ceiling fan']],
      desc: 'Gated community with 24-hour security, sports court and green space. Three en-suite bedrooms, powder room, outdoor kitchen and a grassy backyard.', itens: ['Gated community', 'Outdoor kitchen', 'Backyard', '3 en-suite bedrooms', 'Pets OK'] },
    { cod: 'PR-1073', tipo: 'House', titulo: 'Single-story house with yard and 2-car parking', bairro: 'Willow Creek', regiao: 'South Side', area: 1510, quartos: 3, suites: 1, banheiros: 2, vagas: 2, aluguel: 2900, cond: 0, iptu: 95, pet: true, mobiliado: false, usp: false, novo: true,
      fotos: [['pr1073-casa', 1000, 1333, 'Modern house with a garden and driveway'], ['pr1073-sala', 1200, 800, 'Living room open to the kitchen with wood floors']],
      desc: 'Fresh paint, living room open to the kitchen, primary suite with walk-in closet and a backyard with grill. Quiet street near Springfield Mall.', itens: ['Fresh paint', 'Grill', 'Backyard', 'Walk-in closet', 'Pets OK'] },
    { cod: 'PR-1088', tipo: 'Office suite', titulo: 'Office suite with views and parking', bairro: 'Lakeview', regiao: 'South Side', area: 485, quartos: 0, suites: 0, banheiros: 1, vagas: 1, aluguel: 1600, cond: 110, iptu: 60, pet: false, mobiliado: false, usp: false, novo: false,
      fotos: [['pr1088-sala-comercial', 1200, 800, 'Spacious office suite with light floors and lighting'], ['pr1088-janela', 900, 1350, 'Large window with blinds and a plant']],
      desc: 'Office building with a lobby, access control and visitor parking. Ready for a medical practice or office, with air conditioning installed.', itens: ['Air conditioning', 'Staffed lobby', 'Access control', '1 parking space'] },
    { cod: 'PR-1091', tipo: 'Apartment', titulo: '1-bedroom apartment with balcony', bairro: 'Eastgate', regiao: 'East Side', area: 450, quartos: 1, suites: 0, banheiros: 1, vagas: 1, aluguel: 1200, cond: 70, iptu: 25, pet: true, mobiliado: false, usp: false, novo: false,
      fotos: [['pr1091-predio', 1000, 1250, 'Light-colored building with iron balconies'], ['pr1091-sala', 1200, 801, 'Empty living room with wood floors and a large window']],
      desc: 'Great for one person or a couple. Close to State University and Eastgate Boulevard, with a grocery store and pharmacy within walking distance.', itens: ['Balcony', 'Near the university', 'Pets OK'] },
    { cod: 'PR-1105', tipo: 'Apartment', titulo: '3-bedroom apartment with 2 suites', bairro: 'Lakeview', regiao: 'South Side', area: 1270, quartos: 3, suites: 2, banheiros: 3, vagas: 2, aluguel: 3200, cond: 240, iptu: 105, pet: false, mobiliado: false, usp: false, novo: false,
      fotos: [['pr1105-sacadas', 1200, 800, 'Glass balconies on a modern building'], ['pr1105-quarto', 1200, 801, 'Bedroom suite with built-in closets and a wall-mounted TV']],
      desc: 'High floor with morning sun, a balcony with built-in grill and custom closets in the bedrooms. Community with a heated pool and sports court.', itens: ['Balcony with grill', 'Custom closets', 'Heated pool', 'High floor'] },
    { cod: 'PR-1112', tipo: 'Penthouse', titulo: 'Penthouse with terrace and 3 parking spaces', bairro: 'Riverside Terrace', regiao: 'South Side', area: 1720, quartos: 3, suites: 2, banheiros: 3, vagas: 3, aluguel: 3450, cond: 260, iptu: 120, pet: true, mobiliado: false, usp: false, novo: true,
      fotos: [['pr1112-fachada', 900, 1350, 'Dark building facade with lit windows'], ['pr1112-sala', 1100, 1100, 'Living room with a gray sofa and dining table']],
      desc: 'Two levels, a terrace with grill and city views. Three parking spaces and a private storage unit.', itens: ['Terrace', 'Grill', 'Storage unit', '3 parking spaces', 'Pets OK'] },
    { cod: 'PR-1126', tipo: 'Townhouse', titulo: '3-bedroom townhouse near schools', bairro: 'Sumner Park', regiao: 'West Side', area: 1615, quartos: 3, suites: 1, banheiros: 3, vagas: 2, aluguel: 2750, cond: 0, iptu: 90, pet: true, mobiliado: false, usp: false, novo: false,
      fotos: [['pr1126-sobrado', 1200, 800, 'Brick townhouse with a hedge'], ['pr1126-sala', 1200, 800, 'Living room with wood floors and a ceiling fan']],
      desc: 'Living room with fireplace, powder room, three bedrooms upstairs and a detached studio out back. Tree-lined street close to schools.', itens: ['Detached studio', 'Powder room', 'Tree-lined street', 'Pets OK'] },
    { cod: 'PR-1134', tipo: 'Apartment', titulo: '2-bedroom apartment with built-ins', bairro: 'Highland View', regiao: 'South Side', area: 680, quartos: 2, suites: 1, banheiros: 2, vagas: 1, aluguel: 1950, cond: 130, iptu: 50, pet: false, mobiliado: true, usp: false, novo: false,
      fotos: [['pr1134-predio', 1200, 800, 'White building with balconies and potted plants'], ['pr1134-cozinha', 1200, 800, 'White kitchen with wood floors']],
      desc: 'Custom cabinetry in the kitchen and bedrooms, air conditioning in the primary suite and a balcony. Near Springfield Mall.', itens: ['Built-ins', 'Air conditioning', 'Balcony', 'Near the mall'] }
  ];
  // renters insurance estimate (example): grows a little with the size of the home
  IMOVEIS.forEach(function (i) { i.seguro = Math.round(i.area * 0.006 + 10); i.total = i.aluguel + i.cond + i.iptu + i.seguro; });

  // ---------- neighborhoods (calculator) · SAMPLE monthly rent in $ per sq ft ----------
  var BAIRROS = [
    ['Botanical Park', 2.40], ['Brookside', 2.05], ['Cedar Hollow', 1.45], ['College Hill', 2.55], ['Downtown', 1.75], ['Eastgate', 2.10],
    ['Elm Grove', 1.60], ['Fairway Estates', 2.70], ['Highland View', 2.45], ['Ironwood', 1.55], ['Lakeview', 2.55], ['Maple Heights', 2.35],
    ['Oak Ridge', 1.95], ['Parkside', 1.85], ['Riverside Terrace', 2.40], ['Spring Meadow', 2.15], ['Sumner Park', 1.90], ['Willow Creek', 2.05]
  ];

  // ---------- sample owner ----------
  var PROP = {
    nome: 'David Carter', email: 'owner@example.com', conta: 'Example Bank · checking ****0007 (example)', pix: 'Direct deposit (ACH)',
    imoveis: [
      { cod: 'PR-0412', nome: '2-bedroom apartment', bairro: 'Maple Heights', situacao: 'Leased', inquilino: 'Individual tenant (example)', pj: false, inicio: '03/2024', fim: '02/2027', reajuste: 'CPI adjustment in March', garantia: 'Lease guaranty service' },
      { cod: 'PR-0655', nome: 'Commercial suite, 1,180 sq ft', bairro: 'Lakeview', situacao: 'Leased', inquilino: 'Example Clinic LLC (business tenant)', pj: true, inicio: '01/2023', fim: '12/2027', reajuste: 'CPI adjustment in January', garantia: 'Surety bond' },
      { cod: 'PR-1073', nome: 'Single-story 3-bedroom house', bairro: 'Willow Creek', situacao: 'Vacant', inquilino: 'Listed since 08/05/2026', pj: false, inicio: '—', fim: '—', reajuste: '—', garantia: '—' }
    ]
  };

  // months from Jan 2025 to Nov 2026, generated with simple, consistent rules
  function aluguelDe(cod, ano, mes) {
    if (cod === 'PR-0412') return (ano > 2026 || (ano === 2026 && mes >= 3)) ? 1950 : (ano === 2025 && mes < 3) ? 1850 : 1900;
    if (cod === 'PR-0655') return ano >= 2026 ? 3750 : 3600;
    if (cod === 'PR-1073') return (ano === 2025 || (ano === 2026 && mes <= 7)) ? 2900 : 0;
    return 0;
  }
  var DESPESAS = {
    '2025-4|PR-0412': ['Kitchen sink trap replaced (invoice attached)', 95],
    '2025-9|PR-1073': ['Automatic gate repair', 240],
    '2026-2|PR-0655': ['HVAC maintenance (owner share)', 210],
    '2026-6|PR-0412': ['Shower valve repair', 150],
    '2026-8|PR-1073': ['Property tax installment (vacant unit)', 95],
    '2026-9|PR-1073': ['Interior paint before relisting', 1400],
    '2026-10|PR-1073': ['Property tax installment (vacant unit)', 95],
    '2026-11|PR-1073': ['Property tax installment (vacant unit)', 95]
  };
  // repair reserve held on the commercial unit (SAMPLE rule: 3% of rent collected)
  function reserva(base) { return base * 0.03; }
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  function competencia(ano, mes) {
    var linhas = PROP.imoveis.map(function (im) {
      var bruto = aluguelDe(im.cod, ano, mes), taxa = r2(bruto * TAXA_ADM), d = DESPESAS[ano + '-' + mes + '|' + im.cod];
      var desp = d ? d[1] : 0, imp = im.pj && bruto ? r2(reserva(bruto)) : 0;
      var liq = r2(bruto - taxa - desp - imp);
      var sit, data = '';
      var atual = ano === 2026 && mes === 11;
      if (!bruto && !desp) sit = 'sem';
      else if (!bruto) { sit = 'descontado'; }
      else if (atual && im.cod === 'PR-0655') { sit = 'aguardando'; }
      else if (atual) { sit = 'repassado'; data = '11/07/2026'; }
      else { sit = 'repassado'; var dd = im.cod === 'PR-0655' ? 12 : 13; data = pad(mes) + '/' + pad(dd) + '/' + ano; }
      return { cod: im.cod, nome: im.nome, bairro: im.bairro, bruto: bruto, taxa: taxa, despesa: desp, despesaDesc: d ? d[0] : '', imposto: imp, liquido: liq, situacao: sit, data: data };
    });
    var soma = function (k) { return r2(linhas.reduce(function (a, l) { return a + l[k]; }, 0)); };
    return { ano: ano, mes: mes, rotulo: MESES[mes - 1] + ' ' + ano, curto: MES_C[mes - 1] + '/' + String(ano).slice(2), linhas: linhas,
      bruto: soma('bruto'), taxa: soma('taxa'), despesa: soma('despesa'), imposto: soma('imposto'), liquido: soma('liquido') };
  }
  var COMPETENCIAS = [];
  for (var a = 2025; a <= 2026; a++) for (var m = 1; m <= 12; m++) { if (a === 2026 && m > 11) break; COMPETENCIAS.push(competencia(a, m)); }

  // year-end (1099) totals per property
  function informe(ano) {
    var cs = COMPETENCIAS.filter(function (c) { return c.ano === ano; });
    return PROP.imoveis.map(function (im) {
      var t = { cod: im.cod, nome: im.nome, inquilino: im.inquilino, pj: im.pj, bruto: 0, taxa: 0, imposto: 0, despesa: 0 };
      cs.forEach(function (c) { c.linhas.forEach(function (l) { if (l.cod === im.cod) { t.bruto += l.bruto; t.taxa += l.taxa; t.imposto += l.imposto; t.despesa += l.despesa; } }); });
      ['bruto', 'taxa', 'imposto', 'despesa'].forEach(function (k) { t[k] = r2(t[k]); });
      if (im.cod === 'PR-1073') t.inquilino = 'Previous individual tenant (example)';
      return t;
    });
  }

  // ---------- sample tenant ----------
  var INQ = {
    nome: 'Emily Parker', email: 'tenant@example.com', cod: 'PR-0874', imovel: '2-bedroom apartment · 250 Example Avenue, Apt 52 · Botanical Park',
    inicio: '03/15/2025', fim: '09/14/2027', meses: 30, reajuste: 'CPI adjustment every March', garantia: 'Lease guaranty service (partner provider, example)', vencimento: 5,
    valores: [['Rent', 1850], ['HOA fee', 140], ['Property tax (share)', 55], ['Renters insurance', 18]],
    chamados: [
      { prot: 'CH-2410', data: '11/04/2026', cat: 'Electrical', comodo: 'Bedroom 2', desc: 'Outlet on the window wall has no power.', urg: 'Medium', status: 'Technician scheduled', etapa: 2, prev: '11/11/2026, 9 am–12 pm' },
      { prot: 'CH-2291', data: '08/18/2026', cat: 'Plumbing', comodo: 'Kitchen', desc: 'Leak at the trap under the sink.', urg: 'High', status: 'Completed', etapa: 4, prev: 'Resolved on 08/19/2026' }
    ]
  };
  INQ.total = INQ.valores.reduce(function (a, v) { return a + v[1]; }, 0);
  INQ.historico = (function () {
    var h = [], ano = 2025, mes = 4; // first invoice in April 2025
    while (ano < 2026 || (ano === 2026 && mes <= 11)) {
      var aluguel = (ano === 2026 && mes >= 4) ? 1925 : 1850;
      var total = aluguel + 140 + 55 + 18, atual = ano === 2026 && mes === 11;
      var tardio = ano === 2026 && mes === 7;
      h.push({ ref: MES_C[mes - 1] + ' ' + ano, venc: pad(mes) + '/05/' + ano, valor: total,
        pago: atual ? null : (tardio ? pad(mes) + '/09/' + ano : pad(mes) + '/0' + (1 + (mes % 4)) + '/' + ano),
        multa: tardio ? r2(total * 0.02 + total * 0.00033 * 4) : 0, status: atual ? 'Due' : (tardio ? 'Paid late' : 'Paid') });
      mes++; if (mes > 12) { mes = 1; ano++; }
    }
    return h.reverse();
  })();
  // current amounts after the March 2026 adjustment
  INQ.valores[0][1] = 1925; INQ.total = 1925 + 140 + 55 + 18;

  // ---------- team dashboard (sample) ----------
  var PAINEL = {
    sistema: 'your PM software', contratos: 812, vencendo60: 37, repassesPend: 46, nChamados: 23, nInteressados: 58, ocupacao: 94.2, inad: 2.8,
    inadSerie: [3.9, 3.6, 3.8, 3.4, 3.1, 3.3, 3.0, 2.9, 3.2, 2.7, 2.9, 2.8],
    ocupSerie: [91.0, 91.4, 92.1, 92.6, 92.2, 93.0, 93.4, 93.1, 93.8, 94.0, 93.9, 94.2],
    vencendo: [
      ['PR-0312', 'Apartment · Parkside', 'Tenant 0312 (example)', '11/20/2026', 'Renewal offered'],
      ['PR-0457', 'House · Eastgate', 'Tenant 0457 (example)', '11/30/2026', 'Awaiting owner'],
      ['PR-0519', 'Office · Lakeview', 'Company 0519 LLC (example)', '12/05/2026', 'No response'],
      ['PR-0603', 'Apartment · Downtown', 'Tenant 0603 (example)', '12/12/2026', 'Renewal offered'],
      ['PR-0688', 'Apartment · Maple Heights', 'Tenant 0688 (example)', '12/19/2026', 'Moving out'],
      ['PR-0731', 'Townhouse · Sumner Park', 'Tenant 0731 (example)', '01/03/2027', 'No response']
    ],
    repasses: [
      ['PR-0102', 'Owner 0102 (example)', 1784.6, '11/08/2026'], ['PR-0145', 'Owner 0145 (example)', 1302.0, '11/08/2026'],
      ['PR-0233', 'Owner 0233 (example)', 3012.5, '11/08/2026'], ['PR-0298', 'Owner 0298 (example)', 988.0, '11/09/2026'],
      ['PR-0376', 'Owner 0376 (example)', 2350.4, '11/09/2026'], ['PR-0412', 'David Carter (example)', 1794.0, '11/07/2026']
    ],
    chamados: [
      ['CH-2418', 'PR-0874', 'Plumbing', 'High', 'Open', 'No hot water in the shower'],
      ['CH-2416', 'PR-0533', 'Electrical', 'Medium', 'Technician scheduled', 'Breaker keeps tripping'],
      ['CH-2415', 'PR-0219', 'Gate & locks', 'High', 'Open', 'Front door lock is jammed'],
      ['CH-2412', 'PR-0690', 'Water leak', 'Medium', 'Quote sent to owner', 'Stain on the bathroom ceiling'],
      ['CH-2410', 'PR-0874', 'Electrical', 'Medium', 'Technician scheduled', 'Outlet has no power'],
      ['CH-2407', 'PR-0341', 'Painting', 'Low', 'Open', 'Touch-up on the living room wall'],
      ['CH-2401', 'PR-0412', 'Plumbing', 'Medium', 'Quote sent to owner', 'Water heater leaking'],
      ['CH-2396', 'PR-0588', 'HVAC', 'Low', 'Completed', 'Filter cleaning']
    ],
    interessados: [
      ['Applicant 1 (example)', 'PR-1021', 'Documents submitted', 'Website'], ['Applicant 2 (example)', 'PR-1047', 'Screening', 'Listing site'],
      ['Applicant 3 (example)', 'PR-1073', 'Offer sent to owner', 'Website'], ['Applicant 4 (example)', 'PR-1105', 'Showing scheduled', 'WhatsApp'],
      ['Applicant 5 (example)', 'PR-1134', 'Guaranty selected', 'Website'], ['Applicant 6 (example)', 'PR-1091', 'Lease signing', 'Referral']
    ],
    inadimplentes: [['PR-0277', 'Tenant 0277 (example)', 2106, 12], ['PR-0490', 'Company 0490 LLC (example)', 3840, 6], ['PR-0612', 'Tenant 0612 (example)', 1380, 3]]
  };

  window.KEYSTONE = {
    MESES: MESES, MES_C: MES_C, TAXA_ADM: TAXA_ADM,
    carregarImoveis: function () { return IMOVEIS.slice(); },
    obterImovel: function (cod) { cod = String(cod || '').toUpperCase(); for (var i = 0; i < IMOVEIS.length; i++) if (IMOVEIS[i].cod === cod) return IMOVEIS[i]; return null; },
    bairros: function () { return BAIRROS.slice(); },
    proprietario: function () { return PROP; },
    competencias: function () { return COMPETENCIAS.slice(); },
    informe: informe,
    inquilino: function () { return INQ; },
    painel: function () { return PAINEL; }
  };
})();
