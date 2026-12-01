export type ColorwayId =
  | 'midnight-black'
  | 'charcoal-bone'
  | 'forest-emerald'
  | 'burgundy-crimson';

export type SizeCode = 'M' | 'L' | 'XL' | 'XXL';
export type ItemSizeLabel = SizeCode | 'All Size';

export type CatalogCategory =
  | 'semua'
  | 'varsity'
  | 'atasan'
  | 'bawahan'
  | 'aksesoris';

export interface ProductDetailSpecs {
  material: string;
  weight: string;
  features: string[];
  care: string;
  packageIncludes: string;
}

export interface ProductVariant {
  id: string;
  category: Exclude<CatalogCategory, 'semua'>;
  colorwayId?: ColorwayId;
  colorwayLabel: string;
  name: string;
  subtitle: string;
  categoryLabel: string;
  price: number;
  originalPrice: number;
  image: string;
  alt: string;
  availableSizes: ItemSizeLabel[];
  isBundle?: boolean;
  details: ProductDetailSpecs;
}

export interface GalleryScene {
  id: string;
  tabLabel: string;
  headline: string;
  caption: string;
  image: string;
  alt: string;
}

export interface SizeSpec {
  size: SizeCode;
  chestWidthCm: number;
  bodyLengthCm: number;
  sleeveLengthCm: number;
  heightRange: string;
  weightRange: string;
  stock: number;
}

export interface StoryboardBeat {
  id: string;
  timeframe: string;
  title: string;
  onScreenText: string;
  voiceOver: string;
  image: string;
  alt: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  profile: string;
  variantBought: string;
  quote: string;
}

export const IMAGES = {
  heroStreet: '/src/assets/images/hero_midnight_varsity_1796105245510.jpg',
  detailFleece: '/src/assets/images/detail_fleece_snap_1796105245792.jpg',
  fitUnisex: '/src/assets/images/fit_unisex_fullbody_1796105246674.jpg',
  charcoalBone: '/src/assets/images/product_charcoal_bone_1796105246742.jpg',
  packagingBox: '/src/assets/images/packaging_box_stickers_1796105247997.jpg',
  emeraldVarsity: '/src/assets/images/product_emerald_varsity_1796105561380.jpg',
  crimsonVarsity: '/src/assets/images/product_crimson_varsity_1796105563044.jpg',
  boxyHoodie: '/src/assets/images/product_boxy_hoodie_1796105562449.jpg',
  cargoPants: '/src/assets/images/product_cargo_pants_1796105563642.jpg',
  varsityCap: '/src/assets/images/product_varsity_cap_1796105563668.jpg',
} as const;

export const PROMO_PRICE = 179000;
export const NORMAL_PRICE = 249000;

export const STORE_PHONE_RAW = '087783838425';
export const STORE_PHONE_DISPLAY = '0877-8383-8425';
export const STORE_WHATSAPP_URL = 'https://wa.me/6287783838425';

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export const GALLERY_SCENES: GalleryScene[] = [
  {
    id: 'street-hook',
    tabLabel: '01. Tampilan Utama',
    headline: 'Tebal, Unisex, Anti-Angin',
    caption: 'Potongan relaxed-fit harian yang langsung bikin outfit rapi tanpa ribet.',
    image: IMAGES.heroStreet,
    alt: 'Model Gen Z berjalan santai memakai jaket Midnight Varsity hitam dengan lengan faux leather di jalanan sore hari',
  },
  {
    id: 'detail-material',
    tabLabel: '02. Detail 330gsm',
    headline: 'Fleece Cotton 330gsm & Kancing Snap',
    caption: 'Tekstur fleece padat tidak mudah berbulu dengan kancing snap metalik dan kerah rib elastis.',
    image: IMAGES.detailFleece,
    alt: 'Foto makro detail tekstur bahan Fleece Cotton 330gsm, kancing snap metalik, kerah rib bergaris, dan jahitan lengan faux leather',
  },
  {
    id: 'unisex-fit',
    tabLabel: '03. Fit Unisex',
    headline: 'Siluet Unisex untuk Pria & Wanita',
    caption: 'Cocok dipadukan dengan wide-leg denim, cargo, maupun celana santai seharian.',
    image: IMAGES.fitUnisex,
    alt: 'Dua anak muda pria dan wanita memakai jaket Midnight Varsity unisex berwarna hitam dengan potongan oversized',
  },
  {
    id: 'box-bonus',
    tabLabel: '04. Box & Stiker',
    headline: 'Gratis Sticker Pack & Box Eksklusif',
    caption: 'Setiap pembelian langsung dikemas aman dalam hardbox Varsity Club beserta stiker vinil.',
    image: IMAGES.packagingBox,
    alt: 'Jaket Midnight Varsity terlipat rapi di samping box eksklusif hitam matte dan sticker pack vinil',
  },
];

