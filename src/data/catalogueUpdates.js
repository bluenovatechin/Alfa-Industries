// Changes from the newer HART catalogues, applied on top of the original dataset
// (alfa_hardware_data.js stays untouched). alfaData.js runs this once, so the browser
// and the build-time SEO pages always see the same products.

const PLATE_NOTE = '(Also available in plate type mortise)';
const LEVER_CATALOGUE = 'assets/pdf/hart-lever-catalogue.pdf';

// HART lever catalogue, pages 6-9: item codes AMH-41 to AMH-70
const NEW_LEVERS = {
  41: '10x20mm pipe',
  42: 'solid',
  43: 'solid casted',
  44: 'solid casted',
  45: 'solid casted',
  46: 'solid casted',
  47: 'solid casted with solid escutcheon',
  48: 'solid casted',
  49: 'solid casted',
  50: 'solid casted',
  51: 'solid casted',
  52: 'with solid brass leg and dotted sleeve',
  53: 'solid',
  54: 'solid casted',
  55: 'solid casted',
  56: 'solid casted',
  57: 'solid casted',
  58: 'half round pipe',
  59: 'elliptical pipe',
  60: 'solid casted',
  61: '20mm square pipe',
  62: 'twisted pipe',
  63: '19mm & 22mm round pipe',
  64: '12x28mm pipe',
  65: 'solid casted',
  66: 'solid casted with solid escutcheon',
  67: 'solid casted',
  68: 'knurling solid',
  69: '60mm round solid',
  70: 'solid'
};

// Wording corrected against the catalogues
const TITLES = {
  'ASF-09': 'One way fin type spider right side 45°',
  'ASF-10': 'One way fin type spider left side 45°',
  'AMH-15': 'Mortise handle solid casted',
  'AMH-29': 'Mortise handle solid casted',
  'AKH-02': 'Square key hole',
  'AML-01': 'Mortise lock body with strike plate for wood door applied with mortise & cylinder',
  'AML-02': 'Mortise dead lock with strike plate for wood door applied with cylinder',
  'AML-03': 'Mortise baby latch with strike plate for wood door applied with cylinder',
  'ASDH-04': 'Glass sliding round door handle',
  'ASDH-05': 'Glass sliding round door handle',
  'AGSF-T-3': 'Top track for only door',
  'AFS-01': 'Floor Spring, - Glass door weight capacity - 80 kg.',
  'AGC-16': 'Glass to glass connector 180° - 3mm sheet metal'
};

// Second line of the description
const NOTES = { 'APH-14': '⍁20mm / ⍁25mm pipe' };

// AML-01 close-ups and captions, HART lever catalogue page 11
const LOCK_DETAILS = [
  { file: 'body', label: 'Closed body' },
  { file: 'plate', label: 'Stainless steel plate avoids rusting' },
  { file: 'latch', label: 'Brass part for durability (latch)' },
  { file: 'bolt', label: 'Brass part for durability (bolt)' }
];

// Sharper photos cut from the lever catalogue; these replace the earlier 450px photos
const isCataloguePhoto = (code) => /^(AKH-0[12]|AML-\d+|AMC-\d+)$/.test(code);

// Ranges with new photography: assets/<range>/photo-<code>.jpg and photo-<code>-450.jpg
const hasNewPhoto = (code) => /^(ASF-\d+|APH-\d+|AMH-\d+(-P)?|AKH-03)$/.test(code);

function photos(product, width) {
  const base = `assets/${product.categoryId}/photo-${product.code.toLowerCase()}`;
  return { thumbnailLocal: `${base}-450.jpg`, fullLocal: `${base}.jpg`, fullWidth: width };
}

function newProduct(code, title, note) {
  const product = {
    id: `mortise-handles-${code.toLowerCase()}`,
    categoryId: 'mortise-handles',
    categoryName: 'Mortise Handles',
    code,
    title,
    subtitles: note ? [title, note] : [title],
    specifications: { Finish: 'Satin / Glossy', Material: 'Stainless steel 304 grade' },
    images: {}
  };
  product.images = photos(product, 900);
  return product;
}

