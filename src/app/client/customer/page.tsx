'use client';

import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { PRODUCTS, type Product } from '@/data/siteData';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Footer } from '@/components/Footer';

type CustomerProductFilter =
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

interface CustomerPhoto {
  id: string;
  src: string;
  alt: string;
  categories: Exclude<CustomerProductFilter, 'all'>[];
}

const FILTER_TABS: { id: CustomerProductFilter; label: string }[] = [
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

const EXTRA_CUSTOMER_PHOTOS: CustomerPhoto[] = [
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
];

function mapProductToCustomerCategories(
  product: Product,
): Exclude<CustomerProductFilter, 'all'>[] {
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

function deterministicShuffle<T>(items: T[], seed = 42): T[] {
  const arr = [...items];
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const ALL_CUSTOMER_PHOTOS: CustomerPhoto[] = deterministicShuffle(
  [
    ...EXTRA_CUSTOMER_PHOTOS,
    ...PRODUCTS.map((p) => ({
      id: `prod-${p.id}`,
      src: p.img,
      alt: p.name,
      categories: mapProductToCustomerCategories(p),
    })),
  ],
  2026,
);

export default function CustomerPage() {
  const [activeFilter, setActiveFilter] = useState<CustomerProductFilter>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<CustomerPhoto | null>(null);

  const photos = useMemo(() => ALL_CUSTOMER_PHOTOS, []);

  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Client', href: '/client' },
          { label: 'Customer' },
        ]}
      />
      <main id="main-content" tabIndex={-1}>
        <div className="mx-auto max-w-[1440px] px-4 pb-14 pt-5 sm:px-8 lg:px-12 lg:pt-6">
          <header className="max-w-2xl">
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl">
              Customer{' '}
              <span className="font-serif font-normal italic text-coral">
                Kami.
              </span>
            </h1>
          </header>

          {/* Filter Berdasarkan Produk yang Dipakai */}
          <div className="mt-7 flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 text-xs font-bold sm:text-sm ${
                    isActive ? 'clay-pill-active' : 'clay-pill-idle'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Galeri Foto Customer 5 Kolom Acak — Highlight & Blur Sesuai Filter */}
          <div className="mt-8 columns-2 gap-4 sm:columns-3 md:columns-4 lg:columns-5">
            {photos.map((photo) => {
              const isMatched =
                activeFilter === 'all' ||
                photo.categories.includes(activeFilter);

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => isMatched && setLightboxPhoto(photo)}
                  disabled={!isMatched}
                  aria-label={photo.alt}
                  className={`group mb-4 block w-full break-inside-avoid overflow-hidden rounded-[20px] bg-white transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
                    isMatched
                      ? 'cursor-pointer opacity-100 shadow-[0_12px_28px_-14px_rgba(30,27,24,0.16)] hover:-translate-y-1'
                      : 'pointer-events-none scale-[0.98] opacity-35 blur-[5px] grayscale-[20%]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`block h-auto w-full transition-transform duration-500 ease-out ${
                      isMatched ? 'group-hover:scale-[1.02]' : ''
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Clean Photo Lightbox */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.alt}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/80 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Tutup foto"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-espresso shadow-lg transition-transform hover:scale-105"
          >
            <X className="h-5 w-5" strokeWidth={2.2} />
          </button>
          <img
            src={lightboxPhoto.src}
            alt={lightboxPhoto.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-[24px] object-contain shadow-2xl"
          />
        </div>
      )}

      <Footer />
    </div>
  );
}