export const COLORWAYS: Record<
  ColorwayId,
  {
    id: ColorwayId;
    label: string;
    swatchHex: string;
    sleeveHex: string;
    price: number;
    originalPrice: number;
    description: string;
    image: string;
  }
> = {
  'midnight-black': {
    id: 'midnight-black',
    label: 'Midnight Black',
    swatchHex: '#121318',
    sleeveHex: '#1F2026',
    price: 179000,
    originalPrice: 249000,
    description: 'Fleece hitam pekat + lengan faux leather hitam matte',
    image: IMAGES.heroStreet,
  },
  'charcoal-bone': {
    id: 'charcoal-bone',
    label: 'Charcoal Bone',
    swatchHex: '#2A2C34',
    sleeveHex: '#E5E2D9',
    price: 179000,
    originalPrice: 249000,
    description: 'Fleece abu charcoal gelap + lengan faux leather krem gading',
    image: IMAGES.charcoalBone,
  },
  'forest-emerald': {
    id: 'forest-emerald',
    label: 'Forest Emerald',
    swatchHex: '#133C2E',
    sleeveHex: '#EBE6D8',
    price: 189000,
    originalPrice: 259000,
    description: 'Fleece hijau emerald tua + lengan faux leather krem gading',
    image: IMAGES.emeraldVarsity,
  },
  'burgundy-crimson': {
    id: 'burgundy-crimson',
    label: 'Burgundy Crimson',
    swatchHex: '#5A1A22',
    sleeveHex: '#1A1B20',
    price: 189000,
    originalPrice: 259000,
    description: 'Fleece merah marun gelap + lengan faux leather hitam matte',
    image: IMAGES.crimsonVarsity,
  },
};

export const CATEGORY_TABS: { id: CatalogCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Barang' },
  { id: 'varsity', label: 'Jaket Varsity' },
  { id: 'atasan', label: 'Hoodie & Atasan' },
  { id: 'bawahan', label: 'Celana Cargo' },
  { id: 'aksesoris', label: 'Aksesoris & Paket' },
];

export const SIZE_SPECS: SizeSpec[] = [
  {
    size: 'M',
    chestWidthCm: 56,
    bodyLengthCm: 66,
    sleeveLengthCm: 61,
    heightRange: '155–166 cm',
    weightRange: '45–58 kg',
    stock: 14,
  },
  {
    size: 'L',
    chestWidthCm: 59,
    bodyLengthCm: 69,
    sleeveLengthCm: 63,
    heightRange: '165–175 cm',
    weightRange: '58–70 kg',
    stock: 19,
  },
  {
    size: 'XL',
    chestWidthCm: 62,
    bodyLengthCm: 72,
    sleeveLengthCm: 65,
    heightRange: '173–182 cm',
    weightRange: '70–84 kg',
    stock: 11,
  },
  {
    size: 'XXL',
    chestWidthCm: 65,
    bodyLengthCm: 74,
    sleeveLengthCm: 66,
    heightRange: '178–190 cm',
    weightRange: '82–98 kg',
    stock: 6,
  },
];

