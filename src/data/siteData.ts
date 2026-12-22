import {
  MATERIAL_GUIDES,
  SIZE_CHARTS,
  type MaterialOption,
  type SizeChartType,
  type SizeCode,
} from './sizeChart';

export {
  MATERIAL_GUIDES,
  SIZE_CHARTS,
  type MaterialOption,
  type SizeChartType,
  type SizeCode,
};

export type ProductCategory =
  | 'pdh'
  | 'pdl'
  | 'workshirt'
  | 'kaos'
  | 'polo'
  | 'jaket'
  | 'vest'
  | 'jersey'
  | 'jas-lab'
  | 'totebag'
  | 'lanyard';
export type FilterCategory = 'all' | 'pdh' | 'pdl' | 'kaos' | 'jaket-vest' | 'jersey' | 'lanyard';

export interface Product {
  id: string;
  cat: ProductCategory;
  catLabel: string;
  tag: string;
  name: string;
  priceShort: string;
  priceFull: string;
  material: string;
  lead: string;
  desc: string;
  img: string;
  isPortrait?: boolean;
  sizeType: SizeChartType;
  featuredInHero?: boolean;
  heroPillNumber?: string;
  heroPillLabel?: string;
}

export interface CategoryFilterItem {
  id: FilterCategory;
  label: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  desc: string;
  surfaceClass: string;
  iconName: 'package-check' | 'layers' | 'scissors' | 'truck';
}

