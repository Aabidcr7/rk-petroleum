import { Product, PriceIndex, UAETerminal } from './types';

export const PETROLEUM_PRODUCTS: Product[] = [
  {
    id: 'gasoil-10ppm',
    name: 'Ultra-Low Sulfur Diesel (Gasoil 10 PPM)',
    category: 'petroleum',
    shortDesc: 'Premium automotive-grade diesel fuel compliant with Euro V and UAE ESMA standards.',
    longDesc: 'Our Ultra-Low Sulfur Diesel (10 ppm sulfur maximum) represents the pinnacle of modern environmental combustion fuels. Specifically sourced and blended to meet strict Euro V standards, this distillate fuel ensures clean performance, minimized particulate matter, and extended engine life in high-visuality municipal and heavy industrial fleets.',
    applications: ['Modern heavy-duty transport vehicles', 'High-performance marine propulsion systems', 'Continuous industrial power generators', 'Municipal transport & logistics fleets'],
    packaging: ['Bulk Tanker Vessel', 'ISO Tank Container', 'Internal Road Tanker (UAE Deliveries)'],
    specs: [
      { property: 'Density @ 15°C', unit: 'kg/m³', testMethod: 'ASTM D4052', value: '820.0 - 845.0' },
      { property: 'Sulfur Content', unit: 'mg/kg (ppm)', testMethod: 'ASTM D5453', value: '9.0 Max' },
      { property: 'Flash Point', unit: '°C', testMethod: 'ASTM D93', value: '62 Min' },
      { property: 'Cetane Index', unit: 'Index', testMethod: 'ASTM D4737', value: '51.0 Min' },
      { property: 'Kinematic Viscosity @ 40°C', unit: 'mm²/s', testMethod: 'ASTM D445', value: '2.0 - 4.5' },
      { property: 'Copper Strip Corrosion', unit: 'Rating', testMethod: 'ASTM D130', value: 'Class 1a' },
      { property: 'Water Content', unit: 'µg/g', testMethod: 'ASTM D6304', value: '200 Max' }
    ]
  },
  {
    id: 'fueloil-380cst',
    name: 'Heavy Fuel Oil 380 CST (HSFO)',
    category: 'petroleum',
    shortDesc: 'Marine residual fuel oil compliant with ISO 8217 RMG 380 specifications.',
    longDesc: 'Heavy Fuel Oil 380 CST is a high-viscosity residual hydrocarbon fuel heavily demanded in international maritime bunkering and heavy-duty thermodynamic thermal plants. Blended in our state-of-the-art facilities, we guarantee strict control over water, aluminum-silicon catalyst fines, and ash contents to safe-keep ship machinery and boilers.',
    applications: ['Ocean-going vessel propulsion (Bunkering)', 'Heavy industrial thermal power plants', 'Industrial steam boilers', 'Metal-smelting reverberatory furnaces'],
    packaging: ['Bulk Marine Vessel Brokerage', 'Bunker Barges (UAE Floating Stock)', 'Direct Shore Terminal Connection'],
    specs: [
      { property: 'Viscosity @ 50°C', unit: 'mm²/s', testMethod: 'ASTM D445', value: '380.0 Max' },
      { property: 'Density @ 15°C', unit: 'kg/m³', testMethod: 'ASTM D1298', value: '991.0 Max' },
      { property: 'Flash Point', unit: '°C', testMethod: 'ASTM D93', value: '60.0 Min' },
      { property: 'Pour Point', unit: '°C', testMethod: 'ASTM D97', value: '30 Max (Winter: 24)' },
      { property: 'Sulfur Content', unit: 'wt %', testMethod: 'ASTM D4294', value: '3.50 Max' },
      { property: 'Aluminium + Silicon', unit: 'mg/kg', testMethod: 'IP 501', value: '60 Max' },
      { property: 'Water Content', unit: 'vol %', testMethod: 'ASTM D95', value: '0.50 Max' }
    ]
  },
  {
    id: 'naphtha-sr',
    name: 'Straight Run Paraffinic Naphtha',
    category: 'petroleum',
    shortDesc: 'A high-paraffin feedstock optimized for petrochemical steam cracking and gasoline blending.',
    longDesc: 'Our Straight Run Naphtha is sourced from strategic refinery distillates, featuring a high paraffinic hydrocarbon layout that makes it the absolute ideal feedstock for petrochemical ethylene/propylene steam crackers. It is also highly effective for blending premium gasoline pools, boasting minimized metals and rapid thermal decomposition.',
    applications: ['Petrochemical steam cracker feed', 'Premium gasoline octane blending', 'Industrial solvent formulations', 'Paints & coatings diluent'],
    packaging: ['Bulk Vessel (MR/Handysize)', 'ISO Tank Container'],
    specs: [
      { property: 'Specific Gravity @ 15.6°C', unit: 'g/cm³', testMethod: 'ASTM D1298', value: '0.670 - 0.720' },
      { property: 'Paraffins', unit: 'vol %', testMethod: 'UOP 551', value: '65.0 Min' },
      { property: 'Naphthenes', unit: 'vol %', testMethod: 'UOP 551', value: '25.0 Max' },
      { property: 'Aromatics', unit: 'vol %', testMethod: 'UOP 551', value: '5.0 Max' },
      { property: 'Reid Vapor Pressure (RVP)', unit: 'kPa', testMethod: 'ASTM D323', value: '60.0 - 85.0' },
      { property: 'Sulfur Content', unit: 'ppm', testMethod: 'ASTM D4294', value: '150 Max' },
      { property: 'Lead (Pb)', unit: 'ppb', testMethod: 'ICP-MS', value: '50 Max' }
    ]
  },
  {
    id: 'baseoil-sn150',
    name: 'Base Oil SN 150',
    category: 'base-oils',
    shortDesc: 'Premium Group I light-viscosity base oil for automotive and light industrial lubricants.',
    longDesc: 'Base Oil SN 150 is a light-viscosity solvent-refined paraffinic mineral lubricating oil classified under Group I. Possessing highly reliable oxidative resistance and viscosity index, it acts as the primary fluid vector for formulating top-tier passenger car motor oils, lightweight hydraulic fluids, and localized industrial process oils.',
    applications: ['Passenger car motor-oil formulations', 'Light weight industrial hydraulic fluids', 'Transmission oil blending', 'Agricultural machinery lubricants'],
    packaging: ['Bulk Vessel Vessel Lot', 'Flexitank (approx 20-22 MT)', 'Steel Drums (200 Liters / 170kg Net)'],
    specs: [
      { property: 'Kinematic Viscosity @ 40°C', unit: 'cSt', testMethod: 'ASTM D445', value: '15.0 - 22.0' },
      { property: 'Kinematic Viscosity @ 100°C', unit: 'cSt', testMethod: 'ASTM D445', value: '3.8 - 4.5' },
      { property: 'Viscosity Index (VI)', unit: 'Index', testMethod: 'ASTM D2270', value: '95 Min' },
      { property: 'Flash Point (COC)', unit: '°C', testMethod: 'ASTM D92', value: '196 Min' },
      { property: 'Pour Point', unit: '°C', testMethod: 'ASTM D97', value: '-9 Max' },
      { property: 'Color Scale', unit: 'Rating', testMethod: 'ASTM D1500', value: '1.5 Max' },
      { property: 'Total Acid Number (TAN)', unit: 'mg KOH/g', testMethod: 'ASTM D974', value: '0.01 Max' }
    ]
  },
  {
    id: 'baseoil-sn500',
    name: 'Base Oil SN 500',
    category: 'base-oils',
    shortDesc: 'Heavy Group I paraffinic oil for heavy-duty engines, gear systems, and marine lubes.',
    longDesc: 'Base Oil SN 500 is a highly refined heavy-viscosity paraffinic mineral oil. Designed for severe machinery and high shear environments, it exhibits outstanding thermal-oxidative stability, robust additive response profiles, and reliable high flash points. It is the core constituent for premium heavy-duty marine lubricants and industrial gears.',
    applications: ['Heavy-duty diesel engine oils', 'Industrial gear oil blending', 'Marine marine propulsion system lubricants', 'Grease manufacturing formulations'],
    packaging: ['Bulk (Vessel or Shore Pipe)', 'Flexitank (approx 21 MT)', 'Heavy Steel Drums'],
    specs: [
      { property: 'Kinematic Viscosity @ 40°C', unit: 'cSt', testMethod: 'ASTM D445', value: '92.0 - 105.0' },
      { property: 'Kinematic Viscosity @ 100°C', unit: 'cSt', testMethod: 'ASTM D445', value: '10.5 - 11.5' },
      { property: 'Viscosity Index (VI)', unit: 'Index', testMethod: 'ASTM D2270', value: '95 Min' },
      { property: 'Flash Point (COC)', unit: '°C', testMethod: 'ASTM D92', value: '240 Min' },
      { property: 'Pour Point', unit: '°C', testMethod: 'ASTM D97', value: '-6 Max' },
      { property: 'Sulfur Content', unit: 'wt %', testMethod: 'ASTM D4294', value: '0.50 Max' },
      { property: 'Density @ 15°C', unit: 'kg/l', testMethod: 'ASTM D1298', value: '0.880 - 0.895' }
    ]
  },
  {
    id: 'white-spirit',
    name: 'Aliphatic Hydrocarbon Solvent (White Spirit)',
    category: 'solvents',
    shortDesc: 'High-purity petroleum alternative solvent/thinning extract for paints, lacquer, and cleaning.',
    longDesc: 'Our White Spirit (also known as Mineral Spirits or Turpentine Substitute) is highly refined from raw petroleum light fractions with customized narrow boiling range cuts. It is virtually odorless, extremely clear, and functions optimally in paint thinning, domestic and high-volume dry cleaning, machinery degreasing, and chemical intermediate synthesis.',
    applications: ['Decorative coating formulation (Paints & Varnishes)', 'Metal degreasing & equipment maintenance', 'Aerosol propellant dilutes', 'Dry cleaning fluid media'],
    packaging: ['Steel Drums (200L / 155kg Net)', 'ISO Tank Containers', 'Bulk Road Tankers'],
    specs: [
      { property: 'Density @ 15°C', unit: 'g/cm³', testMethod: 'ASTM D4052', value: '0.770 - 0.795' },
      { property: 'Aniline Point', unit: '°C', testMethod: 'ASTM D611', value: '55.0 - 65.0' },
      { property: 'Flash Point (PMCC)', unit: '°C', testMethod: 'ASTM D93', value: '38 Min' },
      { property: 'Aromatic Content', unit: 'vol %', testMethod: 'GC analysis', value: '15 Max (or Low-Aro <1%)' },
      { property: 'Distillation Range (IBP)', unit: '°C', testMethod: 'ASTM D86', value: '145 Min' },
      { property: 'Distillation Range (DP)', unit: '°C', testMethod: 'ASTM D86', value: '220 Max' },
      { property: 'Color Saybolt', unit: 'Rating', testMethod: 'ASTM D156', value: '+30 Min (Water White)' }
    ]
  },
  {
    id: 'methanol-tech',
    name: 'Methanol (Methyl Alcohol) Technical Grade',
    category: 'solvents',
    shortDesc: 'Purity level 99.85%+ chemical intermediate and industrial reaction solvent.',
    longDesc: 'Technical Grade Methanol is a clean, highly volatile liquid solvent and building block. With strict water exclusion and metal assay limits, we cater to the chemical synthesis industry of formaldehyde, acetic acid, biodiesel, and fuel oxygenates. Extensively used as an industrial cleaning solvent and refrigeration gas vector.',
    applications: ['Formaldehyde & Resin synthesis', 'Biodiesel manufacturing catalyst carrier', 'Fuel oxygenation blending', 'Industrial antifreeze mixtures'],
    packaging: ['Heavy Duty Steel Drums', 'ISO Tank Container (24,000L)', 'Chemical Vessel Cargo Lots'],
    specs: [
      { property: 'Assay (Dry Base)', unit: 'wt %', testMethod: 'ASTM D1612', value: '99.85 Min' },
      { property: 'Water Content', unit: 'wt %', testMethod: 'ASTM D1364', value: '0.10 Max' },
      { property: 'Color Saybolt', unit: 'Rating', testMethod: 'ASTM D1209', value: '10 Max (Pt-co Scale)' },
      { property: 'Distillation Range @ 760mmHg', unit: '°C', testMethod: 'ASTM D1078', value: '64.6 ± 0.1' },
      { property: 'Non-Volatile Matter', unit: 'mg/100ml', testMethod: 'ASTM D1353', value: '8 Max' },
      { property: 'Acidity (as Acetic Acid)', unit: 'ppm', testMethod: 'ASTM D1613', value: '30 Max' }
    ]
  },
  {
    id: 'bitumen-60-70',
    name: 'Bitumen Penetration Grade 60/70',
    category: 'bitumen',
    shortDesc: 'Standard paving grade bitumen offering high structural durability and adhesion capabilities.',
    longDesc: 'Bitumen 60/70 is a premium penetration-grade paving asphalt binder characterized by severe mechanical flexibility, low thermic-stress cracking, and exceptional adhesion to aggregates. It is the absolute global gold standard for civil engineers constructing medium-to-heavy traffic thoroughfares, runways, and watertight industrial foundations.',
    applications: ['Asphalt concrete wearing courses', 'Hot-mix asphalt paving projects', 'Runway runway mechanical structuring', 'Industrial tank base waterproofing'],
    packaging: ['New Steel Drums (150kg / 180kg)', 'Reformed Jumbo Bags (1,000kg)', 'Bitutainers (Hot Liquid Cargo)']
  },
  {
    id: 'bitumen-80-100',
    name: 'Bitumen Penetration Grade 80/100',
    category: 'bitumen',
    shortDesc: 'Softer bitumen binder optimized for colder climate zones and flexible asphalt.',
    longDesc: 'Bitumen 80/100 is a relatively soft penetration-grade asphalt material designed for paving in sub-tropical, moderate, or highly dynamic cold winter environments. Its high elasticity helps absorb frost heave, minimizes structural fatigue cracking, and offers long-term asphalt ductility across fluctuating highway climates.',
    applications: ['Cold-region highway paving', 'Roofing emulsion formulating', 'High-shear stress expansions joints', 'Canal and reservoir liner sealing'],
    packaging: ['New Steel Drums', 'Flexible Jumbo Poly-Bags', 'Hot Liquid Bulk Tankers'],
    specs: [
      { property: 'Penetration @ 25°C', unit: '0.1 mm', testMethod: 'ASTM D5', value: '80 - 100' },
      { property: 'Softening Point', unit: '°C', testMethod: 'ASTM D36', value: '45 - 52' },
      { property: 'Ductility @ 25°C', unit: 'cm', testMethod: 'ASTM D113', value: '100 Min' },
      { property: 'Specific Gravity @ 25°C', unit: 'g/cm³', testMethod: 'ASTM D70', value: '1.01 - 1.05' },
      { property: 'Loss on Heating', unit: 'wt %', testMethod: 'ASTM D6', value: '0.2 Max' },
      { property: 'Solubility in Trichloroethylene', unit: 'wt %', testMethod: 'ASTM D2042', value: '99.0 Min' },
      { property: 'Flash Point (Cleveland Open)', unit: '°C', testMethod: 'ASTM D92', value: '250 Min' }
    ]
  }
];