export const CATALOG_PRODUCTS: ProductVariant[] = [
  {
    id: 'midnight-varsity-black',
    category: 'varsity',
    colorwayId: 'midnight-black',
    colorwayLabel: 'Midnight Black',
    name: 'Midnight Varsity — Hitam Klasik',
    subtitle: 'Fleece Cotton 330gsm & Lengan Faux Leather Hitam Matte',
    categoryLabel: 'Jaket Varsity · Unisex',
    price: 179000,
    originalPrice: 249000,
    image: IMAGES.heroStreet,
    alt: 'Jaket Midnight Varsity warna Hitam Klasik dipakai di jalanan kota',
    availableSizes: ['M', 'L', 'XL', 'XXL'],
    details: {
      material: '100% Cotton Combed Fleece 330gsm + Lengan Matte PU Faux Leather 0.9mm',
      weight: '±780 gram (tebal & jatuh sempurna)',
      features: [
        'Lengan faux leather tahan angin untuk berkendara malam',
        'Kancing snap metalik gunmetal anti-karat',
        '2 saku luar model welt + 1 saku dalam untuk ponsel/dompet',
        'Kerah, manset, dan pinggang rib double-knit elastis',
      ],
      care: 'Lap bagian lengan dengan kain lembab; cuci lembut bagian fleece dengan air dingin (jangan disikat atau disetrika langsung pada lengan).',
      packageIncludes: '1x Jaket Midnight Varsity Hitam + Box Eksklusif Varsity Club + Sticker Pack Vinil',
    },
  },
  {
    id: 'midnight-varsity-charcoal',
    category: 'varsity',
    colorwayId: 'charcoal-bone',
    colorwayLabel: 'Charcoal Bone',
    name: 'Midnight Varsity — Charcoal Bone',
    subtitle: 'Fleece Charcoal Gelap & Lengan Faux Leather Krem Gading',
    categoryLabel: 'Jaket Varsity · Unisex',
    price: 179000,
    originalPrice: 249000,
    image: IMAGES.charcoalBone,
    alt: 'Jaket Midnight Varsity warna Charcoal Bone dengan lengan krem gading',
    availableSizes: ['M', 'L', 'XL', 'XXL'],
    details: {
      material: '100% Cotton Combed Fleece 330gsm + Lengan Bone Cream PU Faux Leather',
      weight: '±780 gram',
      features: [
        'Kontras warna charcoal & bone krem bergaya varsity klasik',
        'Lapisan dalam lembut tidak gatal di kulit saat pakai kaus pendek',
        'Jahitan double-needle overlock + bartack penguat di ujung saku',
        '2 saku luar + 1 saku dalam tersembunyi',
      ],
      care: 'Pisahkan dari pakaian berwarna luntur saat dicuci, bersihkan lengan krem dengan tisu basah atau lap mikrofiber.',
      packageIncludes: '1x Jaket Midnight Varsity Charcoal Bone + Box Eksklusif + Sticker Pack Vinil',
    },
  },
  {
    id: 'midnight-varsity-emerald',
    category: 'varsity',
    colorwayId: 'forest-emerald',
    colorwayLabel: 'Forest Emerald',
    name: 'Midnight Varsity — Forest Emerald',
    subtitle: 'Fleece Hijau Emerald & Lengan Faux Leather Krem + Rib Bergaris',
    categoryLabel: 'Jaket Varsity · Edisi Kolektor',
    price: 189000,
    originalPrice: 259000,
    image: IMAGES.emeraldVarsity,
    alt: 'Jaket Varsity Club warna Forest Emerald dengan lengan krem gading',
    availableSizes: ['M', 'L', 'XL', 'XXL'],
    details: {
      material: 'Heavy Cotton Fleece 330gsm Emerald + Lengan Cream Faux Leather',
      weight: '±800 gram',
      features: [
        'Bordir chenille/handuk timbul rapi di dada kiri',
        'Kerah & manset rib bergaris dual-tone hijau-krem',
        'Lengan faux leather anti-angin dengan furing halus',
        'Kancing snap metalik presisi tidak mudah macet',
      ],
      care: 'Cuci manual atau mode delicate menggunakan deterjen cair; hindari pemutih dan mesin pengering panas.',
      packageIncludes: '1x Jaket Forest Emerald + Box Eksklusif + Sticker Pack Vinil',
    },
  },
  {
    id: 'midnight-varsity-crimson',
    category: 'varsity',
    colorwayId: 'burgundy-crimson',
    colorwayLabel: 'Burgundy Crimson',
    name: 'Midnight Varsity — Burgundy Crimson',
    subtitle: 'Fleece Marun Pekat & Lengan Faux Leather Hitam Anti-Angin',
    categoryLabel: 'Jaket Varsity · Edisi Kolektor',
    price: 189000,
    originalPrice: 259000,
    image: IMAGES.crimsonVarsity,
    alt: 'Jaket Varsity Club warna Burgundy Crimson dengan lengan hitam',
    availableSizes: ['M', 'L', 'XL', 'XXL'],
    details: {
      material: 'Heavy Cotton Fleece 330gsm Burgundy + Lengan Matte Black Faux Leather',
      weight: '±800 gram',
      features: [
        'Warna merah marun pekat dengan patch tonal bergaya collegiate',
        'Lengan hitam matte tahan angin & percikan air ringan',
        '2 saku luar berlist faux leather + 1 saku dalam aktif',
        'Unisex boxy cut cocok untuk layering hoodie di dalam',
      ],
      care: 'Cukup diangin-anginkan setelah pemakaian rutin; cuci bagian badan bila diperlukan dan gantung memakai hanger lebar.',
      packageIncludes: '1x Jaket Burgundy Crimson + Box Eksklusif + Sticker Pack Vinil',
    },
  },
  {
    id: 'clubhouse-boxy-hoodie',
    category: 'atasan',
    colorwayLabel: 'Washed Black',
    name: 'Clubhouse Boxy Hoodie 380gsm',
    subtitle: 'Heavyweight Washed Cotton Fleece dengan potongan drop-shoulder',
    categoryLabel: 'Hoodie & Atasan · Unisex',
    price: 149000,
    originalPrice: 199000,
    image: IMAGES.boxyHoodie,
    alt: 'Hoodie oversized washed black Clubhouse Boxy 380gsm',
    availableSizes: ['M', 'L', 'XL', 'XXL'],
    details: {
      material: '100% Heavyweight Washed Cotton Fleece 380gsm',
      weight: '±720 gram',
      features: [
        'Potongan boxy cropped-waist modern dengan bahu drop-shoulder',
        'Hood dua lapis kokoh (double-layered hood) tetap tegak saat dipakai',
        'Saku kanguru depan dengan penguat jahitan bartack',
        'Efek vintage pigment-wash abu arang yang lembut di kulit',
      ],
      care: 'Cuci mesin air dingin posisi terbalik, jangan gunakan pemutih.',
      packageIncludes: '1x Clubhouse Boxy Hoodie + Zipper Bag Varsity Club + Sticker Pack',
    },
  },
  {
    id: 'utility-cargo-pants',
    category: 'bawahan',
    colorwayLabel: 'Jet Black',
    name: 'Street Utility Cargo Pants',
    subtitle: 'Katun Twill Tebal potongan wide-leg dengan 6 saku utilitas',
    categoryLabel: 'Celana Cargo · Unisex',
    price: 159000,
    originalPrice: 219000,
    image: IMAGES.cargoPants,
    alt: 'Celana cargo wide-leg warna hitam dengan saku utilitas',
    availableSizes: ['M', 'L', 'XL', 'XXL'],
    details: {
      material: 'Cotton Twill Ripstop 280gsm (tidak kaku & bernapas)',
      weight: '±540 gram',
      features: [
        '6 saku fungsional (2 saku samping, 2 cargo flap ber-snap, 2 saku belakang)',
        'Tali serut tersembunyi di ujung kaki (adjustable hem)',
        'Pinggang semi-elastis dengan belt loop standar',
        'Resleting YKK metalik tahan lama',
      ],
      care: 'Cuci terpisah pada pencucian pertama; setrika suhu sedang.',
      packageIncludes: '1x Street Utility Cargo Pants + Zipper Bag + Sticker Pack',
    },
  },
  {
    id: 'varsity-cap-socks-set',
    category: 'aksesoris',
    colorwayLabel: 'Black & Cream',
    name: 'Varsity Cap & Crew Socks Set',
    subtitle: 'Topi Cotton Twill bordir timbul + 2 pasang kaus kaki rib athletic',
    categoryLabel: 'Aksesoris · All Size',
    price: 79000,
    originalPrice: 119000,
    image: IMAGES.varsityCap,
    alt: 'Topi baseball hitam bordir krem dan kaus kaki athletic bergaris',
    availableSizes: ['All Size'],
    details: {
      material: 'Topi: Brushed Cotton Twill · Kaus Kaki: 80% Combed Cotton, 15% Nylon, 5% Spandex',
      weight: '±220 gram (1 set)',
      features: [
        'Topi 6-panel unstructured dengan strap besi belakang (lingkar 54–61 cm)',
        'Bordir 3D krem gading tahan cuci & tidak mudah terurai',
        '2 pasang kaus kaki tinggi betis (crew) warna Hitam & Krem dengan bantalan telapak empuk',
      ],
      care: 'Bersihkan topi dengan sikat lembut; cuci kaus kaki dengan air dingin.',
      packageIncludes: '1x Topi Varsity Club + 2 Pasang Crew Socks + Sticker Pack',
    },
  },
  {
    id: 'midnight-varsity-couple',
    category: 'aksesoris',
    colorwayId: 'midnight-black',
    colorwayLabel: '2 Jaket Bebas Warna',
    name: 'Paket Couple (2 Jaket + 2 Box)',
    subtitle: 'Bebas pilih 2 warna/ukuran + 2 Box Eksklusif & 2 Sticker Pack',
    categoryLabel: 'Paket Hemat · 2 Pcs',
    price: 339000,
    originalPrice: 498000,
    image: IMAGES.fitUnisex,
    alt: 'Paket couple dua jaket Midnight Varsity unisex dipakai bersama',
    availableSizes: ['M', 'L', 'XL', 'XXL'],
    isBundle: true,
    details: {
      material: '2x Jaket Varsity Club (Fleece Cotton 330gsm & Lengan Faux Leather)',
      weight: '±1.6 kg (kemasan ganda)',
      features: [
        'Hemat Rp159.000 dibanding beli satuan harga normal',
        'Bebas tulis kombinasi warna & ukuran kedua di catatan atau WhatsApp admin (0877-8383-8425)',
        'Dikirim dalam 2 Box Eksklusif terpisah sehingga cocok langsung jadi kado',
      ],
      care: 'Sesuai panduan perawatan Jaket Midnight Varsity (lap lengan faux leather, cuci lembut fleece).',
      packageIncludes: '2x Jaket Midnight Varsity + 2x Box Eksklusif + 2x Sticker Pack Vinil',
    },
  },
  {
    id: 'full-fit-street-bundle',
    category: 'aksesoris',
    colorwayId: 'midnight-black',
    colorwayLabel: 'Jaket + Cargo + Cap',
    name: 'Full Fit Streetwear Bundle (3 Item)',
    subtitle: '1 Midnight Varsity + 1 Utility Cargo Pants + Cap & Socks Set',
    categoryLabel: 'Paket Lengkap · 3 Item',
    price: 379000,
    originalPrice: 587000,
    image: IMAGES.packagingBox,
    alt: 'Paket lengkap streetwear Varsity Club termasuk box eksklusif dan stiker',
    availableSizes: ['M', 'L', 'XL', 'XXL'],
    isBundle: true,
    details: {
      material: 'Fleece Cotton 330gsm + Faux Leather + Cotton Twill 280gsm',
      weight: '±1.55 kg',
      features: [
        '1 set outfit lengkap dari kepala sampai kaki dengan potongan harga Rp208.000',
        'Dapat warna pilihan Midnight Varsity (tulis warna di WhatsApp jika ingin selain Hitam)',
        'Sudah termasuk Box Eksklusif utama & Sticker Pack edisi penuh',
      ],
      care: 'Cuci terpisah tiap jenis bahan mengikuti label perawatan masing-masing.',
      packageIncludes: '1x Midnight Varsity + 1x Street Utility Cargo + 1x Cap & Socks Set + Box Eksklusif + Sticker Pack',
    },
  },
];

