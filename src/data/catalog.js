import { AlfaHardwareAPI } from './alfaData';

// UI-side content layer. The scraped dataset is kept verbatim; everything the
// site needs on top of it (descriptions, cleaned copy, helpers) lives here.

export const COMPANY = {
  name: 'Alfa Hardware Industries',
  brand: 'HART',
  certification: 'ISO 9001:2015',
  // Certificate shown on the Quality page. Put the file in public/assets/images and set its path
  // here, e.g. 'assets/images/iso-certificate.jpg'. While empty, a marked blank space is shown.
  phone: '0091 2827 253904',
  phoneHref: 'tel:+912827253904',
  email: 'info@alfahardware.com',
  salesEmail: 'sales@alfahardware.com',
  website: 'www.alfahardware.com',
  whatsapp: '919879252904',
  // Links with an empty url are hidden until one is added
  social: [
    { id: 'linkedin', label: 'LinkedIn', handle: 'Alfa Hardware Industries', url: 'https://www.linkedin.com/in/alfa-hardware-industries-75402132/' },
    { id: 'instagram', label: 'Instagram', handle: '@_alfa_hardware_industries', url: 'https://www.instagram.com/_alfa_hardware_industries/' },
    { id: 'facebook', label: 'Facebook', handle: 'HART by Alfa Hardware Industries', url: 'https://www.facebook.com/hart.alfahardware/' }
  ],
  // Office and plant addresses as printed in the HART lever catalogue
  addressLines: [
    'Survey No. 257, Plot No. 1-A,',
    'Inside Captain Gate, Shapar-Veraval,',
    'Rajkot 360024, Gujarat, India'
  ],
  plantLines: [
    'Between Ribda-Kolithad Road, Daliya,',
    'Rajkot 360070, Gujarat, India'
  ],
  plantMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ribda+Kolithad+Road+Daliya+Rajkot+Gujarat+360070',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shapar+Veraval+Rajkot+Gujarat+360024',
  contacts: [
    { name: 'Mr. Haresh Patel', phone: '098792 52904', tel: '+919879252904' },
    { name: 'Mr. Bhavesh Patel', phone: '099255 07880', tel: '+919925507880' }
  ]
};

