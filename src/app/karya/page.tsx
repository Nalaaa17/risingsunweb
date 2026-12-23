'use client';

import { useState } from 'react';
import { PRODUCTS, type Product } from '@/data/siteData';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { QuickViewDrawer } from '@/components/QuickViewDrawer';
import { Footer } from '@/components/Footer';

type HasilFilter =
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

const FILTER_TABS: { id: HasilFilter; label: string }[] = [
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

function matchesHasilFilter(product: Product, filter: HasilFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'workshirt') return product.cat === 'pdl' || product.cat === 'workshirt';
  if (filter === 'jaket') return product.cat === 'jaket' || product.cat === 'vest';
  return product.cat === filter;
}

function deterministicShuffle<T>(items: T[], seed = 2026): T[] {
  const arr = [...items];
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const SHUFFLED_PRODUCTS = deterministicShuffle(PRODUCTS, 2026);

export default function HasilKamiPage() {
  const [activeFilter, setActiveFilter] = useState<HasilFilter>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Tentang Kami', href: '/tentang' },
          { label: 'Hasil Kami' },
        ]}
      />
      <main id="main-content" tabIndex={-1}>
        <div className="mx-auto max-w-[1440px] px-4 pb-14 pt-5 sm:px-8 lg:px-12 lg:pt-6">
          <header className="max-w-2xl">
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl">
              Hasil{' '}
              <span className="font-serif font-normal italic text-coral">
                Kami.
              </span>
            </h1>
            <h2 className="mt-2 text-sm font-semibold text-warmGray sm:text-base">
              Portofolio Produksi Konveksi Jember — PDH, WorkShirt, Kaos &amp; Lanyard
            </h2>
          </header>

          {/* Filter Berdasarkan Produk */}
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

          {/* Galeri 5 Kolom Masonry Acak Tanpa Teks — Highlight & Blur Sesuai Filter */}
          <div className="mt-8 columns-2 gap-4 sm:columns-3 md:columns-4 lg:columns-5">
            {SHUFFLED_PRODUCTS.map((product) => {
              const isMatched = matchesHasilFilter(product, activeFilter);

              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => isMatched && setSelectedProduct(product)}
                  disabled={!isMatched}
                  aria-label={product.name}
                  className={`group mb-4 block w-full break-inside-avoid overflow-hidden rounded-[20px] bg-white transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
                    isMatched
                      ? 'cursor-pointer opacity-100 shadow-[0_12px_28px_-14px_rgba(30,27,24,0.16)] hover:-translate-y-1'
                      : 'pointer-events-none scale-[0.98] opacity-35 blur-[5px] grayscale-[20%]'
                  }`}
                >
                  <img
                    src={product.img}
                    alt={product.name}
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

      <QuickViewDrawer
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <Footer />
    </div>
  );
}