export const MATERIAL_PILLARS = [
  {
    index: '01.',
    title: 'Fleece Cotton 330gsm',
    metric: 'Ketebalan 330 GSM',
    description:
      'Serat katun padat dengan bagian dalam lembut yang menjaga suhu tubuh tetap hangat tanpa terasa gerah saat dipakai beraktivitas seharian.',
  },
  {
    index: '02.',
    title: 'Lengan Faux Leather Anti-Angin',
    metric: 'Windproof Matte Finish',
    description:
      'Material kulit sintetis lentur yang menahan terpaan angin saat berkendara malam, tidak mudah mengelupas, dan cukup dilap jika terkena debu.',
  },
  {
    index: '03.',
    title: 'Kancing Snap & Ribbing Presisi',
    metric: 'Unisex Relaxed Cut',
    description:
      'Kancing snap metalik kokoh dengan kerah, manset, dan pinggang rib elastis yang mempertahankan siluet boxy tetap rapi untuk pria maupun wanita.',
  },
];

export const STORYBOARD_BEATS: StoryboardBeat[] = [
  {
    id: 'hook',
    timeframe: '00–03 detik',
    title: 'Visual Hook: Jalan Santai',
    onScreenText: 'Masih bingung cari jaket varsity yang tebal, unisex, anti-angin?',
    voiceOver:
      'Buat kamu para anak muda yang pengen tampil effortlessly keren, Varsity Club Midnight Varsity ini wajib masuk rotasi lemari. Bahannya Fleece Cotton 330gsm & Lengan Faux Leather.',
    image: IMAGES.heroStreet,
    alt: 'Close-up jalan santai memakai Midnight Varsity',
  },
  {
    id: 'detail',
    timeframe: '03–12 detik',
    title: 'Detail Konstruksi & Fit Unisex',
    onScreenText: 'Tebal, Unisex, Anti-angin • Fleece Cotton 330gsm & Lengan Faux Leather',
    voiceOver:
      'Cut cepat ke detail kancing snap metalik, kerapatan jahitan fleece 330gsm, serta siluet full-body unisex yang pas dipakai harian tanpa bikin ribet.',
    image: IMAGES.detailFleece,
    alt: 'Detail kancing snap dan bahan Fleece Cotton 330gsm',
  },
  {
    id: 'cta',
    timeframe: '12–20 detik',
    title: 'Promo & Bonus Box Eksklusif',
    onScreenText: 'Rp179.000 (Harga Normal Rp249.000) • Gratis Sticker Pack & Box Eksklusif',
    voiceOver:
      'Soal harga aman banget: Rp179.000 saja dari harga normal Rp249.000. Langsung cek keranjang kuning sebelum stok kloter ini habis.',
    image: IMAGES.packagingBox,
    alt: 'Kemasan Box Eksklusif dan Sticker Pack gratis',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Raka Pratama',
    city: 'Bandung',
    profile: '174 cm / 66 kg · Ukuran L',
    variantBought: 'Midnight Black',
    quote:
      'Dipakai motoran malam di Dago beneran nahan angin di bagian lengan. Fleece 330gsm-nya jatuh dan tebal, bukan tipe jaket tipis yang letoy.',
  },
  {
    id: 'rev-2',
    name: 'Nadia Safira',
    city: 'Jakarta Selatan',
    profile: '162 cm / 51 kg · Ukuran M',
    variantBought: 'Midnight Black + Cargo',
    quote:
      'Cutting unisex-nya pas buat look oversized cewek. Ambil sekalian sama celana cargo-nya, datang pakai box hitam rapi plus stiker.',
  },
  {
    id: 'rev-3',
    name: 'Dimas Wijaya',
    city: 'Surabaya',
    profile: '179 cm / 78 kg · Ukuran XL',
    variantBought: 'Forest Emerald',
    quote:
      'Kancing snap-nya mantap nggak bunyi ringkih. Warna Forest Emerald sama lengan kremnya kelihatan mahal banget buat harga promo segini.',
  },
];

