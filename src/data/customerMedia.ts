import type { Product } from '@/data/siteData';

export type MediaProductFilter =
  | 'all'
  | 'pdh'
  | 'workshirt'
  | 'kaos'
  | 'polo'
  | 'jaket'
  | 'jersey'
  | 'jas-lab'
  | 'totebag'
  | 'lanyard';

export interface CustomerPhoto {
  id: string;
  src: string;
  alt: string;
  categories: Exclude<MediaProductFilter, 'all'>[];
  product?: Product;
}

export interface CustomerVideo {
  id: string;
  src: string;
  label: string;
  categories: Exclude<MediaProductFilter, 'all'>[];
}

export const MEDIA_FILTER_TABS: { id: MediaProductFilter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'pdh', label: 'PDH' },
  { id: 'workshirt', label: 'WorkShirt' },
  { id: 'kaos', label: 'Kaos' },
  { id: 'polo', label: 'Polo' },
  { id: 'jaket', label: 'Jaket' },
  { id: 'jersey', label: 'Jersey' },
  { id: 'jas-lab', label: 'Jas Lab' },
  { id: 'totebag', label: 'Totebag / Tas Serut' },
  { id: 'lanyard', label: 'Lanyard' },
];

export const CUSTOMER_VIDEOS: CustomerVideo[] = [
  {
    id: 'vid-01',
    src: '/videos/customer/customer-vid-01.mp4',
    label: 'Event Melarikan Diri — Kaos Custom',
    categories: ['kaos'],
  },
  {
    id: 'vid-02',
    src: '/videos/customer/customer-vid-02.mp4',
    label: 'Bordir Komputer PDH Abu-abu',
    categories: ['pdh', 'workshirt'],
  },
  {
    id: 'vid-03',
    src: '/videos/customer/customer-vid-03.mp4',
    label: 'Sablon Kaos Putih',
    categories: ['kaos'],
  },
  {
    id: 'vid-04',
    src: '/videos/customer/customer-vid-04.mp4',
    label: 'Hasil Sablon Kaos Hitam',
    categories: ['kaos'],
  },
];

