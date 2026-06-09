export type Product = {
  slug: string
  category: string
  nameEn: string
  nameSi: string
  price: number | null
  descEn: string
  descSi: string
  isFlagship?: boolean
}

export type Category = {
  slug: string
  nameEn: string
  nameSi: string
  icon: string
}

export const CATEGORIES: Category[] = [
  { slug: 'liquid-machine',  nameEn: 'Liquid Machine',      nameSi: 'ද්‍රව යන්ත්‍ර',              icon: '💧' },
  { slug: 'dehydrators',     nameEn: 'Dehydrate Machines',  nameSi: 'විජලනය යන්ත්‍ර',           icon: '🌡️' },
  { slug: 'grinding-mills',  nameEn: 'Grinding Mills',      nameSi: 'ඇඹරීම් යන්ත්‍ර',          icon: '⚙️' },
  { slug: 'band-sealers',    nameEn: 'Band Sealers',        nameSi: 'බෑන්ඩ් සීල් යන්ත්‍ර',     icon: '🔒' },
  { slug: 'vacuum-sealers',  nameEn: 'Vacuum Sealers',      nameSi: 'රික්ත සීල් යන්ත්‍ර',      icon: '🌀' },
  { slug: 'rice-mills',      nameEn: 'Rice Mills',          nameSi: 'සහල් කෝල් යන්ත්‍ර',       icon: '🌾' },
  { slug: 'slicers',         nameEn: 'Slicer Machines',     nameSi: 'පෙති කොටන යන්ත්‍ර',       icon: '🔪' },
  { slug: 'chuff-cutters',   nameEn: 'Chuff Cutters',       nameSi: 'කොළ කොටන යන්ත්‍ර',        icon: '🌿' },
  { slug: 'wood-chippers',   nameEn: 'Wood Chippers',       nameSi: 'ලී කොටන යන්ත්‍ར',         icon: '🌲' },
  { slug: 'feed-pellet',     nameEn: 'Feed Pellet Machines',nameSi: 'ගොරෝසු ඇට යන්ත්‍ර',      icon: '🐄' },
  { slug: 'budget-packs',    nameEn: 'Budget Packs',        nameSi: 'ලාභදායී පැකේජ',            icon: '📦' },
]