// Provide specs for Bitumen 60/70 explicitly
PETROLEUM_PRODUCTS[7].specs = [
  { property: 'Penetration @ 25°C', unit: '0.1 mm', testMethod: 'ASTM D5', value: '60 - 70' },
  { property: 'Softening Point', unit: '°C', testMethod: 'ASTM D36', value: '49 - 56' },
  { property: 'Ductility @ 25°C', unit: 'cm', testMethod: 'ASTM D113', value: '100 Min' },
  { property: 'Specific Gravity @ 25°C', unit: 'g/cm³', testMethod: 'ASTM D70', value: '1.01 - 1.06' },
  { property: 'Loss on Heating', unit: 'wt %', testMethod: 'ASTM D6', value: '0.2 Max' },
  { property: 'Solubility in Trichloroethylene', unit: 'wt %', testMethod: 'ASTM D2042', value: '99.0 Min' },
  { property: 'Flash Point (Cleveland Open)', unit: '°C', testMethod: 'ASTM D92', value: '250 Min' }
];

export const INITIAL_PRICE_INDICES: PriceIndex[] = [
  { symbol: 'BRENT', name: 'Brent Crude Oil Index', price: 82.45, change: 1.25, unit: 'USD/BBL', originalPrice: 82.45 },
  { symbol: 'WTI', name: 'WTI Light Sweet Crude', price: 77.92, change: -0.42, unit: 'USD/BBL', originalPrice: 77.92 },
  { symbol: 'GO-10PPM', name: 'Gasoil 10ppm (Singapore)', price: 98.20, change: 0.85, unit: 'USD/BBL', originalPrice: 98.20 },
  { symbol: 'FO-380', name: 'Fuel Oil 380 CST (Fujairah)', price: 445.60, change: 4.30, unit: 'USD/MT', originalPrice: 445.60 },
  { symbol: 'BIT-60/70', name: 'Bitumen 60/70 (FOB Arabian Gulf)', price: 395.00, change: -2.15, unit: 'USD/MT', originalPrice: 395.00 },
  { symbol: 'BASE-SN150', name: 'Base Oil SN150 (FOB UAE)', price: 924.00, change: 12.50, unit: 'USD/MT', originalPrice: 924.00 }
];