// `seoTitle` / `aka` / `uses` are the search phrases buyers actually type for each range;
// they are rendered as visible copy on the range page and in the pre-rendered HTML.
export const CATEGORY_META = {
  'spider-fittings': {
    short: 'Spider Fittings',
    seoTitle: 'Stainless Steel Glass Spider Fittings & Routels',
    description: 'Point-fixed spiders, routels, fin and splice plates for structural glass facades and curtain walls.',
    aka: ['glass spider fitting', 'spider clamp', 'point fixed glazing system', 'curtain wall spider', 'structural glazing spider', 'glass facade spider', '1 way / 2 way / 3 way / 4 way spider', 'fin type spider', 'point type spider', 'articulated routel', 'countersunk routel bolt', 'fin plate', 'splice plate'],
    uses: 'Glass facades, in exterior and interior applications.'
  },
  'canopy-fittings': {
    short: 'Canopy Fittings',
    seoTitle: 'Glass Canopy Fittings & Wall Brackets',
    description: 'Wall brackets and rod or cable connectors for suspended glass canopies over entrances.',
    aka: ['glass canopy hardware', 'canopy bracket', 'canopy wall bracket', 'tie rod connector', 'canopy rod fitting', 'cable canopy fitting', 'suspended glass canopy', 'entrance canopy fittings'],
    uses: 'Glass canopies. Designed to resist wind and other climate conditions.'
  },
  'glass-door-sliding-folding-system': {
    short: 'Sliding & Folding Systems',
    seoTitle: 'Glass Sliding & Folding Door Systems, Rollers & Tracks',
    description: 'Rollers, top tracks, hinges, stoppers and floor guides for sliding and folding glass doors.',
    aka: ['sliding glass door roller', 'glass door sliding system', 'folding glass door hardware', 'glass sliding track', 'top hung sliding system', 'glass door floor guide', 'sliding door stopper', 'frameless sliding door kit'],
    uses: 'Sliding and folding glass doors.'
  },
  'shower-glass-fittings': {
    short: 'Shower & Railing Fittings',
    seoTitle: 'Shower Glass Fittings, Sliding Door Handles & Railing Fittings',
    description: 'Sliding door handles, knobs, rod connectors, tracks and railing fittings for shower enclosures.',
    aka: ['shower cubicle fittings', 'shower enclosure hardware', 'shower glass handle', 'shower door knob', 'shower sliding kit', 'glass to wall rod connector', 'support bar connector', 'railing fittings'],
    uses: 'Different types of shower cubicles and shower screens.'
  },
  'shower-hinges': {
    short: 'Shower Hinges',
    seoTitle: 'Stainless Steel Shower Hinges (90°, 135° & 180°)',
    description: 'Wall-to-glass and glass-to-glass shower door hinges in 90°, 135° and 180° configurations.',
    aka: ['shower hinge', 'shower door hinge', 'glass shower hinge', 'wall to glass shower hinge', 'glass to glass shower hinge', '90 degree shower hinge', '135 degree shower hinge', '180 degree shower hinge', 'frameless shower enclosure hinge', 'SS shower hinge', 'bathroom glass door hinge'],
    uses: 'Frameless glass shower enclosures and bath cubicles.'
  },
  'patch-fittings': {
    short: 'Patch Fittings',
    seoTitle: 'Glass Door Patch Fittings & Patch Locks',
    description: 'Top, bottom and over-panel patches, pivots and patch locks for frameless glass doors.',
    aka: ['glass door patch fitting', 'top patch', 'bottom patch', 'over panel patch', 'patch lock', 'corner patch', 'frameless glass door fittings', 'toughened glass door fittings', 'glass door pivot'],
    uses: 'Frameless glass doors.'
  },
  'mortise-handles': {
    short: 'Mortise Handles',
    seoTitle: 'Stainless Steel Mortise Handles, Locks & Cylinders',
    description: 'Lever handles on rose and plate, mortise locks, cylinders and key holes.',
    aka: ['mortise lever handle', 'door handle on rose', 'door handle on plate', 'mortise lock', 'mortise lock body', 'euro profile cylinder', 'key hole escutcheon', 'SS door handle', 'stainless steel lever handle'],
    uses: 'Doors fitted with a mortise lock.'
  },
  'glass-door-handles': {
    short: 'Glass Door Handles',
    seoTitle: 'Stainless Steel Glass Door Pull Handles',
    description: 'H, D, S and C-type pull handles in round and square profiles, including timber-inlay designs.',
    aka: ['glass door pull handle', 'H type handle', 'D type handle', 'S type handle', 'C type handle', 'back to back pull handle', 'SS pipe handle', 'square pull handle', 'wooden inlay handle', 'entrance door handle'],
    uses: 'Glass doors.'
  },
  'glass-connectors': {
    short: 'Glass Connectors',
    seoTitle: 'Glass Connectors, Glass Clamps & Glass Hinges',
    description: 'Cast and sheet-metal glass-to-glass and wall-to-glass connectors, floor mounts and glass hinges.',
    aka: ['glass clamp', 'glass to glass connector', 'glass to wall connector', '90 degree glass connector', '180 degree glass connector', '135 degree glass connector', 'shower glass hinge', 'glass partition connector', 'balustrade clamp', 'floor mount'],
    uses: 'Glass-to-glass and wall-to-glass joints, for different applications and designs.'
  },
  'floor-spring-and-door-closer': {
    short: 'Floor Springs & Closers',
    seoTitle: 'Hydraulic Floor Springs & Door Closers',
    description: 'Hydraulic floor spring and door closer tested to 5,00,000 cycles, with top pivots and bottom strips.',
    aka: ['hydraulic floor spring', 'floor spring for glass door', 'double action floor spring', 'overhead door closer', 'hydraulic door closer', 'top pivot set', 'bottom strip', 'glass door floor spring'],
    uses: 'Frameless glass, wooden and metal doors.'
  }
};

// Industries and building types that specify HART hardware
export const INDUSTRIES = [
  'Commercial buildings & corporate offices',
  'Hotels, hospitality & restaurants',
  'Shopping malls, retail & showrooms',
  'Airports, metro & public infrastructure',
  'Hospitals & institutional buildings',
  'Residential apartments & luxury villas',
  'Facade, glazing & aluminium fabricators',
  'Architects, interior designers & builders'
];

// Cards use the catalogue's range names; `use` says where each range goes,
// `focus` is where the product sits in the photo so cropping keeps it in view
// Certificates from the client (new data/Certificate), shown as images with the PDF to download.
// `ranges` lists the range pages a certificate also appears on.
export const CERTIFICATES = [
  {
    id: 'iso-9001',
    name: 'ISO 9001:2015',
    title: 'Quality management system',
    issuer: 'TQS Quality Certification Service',
    number: 'TQS/QMS/249202023-04',
    scope: 'Manufacture and export of spider fittings, canopy fittings, mortise handles, sliding & folding systems, patch fittings, glass door handles, shower glass fittings, glass connectors, floor springs and door closers.',
    validity: 'Issued 6 Apr 2026 · valid until 5 Apr 2029',
    file: 'iso-9001-2015-alfa-hardware-industries',
    verifyUrl: 'https://www.isoindia.org.in',
    verifyLabel: 'isoindia.org.in'
  },
  {
    id: 'ce',
    name: 'CE compliance',
    title: 'Certificate of Compliance',
    issuer: 'Quality Veritas Certification Ltd (UK)',
    number: '101230222',
    scope: 'Architectural hardware products, audited for design, manufacture and final inspection under the Construction Products Directive 89/106/EEC.',
    validity: 'Issued 22 Feb 2025 · valid until 21 Feb 2028',
    file: 'ce-certificate-alfa-hardware-industries',
    verifyUrl: 'https://www.qvcert.co.uk',
    verifyLabel: 'qvcert.co.uk'
  },
  {
    id: 'fire-resistance',
    name: 'Fire resistance',
    title: 'BS EN 1634-1:2014 + A1:2018',
    issuer: 'Global Standard Certification (NMSAC accredited)',
    number: 'GSC/0325/017',
    scope: 'Fire resistance and smoke control tests for door handles (SS 304), mortise handles (SS 304), spider fittings (SS 316 and 304) and glass fittings (SS 304).',
    validity: 'Issued 4 Mar 2025 · valid until 3 Mar 2029',
    file: 'fire-resistance-bs-en-1634-alfa-hardware-industries',
    verifyUrl: 'https://www.gs-cert.in/verify-clients/',
    verifyLabel: 'gs-cert.in',
    ranges: ['glass-door-handles', 'mortise-handles', 'spider-fittings']
  }
];