export interface ConstructionSpecTab {
  id: string;
  label: string;
  summary: string;
  specs: { label: string; value: string }[];
}

export const CONSTRUCTION_SPECS: ConstructionSpecTab[] = [
  {
    id: 'outer',
    label: 'Lapisan Luar & Lengan',
    summary:
      'Kombinasi badan Fleece Cotton 330gsm berkerapatan tinggi dengan lengan PU Faux Leather matte 0.9mm yang menahan terpaan angin secara langsung.',
    specs: [
      { label: 'Kain Badan Utama', value: '100% Cotton Combed Fleece 330 GSM' },
      { label: 'Material Lengan', value: 'Matte PU Faux Leather (0.9 mm)' },
      { label: 'Ketahanan Angin', value: 'Wind-blocking di bagian lengan & dada' },
      { label: 'Kerah, Manset & Pinggang', value: 'Rib Cotton-Spandex 2x2 Elastis' },
    ],
  },
  {
    id: 'inner',
    label: 'Bagian Dalam & Saku',
    summary:
      'Bagian dalam fleece disisir halus agar nyaman menempel di kulit saat memakai kaus pendek, ditambah 3 ruang saku fungsional.',
    specs: [
      { label: 'Tekstur Dalam', value: 'Brushed Soft Fleece (tidak gatal & adem)' },
      { label: 'Saku Luar', value: '2 Saku Welt berlist Faux Leather' },
      { label: 'Saku Dalam', value: '1 Saku Rahasia (muat ponsel 6.7 inci)' },
      { label: 'Siluet Potongan', value: 'Unisex Relaxed Boxy Cut (Pria & Wanita)' },
    ],
  },
  {
    id: 'hardware',
    label: 'Hardware & Jahitan',
    summary:
      'Setiap titik tarikan dikunci dengan jahitan bartack dan kancing snap metalik 15mm agar tetap kokoh meski dipakai harian.',
    specs: [
      { label: 'Kancing Depan', value: '6x Gunmetal Snap Button 15mm Anti-Karat' },
      { label: 'Kerapatan Jahit', value: 'Double-Needle Overlock (12 SPI)' },
      { label: 'Penguat Titik Tarik', value: 'Bartack Stitching di ujung saku & ketiak' },
      { label: 'Bobot Jaket', value: '±780 gram (ukuran L)' },
    ],
  },
  {
    id: 'care',
    label: 'Perawatan & Pencucian',
    summary:
      'Perawatan mudah supaya permukaan faux leather tetap lentur dan serat fleece 330gsm tidak berbulu.',
    specs: [
      { label: 'Lengan Faux Leather', value: 'Lap dengan kain lembab / tisu basah lembut' },
      { label: 'Pencucian Badan', value: 'Cuci lembut air dingin, jangan direndam lama' },
      { label: 'Pengeringan', value: 'Jemur di tempat teduh dengan hanger lebar' },
      { label: 'Larangan', value: 'Jangan setrika atau sikat bagian faux leather' },
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah lengan faux leather-nya mudah mengelupas atau kaku?',
    answer:
      'Tidak. Kami memakai PU Faux Leather berketebalan 0.9mm dengan lapisan lentur matte finish yang mengikuti gerak tangan, tahan angin saat motoran, dan tidak mudah retak asalkan tidak disetrika langsung atau direndam deterjen keras.',
  },
  {
    id: 'faq-2',
    question: 'Apakah bahan Fleece Cotton 330gsm terasa gerah dipakai siang hari?',
    answer:
      'Karena memakai 100% serat katun alami, jaket ini tetap punya sirkulasi udara yang baik untuk suhu Indonesia—terasa tebal dan berstruktur tanpa bikin pengap seperti bahan poliester penuh.',
  },
  {
    id: 'faq-3',
    question: 'Bagaimana alur pemesanan COD atau tanya stok ukuran ke admin?',
    answer:
      'Tambahkan barang ke Keranjang Kuning, isi alamat lengkap dan pilih metode COD (Bayar di Tempat), QRIS, atau Transfer Bank. Setelah konfirmasi, Anda juga bisa langsung meneruskan ringkasan resi ke WhatsApp resmi toko di 0877-8383-8425.',
  },
  {
    id: 'faq-4',
    question: 'Bagaimana kalau ukuran yang dipilih ternyata kurang pas saat sampai?',
    answer:
      'Varsity Club memberikan garansi tukar ukuran maksimal 7 hari sejak paket diterima, selama hangtag masih terpasang, jaket belum dicuci, dan Box Eksklusif masih dalam kondisi baik.',
  },
];