export const EXTRA_CUSTOMER_PHOTOS: CustomerPhoto[] = [
  {
    id: 'cust-01',
    src: '/images/customer/customer-01.webp',
    alt: 'Customer WorkShirt Olive Humas',
    categories: ['workshirt', 'pdh'],
  },
  {
    id: 'cust-02',
    src: '/images/customer/customer-02.webp',
    alt: 'Customer Kaos Cream & Lanyard Event',
    categories: ['kaos', 'lanyard'],
  },
  {
    id: 'cust-03',
    src: '/images/customer/customer-03.webp',
    alt: 'Customer WorkShirt & Lanyard Envista',
    categories: ['workshirt', 'lanyard'],
  },
  {
    id: 'cust-04',
    src: '/images/customer/customer-04.webp',
    alt: 'Customer Jersey & Lanyard Rektor Cup 25',
    categories: ['jersey', 'lanyard'],
  },
  {
    id: 'cust-05',
    src: '/images/customer/customer-05.webp',
    alt: 'Customer PDH Fakultas Hukum',
    categories: ['pdh'],
  },
  {
    id: 'cust-06',
    src: '/images/customer/customer-06.webp',
    alt: 'Customer WorkShirt Biru Slate & Lanyard',
    categories: ['workshirt', 'lanyard'],
  },
  {
    id: 'cust-07',
    src: '/images/customer/customer-07.webp',
    alt: 'Customer Kaos Dekan Cup FISIP & Lanyard',
    categories: ['kaos', 'lanyard'],
  },
  {
    id: 'cust-08',
    src: '/images/customer/customer-08.webp',
    alt: 'Customer Jaket Olive Kombinasi Putih',
    categories: ['jaket'],
  },
  {
    id: 'cust-09',
    src: '/images/customer/customer-09.webp',
    alt: 'Customer PDH Coklat Cream',
    categories: ['pdh'],
  },
  {
    id: 'cust-10',
    src: '/images/customer/customer-10.webp',
    alt: 'Customer Kaos Maroon & Lanyard UNEJ Competition',
    categories: ['kaos', 'lanyard'],
  },
  {
    id: 'cust-11',
    src: '/images/customer/customer-11.webp',
    alt: 'Customer Kaos Lari Pacer Melarikan Diri',
    categories: ['kaos', 'jersey'],
  },
  {
    id: 'cust-12',
    src: '/images/customer/customer-12.webp',
    alt: 'Customer Kaos Slate Blue Rise & Shine',
    categories: ['kaos'],
  },
  {
    id: 'cust-13',
    src: '/images/customer/customer-13.webp',
    alt: 'Customer Jersey Ungu Cream Rektor Cup 25',
    categories: ['jersey', 'lanyard'],
  },
  {
    id: 'cust-14',
    src: '/images/customer/customer-14.webp',
    alt: 'Customer WorkShirt Sky Blue Outdoor',
    categories: ['workshirt', 'pdh'],
  },
  {
    id: 'cust-15',
    src: '/images/customer/customer-15.webp',
    alt: 'Customer Kaos Komunitas Marsihaposan',
    categories: ['kaos'],
  },
  {
    id: 'cust-16',
    src: '/images/customer/customer-16.webp',
    alt: 'Customer Kaos Dekan Cup Futsal FISIP 2025 & Lanyard',
    categories: ['kaos', 'lanyard'],
  },
  {
    id: 'cust-17',
    src: '/images/customer/customer-17.webp',
    alt: 'Customer Kaos Putih HIMAKES x KEMENSOS',
    categories: ['kaos'],
  },
  {
    id: 'cust-18',
    src: '/images/customer/customer-18.webp',
    alt: 'Customer Kaos Hitam Arkesma 24 & Lanyard',
    categories: ['kaos', 'lanyard'],
  },
  {
    id: 'cust-19',
    src: '/images/customer/customer-19.webp',
    alt: 'Customer PDH & WorkShirt Cream Kombinasi Biru',
    categories: ['pdh', 'workshirt'],
  },
  {
    id: 'cust-20',
    src: '/images/customer/customer-20.webp',
    alt: 'Customer Lanyard & ID Card PPMB FISIP 2025',
    categories: ['lanyard'],
  },
  {
    id: 'cust-21',
    src: '/images/customer/customer-21.webp',
    alt: 'Customer Lanyard & ID Card KKN Kolaboratif 219 Pocangan',
    categories: ['lanyard'],
  },
  {
    id: 'cust-22',
    src: '/images/customer/customer-22.webp',
    alt: 'Customer Lanyard & ID Card KKN Kolaboratif Nguter-Pasirian 2025',
    categories: ['lanyard'],
  },
  {
    id: 'cust-23',
    src: '/images/customer/customer-23.webp',
    alt: 'Customer Lanyard & ID Card Pengurus UKMK',
    categories: ['lanyard'],
  },
  {
    id: 'cust-24',
    src: '/images/customer/customer-24.webp',
    alt: 'Customer Lanyard & ID Card Panitia Engineering',
    categories: ['lanyard'],
  },
  {
    id: 'cust-25',
    src: '/images/customer/customer-25.webp',
    alt: 'Customer Kaos Putih & Lanyard ID Card Event',
    categories: ['kaos', 'lanyard'],
  },
  {
    id: 'cust-26',
    src: '/images/customer/customer-26.webp',
    alt: 'Customer Lanyard & ID Card FISIP Genuine 4.0',
    categories: ['lanyard'],
  },
  {
    id: 'cust-27',
    src: '/images/customer/customer-27.webp',
    alt: 'Customer PDH Putih HIMAHI & Lanyard',
    categories: ['pdh', 'lanyard'],
  },
  {
    id: 'cust-28',
    src: '/images/customer/customer-28.webp',
    alt: 'Customer PDH Navy Fakultas Teknik UNEJ',
    categories: ['pdh', 'workshirt'],
  },
  {
    id: 'cust-29',
    src: '/images/customer/customer-29.webp',
    alt: 'Customer PDH Putih FISIP UNEJ',
    categories: ['pdh'],
  },
  {
    id: 'cust-30',
    src: '/images/customer/customer-30.webp',
    alt: 'Customer PDH Sky Blue Rektorat UNEJ',
    categories: ['pdh', 'workshirt'],
  },
  {
    id: 'cust-31',
    src: '/images/customer/customer-31.webp',
    alt: 'Customer PDH Putih HIMAHI Outdoor',
    categories: ['pdh'],
  },
];

export function mapProductToMediaCategories(
  product: Product,
): Exclude<MediaProductFilter, 'all'>[] {
  if (product.cat === 'pdl' || product.cat === 'workshirt') return ['workshirt'];
  if (product.cat === 'vest' || product.cat === 'jaket') return ['jaket'];
  if (
    product.cat === 'pdh' ||
    product.cat === 'kaos' ||
    product.cat === 'polo' ||
    product.cat === 'jersey' ||
    product.cat === 'jas-lab' ||
    product.cat === 'totebag' ||
    product.cat === 'lanyard'
  ) {
    return [product.cat];
  }
  return ['pdh'];
}

export function deterministicShuffle<T>(items: T[], seed = 2026): T[] {
  const arr = [...items];
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