export const certificatesFor = (rangeId) => CERTIFICATES.filter((c) => c.ranges?.includes(rangeId));

export const APPLICATIONS = [
  { title: 'Mortise Handles', use: 'Timber & interior doors', image: 'assets/images/hero-mortise.webp', focus: '58% 48%', categoryId: 'mortise-handles' },
  { title: 'Glass Door Handles', use: 'Frameless glass entrances', image: 'assets/images/hero-pull.webp', focus: '63% 51%', categoryId: 'glass-door-handles' },
  { title: 'Spider Fittings', use: 'Structural glazing & facades', image: 'assets/images/hero-spider.webp', focus: '65% 48%', categoryId: 'spider-fittings' },
  { title: 'Canopy Fittings', use: 'Glass canopies over entrances', image: 'assets/images/slider002.webp', focus: '28% 60%', categoryId: 'canopy-fittings' },
  { title: 'Patch Fittings', use: 'Frameless glass doors & pivots', image: 'assets/images/slider005.webp', focus: '50% 50%', categoryId: 'patch-fittings' },
  { title: 'Sliding & Folding Systems', use: 'Sliding & folding glass doors', image: 'assets/images/slider003.webp', focus: '46% 58%', categoryId: 'glass-door-sliding-folding-system' },
  { title: 'Shower Hinges', use: 'Frameless shower enclosures', image: 'assets/images/banner-shower.webp', focus: '52% 48%', categoryId: 'shower-hinges' },
  { title: 'Glass Connectors', use: 'Partitions, balustrades & joints', image: 'assets/images/hero-connectors.webp', focus: '69% 56%', categoryId: 'glass-connectors' }
];

// `focus` (x% y%) marks the product in each photo; crops and the slow zoom stay centred on it
export const HERO_IMAGES = [
  {
    src: 'assets/images/factory.webp',
    width: 2048,
    height: 768,
    brand: true,
    intro: true,
    tab: 'Our plant',
    kicker: 'HART by Alfa Hardware Industries · Rajkot',
    title: 'Stainless steel hardware for glass facades, doors and interiors.',
    lead: 'We design and manufacture {count} architectural fittings in AISI 316 and 304 stainless steel, all made in our own plant to ISO 9001:2015 quality standards.',
    ctaLabel: 'Explore products',
    ctaHref: '/products',
    moreLabel: 'See our plant',
    moreHref: '/company'
  },
  {
    src: 'assets/images/hero-mortise.webp',
    focus: '58% 48%',
    width: 1920,
    height: 1080,
    categoryId: 'mortise-handles',
    tab: 'Mortise Handles',
    kicker: 'Mortise Handles',
    title: 'Mortise handles, locks and cylinders.',
    lead: 'Lever handles on rose and plate in satin and glossy finishes, with matching locks.'
  },
  {
    src: 'assets/images/hero-pull.webp',
    focus: '63% 51%',
    width: 1920,
    height: 1080,
    categoryId: 'glass-door-handles',
    tab: 'Pull Handles',
    kicker: 'Glass Door Handles',
    title: 'Pull handles for glass entrances.',
    lead: 'H, D, S and C-type handles in round and square profiles, including timber-inlay designs.'
  },
  {
    src: 'assets/images/hero-spider.webp',
    focus: '65% 48%',
    width: 1920,
    height: 1080,
    categoryId: 'spider-fittings',
    tab: 'Spider Fittings',
    kicker: 'Spider Fittings',
    title: 'Spider fittings for point-fixed glass facades.',
    lead: '1, 2, 3 and 4-way spiders, routels, fin and splice plates for structural glass facades and curtain walls.'
  },
  {
    src: 'assets/images/hero-canopy.webp',
    focus: '67% 46%',
    width: 1280,
    height: 720,
    categoryId: 'canopy-fittings',
    tab: 'Canopy Fittings',
    kicker: 'Canopy Fittings',
    title: 'Fittings for suspended glass canopies.',
    lead: 'Wall brackets with rod and cable connectors for canopies over entrances.'
  },
  {
    src: 'assets/images/hero-patch.webp',
    focus: '57% 71%',
    width: 1280,
    height: 720,
    categoryId: 'patch-fittings',
    tab: 'Patch Fittings',
    kicker: 'Patch Fittings',
    title: 'Patch fittings and locks for frameless glass doors.',
    lead: 'Top, bottom and over-panel patches, pivots and patch locks.'
  },
  {
    src: 'assets/images/hero-sliding.webp',
    focus: '67% 49%',
    width: 1280,
    height: 720,
    categoryId: 'glass-door-sliding-folding-system',
    tab: 'Sliding Systems',
    kicker: 'Sliding & Folding Systems',
    title: 'Sliding and folding systems for glass doors.',
    lead: 'Rollers, top tracks, hinges, stoppers and floor guides for 10 to 12 mm glass.'
  },
  {
    src: 'assets/images/hero-connectors.webp',
    focus: '68% 56%',
    width: 1280,
    height: 720,
    categoryId: 'glass-connectors',
    tab: 'Connectors',
    kicker: 'Glass Connectors',
    title: 'Glass connectors, floor mounts and hinges.',
    lead: 'Cast and sheet-metal connectors for glass-to-glass and wall-to-glass joints.'
  },
  {
    src: 'assets/images/hero-showerhinges.webp',
    focus: '70% 51%',
    width: 1280,
    height: 720,
    categoryId: 'shower-hinges',
    tab: 'Shower Hinges',
    kicker: 'Shower Hinges',
    title: 'Shower hinges for frameless glass enclosures.',
    lead: 'Wall-to-glass and glass-to-glass shower hinges in 90°, 135° and 180° configurations.'
  }
];