export const PRODUCTS: Product[] = [
  // ── Liquid / Filling & Packing ──
  {
    slug: 'automatic-liquid-filling-packing-machine',
    category: 'liquid-machine',
    nameEn: 'Automatic Liquid Filling & Packing Machine',
    nameSi: 'ස්වයංක්‍රීය ද්‍රව පිරවීම සහ ඇසුරුම් කිරීමේ යන්ත්‍රය',
    price: 460000,
    descEn: 'Food-grade stainless steel. Fills 10ml–1000ml. Speed 10–25 packs/min. Includes date coder and color mark sensor.',
    descSi: 'අයිස් පොප්, ජූස්, පොල්තෙල්, සිරි වර්ග අතුළ ඔබේ නිෂ්පාදනය ස්වයංක්‍රීයව ඇසුරුම් කරන යන්ත්‍රය',
    isFlagship: true,
  },
  {
    slug: 'y-200s-liquid-packing-machine',
    category: 'liquid-machine',
    nameEn: 'Y-200S 18cm Electric Liquid Packing Machine Three Side',
    nameSi: 'Y-200S ත්‍රිකෝණ ද්‍රව ඇසුරුම් යන්ත්‍රය',
    price: 435000,
    descEn: '18cm three-side sealing electric liquid packing machine.',
    descSi: 'ත්‍රිකෝණ ඇසුරුමෙන් ද්‍රව ඇසුරුම් කරන යන්ත්‍රය.',
  },
  // ── Dehydrators ──
  { slug: '8-tray-dryer',   category: 'dehydrators', nameEn: '8-Tray Fruit and Vegetable Dryer',    nameSi: 'ට්‍රේ 8ක් ඇති ආහාර සූකාරය',   price: 89500,  descEn: '8 tray food dehydrator.',      descSi: 'ට්‍රේ 8ක් ඇති ආහාර සූකාරය.' },
  { slug: '10f-tray-dryer',  category: 'dehydrators', nameEn: '10F-Trays Fruit and Vegetable Dryer', nameSi: 'ට්‍රේ 10ක් ඇති ආහාර සූකාරය',  price: 95000,  descEn: '10 tray food dehydrator.',     descSi: 'ට්‍රේ 10ක් ඇති ආහාර සූකාරය.' },
  { slug: '16a-tray-dryer',  category: 'dehydrators', nameEn: '16A-Trays Fruit and Vegetable Dryer', nameSi: 'ට්‍රේ 16ක් ඇති ආහාර සූකාරය',  price: 195000, descEn: '16 tray food dehydrator.',     descSi: 'ට්‍රේ 16ක් ඇති ආහාර සූකාරය.' },
  { slug: '18b-tray-dryer',  category: 'dehydrators', nameEn: '18B-Trays Food and Vegetable Dryer',  nameSi: 'ට්‍රේ 18ක් ඇති ආහාර සූකාරය',  price: 125000, descEn: '18 tray food dehydrator.',     descSi: 'ට්‍රේ 18ක් ඇති ආහාර සූකාරය.' },
  { slug: '20j-tray-dryer',  category: 'dehydrators', nameEn: '20J-Tray Fruit and Vegetable Dryer Manual', nameSi: 'ට්‍රේ 20ක් ඇති ශ්‍රිත සූකාරය', price: 225000, descEn: '20 tray manual food dehydrator.', descSi: 'ශ්‍රිත ආහාර සූකාරය.' },
  { slug: '24-tray-dryer',   category: 'dehydrators', nameEn: '24-Trays Fruit and Vegetable Dryer',  nameSi: 'ට්‍රේ 24ක් ඇති ආහාර සූකාරය',  price: 245000, descEn: '24 tray food dehydrator.',     descSi: 'ට්‍රේ 24ක් ඇති ආහාර සූකාරය.' },
  { slug: '24j-tray-dryer',  category: 'dehydrators', nameEn: '24J-Trays Food and Vegetable Dryer',  nameSi: 'ට්‍රේ 24J ආහාර සූකාරය',       price: 245000, descEn: '24J tray food dehydrator.',    descSi: 'ට්‍රේ 24J ආහාර සූකාරය.' },
  { slug: '32-tray-dryer',   category: 'dehydrators', nameEn: '32-Tray Fruit and Vegetable Dryer',   nameSi: 'ට්‍රේ 32ක් ඇති ආහාර සූකාරය',  price: 445000, descEn: '32 tray food dehydrator.',     descSi: 'ට්‍රේ 32ක් ඇති ආහාර සූකාරය.' },
  { slug: '32j-tray-dryer',  category: 'dehydrators', nameEn: '32J-Trays Food and Vegetable Dryer',  nameSi: 'ට්‍රේ 32J ආහාර සූකාරය',       price: 445000, descEn: '32J tray food dehydrator.',    descSi: 'ට්‍රේ 32J ආහාර සූකාරය.' },
  { slug: '40-tray-dryer',   category: 'dehydrators', nameEn: '40-Trays Fruit and Vegetable Dryer',  nameSi: 'ට්‍රේ 40ක් ඇති ආහාර සූකාරය',  price: 445000, descEn: '40 tray food dehydrator.',     descSi: 'ට්‍රේ 40ක් ඇති ආහාර සූකාරය.' },
  { slug: '48-tray-dryer',   category: 'dehydrators', nameEn: '48-Trays Food and Vegetable Dryer',   nameSi: 'ට්‍රේ 48ක් ඇති ආහාර සූකාරය',  price: 495000, descEn: '48 tray food dehydrator.',     descSi: 'ට්‍රේ 48ක් ඇති ආහාර සූකාරය.' },
  { slug: '80-tray-dryer',   category: 'dehydrators', nameEn: '80-Trays Fruit and Vegetable Dryer',  nameSi: 'ට්‍රේ 80ක් ඇති ආහාර සූකාරය',  price: 795000, descEn: '80 tray food dehydrator.',     descSi: 'ට්‍රේ 80ක් ඇති ආහාර සූකාරය.' },
  { slug: '96-tray-dryer',   category: 'dehydrators', nameEn: '96-Trays Food and Vegetable Dryer',   nameSi: 'ට්‍රේ 96ක් ඇති ආහාර සූකාරය',  price: 895000, descEn: '96 tray food dehydrator.',     descSi: 'ට්‍රේ 96ක් ඇති ආහාර සූකාරය.' },
  // ── Grinding Mills ──
  { slug: '9fc-grinding-mill',        category: 'grinding-mills', nameEn: '9FC Grinding Mill',                         nameSi: '9FC ඇඹරීම් යන්ත්‍රය',            price: null, descEn: 'Heavy-duty grinding mill.',   descSi: 'ශක්තිමත් ඇඹරීම් යන්ත්‍රය.' },
  { slug: 'ss-grinding-mill',         category: 'grinding-mills', nameEn: 'Fully SS Grinding Mill',                    nameSi: 'සම්පූර්ණ SS ඇඹරීම් යන්ත්‍රය',    price: null, descEn: 'Full stainless steel mill.',   descSi: 'සම්පූර්ණ ස්ටීල් ඇඹරීම් යන්ත්‍රය.' },
  { slug: 'ultrafine-mill',           category: 'grinding-mills', nameEn: 'Ultrafine Grinding Mill',                   nameSi: 'අති සූක්ෂ්ම ඇඹරීම් යන්ත්‍රය',    price: null, descEn: 'Ultrafine powder grinding.',   descSi: 'අති සූක්ෂ්ම කුඩු ඇඹරීම.' },
  { slug: '24k-disk-mill',            category: 'grinding-mills', nameEn: '24K Disk Grinding Mill',                    nameSi: '24K ඩිස්ක් ඇඹරීම් යන්ත්‍රය',     price: null, descEn: 'Disk type grinding mill.',     descSi: 'ඩිස්ක් ඇඹරීම් යන්ත්‍රය.' },
  { slug: 'km20-grinder-half-ss',     category: 'grinding-mills', nameEn: 'KM20 Multi Spice Grinder SS Half Body',     nameSi: 'KM20 බහු-කුළු ඇඹරීම් (අර්ධ SS)', price: null, descEn: 'Multi-spice grinder, SS half body.', descSi: 'KM20 ඇඹරීම් යන්ත්‍රය.' },
  { slug: 'km20-grinder-full-ss',     category: 'grinding-mills', nameEn: 'KM20 Multi Spice Grinder SS Full Body',     nameSi: 'KM20 බහු-කුළු ඇඹරීම් (සම්පූර්ණ SS)', price: null, descEn: 'Multi-spice grinder, full SS body.', descSi: 'KM20 සම්පූර්ණ SS ඇඹරීම් යන්ත්‍රය.' },
  { slug: 'km20-grinder-cyclone-1ph', category: 'grinding-mills', nameEn: 'KM20 Grinder with Cyclone Single Phase',    nameSi: 'KM20 Cyclone ඇඹරීම් (1 Phase)',    price: null, descEn: 'KM20 with cyclone, single phase.', descSi: 'KM20 Cyclone ඇඹරීම් (1 Phase).' },
  // ── Band Sealers ──
  { slug: 'fr-545-band-sealer',  category: 'band-sealers', nameEn: 'FR-545 Band Sealer',  nameSi: 'FR-545 බෑන්ඩ් සීල්',  price: null, descEn: 'Continuous band sealer.',  descSi: 'FR-545 බෑන්ඩ් සීල් යන්ත්‍රය.' },
  { slug: 'fr-770-band-sealer',  category: 'band-sealers', nameEn: 'FR-770 Band Sealer',  nameSi: 'FR-770 බෑන්ඩ් සීල්',  price: null, descEn: 'Continuous band sealer.',  descSi: 'FR-770 බෑන්ඩ් සීල් යන්ත්‍රය.' },
  { slug: 'dbf-1000-sealer',     category: 'band-sealers', nameEn: 'DBF-1000 Sealer',     nameSi: 'DBF-1000 සීල්',        price: null, descEn: 'Heavy-duty band sealer.',  descSi: 'DBF-1000 සීල් යන්ත්‍රය.' },
  // ── Vacuum Sealers ──
  { slug: 'dz400-2d',  category: 'vacuum-sealers', nameEn: 'DZ400-2D Vacuum Sealer',  nameSi: 'DZ400-2D රික්ත සීල්',  price: null, descEn: 'Double-chamber vacuum sealer.', descSi: 'DZ400-2D රික්ත සීල් යන්ත්‍රය.' },
  { slug: 'dz500-2d',  category: 'vacuum-sealers', nameEn: 'DZ500-2D Vacuum Sealer',  nameSi: 'DZ500-2D රික්ත සීල්',  price: null, descEn: 'Double-chamber vacuum sealer.', descSi: 'DZ500-2D රික්ත සීල් යන්ත්‍රය.' },
  { slug: 'sy260t',    category: 'vacuum-sealers', nameEn: 'SY260T Vacuum Sealer',    nameSi: 'SY260T රික්ත සීල්',    price: null, descEn: 'Tabletop vacuum sealer.',       descSi: 'SY260T රික්ත සීල් යන්ත්‍රය.' },
  { slug: 'sy500t',    category: 'vacuum-sealers', nameEn: 'SY500T Vacuum Sealer',    nameSi: 'SY500T රික්ත සීල්',    price: null, descEn: 'Large vacuum sealer.',          descSi: 'SY500T රික්ත සීල් යන්ත්‍රය.' },
  // ── Rice Mills ──
  { slug: 'lokka-rice-mill',   category: 'rice-mills', nameEn: 'Lokka Rice Mill',   nameSi: 'ලොක්කා සහල් කෝල්',  price: null, descEn: 'Lokka brand rice mill.',   descSi: 'ලොක්කා සහල් කෝල් යන්ත්‍රය.' },
  { slug: 'saviya-rice-mill',  category: 'rice-mills', nameEn: 'Saviya Rice Mill',  nameSi: 'සවිය සහල් කෝල්',    price: null, descEn: 'Saviya brand rice mill.',  descSi: 'සවිය සහල් කෝල් යන්ත්‍රය.' },
  { slug: 'ransahal-rice-mill',category: 'rice-mills', nameEn: 'Ransahal Rice Mill',nameSi: 'රන්සහල් සහල් කෝල්', price: null, descEn: 'Ransahal brand rice mill.',descSi: 'රන්සහල් සහල් කෝල් යන්ත්‍රය.' },
  // ── Slicers ──
  { slug: 'hd-300-slicer', category: 'slicers', nameEn: 'HD-300 Slicer', nameSi: 'HD-300 පෙති කොටන', price: null, descEn: 'Food slicer machine.', descSi: 'HD-300 ආහාර පෙති කොටන යන්ත්‍රය.' },
  { slug: 'hd-400-slicer', category: 'slicers', nameEn: 'HD-400 Slicer', nameSi: 'HD-400 පෙති කොටන', price: null, descEn: 'Food slicer machine.', descSi: 'HD-400 ආහාර පෙති කොටන යන්ත්‍රය.' },
  { slug: 'hd-500-slicer', category: 'slicers', nameEn: 'HD-500 Slicer', nameSi: 'HD-500 පෙති කොටන', price: null, descEn: 'Food slicer machine.', descSi: 'HD-500 ආහාර පෙති කොටන යන්ත්‍රය.' },
  // ── Chuff Cutters ──
  { slug: 'bbz-15-chuff',  category: 'chuff-cutters', nameEn: 'BBZ 1.5 Chuff Cutter',  nameSi: 'BBZ 1.5 කොළ කොටන', price: null, descEn: 'Chuff cutter machine.', descSi: 'BBZ 1.5 කොළ කොටන යන්ත්‍රය.' },
  { slug: '9z-15-chuff',   category: 'chuff-cutters', nameEn: '9Z 1.5 Chuff Cutter',   nameSi: '9Z 1.5 කොළ කොටන',  price: null, descEn: 'Chuff cutter machine.', descSi: '9Z 1.5 කොළ කොටන යන්ත්‍රය.' },
  { slug: 'bb-cvt-chuff',  category: 'chuff-cutters', nameEn: 'BB-CVT Chuff Cutter',   nameSi: 'BB-CVT කොළ කොටන',  price: null, descEn: 'Chuff cutter machine.', descSi: 'BB-CVT කොළ කොටන යන්ත්‍රය.' },
  { slug: '9zt-60-chuff',  category: 'chuff-cutters', nameEn: '9ZT-6.0 Chuff Cutter',  nameSi: '9ZT-6.0 කොළ කොටන',price: null, descEn: 'Chuff cutter machine.', descSi: '9ZT-6.0 කොළ කොටන යන්ත්‍රය.' },
]

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter(p => p.category === category)
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug)
}

export function formatPrice(price: number | null): string {
  if (price === null) return 'Contact for Price'
  return `LKR ${price.toLocaleString('en-LK')}`
}