// Shower Hinges range (ASH-01 to ASH-07), added from new data/Shower Hinges
const SHOWER_HINGES = [
  { code: 'ASH-01', title: 'Wall to glass shower hinge 90° (concealed backplate)', finish: 'Satin', num: '01', thumb: '001' },
  { code: 'ASH-02', title: 'Wall to glass shower hinge 90° (full base plate)', finish: 'Satin', num: '02', thumb: '002' },
  { code: 'ASH-03', title: 'Wall to glass shower hinge 90° (cover plate)', finish: 'Satin / Glossy', num: '03', thumb: '003' },
  { code: 'ASH-04', title: 'Glass to glass shower hinge 90° (gold finish)', finish: 'Brushed gold', num: '04', thumb: '004' },
  { code: 'ASH-05', title: 'Glass to glass shower hinge 135°', finish: 'Glossy', num: '05', thumb: '005' },
  { code: 'ASH-06', title: 'Glass to glass shower hinge 180°', finish: 'Glossy', num: '06', thumb: '006' },
  { code: 'ASH-07', title: 'Glass to glass shower hinge 90°', finish: 'Glossy', num: '07', thumb: '007' }
].map(({ code, title, finish, num, thumb }) => ({
  id: `shower-hinges-${code.toLowerCase()}`,
  categoryId: 'shower-hinges',
  categoryName: 'Shower Hinges',
  code,
  title,
  subtitles: [title],
  specifications: { Finish: finish, Material: 'Stainless steel 304 grade' },
  images: {
    thumbnailLocal: `assets/shower-hinges/ash-${thumb}.jpg`,
    fullLocal: `assets/shower-hinges/ash-${num}.jpg`,
    fullWidth: 800
  }
}));

export function applyCatalogueUpdates(data) {
  if (data.catalogueUpdatesApplied) return;

  for (const p of data.products) {
    if (TITLES[p.code]) {
      p.subtitles = [TITLES[p.code], ...(p.subtitles || []).slice(1)];
      p.title = TITLES[p.code];
    }
    if (NOTES[p.code]) p.subtitles = [p.subtitles[0], NOTES[p.code]];
    if (isCataloguePhoto(p.code)) p.images = { ...p.images, ...photos(p, 900) };
    if (p.code === 'AML-01') {
      p.features = LOCK_DETAILS.map((d) => d.label);
      p.images.details = LOCK_DETAILS.map((d) => ({
        label: d.label,
        fullLocal: `assets/mortise-handles/photo-aml-01-${d.file}.jpg`,
        thumbnailLocal: `assets/mortise-handles/photo-aml-01-${d.file}-450.jpg`
      }));
    }
    if (p.code === 'ADC-01') {
      // The brochure lists Silver / Golden / Brown / Black as the colour, not the finish
      const { Finish, ...rest } = p.specifications;
      p.specifications = { ...rest, Color: Finish };
    }
    if (hasNewPhoto(p.code)) {
      // Earlier spider and mortise images include the dimensions, so they stay as the design
      // drawing. The earlier pull handle (APH) images are plain photos and are simply replaced.
      const drawing = p.code.startsWith('APH') ? {} : { drawingLocal: p.images.fullLocal };
      p.images = { ...p.images, ...drawing, ...photos(p, 1200) };
    }
    if (p.specifications?.Tested) p.specifications.Tested = '5,00,000 cycles';
  }

  const insertAfter = (code, items) => {
    const at = data.products.findIndex((p) => p.code === code);
    data.products.splice(at + 1, 0, ...items);
  };
  insertAfter('AMH-40', Object.entries(NEW_LEVERS).map(([n, detail]) => newProduct(`AMH-${n}`, `Mortise handle ${detail}`, PLATE_NOTE)));
  insertAfter('AKH-02', [newProduct('AKH-03', 'Oval key hole')]);

  if (!data.categories.some((c) => c.id === 'shower-hinges')) {
    data.categories.push({
      id: 'shower-hinges',
      fileName: 'shower-hinges.html',
      name: 'Shower Hinges',
      url: '',
      catalogPdfLocal: '',
      catalogPdfOnline: '',
      productCount: SHOWER_HINGES.length,
      products: []
    });
    data.products.push(...SHOWER_HINGES);
  }

  for (const c of data.categories) {
    c.products = data.products.filter((p) => p.categoryId === c.id);
    c.productCount = c.products.length;
  }

  // The lever catalogue covers the whole mortise range; the older PDF stops at AMH-40
  const mortise = data.categories.find((c) => c.id === 'mortise-handles');
  mortise.catalogPdfLocal = LEVER_CATALOGUE;
  mortise.dimensionsPdf = { label: 'Dimensions, AMH-01 to 40 (PDF)', pdfLocalPath: 'assets/pdf/motise-handles.pdf' };
  const downloads = data.pages['download.html'].sections[0].catalogues;
  const old = downloads.find((d) => /motise-handles\.pdf$/.test(d.pdfLocalPath));
  if (old) old.pdfLocalPath = LEVER_CATALOGUE;

  data.catalogueUpdatesApplied = true;
}