// Order the client wants ranges shown across the site: main products first
export const RANGE_ORDER = [
  'mortise-handles',
  'glass-door-handles',
  'spider-fittings',
  'canopy-fittings',
  'patch-fittings',
  'glass-door-sliding-folding-system',
  'glass-connectors',
  'shower-glass-fittings',
  'shower-hinges',
  'floor-spring-and-door-closer'
];

export const FEATURED_CODES = ['ASF-01', 'APF-08', 'AFS-01', 'AGSF-R-1', 'APH-02', 'AMH-01-P', 'AGC-03', 'ACF-01'];

// Copy edited from the original website text (spelling and grammar only).
export const COPY = {
  about: [
    'Alfa Hardware Industries is a leading manufacturer of corrosion-resistant, high-grade AISI 316 / 304 stainless steel architectural hardware fittings. Our products are manufactured under the brand name HART.',
    'Our product portfolio is in demand for its design, polish and finish, dimensional accuracy and durability.',
    'HART products are used worldwide in commercial, industrial, domestic and international projects.',
    'Our organisation is backed by an experienced team that helps clients understand their requirements and recommends the right products accordingly.'
  ],
  welcome:
    'Some of our products are proven over years of use; others are freshly developed. If you need a customised design, just drop us a word and we will cater to your requirement promptly.',
  infrastructure:
    'Our plant is equipped with modern machinery including VMC, CNC, hydraulic bending machine, power press, buffing machine, cutting machine, hydraulic press, manual batch grinder, lathe, threading machine, drill, surface batch grinding and round pipe grinding machines, and TIG welding. This allows better quality and bulk production, with our entire production done in-house.',
  quality:
    'All of our products are manufactured under one roof following ISO 9001:2015 quality standards. We use superior raw material sourced from reliable vendors, and raw materials are tested on physical and chemical parameters to ensure their quality. Modern machinery converts raw material into finished goods, and we take care at every stage so the product is at its best when the process ends. We give equal importance to production, expansion, and pre- and post-sales service.',
  mission:
    'Our mission is to provide high-quality products at reasonable rates, with the best customer service and a product guarantee. We aim to satisfy each and every customer and to dispatch as committed.',
  methodology:
    'We believe in strong research and development before launching products in the market. We also take valuable input from architects and interior designers for better look, comfort and style.',
  vision:
    'Over the years we have introduced a high-quality, up-to-date product range to stay ahead of the competition. We continuously adapt to market demand and client-specified requirements.'
};

// Message on the back cover of the HART brochure
export const CLOSING_MESSAGE = [
  'At HART, we constantly endeavor to raise the bar for excellence – be it in our designs, manufacturing or consumer relationship. We are grateful to have you as our valued client, associate and well-wisher and in order to meet your expectations – or even surpass it – we urge you to share your views with us at your convenience, so that we can improve upon perfection.',
  'We reiterate our commitment to deliver the most versatile range of architectural hardware fittings that translate your dream into a magical reality.'
];

export const MACHINE_CATEGORIES = [
  { id: 'all', label: 'All machinery' },
  { id: 'cnc', label: 'CNC & Precision Machining' },
  { id: 'press', label: 'Pressing & Forming' },
  { id: 'finishing', label: 'Grinding & Finishing' },
  { id: 'fabrication', label: 'Fabrication & Welding' }
];

