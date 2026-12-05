/* Ironbridge Industrial · sample data (illustrative projects, fictitious figures).
   Images are placeholders used for illustration only: they are not the company's projects. */
window.VX = {
  categorias: [
    { id: 'industriais', nome: 'Industrial' },
    { id: 'logisticas', nome: 'Logistics' },
    { id: 'comerciais', nome: 'Commercial' },
    { id: 'estruturas-metalicas', nome: 'Steel structures' },
    { id: 'infraestrutura', nome: 'Infrastructure' }
  ],
  obras: [
    {
      id: 'horizonte', cod: 'IB-PR-031', nome: 'Horizon Logistics Center', tag: 'Logistics',
      cats: ['logisticas', 'estruturas-metalicas', 'infraestrutura'],
      local: 'Springfield metro area, ST (example location)', cliente: '3PL logistics operator (name withheld, example)',
      area: 42000, aco: 1380, prazo: 11, sistema: 'Steel frame with insulated metal roof', modelo: 'Turnkey',
      resumo: 'Distribution center with 48 dock doors, a high-flatness industrial slab and a truck court sized for tractor-trailers.',
      escopo: ['Earthwork and drainage across a 96,000 m² (1,033,000 sq ft) site', 'Deep foundations on auger-cast piles', '1,380 t steel frame with 30 m (98 ft) clear spans', 'Superflat FF/FL industrial slab for 12 m (39 ft) pallet racking', '48 dock doors with levelers and seals', 'Concrete truck court and asphalt access roads', 'Fire sprinkler system with water storage tank'],
      desafios: [['Building next to a live operation', 'The adjacent lot was the client\'s existing DC, running at full capacity. Separate construction access and nighttime material delivery windows.'], ['Slab flatness', '12 m pallet racking requires a superflat floor. Slab placed in strips with a laser screed, and every strip measured before release.'], ['Summer rain', 'Schedule built to dry in the roof before the rainy season and pour the slab under cover.']],
      fotos: [['cd-aereo', 'Aerial view of a logistics center with trailers in the truck court'], ['docas', 'Loading docks with trailers backed in'], ['cd-porta-paletes', 'Pallet racking aisle inside a warehouse'], ['obra-aerea', 'Aerial view of a warehouse jobsite with equipment on the pad']],
      planta: { comp: 280, larg: 150, vaos: 5, modulos: 14, docas: 48, docasLados: 2, mezanino: false }
    },
    {
      id: 'atlas', cod: 'IB-PR-027', nome: 'Atlas Manufacturing Plant', tag: 'Industrial',
      cats: ['industriais', 'estruturas-metalicas'],
      local: 'Eastfield, ST (example location)', cliente: 'Auto parts manufacturer (example)',
      area: 18500, aco: 920, prazo: 9, sistema: 'Steel frame with 20 t overhead cranes', modelo: 'Design-build lump sum (EPC)',
      resumo: 'Plant with two production bays, overhead cranes, a mechanical mezzanine and an office block.',
      escopo: ['Construction documents for the steel frame with runway beams for 20 t cranes', 'Spread footings and pile caps', '920 t steel frame with insulated sandwich panel cladding', 'Mechanical mezzanine for utilities', '1,200 m² (12,900 sq ft) precast office block', 'Electrical substation and power distribution'],
      desafios: [['Overhead crane loads', 'Runway girders designed for fatigue and erected to a 3 mm (1/8 in) tolerance, verified by survey.'], ['Production start date', 'Bay 1 erected ahead of bay 2, so machinery installation could begin while construction continued.']],
      fotos: [['galpao-pontes', 'Industrial building interior with overhead cranes'], ['vigas-laranja', 'Orange steel columns and beams inside a building'], ['solda-noite', 'Welder working on a steel structure at night'], ['galpao-concreto', 'Concrete industrial building facade with a steel stair']],
      planta: { comp: 185, larg: 100, vaos: 4, modulos: 10, docas: 6, docasLados: 1, mezanino: true }
    },
    {
      id: 'norte', cod: 'IB-PR-024', nome: 'Northgate Retail Center', tag: 'Commercial',
      cats: ['comerciais', 'estruturas-metalicas'],
      local: 'North Springfield, ST (example location)', cliente: 'Regional retail group (example)',
      area: 9800, aco: 410, prazo: 8, sistema: 'Hybrid structure: precast and steel', modelo: 'Build-to-suit',
      resumo: 'Retail center with an anchor store, 22 inline shops, a food court and parking for 380 cars.',
      escopo: ['Permitting with the city and fire marshal', 'Precast structure for the shops and steel roof over the food court', 'Glass curtain wall and metal panel facade', 'Paved parking lot with drainage and lighting', 'Shops delivered as cold shells for tenant fit-out'],
      desafios: [['A fixed opening date', 'Grand opening set by contract with the anchor tenant. Multiple simultaneous work fronts and weekly critical-path reviews.'], ['Column-free food court', 'Steel roof spanning 24 m (79 ft) with no intermediate columns.']],
      fotos: [['comercial-aco', 'Retail space with exposed steel structure and lighting'], ['fachada-vidro', 'Building with a glass facade and steel structure'], ['estrutura-baixo', 'Steel structure seen from below against the sky']],
      planta: { comp: 140, larg: 70, vaos: 3, modulos: 7, docas: 3, docasLados: 1, mezanino: true }
    },
    {
      id: 'delta', cod: 'IB-PR-019', nome: 'Delta Operations Building', tag: 'Steel structure',
      cats: ['estruturas-metalicas', 'industriais'],
      local: 'Westbrook, ST (example location)', cliente: 'Industrial maintenance company (example)',
      area: 6200, aco: 285, prazo: 5, sistema: 'Solid-web steel portal frames', modelo: 'Steel structure furnish and erect',
      resumo: 'Maintenance building with 12 m (39 ft) clear height, 8 m (26 ft) doors and a daylit roof.',
      escopo: ['Design, fabrication and erection of 285 t of steel', 'Standing-seam roof with translucent skylight panels', 'Trapezoidal metal wall panels', '8 x 8 m (26 x 26 ft) industrial doors'],
      desafios: [['Erection in an urban area', 'Pieces delivered in erection sequence with no laydown on site, and picks with a 90 t crane during weekend windows.']],
      fotos: [['quadro-metalico', 'Steel portal frames being erected'], ['estrutura-ceu', 'Steel roof trusses against a blue sky'], ['solda-estrutura', 'Ironworker welding steel beams high on the structure'], ['cobertura', 'Metal roof with exposed structure seen from inside']],
      planta: { comp: 103, larg: 60, vaos: 3, modulos: 7, docas: 2, docasLados: 1, mezanino: false }
    },
    {
      id: 'vale', cod: 'IB-PR-015', nome: 'Valley Distribution Center', tag: 'Logistics',
      cats: ['logisticas', 'infraestrutura'],
      local: 'Fairview, ST (example location)', cliente: 'Food distributor (example)',
      area: 27000, aco: 860, prazo: 10, sistema: 'Precast with steel roof', modelo: 'Turnkey',
      resumo: 'Distribution center with a cold storage room, 30 dock doors and a paved internal road network.',
      escopo: ['Earthwork with an 8 m (26 ft) retained slope', 'Precast columns and beams', 'Steel roof with 860 t of steel', '3,200 m² (34,400 sq ft) cold storage room', '18,000 m² (194,000 sq ft) of paved roads with striping and signage', 'Storm drainage network and detention pond'],
      desafios: [['Slope and drainage', 'Site with an 11 m (36 ft) grade change. Retaining walls, subsurface drainage and a detention pond sized for heavy storms.'], ['Cold storage', 'Heated sub-slab under the freezer to prevent frost heave, and insulated panels installed before the building was enclosed.']],
      fotos: [['galpao-fachada', 'Logistics building facade with closed dock doors'], ['obra-maquinas', 'Equipment grading the site in front of a warehouse under construction'], ['doca-empilhadeira', 'Forklift parked at a warehouse dock'], ['cd-interno', 'Warehouse interior with pallet racking and goods']],
      planta: { comp: 225, larg: 120, vaos: 5, modulos: 12, docas: 30, docasLados: 2, mezanino: false }
    }
  ],
  etapas: [
    ['Discovery', 'We understand the operation before the building: freight flow, equipment, shifts, planned expansion and target start date.', ['Site visit and review of the current operation', 'Assumptions and constraints survey', 'First schedule and budget estimate'], 'Assumptions report'],
    ['Feasibility', 'We check the site, zoning and cost before any major commitment.', ['Geotechnical borings and topographic survey', 'Zoning and permit review', 'Massing study and parametric estimate'], 'Feasibility study'],
    ['Engineering', 'All disciplines designed together and coordinated in a single model.', ['Architecture, structure, foundations and MEP', 'BIM coordination', 'Specifications and quantity takeoffs'], 'Coordinated construction documents'],
    ['Planning', 'Cost-loaded schedule with critical path and a work-front plan.', ['Line-of-balance schedule', 'S-curve cash flow', 'Procurement plan and site logistics'], 'Contract baseline'],
    ['Procurement', 'Purchasing and fabrication timed to arrive just in time, with no idle stock on site.', ['Steel and precast fabrication', 'Shop inspections', 'Deliveries in erection sequence'], 'Procurement and fabrication log'],
    ['Construction', 'In-house engineering, safety and quality teams on site, with a client report every week.', ['Simultaneous work fronts tracked against schedule', 'Inspection at each stage with checklists', 'Weekly report with photos and percent complete'], 'Weekly reports and pay applications'],
    ['Closeout', 'Commissioning, complete documentation and support after operations begin.', ['System testing and commissioning', 'Closeout binder with as-built drawings, stamped drawings and manuals', 'Post-construction support'], 'Certificate of completion and closeout binder']
  ]
};