export interface OrderStep {
  step: string;
  title: string;
  desc: string;
  highlight?: string;
  badgeSurface: string;
  iconName: 'message' | 'wallet' | 'factory' | 'check' | 'truck';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CategoryCaseStudy {
  slug: Exclude<ProductCategory, 'pdl' | 'vest'>;
  title: string;
  editorialTag: string;
  headline: string;
  summary: string;
  priceStart: string;
  leadTime: string;
  minOrder: string;
  coverImg?: string;
  sizeType: SizeChartType;
  nextSlug: Exclude<ProductCategory, 'pdl' | 'vest'>;
  nextTitle: string;
}

export const CATEGORY_CASE_STUDIES: CategoryCaseStudy[] = [
  {
    slug: 'pdh',
    title: 'PDH',
    editorialTag: 'Pakaian Dinas Harian',
    headline: 'Seragam Harian Rapi untuk Pengurus & Instansi.',
    summary:
      'Kemeja PDH berkancing dengan pilihan Nagata Drill, American Drill, maupun Unione Drill. Fokus pada kerapian kerah, saku simetris, serta bordir komputer padat.',
    priceStart: 'Mulai Rp 135.000',
    leadTime: '2 hingga 3 Minggu',
    minOrder: 'Min. 12 Pcs',
    coverImg: '/images/pdh/pdh-putih-himahi.webp',
    sizeType: 'pdh',
    nextSlug: 'workshirt',
    nextTitle: 'WorkShirt',
  },
  {
    slug: 'workshirt',
    title: 'WorkShirt',
    editorialTag: 'Overshirt & Lapangan',
    headline: 'Tangguh di Lapangan, Tetap Kompak di Kamera.',
    summary:
      'Potongan workshirt fungsional yang nyaman dipakai terbuka maupun terkancing, lengkap dengan saku utilitas dan emblem bordir di lengan atau dada.',
    priceStart: 'Mulai Rp 145.000',
    leadTime: '2 hingga 3 Minggu',
    minOrder: 'Min. 12 Pcs',
    coverImg: '/images/pdl/pdl-biru-putih.webp',
    sizeType: 'pdh',
    nextSlug: 'kaos',
    nextTitle: 'Kaos',
  },
  {
    slug: 'kaos',
    title: 'Kaos',
    editorialTag: 'Cotton Combed 24s / 30s',
    headline: 'Adem Dipakai Seharian, Sablon Tajam Anti-Retak.',
    summary:
      'Tersedia potongan Regular Fit dan Oversized dengan bahan Cotton Combed asli 24s (175 sampai 185 gsm) maupun 30s (140 sampai 150 gsm) untuk panitia acara, angkatan, dan komunitas.',
    priceStart: 'Mulai Rp 60.000',
    leadTime: '2 hingga 3 Minggu',
    minOrder: 'Min. 12 Pcs',
    coverImg: '/images/kaos/kaos-putih-model.webp',
    sizeType: 'kaos',
    nextSlug: 'polo',
    nextTitle: 'Polo',
  },
  {
    slug: 'polo',
    title: 'Polo',
    editorialTag: 'Lacoste CVC / Cotton',
    headline: 'Tampilan Semi-Formal Nyaman untuk Tim & Event.',
    summary:
      'Kaos polo berkerah dengan bahan Lacoste CVC / Cotton Pique yang adem, rapi, dan cocok untuk seragam panitia, staf acara, maupun komunitas.',
    priceStart: 'Mulai Rp 85.000',
    leadTime: '2 hingga 3 Minggu',
    minOrder: 'Min. 12 Pcs',
    sizeType: 'kaos',
    nextSlug: 'jaket',
    nextTitle: 'Jaket',
  },
  {
    slug: 'jaket',
    title: 'Jaket',
    editorialTag: 'Taslan / Fleece / Coach',
    headline: 'Jaket Tim & Komunitas dengan Detail Presisi.',
    summary:
      'Mulai dari jaket komunitas, varsity, hingga outerwear lapangan berbahan taslan atau fleece tebal dengan bordir dan sablon tahan lama.',
    priceStart: 'Mulai Rp 165.000',
    leadTime: '2 hingga 3 Minggu',
    minOrder: 'Min. 12 Pcs',
    coverImg: '/images/jaket/jaket-olive-kombinasi.webp',
    sizeType: 'jaket',
    nextSlug: 'jersey',
    nextTitle: 'Jersey',
  },
  {
    slug: 'jersey',
    title: 'Jersey',
    editorialTag: 'Dryfit Sublimasi',
    headline: 'Warna Pekat, Ringan, dan Bebas Custom Nomor.',
    summary:
      'Menggunakan kain Dryfit Milano / Benzema yang cepat menyerap keringat dengan cetak full sublimasi anti-luntur untuk turnamen kampus dan komunitas.',
    priceStart: 'Mulai Rp 95.000',
    leadTime: '2 hingga 3 Minggu',
    minOrder: 'Min. 12 Pcs',
    coverImg: '/images/jersey/jersey-lmn-cgtk.webp',
    sizeType: 'kaos',
    nextSlug: 'jas-lab',
    nextTitle: 'Jas Lab',
  },
  {
    slug: 'jas-lab',
    title: 'Jas Lab',
    editorialTag: 'Laboratorium & Praktikum',
    headline: 'Jas Lab Rapi, Nyaman, dan Siap Bordir Nama.',
    summary:
      'Jas laboratorium berbahan drill/katun pilihan yang nyaman dipakai selama praktikum maupun kegiatan akademik dengan bordir logo fakultas dan nama.',
    priceStart: 'Mulai Rp 130.000',
    leadTime: '2 hingga 3 Minggu',
    minOrder: 'Min. 12 Pcs',
    sizeType: 'pdh',
    nextSlug: 'totebag',
    nextTitle: 'Totebag / Tas Serut',
  },
  {
    slug: 'totebag',
    title: 'Totebag / Tas Serut',
    editorialTag: 'Merchandise & Seminar Kit',
    headline: 'Tas Custom Fungsional untuk Event & Komunitas.',
    summary:
      'Tersedia bahan kanvas, blacu, maupun spunbond/taslan untuk kebutuhan seminar kit, goodie bag acara kampus, dan merchandise komunitas.',
    priceStart: 'Mulai Rp 25.000',
    leadTime: '1 hingga 2 Minggu',
    minOrder: 'Min. 24 Pcs',
    sizeType: 'lanyard',
    nextSlug: 'lanyard',
    nextTitle: 'Lanyard',
  },
  {
    slug: 'lanyard',
    title: 'Lanyard',
    editorialTag: 'Kain Tisu & PVC Tebal',
    headline: 'Identitas Panitia Cepat Jadi untuk Skala Event.',
    summary:
      'Lanyard kain tisu 2 cm × 90 cm cetak full color dengan pengait besi kokoh, dipadukan ID Card PVC 54×86 mm ketebalan 0,95 mm.',
    priceStart: 'Mulai Rp 5.000',
    leadTime: '3 hingga 7 Hari',
    minOrder: 'Min. 24 Pcs',
    coverImg: '/images/lanyard/lanyard-ungu-pkkmb.webp',
    sizeType: 'lanyard',
    nextSlug: 'pdh',
    nextTitle: 'PDH',
  },
];

export const BRAND_INFO = {
  name: 'Rising Sun Konveksi Jember',
  shortName: 'Rising Sun',
  instagramHandle: '@risingsun.convect',
  instagramUrl: 'https://instagram.com/risingsun.convect',
  tiktokHandle: '@risingsun_jember',
  tiktokUrl: 'https://www.tiktok.com/@risingsun_jember',
  whatsappDisplay: '0852-3155-6501',
  address: 'Jl. Jawa 2B No. 5, Sumbersari, Jember',
  location: 'Sumbersari, Jember, Jawa Timur',
  hours: 'Senin – Sabtu, 09.00 – 17.00 WIB',
  minOrder: 12,
};

export const CATEGORIES: CategoryFilterItem[] = [
  { id: 'all', label: 'Semua' },
  { id: 'pdh', label: 'PDH & PDL' },
  { id: 'kaos', label: 'Kaos' },
  { id: 'jaket-vest', label: 'Jaket & Vest' },
  { id: 'jersey', label: 'Jersey' },
  { id: 'lanyard', label: 'Lanyard' },
];

export const PRODUCTS: Product[] = [
  // 1. PDH & PDL
  {
    id: 'pdh-putih-himahi',
    cat: 'pdh',
    catLabel: 'PDH & PDL',
    tag: 'BEST SELLER',
    name: 'PDH Putih Organisasi (HIMAHI)',
    priceShort: 'Mulai 135K',
    priceFull: 'Mulai Rp 135.000',
    material: 'Nagata / American / Unione Drill • Bordir Komputer',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Seragam PDH resmi himpunan dengan potongan bersih, kerah tegas, saku depan rapi, dan bordir logo komputer presisi tinggi.',
    img: '/images/pdh/pdh-putih-himahi.webp',
    sizeType: 'pdh',
    featuredInHero: true,
    heroPillNumber: '01',
    heroPillLabel: 'PDH & PDL',
  },
  {
    id: 'pdh-olive-tim',
    cat: 'pdh',
    catLabel: 'PDH',
    tag: 'WORKWEAR',
    name: 'PDH Olive Army Pengurus',
    priceShort: 'Mulai 135K',
    priceFull: 'Mulai Rp 135.000',
    material: 'Nagata / American Drill • Bordir Nama & Bendera',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Warna earth-tone olive favorit organisasi kampus dan komunitas. Bahan adem, tidak mudah kusut, dan jahitan rantai kuat.',
    img: '/images/pdh/pdh-olive-tim.webp',
    sizeType: 'pdh',
  },
  {
    id: 'pdh-maroon-studio',
    cat: 'pdh',
    catLabel: 'PDH',
    tag: 'FORMAL HIMPUNAN',
    name: 'PDH Maroon Kancing Rapi',
    priceShort: 'Mulai 135K',
    priceFull: 'Mulai Rp 135.000',
    material: 'Nagata Drill • Bordir Nama & Logo Divisi',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Kemeja PDH warna maroon tegas dengan saku depan rapi dan bordir komputer presisi untuk pengurus himpunan.',
    img: '/images/pdh/pdh-maroon-studio.webp',
    sizeType: 'pdh',
  },
  {
    id: 'pdh-coklat-cream',
    cat: 'pdh',
    catLabel: 'PDH',
    tag: 'TWO TONE',
    name: 'PDH Coklat Kombinasi Cream',
    priceShort: 'Mulai 140K',
    priceFull: 'Mulai Rp 140.000',
    material: 'American / Nagata Drill • Variasi Saku & Plaket',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Desain PDH dua warna coklat-cream modern yang tampil berkarakter saat sesi foto studio maupun acara resmi.',
    img: '/images/pdh/pdh-coklat-cream.webp',
    sizeType: 'pdh',
  },
  {
    id: 'pdh-maroon-fisip',
    cat: 'pdh',
    catLabel: 'PDH',
    tag: 'ORGANISASI',
    name: 'PDH Maroon Klasik FISIP',
    priceShort: 'Mulai 135K',
    priceFull: 'Mulai Rp 135.000',
    material: 'Nagata Drill • Bordir Lengan & Punggung',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Potongan kemeja dinas harian yang nyaman dipakai kuliah maupun rapat organisasi seharian.',
    img: '/images/pdh/pdh-maroon-fisip.webp',
    sizeType: 'pdh',
  },
  {
    id: 'pdh-maroon-piping',
    cat: 'pdh',
    catLabel: 'PDH',
    tag: 'CUSTOM LIST',
    name: 'PDH Maroon List Putih',
    priceShort: 'Mulai 140K',
    priceFull: 'Mulai Rp 140.000',
    material: 'American Drill • Detail Piping Kontras',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Kemeja PDH berkancing dengan aksen list putih di bagian tengah dan manset untuk tampilan lebih standout.',
    img: '/images/pdh/pdh-maroon-piping.webp',
    sizeType: 'pdh',
  },
  {
    id: 'pdh-hitam-farmasi',
    cat: 'pdh',
    catLabel: 'PDH',
    tag: 'ORGANISASI',
    name: 'PDH Hitam BEM Farmasi',
    priceShort: 'Mulai 135K',
    priceFull: 'Mulai Rp 135.000',
    material: 'Nagata / American Drill • Bordir Logo & Bendera',
    lead: '2 hingga 3 Minggu • Min. 12 Pcs',
    desc: 'Kemeja PDH warna hitam elegan dengan bordir nama dada dan emblem lengan rapi, favorit pengurus BEM dan himpunan fakultas.',
    img: '/images/pdh/pdh-hitam-farmasi.webp',
    sizeType: 'pdh',
  },
  {
    id: 'pdh-biru-organisasi',
    cat: 'pdh',
    catLabel: 'PDH',
    tag: 'TWO TONE',
    name: 'PDH Biru Kombinasi Abu',
    priceShort: 'Mulai 140K',
    priceFull: 'Mulai Rp 140.000',
    material: 'Nagata Drill • Variasi Saku & Kerah',
    lead: '2 hingga 3 Minggu • Min. 12 Pcs',
    desc: 'Seragam PDH biru navy kombinasi saku abu-abu yang tampil solid dan seragam untuk seluruh anggota organisasi maupun angkatan.',
    img: '/images/pdh/pdh-biru-organisasi.webp',
    sizeType: 'pdh',
  },

  // 1B. PDL (Pakaian Dinas Lapangan)
  {
    id: 'pdl-biru-putih',
    cat: 'pdl',
    catLabel: 'PDL',
    tag: 'BEST SELLER',
    name: 'PDL Royal Blue List Putih',
    priceShort: 'Mulai 150K',
    priceFull: 'Mulai Rp 150.000',
    material: 'American Drill / Ripstop • Potongan Overshirt',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'PDL lapangan dua warna biru-putih yang gagah dipakai terbuka maupun terkancing untuk agenda outdoor.',
    img: '/images/pdl/pdl-biru-putih.webp',
    sizeType: 'pdh',
  },
  {
    id: 'pdl-sky-blue',
    cat: 'pdl',
    catLabel: 'PDL',
    tag: 'ANGKATAN',
    name: 'PDL Sky Blue Kampus',
    priceShort: 'Mulai 145K',
    priceFull: 'Mulai Rp 145.000',
    material: 'American Drill • Nyaman Outdoor',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'PDL warna biru langit cerah untuk seragam angkatan dan kegiatan lapangan mahasiswa.',
    img: '/images/pdl/pdl-sky-blue.webp',
    sizeType: 'pdh',
  },
  {
    id: 'pdl-slate-biru',
    cat: 'pdl',
    catLabel: 'PDL',
    tag: 'WORKWEAR',
    name: 'PDL Slate Blue Saku Kargo',
    priceShort: 'Mulai 145K',
    priceFull: 'Mulai Rp 145.000',
    material: 'American Drill • Jahitan Rantai Kuat',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Seragam lapangan warna slate blue yang mudah dipadukan dengan kaos dalaman putih.',
    img: '/images/pdl/pdl-slate-biru.webp',
    sizeType: 'pdh',
  },
  {
    id: 'pdl-merah-paskibra',
    cat: 'pdl',
    catLabel: 'PDL',
    tag: 'BORDIR PUNGGUNG',
    name: 'PDL Merah Putih Paskibra',
    priceShort: 'Mulai 155K',
    priceFull: 'Mulai Rp 155.000',
    material: 'Nagata Drill • Bordir Punggung Besar',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Seragam lapangan merah-putih dengan detail bordir instansi besar di punggung.',
    img: '/images/pdl/pdl-merah-paskibra.webp',
    sizeType: 'pdh',
  },
  {
    id: 'pdl-maroon-lsp',
    cat: 'pdl',
    catLabel: 'PDL',
    tag: 'HIMPUNAN',
    name: 'PDL Maroon Lapangan LSP',
    priceShort: 'Mulai 145K',
    priceFull: 'Mulai Rp 145.000',
    material: 'American Drill • Potongan Santai & Kuat',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'PDL maroon yang kokoh dan adem untuk mobilitas tim panitia maupun pengurus lapangan.',
    img: '/images/pdl/pdl-maroon-lsp.webp',
    sizeType: 'pdh',
  },

  // 2. KAOS
  {
    id: 'kaos-putih-oversized',
    cat: 'kaos',
    catLabel: 'Kaos',
    tag: 'MULAI 60K',
    name: 'Kaos Custom & Oversized 60K',
    priceShort: 'Mulai 60K',
    priceFull: 'Mulai Rp 60.000',
    material: 'Cotton Combed 24s / 30s • Sablon Plastisol / DTF',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Kaos adem dengan pilihan potongan Regular maupun Oversized. Cocok untuk merchandise komunitas, angkatan, dan event kampus.',
    img: '/images/kaos/kaos-putih-model.webp',
    isPortrait: true,
    sizeType: 'kaos',
    featuredInHero: true,
    heroPillNumber: '02',
    heroPillLabel: 'Kaos 60K',
  },
  {
    id: 'kaos-maroon-panitia',
    cat: 'kaos',
    catLabel: 'Kaos',
    tag: 'EVENT FAVORIT',
    name: 'Kaos Panitia Event Maroon',
    priceShort: 'Mulai 60K',
    priceFull: 'Mulai Rp 60.000',
    material: 'Cotton Combed 30s (140–150 gsm) • Sablon Dada & Punggung',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Pilihan utama panitia lomba, basket, dan festival. Warna solid tahan cuci dengan sablon tajam dan nyaman dipakai seharian.',
    img: '/images/kaos/kaos-maroon-panitia.webp',
    sizeType: 'kaos',
  },
  {
    id: 'kaos-putih-event',
    cat: 'kaos',
    catLabel: 'Kaos',
    tag: 'BACK PRINT',
    name: 'Kaos Event Back-Print Grafis',
    priceShort: 'Mulai 65K',
    priceFull: 'Mulai Rp 65.000',
    material: 'Cotton Combed 24s (175–185 gsm) • Sablon Full Color',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Desain ilustrasi besar di punggung yang menonjol untuk kru acara dan panitia orientasi mahasiswa.',
    img: '/images/kaos/kaos-putih-event.webp',
    sizeType: 'kaos',
  },
  {
    id: 'kaos-buttercream-tim',
    cat: 'kaos',
    catLabel: 'Kaos',
    tag: 'EARTH TONE',
    name: 'Kaos Panitia Cream Synesthesia',
    priceShort: 'Mulai 60K',
    priceFull: 'Mulai Rp 60.000',
    material: 'Cotton Combed 30s • Sablon Dada Kiri',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Warna buttercream hangat dengan sablon dada presisi, favorit panitia pentas seni dan acara kampus.',
    img: '/images/kaos/kaos-buttercream-tim.webp',
    sizeType: 'kaos',
  },
  {
    id: 'kaos-hijau-botol',
    cat: 'kaos',
    catLabel: 'Kaos',
    tag: 'ANGKATAN',
    name: 'Kaos Event Hijau Botol',
    priceShort: 'Mulai 60K',
    priceFull: 'Mulai Rp 60.000',
    material: 'Cotton Combed 30s • Sablon Dada & Punggung',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Pilihan warna hijau botol elegan untuk kepanitiaan fakultas dan acara mahasiswa.',
    img: '/images/kaos/kaos-hijau-botol.webp',
    sizeType: 'kaos',
  },
  {
    id: 'kaos-cream-panitia',
    cat: 'kaos',
    catLabel: 'Kaos',
    tag: 'EXHIBITION',
    name: 'Kaos Crew Pameran Cream',
    priceShort: 'Mulai 60K',
    priceFull: 'Mulai Rp 60.000',
    material: 'Cotton Combed 24s • Sablon Logo Presisi',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Tampilan rapi dan bersih untuk crew booth, pameran, dan event indoor.',
    img: '/images/kaos/kaos-cream-panitia.webp',
    sizeType: 'kaos',
  },
  {
    id: 'kaos-navy-stage',
    cat: 'kaos',
    catLabel: 'Kaos',
    tag: 'STAGE CREW',
    name: 'Kaos Stage Crew Navy',
    priceShort: 'Mulai 60K',
    priceFull: 'Mulai Rp 60.000',
    material: 'Cotton Combed 30s • Sablon Putih Kontras',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Kaos crew panggung dan konser dengan potongan nyaman untuk mobilitas tinggi.',
    img: '/images/kaos/kaos-navy-stage.webp',
    sizeType: 'kaos',
  },
  {
    id: 'kaos-hitam-komunitas',
    cat: 'kaos',
    catLabel: 'Kaos',
    tag: 'ORGANISASI',
    name: 'Kaos Organisasi Hitam Grafis',
    priceShort: 'Mulai 60K',
    priceFull: 'Mulai Rp 60.000',
    material: 'Cotton Combed 24s • Sablon Full Color',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Kaos hitam serbaguna dengan detail sablon warna cerah di bagian dada.',
    img: '/images/kaos/kaos-hitam-komunitas.webp',
    sizeType: 'kaos',
  },
  {
    id: 'kaos-putih-charity',
    cat: 'kaos',
    catLabel: 'Kaos',
    tag: 'FUN WALK',
    name: 'Kaos Event Putih Charity',
    priceShort: 'Mulai 60K',
    priceFull: 'Mulai Rp 60.000',
    material: 'Cotton Combed 30s • Ringan & Menyerap Keringat',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Kaos putih bersih dan adem untuk acara fun walk, bakti sosial, dan dies natalis.',
    img: '/images/kaos/kaos-putih-charity.webp',
    sizeType: 'kaos',
  },
  {
    id: 'kaos-putih-distro',
    cat: 'kaos',
    catLabel: 'Kaos',
    tag: 'DISTRO 2025',
    name: 'Kaos Putih Acara Kampus',
    priceShort: 'Mulai 60K',
    priceFull: 'Mulai Rp 60.000',
    material: 'Cotton Combed 24s • Sablon DTF Halus',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Kaos putih dengan jahitan rantai rapi untuk panitia acara mahasiswa.',
    img: '/images/kaos/kaos-putih-distro.webp',
    sizeType: 'kaos',
  },
  {
    id: 'kaos-hitam-hicup',
    cat: 'kaos',
    catLabel: 'Kaos',
    tag: 'HI CUP 2025',
    name: 'Kaos Turnamen Hitam HI Cup',
    priceShort: 'Mulai 60K',
    priceFull: 'Mulai Rp 60.000',
    material: 'Cotton Combed 30s • Sablon Dada & Punggung',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Kaos panitia turnamen olahraga kampus dengan bahan lembut dan tahan cuci.',
    img: '/images/kaos/kaos-hitam-hicup.webp',
    sizeType: 'kaos',
  },

  // 3. JAKET
  {
    id: 'jaket-olive-kombinasi',
    cat: 'jaket',
    catLabel: 'Jaket',
    tag: 'CUSTOM FIT',
    name: 'Custom Work Jacket Kombinasi',
    priceShort: 'Mulai 165K',
    priceFull: 'Mulai Rp 165.000',
    material: 'Taslan / Canvas Drill • Furing Adem & Bordir',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Jaket angkatan dan komunitas dengan panel warna kombinasi olive-putih, kerah tegas, dan ritsleting kuat.',
    img: '/images/jaket/jaket-olive-kombinasi.webp',
    sizeType: 'jaket',
    featuredInHero: true,
    heroPillNumber: '03',
    heroPillLabel: 'Custom Jacket',
  },

  // 4. VEST
  {
    id: 'vest-cream-lapangan',
    cat: 'vest',
    catLabel: 'Vest',
    tag: 'FAVORIT KKN',
    name: 'Vest Lapangan Cream Ekspedisi',
    priceShort: 'Mulai 125K',
    priceFull: 'Mulai Rp 125.000',
    material: 'American Drill / Ripstop • Multi-Pocket Utilitas',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Rompi lapangan fungsional dengan saku kargo rapi dan bordir instansi. Nyaman untuk agenda KKN, pengabdian, dan liputan.',
    img: '/images/vest/vest-cream-lapangan.webp',
    sizeType: 'jaket',
    featuredInHero: true,
    heroPillNumber: '04',
    heroPillLabel: 'Vest & Jersey',
  },
  {
    id: 'vest-olive-kkn',
    cat: 'vest',
    catLabel: 'Vest',
    tag: 'OUTDOOR READY',
    name: 'Vest KKN & Komunitas Olive',
    priceShort: 'Mulai 125K',
    priceFull: 'Mulai Rp 125.000',
    material: 'Drill Premium • Saku Depan & Bordir Logo',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Potongan rompi modern warna sage/olive yang mudah dipadukan dengan kemeja putih maupun kaos tim.',
    img: '/images/vest/vest-olive-kkn.webp',
    sizeType: 'jaket',
  },
  {
    id: 'vest-cream-mun',
    cat: 'vest',
    catLabel: 'Vest',
    tag: 'MULTI POCKET',
    name: 'Vest Organisasi Cream UNEJ',
    priceShort: 'Mulai 125K',
    priceFull: 'Mulai Rp 125.000',
    material: 'American Drill • Saku Kargo & Bordir Komputer',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Rompi organisasi kampus warna cream khaki dengan banyak saku fungsional dan bordir logo rapi.',
    img: '/images/vest/vest-cream-mun.webp',
    sizeType: 'jaket',
  },
  {
    id: 'vest-cream-komunitas',
    cat: 'vest',
    catLabel: 'Vest',
    tag: 'YOUTH CREW',
    name: 'Vest Komunitas Pemuda Cream',
    priceShort: 'Mulai 125K',
    priceFull: 'Mulai Rp 125.000',
    material: 'Drill Premium • Sablon Punggung & Bordir Dada',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Rompi seragam komunitas sosial untuk kegiatan lapangan dan aksi berbagi.',
    img: '/images/vest/vest-cream-komunitas.webp',
    sizeType: 'jaket',
  },
  {
    id: 'vest-maroon-kkn',
    cat: 'vest',
    catLabel: 'Vest',
    tag: 'PENGABDIAN',
    name: 'Vest Lapangan Maroon Tim',
    priceShort: 'Mulai 125K',
    priceFull: 'Mulai Rp 125.000',
    material: 'Ripstop / American Drill • Bordir Instansi',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Rompi lapangan warna maroon tegas yang nyaman dipakai tim pengabdian dan KKN.',
    img: '/images/vest/vest-maroon-kkn.webp',
    sizeType: 'jaket',
  },

  // 5. JERSEY
  {
    id: 'jersey-putih-navy',
    cat: 'jersey',
    catLabel: 'Jersey',
    tag: 'FULL SUBLIM',
    name: 'Jersey Tim Putih Navy Full Print',
    priceShort: 'Mulai 95K',
    priceFull: 'Mulai Rp 95.000',
    material: 'Dryfit Milano / Benzema • Sublimasi Anti-Luntur',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Jersey tim olahraga sekolah, kampus, dan komunitas dengan motif tajam, ringan, dan cepat menyerap keringat.',
    img: '/images/jersey/jersey-putih-navy.webp',
    sizeType: 'kaos',
  },
  {
    id: 'jersey-cream-rektorcup',
    cat: 'jersey',
    catLabel: 'Jersey',
    tag: 'CUSTOM NOMOR',
    name: 'Jersey Rektor Cup Cream Navy',
    priceShort: 'Mulai 95K',
    priceFull: 'Mulai Rp 95.000',
    material: 'Dryfit Premium • Bebas Custom Nama & Nomor',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Jersey turnamen kampus lengkap dengan nomor punggung dan detail kerah custom tanpa biaya tambahan warna.',
    img: '/images/jersey/jersey-cream-rektorcup.webp',
    sizeType: 'kaos',
  },
  {
    id: 'jersey-fantasy-2025',
    cat: 'jersey',
    catLabel: 'Jersey',
    tag: 'EVENT STAGE',
    name: 'Jersey Event Putih Fantasy 2025',
    priceShort: 'Mulai 95K',
    priceFull: 'Mulai Rp 95.000',
    material: 'Dryfit Milano • Full Sublimasi Anti-Luntur',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Jersey panitia dan event musik/kampus dengan bahan ringan, adem, dan warna cetak tajam.',
    img: '/images/jersey/jersey-fantasy-2025.webp',
    sizeType: 'kaos',
  },
  {
    id: 'jersey-lmn-cgtk',
    cat: 'jersey',
    catLabel: 'Jersey',
    tag: 'PANITIA BESAR',
    name: 'Jersey Angkatan LMN × CGTK',
    priceShort: 'Mulai 95K',
    priceFull: 'Mulai Rp 95.000',
    material: 'Dryfit Benzema • Motif Custom Full Print',
    lead: '2–3 Minggu • Min. 12 Pcs',
    desc: 'Jersey seragam angkatan dan kepanitiaan skala besar dengan motif grafis penuh warna dan jahitan rapi.',
    img: '/images/jersey/jersey-lmn-cgtk.webp',
    sizeType: 'kaos',
  },

  // 6. LANYARD
  {
    id: 'lanyard-ungu-pkkmb',
    cat: 'lanyard',
    catLabel: 'Lanyard',
    tag: 'MULAI 5K',
    name: 'Lanyard & ID Card PKKMB 5K',
    priceShort: 'Mulai 5K',
    priceFull: 'Mulai Rp 5.000',
    material: 'Kain Tisu 2cm×90cm • Full Print + Pengait Besi',
    lead: '3–7 Hari • Min. 24 Pcs',
    desc: 'Paket lanyard printing full color dan ID card panitia/peserta dengan pengait besi kokoh serta hasil cetak warna pekat.',
    img: '/images/lanyard/lanyard-ungu-pkkmb.webp',
    sizeType: 'lanyard',
    featuredInHero: true,
    heroPillNumber: '05',
    heroPillLabel: 'Lanyard 5K',
  },
  {
    id: 'lanyard-coklat-fisip',
    cat: 'lanyard',
    catLabel: 'Lanyard',
    tag: 'PAKET LENGKAP',
    name: 'Lanyard Organisasi + Card Holder',
    priceShort: 'Mulai 7K',
    priceFull: 'Mulai Rp 7.000',
    material: 'Kain Tisu 2cm×90cm • Pengait Besi + Case Transparan',
    lead: '3–7 Hari • Min. 24 Pcs',
    desc: 'Tali lanyard custom warna earth-tone lengkap dengan card holder bening dan kartu nama anggota organisasi.',
    img: '/images/lanyard/lanyard-coklat-fisip.webp',
    sizeType: 'lanyard',
  },
  {
    id: 'id-card-pormaba',
    cat: 'lanyard',
    catLabel: 'Lanyard',
    tag: 'ID CARD PVC',
    name: 'ID Card Panitia Event Full Color',
    priceShort: 'Mulai 5K',
    priceFull: 'Mulai Rp 5.000',
    material: 'PVC 54×86mm (0,95mm) • Cetak 2 Sisi Tajam',
    lead: '3–7 Hari • Min. 24 Pcs',
    desc: 'Cetak ID card panitia berbahan PVC tebal dengan foto, nama, divisi, dan QR code acara. Tajam, anti-luntur, dan siap pakai.',
    img: '/images/lanyard/id-card-pormaba.webp',
    sizeType: 'lanyard',
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'min-order',
    title: 'Min. Order Santai (12 pcs)',
    desc: 'Nggak harus pesan ratusan. Mulai 12 pcs sudah bisa produksi custom untuk satu divisi atau panitia.',
    surfaceClass: 'bg-softPeach',
    iconName: 'package-check',
  },
  {
    id: 'bahan-jujur',
    title: 'Bahan Nggak Asal',
    desc: 'Kain sesuai kesepakatan awal, mulai dari Combed 24s dan 30s asli, Nagata, American, atau Unione Drill, hingga Taslan dan Dryfit.',
    surfaceClass: 'bg-sageMist',
    iconName: 'layers',
  },
  {
    id: 'detail-presisi',
    title: 'Detail Presisi',
    desc: 'Bordir komputer padat, sablon tajam, dan QC berlapis sebelum dikemas agar siap langsung dipakai.',
    surfaceClass: 'bg-warmSand',
    iconName: 'scissors',
  },
  {
    id: 'kirim-nusantara',
    title: 'Kirim ke Seluruh Indonesia',
    desc: 'Workshop berlokasi di Jl. Jawa 2B No. 5, Sumbersari, Jember. Siap diambil langsung di tempat atau dikirim aman ke seluruh Indonesia.',
    surfaceClass: 'bg-softOat',
    iconName: 'truck',
  },
];

export const ORDER_FLOW: OrderStep[] = [
  {
    step: '01',
    title: 'Konsultasi',
    desc: 'Sebelum dealing, konsultasikan desain serta rekomendasi bahan via DM Instagram, WhatsApp (0852 3155 6501), atau datang langsung ke Jl. Jawa 2B No. 5, Sumbersari, Jember.',
    highlight: 'Gratis Konsultasi',
    badgeSurface: 'bg-softPeach',
    iconName: 'message',
  },
  {
    step: '02',
    title: 'Pembayaran DP',
    desc: 'Setelah desain dan bahan fix disepakati, lakukan pembayaran DP sebagai jaminan minimal 50% melalui transfer atau langsung di workshop.',
    highlight: 'DP Min. 50%',
    badgeSurface: 'bg-sageMist',
    iconName: 'wallet',
  },
  {
    step: '03',
    title: 'Produksi',
    desc: 'Durasi proses produksi tergantung kondisi dan antrian, akan disampaikan sebelum order. Umumnya memakan waktu 2 hingga 3 minggu dan dapat dinegosiasikan.',
    highlight: 'Umumnya 2 hingga 3 Minggu',
    badgeSurface: 'bg-warmSand',
    iconName: 'factory',
  },
  {
    step: '04',
    title: 'Pelunasan',
    desc: 'Pelunasan pembayaran dilakukan ketika proses produksi sudah selesai sepenuhnya melalui tahap QC dan siap untuk dikirim atau diambil.',
    highlight: 'Setelah Selesai QC',
    badgeSurface: 'bg-softOat',
    iconName: 'check',
  },
  {
    step: '05',
    title: 'Pengiriman',
    desc: 'Untuk customer luar daerah, hasil produksi dikirim via jasa pengiriman terpercaya. Area Jember dan sekitarnya bisa langsung diambil di workshop kami.',
    highlight: 'Ambil / Kirim',
    badgeSurface: 'bg-softPeach',
    iconName: 'truck',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Minimal order berapa pcs di Rising Sun Konveksi?',
    answer:
      'Untuk PDH/PDL, kaos, jaket, vest, dan jersey minimal order mulai dari 12 pcs per desain. Khusus lanyard & ID card minimal 24 pcs.',
  },
  {
    id: 'faq-2',
    question: 'Apakah bisa pesan kalau belum punya desain siap cetak?',
    answer:
      'Bisa banget! Cukup konsultasi lewat WhatsApp (0852-3155-6501) atau datang ke Jl. Jawa 2B No. 5, Sumbersari, Jember untuk diskusi desain dan rekomendasi bahan.',
  },
  {
    id: 'faq-3',
    question: 'Berapa DP dan estimasi waktu pengerjaan?',
    answer:
      'Pembayaran DP minimal 50% setelah desain & bahan fix. Durasi produksi umumnya 2 hingga 3 minggu (bisa dinegosiasikan sesuai deadline & antrian), dan pelunasan dilakukan saat barang selesai siap kirim.',
  },
  {
    id: 'faq-4',
    question: 'Apakah melayani pengiriman ke luar Jember & sponsorship kampus?',
    answer:
      'Ya! Customer luar daerah dikirim lewat jasa pengiriman, sementara area Jember bisa diambil langsung di workshop. Untuk panitia event kampus/komunitas, silakan ajukan lewat Sponsorship Hub.',
  },
];