export const MACHINES = [
  {
    id: 'vmc',
    name: 'VMC (Vertical Machining Centre)',
    category: 'cnc',
    categoryLabel: 'CNC & Precision Machining',
    spec: '4-Axis Precision VMC · High Speed Spindle',
    capacity: 'Bed size up to 1000mm · Tolerance ±0.015mm',
    desc: 'Heavy-duty vertical machining centre for 3D profiling, precision arm milling, countersink holes, and solid stainless steel glass connector blocks.',
    outputParts: 'Spider fitting arms (ASF-01 to ASF-14), heavy fin brackets, splice plates, glass connector bodies'
  },
  {
    id: 'cnc-turning',
    name: 'CNC Turning Centre',
    category: 'cnc',
    categoryLabel: 'CNC & Precision Machining',
    spec: 'Close-tolerance CNC lathe with multi-tool turret',
    capacity: 'Turning diameter Ø10mm – Ø250mm · Accuracy ±0.01mm',
    desc: 'High-precision turning for round fittings, countersunk routel bolts, articulated ball joints, and threaded bushings.',
    outputParts: 'Routel bodies (ARF-01 to ARF-06), threaded studs, pivot pins, glass fixing bolts, bushes'
  },
  {
    id: 'lathe',
    name: 'Heavy Industrial Lathe',
    category: 'cnc',
    categoryLabel: 'CNC & Precision Machining',
    spec: 'Geared-head precision engine lathe',
    capacity: 'Turning length up to 1500mm',
    desc: 'Facing, boring, single-point threading, and custom machining of large round hardware components and solid bar stock.',
    outputParts: 'Solid pull handle standoffs, large diameter canopy brackets, custom shafts'
  },
  {
    id: 'hydraulic-press',
    name: 'Heavy Hydraulic Deep Drawing Press',
    category: 'press',
    categoryLabel: 'Pressing & Forming',
    spec: 'High-tonnage hydraulic deep drawing system',
    capacity: 'Tonnage up to 200 Tons · Uniform pressure distribution',
    desc: 'Deep drawing and heavy presswork for stainless steel covers, base plates, and structural patch housings without material fatigue.',
    outputParts: 'Floor spring cement boxes (AFS-01), patch fitting outer covers (APF-01 to APF-08), floor mount bases'
  },
  {
    id: 'hydraulic-bending',
    name: 'Hydraulic Sheet & Tube Bending Machine',
    category: 'press',
    categoryLabel: 'Pressing & Forming',
    spec: 'Multi-radius hydraulic plate and tubular bender',
    capacity: 'Plate thickness up to 12mm · Tube bending up to Ø50mm',
    desc: 'Uniform, wrinkle-free bending of stainless steel plate profiles and architectural tubular sections with consistent radius geometry.',
    outputParts: 'Canopy wall brackets (ACF-01), bent glass clamps, custom tubular handle offsets'
  },
  {
    id: 'power-press',
    name: 'Mechanical Power Press',
    category: 'press',
    categoryLabel: 'Pressing & Forming',
    spec: 'High-speed mechanical stamping press',
    capacity: 'Capacity 30T to 100T · Continuous blanking',
    desc: 'High-precision stamping, blanking, punching, and forming of sheet metal internal mechanisms and reinforcement plates.',
    outputParts: 'Internal patch plates, lock strike plates, gasket backing washers, handle roses'
  },
  {
    id: 'buffing',
    name: 'Multi-Stage Mirror Buffing Line',
    category: 'finishing',
    categoryLabel: 'Grinding & Finishing',
    spec: 'Automated spindle buffing with diamond compounds',
    capacity: 'Surface roughness Ra < 0.2µm (Super Mirror Finish)',
    desc: 'Precision rotary buffing wheels creating flawless, optical-grade mirror polish on AISI 316 / 304 hardware with zero orange-peel effect.',
    outputParts: 'Mirror finish spider fittings, pull handles, patch covers, mortise plates'
  },
  {
    id: 'surface-batch-grinding',
    name: 'Surface Batch Grinder',
    category: 'finishing',
    categoryLabel: 'Grinding & Finishing',
    spec: 'Magnetic chuck surface grinding machine',
    capacity: 'Flatness within 0.02mm · Uniform satin hairline grain',
    desc: 'Precision surface levelling for flat fittings, creating consistent architectural satin grain direction across all production batches.',
    outputParts: 'Mortise handle backplates (AMH series), flat glass connectors, patch sides'
  },
  {
    id: 'round-pipe-grinding',
    name: 'Centreless Round Pipe & Tube Grinder',
    category: 'finishing',
    categoryLabel: 'Grinding & Finishing',
    spec: 'Planetary abrasive belt pipe polishing machine',
    capacity: 'Diameters Ø19mm to Ø65mm · Lengths up to 3000mm',
    desc: 'Seamless circumferential satin and glossy finishing on tubular door handles, shower tracks, and architectural balustrade railings.',
    outputParts: 'H-type & D-type pull handles (APH-01 to APH-18), shower sliding top tracks'
  },
  {
    id: 'manual-batch-grinding',
    name: 'Contour & Edge Profiling Grinder',
    category: 'finishing',
    categoryLabel: 'Grinding & Finishing',
    spec: 'Variable-speed abrasive belt deburring station',
    capacity: 'Micro-radiused edge deburring',
    desc: 'Manual contour profiling, chamfering, and radiused edge blending so every hardware piece is smooth, burr-free, and safe for glass contact.',
    outputParts: 'Spider arm chamfers, glass clamp bevels, mortise lever edges'
  },
  {
    id: 'tig-welding',
    name: 'Argon Shielded TIG Welding Station',
    category: 'fabrication',
    categoryLabel: 'Fabrication & Welding',
    spec: 'Inverter-based AC/DC High Frequency TIG welder',
    capacity: '100% penetration · Argon inert gas back purging',
    desc: 'Clean, high-integrity stainless steel welds with zero oxidation or carbide precipitation, preserving full AISI 316 corrosion resistance.',
    outputParts: 'Heavy-duty canopy brackets, welded fin plates, composite glass clamps'
  },
  {
    id: 'cutting',
    name: 'High-Speed Precision Band Saw & Cut-off Machine',
    category: 'fabrication',
    categoryLabel: 'Fabrication & Welding',
    spec: 'Automatic hydraulic horizontal band saw',
    capacity: 'Bar stock cutting up to Ø300mm · 90° and 45° mitre cuts',
    desc: 'Clean, square cutting of raw solid stainless steel billets, square bars, and hollow sections ready for CNC and VMC machining.',
    outputParts: 'Raw stock billets, handle tubes, track sections'
  },
  {
    id: 'threading',
    name: 'Precision Threading & Tapping Machine',
    category: 'fabrication',
    categoryLabel: 'Fabrication & Welding',
    spec: 'Pitch-controlled automatic tapping unit',
    capacity: 'Metric threads M6 to M30 · Class 6H fit',
    desc: 'Precision pitch-controlled internal and external threading for architectural tension rods, routel threads, and fixing bolts.',
    outputParts: 'Tension rods, M12 / M14 routel bolt threads, connector lock screws'
  },
  {
    id: 'drilling',
    name: 'Heavy-Duty Geared Radial Drill',
    category: 'fabrication',
    categoryLabel: 'Fabrication & Welding',
    spec: 'Multi-speed industrial radial drilling machine',
    capacity: 'Drilling capacity up to Ø40mm · Countersinking & reaming',
    desc: 'Accurate hole drilling, countersinking for architectural flush-mount bolts, and precision reaming for pivot pin alignment.',
    outputParts: 'Mounting brackets, base plates, glass hinge plates'
  }
];