export const UAE_TERMINALS: UAETerminal[] = [
  {
    name: 'Hamriyah Clean Hydrocarbon Terminal',
    location: 'Hamriyah Free Zone Phase 2, Sharjah, UAE',
    capacity: '240,000 m³ across 14 Tank Farms',
    tankTtypes: 'Carbon Steel, Internal Floating Roofs, Fully Coated',
    features: [
      'Direct deepwater marine berth access (14.5m draft)',
      'High-speed dedicated pipelines for Gas Oil & Base Oils',
      'Dedicated automated inline chemical injection and custom blending',
      '24/7 customs facilitation & bonded freezone storage privileges'
    ]
  },
  {
    name: 'Jebel Ali Liquid Storage Hub',
    location: 'Jebel Ali Free Zone (JAFZA) South, Dubai, UAE',
    capacity: '180,000 m³ tailored storage slots',
    tankTtypes: 'Epoxy coated chemical tanks, stainless steel systems',
    features: [
      'Seamless multi-modal interconnection with global shipping terminals',
      'Advanced ISO Tank heating and drumming lines',
      'Highly certified state-of-the-art product testing laboratory on-site',
      'Seamless digital customs clearance integration'
    ]
  },
  {
    name: 'Fujairah Bunkering & Anchorage Station',
    location: 'Port of Fujairah, East Coast, UAE',
    capacity: 'Floating Offshore Stock & Fuel Barges (50,000 DWT)',
    tankTtypes: 'Double-hulled transport vessels and fuel service barges',
    features: [
      'Located directly on the international shipping corridor outside Strait of Hormuz',
      'Rapid STS (Ship-to-Ship) heavy marine fuel delivery (380 CST & LSFO)',
      'Around-the-clock marine coordination & bunker surveying',
      'Equipped with advanced mass flow meters (MFM) for volume verification'
    ]
  }
];

