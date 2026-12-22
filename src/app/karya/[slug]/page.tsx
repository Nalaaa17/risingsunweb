'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  CATEGORY_CASE_STUDIES,
  MATERIAL_GUIDES,
  PRODUCTS,
  SIZE_CHARTS,
  type Product,
  type SizeCode,
} from '@/data/siteData';
import { getGeneralConsultWaUrl } from '@/lib/whatsapp';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { HorizontalGallery } from '@/components/HorizontalGallery';
import { QuickViewDrawer } from '@/components/QuickViewDrawer';
import { Footer } from '@/components/Footer';

const SIZE_CODES: SizeCode[] = ['S', 'M', 'L', 'XL', 'XXL'];

export default function KaryaDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const study = CATEGORY_CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) {
    notFound();
  }

  const items = PRODUCTS.filter(
    (p) =>
      p.cat === study.slug || (study.slug === 'workshirt' && p.cat === 'pdl'),
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<SizeCode>('L');
  const [kaosFit, setKaosFit] = useState<'kaos' | 'kaos-oversized'>('kaos');

  const isLanyard = study.sizeType === 'lanyard';
  const activeChartKey =
    study.sizeType === 'kaos' ? kaosFit : study.sizeType;
  const sizeChart = SIZE_CHARTS[activeChartKey];

  const guideKey =
    study.slug === 'pdh' || study.slug === 'workshirt' || study.slug === 'jas-lab'
      ? 'pdh'
      : study.slug === 'kaos' || study.slug === 'polo'
        ? 'kaos'
        : study.slug === 'lanyard'
          ? 'lanyard'
          : null;
  const materialGuide = guideKey ? MATERIAL_GUIDES[guideKey] : null;

  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Tentang Kami', href: '/tentang' },
          { label: 'Hasil Kami', href: '/karya' },
          { label: study.title },
        ]}
      />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-4 pb-10 pt-5 sm:px-6 lg:px-8 lg:pb-14 lg:pt-6">

        {/* Editorial Case-Study Header */}
        <header className="max-w-3xl">
          <span className="inline-block rounded-full bg-softPeach px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-coral">
            {study.editorialTag}
          </span>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
            {study.title}
          </h1>
          <p className="mt-4 font-serif text-2xl italic text-warmGray sm:text-3xl">
            {study.headline}
          </p>
          <p className="mt-4 text-base leading-relaxed text-warmGray">
            {study.summary}
          </p>

          {/* Key Metadata Strip */}
          <div className="mt-7 flex flex-wrap gap-3">
            <div className="clay-card rounded-2xl bg-white px-5 py-3">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-warmGray">
                Estimasi Harga
              </span>
              <span className="text-sm font-extrabold text-coral">
                {study.priceStart}
              </span>
            </div>
            <div className="clay-card rounded-2xl bg-white px-5 py-3">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-warmGray">
                Waktu Produksi
              </span>
              <span className="text-sm font-extrabold text-espresso">
                {study.leadTime}
              </span>
            </div>
            <div className="clay-card rounded-2xl bg-white px-5 py-3">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-warmGray">
                Minimal Order
              </span>
              <span className="text-sm font-extrabold text-espresso">
                {study.minOrder}
              </span>
            </div>
          </div>
        </header>

        {/* Native Horizontal Scrolling Gallery with Keyboard Support */}
        <section className="mt-12">
          <HorizontalGallery
            items={items}
            label={`Galeri ${study.title}`}
            onSelectItem={setSelectedProduct}
          />
        </section>

        {/* Size Chart & Material Guide Section */}
        <section className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="clay-card rounded-[28px] bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold text-espresso">
                {isLanyard ? 'Spesifikasi Standar (All Size)' : sizeChart.title}
              </h2>

              {study.sizeType === 'kaos' && (
                <div className="flex rounded-full bg-warmSand p-1">
                  <button
                    type="button"
                    onClick={() => setKaosFit('kaos')}
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      kaosFit === 'kaos'
                        ? 'bg-espresso text-white'
                        : 'text-warmGray'
                    }`}
                  >
                    Regular
                  </button>
                  <button
                    type="button"
                    onClick={() => setKaosFit('kaos-oversized')}
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      kaosFit === 'kaos-oversized'
                        ? 'bg-espresso text-white'
                        : 'text-warmGray'
                    }`}
                  >
                    Oversized
                  </button>
                </div>
              )}
            </div>

            {isLanyard ? (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-linen p-4 text-sm">
                  <p className="font-extrabold text-espresso">Lanyard Kain Tisu</p>
                  <p className="mt-1 text-warmGray">
                    Lebar 2 cm × Panjang 90 cm, cetak full print 2 sisi, pengait besi + stopper putar.
                  </p>
                </div>
                <div className="rounded-2xl bg-linen p-4 text-sm">
                  <p className="font-extrabold text-espresso">ID Card PVC</p>
                  <p className="mt-1 text-warmGray">
                    Ukuran 54 × 86 mm dengan ketebalan 0,95 mm, cetak 2 sisi tajam.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="mt-5 grid grid-cols-5 gap-2">
                  {SIZE_CODES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={selectedSize === size}
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-2xl py-2.5 text-xs font-extrabold sm:text-sm ${
                        selectedSize === size
                          ? 'clay-pill-active rounded-2xl'
                          : 'bg-warmSand text-espresso hover:bg-softOat'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-espresso/10 text-[11px] font-bold uppercase tracking-wider text-warmGray">
                        {sizeChart.columns.map((col) => (
                          <th key={col} className="pb-2.5 pr-3">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-espresso/6 tabular-nums">
                      {sizeChart.rows.map((row) => (
                        <tr
                          key={row.size}
                          onClick={() => setSelectedSize(row.size)}
                          className={`cursor-pointer ${
                            row.size === selectedSize
                              ? 'bg-softPeach/70 font-bold text-espresso'
                              : 'text-warmGray hover:bg-linen'
                          }`}
                        >
                          <td className="py-2.5 pl-2 pr-3 font-extrabold text-espresso">
                            {row.size}
                          </td>
                          <td className="py-2.5 pr-3">{row.width}</td>
                          <td className="py-2.5 pr-3">{row.length}</td>
                          <td className="py-2.5 pr-2">{row.extra ?? '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {materialGuide && (
              <div className="clay-card rounded-[28px] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-extrabold text-espresso">
                  Panduan Bahan
                </h2>
                <div className="mt-4 space-y-3">
                  {materialGuide.map((mat) => (
                    <div key={mat.name} className="rounded-2xl bg-linen p-4 text-xs">
                      <p className="font-extrabold text-espresso">{mat.name}</p>
                      <p className="mt-1 text-warmGray">{mat.summary}</p>
                      <p className="mt-1 font-semibold text-emeraldDeep">
                        {mat.bestFor}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="clay-card rounded-[28px] bg-softPeach p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-espresso">
                Tertarik Produksi {study.title}?
              </h2>
              <p className="mt-2 text-sm text-warmGray">
                Kirim brief pesanan untuk estimasi detail atau langsung chat
                admin WhatsApp kami.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/kontak?service=${study.slug}`}
                  className="clay-btn-coral inline-flex items-center gap-2 px-5 py-3 text-xs font-bold"
                >
                  <span>Isi Brief Pesanan</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </Link>
                <a
                  href={getGeneralConsultWaUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clay-btn-sand inline-flex items-center gap-2 px-5 py-3 text-xs font-bold"
                >
                  <MessageCircle className="h-4 w-4 text-coral" strokeWidth={2.2} />
                  <span>Chat WA</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Next Category Navigation */}
        <div className="mt-16 border-t border-espresso/10 pt-8">
          <Link
            href={`/karya/${study.nextSlug}`}
            className="group flex items-center justify-between rounded-[24px] bg-white p-6 shadow-[0_10px_24px_-14px_rgba(30,27,24,0.1)] transition-transform hover:-translate-y-0.5"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-warmGray">
                Kategori Berikutnya
              </span>
              <p className="mt-1 text-2xl font-extrabold text-espresso group-hover:text-coral">
                {study.nextTitle}
              </p>
            </div>
            <span className="clay-badge flex h-11 w-11 items-center justify-center bg-softPeach text-coral">
              <ArrowRight className="h-5 w-5" strokeWidth={2.2} />
            </span>
          </Link>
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