export const FAQS = [
  {
    category: 'Company & Plant',
    q: 'Who is Alfa Hardware Industries and what is the HART brand?',
    a: 'Alfa Hardware Industries is an ISO 9001:2015 certified Indian manufacturer based in Shapar (Veraval), Rajkot, Gujarat. We engineer and produce premium architectural hardware under the registered trademark brand HART, specializing in corrosion-resistant AISI 316 and AISI 304 stainless steel fittings for point-fixed glass facades, frameless glass doors, shower cubicles, sliding systems, and floor springs.'
  },
  {
    category: 'Company & Plant',
    q: 'Where is Alfa Hardware Industries manufacturing plant located?',
    a: 'Our plant is located between Ribda-Kolithad Road, Daliya, Rajkot 360070, Gujarat, India. Our office is at Survey No. 257, Plot No. 1-A, Inside Captain Gate, Shapar-Veraval, Rajkot 360024. All engineering, machining, pressing, welding, grinding, and surface buffing are carried out 100% in-house under one roof.'
  },
  {
    category: 'Company & Plant',
    q: 'What in-house machinery and production infrastructure does Alfa Hardware Industries operate?',
    a: 'Our facility is equipped with 4-Axis Vertical Machining Centers (VMC), CNC turning lathes, heavy hydraulic deep-drawing presses up to 200 Tons, hydraulic sheet and tube bending machines, power presses, surface batch grinders, centreless round pipe grinders, contour deburring grinders, precision threading & tapping machinery, heavy radial drills, high-speed cutting units, argon shielded TIG welding stations, and multi-stage mirror buffing lines.'
  },
  {
    category: 'Hardware & Materials',
    q: 'What stainless steel grades are used for HART architectural hardware?',
    a: 'We manufacture primarily in AISI 316 (marine-grade stainless steel with molybdenum for superior resistance against coastal salt spray, urban pollution, and harsh weather) and AISI 304 grade stainless steel for interior and standard architectural installations. Every incoming raw material batch is verified on physical tensile and chemical spectrometer parameters.'
  },
  {
    category: 'Hardware & Materials',
    q: 'What finishes are available across the HART product range?',
    a: 'We offer four primary finishes: Satin (hairline brushed stainless steel grain), Glossy (optically clear mirror buffing with surface roughness Ra < 0.2µm), Combi (a combination of satin and mirror polish on distinct faces of the same fitting), and PVD Black Matte coating for contemporary minimalist architecture.'
  },
  {
    category: 'Quality & Testing',
    q: 'What certifications and endurance testing standards does HART hardware satisfy?',
    a: 'Alfa Hardware Industries is certified under ISO 9001:2015 for quality management across all manufacturing stages. Our movement hardware—including the AFS-01 hydraulic floor spring and ADC-01 overhead door closer—is endurance tested to 5,00,000 continuous operating cycles without oil leakage or loss of damping control.'
  },
  {
    category: 'Customization & OEM',
    q: 'Does Alfa Hardware Industries manufacture custom hardware, bespoke fittings, or OEM components?',
    a: 'Yes. With our in-house VMC/CNC tooling and engineering team, we develop custom architectural hardware, customized spider arms, bespoke glass-to-wall brackets, and OEM components tailored to CAD drawings and structural specifications provided by architects and facade consultants.'
  },
  {
    category: 'Search & Google Lens',
    q: 'Can I search for HART hardware and machines using Google Lens or visual search?',
    a: 'Yes. All 223 HART products across 10 categories are indexed with high-resolution imagery, official item codes (e.g. ASF-01, APF-08, AFS-01, AGC-03, ASH-01), and technical specifications. Every product photo is published with its item code, name and material in the file name, alt text and structured data, so Google Lens and Google Images can match a photo of a HART fitting to its product page here.'
  },
  {
    category: 'Orders & Enquiries',
    q: 'How can architects, contractors, and dealers get quotations or technical catalogues?',
    a: 'You can create an enquiry directly via our online enquiry basket on this site, email your bill of quantities (BOQ) to info@alfahardware.com, or contact our sales heads Mr. Haresh Patel (+91 98792 52904) or Mr. Bhavesh Patel (+91 99255 07880). PDF catalogues for our hardware ranges are also available for free instant download.'
  }
];

