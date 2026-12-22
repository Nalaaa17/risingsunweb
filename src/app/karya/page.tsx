'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  CATEGORY_CASE_STUDIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '@/data/siteData';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductPhoto } from '@/components/ProductPhoto';
import { QuickViewDrawer } from '@/components/QuickViewDrawer';
import { Footer } from '@/components/Footer';

const FILTER_TABS: { id: 'all' | Exclude<ProductCategory, 'jaket'>; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'pdh', label: 'PDH' },
  { id: 'pdl', label: 'PDL' },
  { id: 'kaos', label: 'Kaos' },
  { id: 'vest', label: 'Vest' },
  { id: 'jersey', label: 'Jersey' },
  { id: 'lanyard', label: 'Lanyard' },
];

export default function KaryaIndexPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | Exclude<ProductCategory, 'jaket'>>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const visibleProducts = PRODUCTS.filter((p) => {
    if (p.cat === 'jaket') return false;
    if (activeFilter === 'all') return true;
    return p.cat === activeFilter;
  });

  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs items={[{ label: 'Beranda', href: '/' }, { label: 'Karya' }]} />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-[1440px] px-4 pb-10 pt-5 sm:px-8 lg:px-12 lg:pb-14 lg:pt-6">

        <div className="max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-espresso sm:text-5xl">
            Arsip Karya{' '}
            <span className="font-serif font-normal italic text-coral">
              Produksi.
            </span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-warmGray">
            Dokumentasi hasil produksi Rising Sun Konveksi Jember. Klik foto
            untuk detail bahan &amp; size chart, atau buka halaman kategori untuk
            panduan lengkap.
          </p>
        </div>

        {/* Category Study Quick Links */}
        <div className="mt-8 flex flex-wrap gap-2">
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

        {activeFilter !== 'all' && (
          <div className="mt-5">
            <Link
              href={`/karya/${activeFilter}`}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-coral hover:underline"
            >
              <span>
                Buka halaman studi &amp; size chart{' '}
                {CATEGORY_CASE_STUDIES.find((c) => c.slug === activeFilter)?.title}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </Link>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="group cursor-pointer overflow-hidden rounded-[26px] bg-white shadow-[0_12px_28px_-14px_rgba(30,27,24,0.12)] transition-transform duration-200 hover:-translate-y-1"
            >
              <ProductPhoto
                src={product.img}
                alt={product.name}
                categoryLabel={product.catLabel}
                aspectClass="aspect-[4/3]"
                isPortrait={product.isPortrait}
              />
            </article>
          ))}
        </div>
      </main>
      <Footer />

      <QuickViewDrawer
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