export const DESTINATIONS = [
  { name: 'Indian Subcontinent (Mumbai / Karachi / Chittagong)', baseDistance: 1250, rateMultiplier: 1.10 },
  { name: 'East Africa (Mombasa / Dar es Salaam / Durban)', baseDistance: 2400, rateMultiplier: 1.45 },
  { name: 'East Asia (Singapore / Shanghai / Tokyo)', baseDistance: 3800, rateMultiplier: 1.70 },
  { name: 'Europe & Mediterranean (Rotterdam / Genoa / Antwerp)', baseDistance: 5400, rateMultiplier: 2.10 },
  { name: 'Middle East - Regional GCC (Kuwait / Bahrain / Muscat)', baseDistance: 450, rateMultiplier: 0.65 },
  { name: 'Americas - North & South (Houston / Santos / Halifax)', baseDistance: 8200, rateMultiplier: 3.20 }
];

export const TRANSPORT_MODES = [
  { id: 'bulk-vessel', name: 'Bulk Marine Tanker Vessel', baseCost: 18000, perMtCost: 45, unitCapacity: '1,000 - 15,000 MT' },
  { id: 'iso-tank', name: 'ISO Tank Container (20ft FCL)', baseCost: 3200, perMtCost: 85, unitCapacity: '20 - 24 MT' },
  { id: 'flexitank', name: 'Flexitank in Dry Van Container', baseCost: 2600, perMtCost: 75, unitCapacity: '20 - 22 MT' },
  { id: 'drums', name: 'Heavy-Duty Steel Drums (200L FCL)', baseCost: 3500, perMtCost: 110, unitCapacity: 'Up to 16 MT / FCL' }
];