export const PROCESS = [
  { title: 'Material testing', text: 'AISI 316 / 304 stock from reliable vendors, tested on physical and chemical parameters.' },
  { title: 'Machining', text: 'VMC, CNC and lathe operations for accurate, repeatable components.' },
  { title: 'Forming & welding', text: 'Pressing, bending and TIG welding of plate and tube.' },
  { title: 'Grinding & finishing', text: 'Grinding and buffing to satin, glossy or combination finishes.' },
  { title: 'Inspection & dispatch', text: 'Checked against ISO 9001:2015 procedures and dispatched as committed.' }
];

export const MATERIAL_FILTERS = [
  { id: 'ss316', label: 'Stainless steel 316' },
  { id: 'ss304', label: 'Stainless steel 304' },
  { id: 'aluminium', label: 'Aluminium' },
  { id: 'other', label: 'Other / composite' }
];

export const FINISH_FILTERS = [
  { id: 'satin', label: 'Satin' },
  { id: 'glossy', label: 'Glossy' },
  { id: 'combi', label: 'Combi' },
  { id: 'black', label: 'Black' }
];

const ENTITIES = { '&ldquo;': '“', '&rdquo;': '”', '&amp;': '&', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
export const decode = (s = '') =>
  s
    .replace(/&[a-z#0-9]+;/gi, (m) => ENTITIES[m] ?? m)
    .replace(/,\s*-\s*/g, ' – ')
    .replace(/\s+-\s+(?=\d)/g, ' ')
    .replace(/\.$/, '');

export const asset = (path) => (path ? `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}` : '');

// Responsive WebP sources for the large photos: phones get the 640px file.
// Slider photos come from `npm run images`; banners are cropped from the category photos,
// and the hero versions are the same crops darkened behind the headline.
const BANNER_WIDTHS = { spider: 1920, mortise: 1920, pull: 1920, patch: 1280, canopy: 1280, sliding: 1280, connectors: 1280, showerhinges: 1280, shower: 640 };
const MID_VARIANT_HEROES = new Set(['spider', 'mortise', 'pull']);
export function photoSrcSet(src) {
  if (src === 'assets/images/factory.webp') {
    return `${asset('assets/images/factory-640.webp')} 640w, ${asset('assets/images/factory-1024.webp')} 1024w, ${asset(src)} 2048w`;
  }
  const banner = src.match(/^assets\/images\/(banner|hero)-(\w+)\.webp$/);
  if (banner) {
    const [, kind, key] = banner;
    const mid = kind === 'hero' && MID_VARIANT_HEROES.has(key) ? `${asset(src.replace('.webp', '-1280.webp'))} 1280w, ` : '';
    return `${asset(src.replace('.webp', '-640.webp'))} 640w, ${mid}${asset(src)} ${BANNER_WIDTHS[key]}w`;
  }
  if (!/^assets\/images\/slider\d+\.(?:jpg|webp)$/.test(src)) return undefined;
  const base = src.replace(/\.(?:jpg|webp)$/, '');
  return `${asset(base + '-640.webp')} 640w, ${asset(base + '.webp')} 972w`;
}

const slugify = (s = '') =>
  decode(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// URL-safe product id: "ASF-01" -> "asf-01", "Top Pivot Set" -> "top-pivot-set"
export const productSlug = (product) => slugify(product.code);

export const productPath = (product) => `/products/${product.categoryId}/${productSlug(product)}/`;

// Descriptive image file name for Google Images / Lens, e.g.
// "assets/products/hart-asf-01-four-way-fin-type-spider.jpg". The build (vite.config.js)
// publishes a copy of each product photo under this name.
export function productSeoImagePath(product) {
  const source = product.images?.fullLocal || product.images?.thumbnailLocal;
  if (!source) return '';
  const ext = (source.match(/\.[a-z0-9]+$/i)?.[0] || '.jpg').toLowerCase();
  const name = `hart-${productSlug(product)}-${slugify(product.title)}`.slice(0, 90).replace(/-+$/, '');
  return `assets/products/${name}${ext}`;
}

export function productImage(product, size = 'full') {
  const { images } = product;
  if (size === 'thumb') return asset(images.thumbnailLocal || images.fullLocal) || images.thumbnailOnline;
  return asset(productSeoImagePath(product)) || images.fullOnline;
}

// Card photo sources; ranges with new photography have a larger full-size file
export function productSrcSet(product) {
  return `${productImage(product, 'thumb')} 450w, ${productImage(product)} ${product.images.fullWidth || 800}w`;
}

// Descriptive alt text so search engines (Google Images / Lens) know what each photo shows
export function productAlt(product) {
  const material = product.specifications?.Material;
  return [`HART ${product.code} ${decode(product.title)}`, material, categoryName(product.categoryId)]
    .filter(Boolean)
    .join(' – ');
}

// One-paragraph, human-readable product description used for meta tags, schema and page copy
export function productDescription(product) {
  const meta = CATEGORY_META[product.categoryId];
  const specs = product.specifications || {};
  const extra = (product.subtitles || []).slice(1).map(decode).join(' ');
  return [
    `HART ${product.code} ${decode(product.title)}${extra ? ' ' + extra : ''} by Alfa Hardware Industries, Rajkot, India.`,
    specs.Material && `Material: ${specs.Material}.`,
    specs.Finish && `Finish: ${specs.Finish}.`,
    specs.Color && `Color: ${specs.Color}.`,
    specs.Tested && `Tested: ${specs.Tested}.`,
    meta && `Part of the ${meta.short} range, used for ${meta.uses.charAt(0).toLowerCase() + meta.uses.slice(1)}`
  ]
    .filter(Boolean)
    .join(' ');
}

export function onImageError(product) {
  return (e) => {
    const fallback = product.images.fullOnline;
    if (fallback && e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
  };
}

export function materialGroup(product) {
  const m = (product.specifications?.Material || '').toLowerCase();
  if (m.includes('316')) return 'ss316';
  if (/^stainless steel 304 grade$/.test(m)) return 'ss304';
  if (m.startsWith('aluminium')) return 'aluminium';
  return 'other';
}

export function hasFinish(product, finishId) {
  return (product.specifications?.Finish || product.specifications?.Color || '').toLowerCase().includes(finishId);
}

export function shortMaterial(product) {
  const m = product.specifications?.Material || '';
  return m.replace(/stainless steel/i, 'SS').replace(/\s*grade/i, '');
}

export const categoryName = (id) => CATEGORY_META[id]?.short || AlfaHardwareAPI.getCategory(id)?.name || id;

// Position of a range in RANGE_ORDER; ranges not listed go last
const rangeRank = (id) => (RANGE_ORDER.indexOf(id) + 1) || 99;

export function getCategories() {
  return AlfaHardwareAPI.getCategories()
    .map((c) => ({
      ...c,
      shortName: CATEGORY_META[c.id]?.short || c.name,
      description: CATEGORY_META[c.id]?.description || '',
      cover: c.products[0]
    }))
    .sort((a, b) => rangeRank(a.id) - rangeRank(b.id));
}

// Products follow the range order; within a range they keep catalogue order
export function getProducts() {
  return [...AlfaHardwareAPI.getAllProducts()].sort((a, b) => rangeRank(a.categoryId) - rangeRank(b.categoryId));
}

// Accepts an item code ("ASF-01", "Top Pivot Set") or its URL slug ("top-pivot-set")
export function getProduct(code) {
  if (!code) return null;
  return AlfaHardwareAPI.getProductByCode(code) ||
    AlfaHardwareAPI.getAllProducts().find((p) => productSlug(p) === slugify(code)) ||
    null;
}

export function searchProducts(query) {
  return AlfaHardwareAPI.searchProducts(query);
}

export const BROCHURE = { pdfLocalPath: 'assets/pdf/hart-complete-brochure.pdf', detail: 'PDF, 39 pages, 2 MB' };

// One PDF per range
export const getCatalogues = () => AlfaHardwareAPI.getDownloads();

export const TOTAL_PRODUCTS = AlfaHardwareAPI.getAllProducts().length;
export const TOTAL_CATEGORIES = AlfaHardwareAPI.getCategories().length;
