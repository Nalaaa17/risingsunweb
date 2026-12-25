'use client';

import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { PRODUCTS, type Product } from '@/data/siteData';
import {
  deterministicShuffle,
  EXTRA_CUSTOMER_PHOTOS,
  mapProductToMediaCategories,
  MEDIA_FILTER_TABS,
  type CustomerPhoto,
  type MediaProductFilter,
} from '@/data/customerMedia';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { QuickViewDrawer } from '@/components/QuickViewDrawer';
import { Footer } from '@/components/Footer';

const ALL_HASIL_PHOTOS: CustomerPhoto[] = deterministicShuffle(
  [
    ...EXTRA_CUSTOMER_PHOTOS,
    ...PRODUCTS.map((p) => ({
      id: `prod-${p.id}`,
      src: p.img,
      alt: p.name,
      categories: mapProductToMediaCategories(p),
      product: p,
    })),
  ],
  2026,
);

export default function HasilKamiPage() {
  const [activeFilter, setActiveFilter] = useState<MediaProductFilter>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<CustomerPhoto | null>(null);

  const photos = useMemo(() => ALL_HASIL_PHOTOS, []);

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
        <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-5 sm:px-8 lg:px-12 lg:pt-6">
          <header className="max-w-2xl">
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl">
              Hasil{' '}
              <span className="font-serif font-normal italic text-coral">
                Kami.
              </span>
            </h1>
          </header>

          {/* Filter Berdasarkan Produk */}
          <div className="mt-7 flex flex-wrap gap-2">
            {MEDIA_FILTER_TABS.map((tab) => {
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

          {/* Galeri 5 Kolom Masonry Acak — Highlight & Blur Sesuai Filter */}
          <div className="mt-8 columns-2 gap-4 sm:columns-3 md:columns-4 lg:columns-5">
            {photos.map((photo) => {
              const isMatched =
                activeFilter === 'all' ||
                photo.categories.includes(activeFilter);

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    if (!isMatched) return;
                    if (photo.product) {
                      setSelectedProduct(photo.product);
                    } else {
                      setLightboxPhoto(photo);
                    }
                  }}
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

      <QuickViewDrawer
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Photo Lightbox for Customer Docs */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.alt}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/85 p-4"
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
