export type SizeChartType = 'kaos' | 'kaos-oversized' | 'pdh' | 'jaket' | 'lanyard';
export type SizeCode = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface SizeDimensionRow {
  size: SizeCode;
  width: string;
  length: string;
  extra?: string;
}

export interface SizeChartSpec {
  type: SizeChartType;
  title: string;
  unit: string;
  columns: string[];
  rows: SizeDimensionRow[];
  notes: string[];
}

export interface MaterialOption {
  name: string;
  summary: string;
  bestFor: string;
}

export const SIZE_CHARTS: Record<SizeChartType, SizeChartSpec> = {
  kaos: {
    type: 'kaos',
    title: 'Size Chart T-Shirt Regular',
    unit: 'cm',
    columns: ['Ukuran', 'Lebar', 'Panjang', 'Keterangan'],
    rows: [
      { size: 'S', width: '45 cm', length: '61 cm', extra: 'Regular Fit' },
      { size: 'M', width: '48 cm', length: '66 cm', extra: 'Regular Fit' },
      { size: 'L', width: '51 cm', length: '70 cm', extra: 'Regular Fit' },
      { size: 'XL', width: '54 cm', length: '72 cm', extra: 'Regular Fit' },
      { size: 'XXL', width: '57 cm', length: '73 cm', extra: 'Regular Fit' },
    ],
    notes: [
      'Toleransi jahitan 1–2 cm.',
      'Upsize naik 3 cm dari ukuran di bawahnya.',
      'Opsi Longsleeve +10k.',
    ],
  },
  'kaos-oversized': {
    type: 'kaos-oversized',
    title: 'Size Chart T-Shirt Oversized',
    unit: 'cm',
    columns: ['Ukuran', 'Lebar', 'Panjang', 'Keterangan'],
    rows: [
      { size: 'S', width: '51 cm', length: '69 cm', extra: 'Oversized Cut' },
      { size: 'M', width: '55 cm', length: '71 cm', extra: 'Oversized Cut' },
      { size: 'L', width: '59 cm', length: '63 cm', extra: 'Oversized Cut' },
      { size: 'XL', width: '63 cm', length: '73 cm', extra: 'Oversized Cut' },
      { size: 'XXL', width: 'Custom', length: 'Custom', extra: 'Hubungi Admin' },
    ],
    notes: ['Toleransi jahitan 1–2 cm.'],
  },
  pdh: {
    type: 'pdh',
    title: 'Size Chart PDH / PDL Organisasi',
    unit: 'cm',
    columns: ['Ukuran', 'Lebar', 'Panjang', 'Keterangan'],
    rows: [
      { size: 'S', width: '48 cm', length: '65 cm', extra: 'Standard Fit' },
      { size: 'M', width: '50 cm', length: '67 cm', extra: 'Standard Fit' },
      { size: 'L', width: '52 cm', length: '69 cm', extra: 'Standard Fit' },
      { size: 'XL', width: '55 cm', length: '73 cm', extra: 'Standard Fit' },
      { size: 'XXL', width: '58 cm', length: '76 cm', extra: 'Standard Fit' },
    ],
    notes: [
      'Toleransi jahitan 1–2 cm.',
      'Tersedia pilihan lengan pendek & lengan panjang.',
    ],
  },
  jaket: {
    type: 'jaket',
    title: 'Size Chart Jaket & Vest Lapangan',
    unit: 'cm',
    columns: ['Ukuran', 'Lebar', 'Panjang', 'Lengan'],
    rows: [
      { size: 'S', width: '52 cm', length: '65 cm', extra: '59 cm' },
      { size: 'M', width: '55 cm', length: '68 cm', extra: '61 cm' },
      { size: 'L', width: '58 cm', length: '71 cm', extra: '63 cm' },
      { size: 'XL', width: '61 cm', length: '73 cm', extra: '64 cm' },
      { size: 'XXL', width: '64 cm', length: '76 cm', extra: '66 cm' },
    ],
    notes: [
      'Toleransi jahitan 1–2 cm.',
      'Untuk Vest, acuan mengikuti Lebar & Panjang badan.',
    ],
  },
  lanyard: {
    type: 'lanyard',
    title: 'Spesifikasi Lanyard & ID Card',
    unit: 'cm',
    columns: ['Varian', 'Lebar', 'Panjang', 'Kelengkapan'],
    rows: [
      { size: 'S', width: '2.0 cm', length: '90 cm', extra: 'Kain Tisu • Full Print' },
      { size: 'M', width: '2.0 cm', length: '90 cm', extra: 'Tisu + Pengait Besi' },
      { size: 'L', width: '2.0 cm', length: '90 cm', extra: '+ Stopper Putar' },
      { size: 'XL', width: '54×86 mm', length: '0.95 mm', extra: 'ID Card PVC Tebal' },
      { size: 'XXL', width: '2 cm + PVC', length: '90 cm', extra: 'Paket Lanyard + ID Card' },
    ],
    notes: [
      'Lanyard: Kain Tisu lembut, pengait besi kokoh, cetak full print 2 sisi (2 cm × 90 cm).',
      'ID Card: Bahan PVC ukuran 54×86 mm dengan ketebalan 0,95 mm.',
    ],
  },
};

export const MATERIAL_GUIDES: Record<'pdh' | 'kaos' | 'lanyard', MaterialOption[]> = {
  pdh: [
    {
      name: 'Nagata Drill',
      summary:
        'Dominan katun dibanding polyester; halus, lembut, tebal tapi tidak panas, dan menyerap keringat.',
      bestFor: 'Cocok untuk seragam PDH formal yang mengutamakan kenyamanan.',
    },
    {
      name: 'American Drill',
      summary:
        'Perbandingan katun & polyester seimbang; tahan kusut, sedikit kaku, dan nyaman untuk aktivitas padat.',
      bestFor: 'Cocok untuk PDH semi-formal kegiatan indoor / aktivitas rutin.',
    },
    {
      name: 'Unione Drill',
      summary:
        'Dominan polyester; ketebalan sedang, tidak mudah kusut, namun lebih kaku dan terasa lebih hangat.',
      bestFor: 'Cocok untuk kebutuhan anggaran terbatas / pemakaian waktu singkat.',
    },
  ],
  kaos: [
    {
      name: 'Cotton Combed 24s',
      summary: 'Gramasi 175–185 gsm. Tidak terlalu tebal/tipis dengan struktur yang kokoh.',
      bestFor: 'Cocok untuk daily use indoor maupun outdoor.',
    },
    {
      name: 'Cotton Combed 30s',
      summary: 'Gramasi 140–150 gsm. Tekstur halus, lembut, tipis & ringan.',
      bestFor: 'Cocok digunakan saat cuaca panas atau event aktif.',
    },
  ],
  lanyard: [
    {
      name: 'Lanyard Kain Tisu',
      summary: 'Lebar 2 cm, panjang 90 cm, cetak full print tajam dengan pengait besi.',
      bestFor: 'Nyaman di leher untuk panitia, seminar, dan peserta event.',
    },
    {
      name: 'ID Card Bahan PVC',
      summary: 'Ukuran standar 54×86 mm dengan ketebalan 0,95 mm.',
      bestFor: 'Kaku, awet, dan hasil cetak warna solid.',
    },
  ],
};
