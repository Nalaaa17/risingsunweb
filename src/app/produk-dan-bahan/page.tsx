'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Layers, Ruler } from 'lucide-react';
import {
  CATEGORY_CASE_STUDIES,
  MATERIAL_GUIDES,
  SIZE_CHARTS,
  type SizeChartType,
} from '@/data/siteData';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductPhoto } from '@/components/ProductPhoto';
import { Footer } from '@/components/Footer';

const MATERIAL_GROUPS: {
  id: 'pdh' | 'kaos' | 'lanyard';
  title: string;
  subtitle: string;
  badgeClass: string;
}[] = [
  {
    id: 'pdh',
    title: 'Bahan PDH, PDL & Vest',
    subtitle: 'Karakteristik kain drill untuk seragam organisasi dan lapangan.',
    badgeClass: 'bg-softPeach text-coral',
  },
  {
    id: 'kaos',
    title: 'Bahan Kaos Custom & Event',
    subtitle: 'Pilihan gramasi Cotton Combed 100% asli untuk kenyamanan harian.',
    badgeClass: 'bg-sageMist text-emeraldDeep',
  },
  {
    id: 'lanyard',
    title: 'Bahan Lanyard & ID Card',
    subtitle: 'Material cetak tajam dan tahan lama untuk panitia dan seminar.',
    badgeClass: 'bg-warmSand text-espresso',
  },
];

const EXTRA_MATERIALS = [
  {
    name: 'Taslan / Ripstop (Vest & Jaket)',
    summary:
      'Ringan, kuat, tidak mudah sobek, dan tahan angin untuk aktivitas outdoor.',
    bestFor: 'Cocok untuk vest KKN, jaket lapangan, dan tim ekspedisi.',
  },
  {
    name: 'Dryfit Milano / Benzema (Jersey)',
    summary:
      'Berpori halus, cepat menyerap serta menguapkan keringat, dan mendukung cetak sublimasi penuh.',
    bestFor: 'Cocok untuk jersey futsal, turnamen kampus, dan komunitas lari.',
  },
];

const SIZE_TABS: { id: SizeChartType; label: string }[] = [
  { id: 'pdh', label: 'PDH / PDL' },
  { id: 'kaos', label: 'Kaos Regular' },
  { id: 'kaos-oversized', label: 'Kaos Oversized' },
  { id: 'jaket', label: 'Jaket & Vest' },
  { id: 'lanyard', label: 'Lanyard & ID Card' },
];

export default function ProdukDanBahanPage() {
  const [activeSize, setActiveSize] = useState<SizeChartType>('pdh');
  const currentChart = SIZE_CHARTS[activeSize];

  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Produk & Bahan' }]}
      />
      <main id="main-content" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-5 sm:px-6 lg:px-8 lg:pt-6">
          {/* Header */}
          <header className="max-w-3xl">
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              Produk &amp;{' '}
              <span className="font-serif font-normal italic text-coral">
                Pilihan Bahan.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-warmGray sm:text-lg">
              Kenali setiap lini produk Rising Sun Konveksi beserta karakteristik
              kain dan panduan ukuran resmi sebelum memulai produksi tim kamu.
            </p>
          </header>

          {/* Lini Produk */}
          <section aria-labelledby="produk-heading" className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2
                  id="produk-heading"
                  className="text-2xl font-extrabold tracking-tight text-espresso sm:text-3xl"
                >
                  Lini Produk{' '}
                  <span className="font-serif font-normal italic text-coral">
                    Unggulan
                  </span>
                </h2>
                <p className="mt-1 text-sm text-warmGray">
                  Klik kategori untuk melihat galeri hasil produksi atau buat
                  brief pesanan langsung.
                </p>
              </div>
              <Link
                href="/karya"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-coral hover:underline"
              >
                <span>Lihat semua arsip karya</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORY_CASE_STUDIES.map((item) => (
                <article
                  key={item.slug}
                  className="clay-card flex flex-col overflow-hidden rounded-[26px] bg-white"
                >
                  <Link
                    href={`/karya/${item.slug}`}
                    className="block overflow-hidden"
                  >
                    {item.coverImg ? (
                      <ProductPhoto
                        src={item.coverImg}
                        alt={item.title}
                        categoryLabel={item.editorialTag}
                        aspectClass="aspect-[4/3]"
                        className="transition-transform duration-300 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-warmSand via-linen to-softOat p-6 text-center">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-coral">
                          {item.editorialTag}
                        </span>
                        <p className="mt-1.5 text-lg font-extrabold text-espresso">
                          {item.title}
                        </p>
                        <span className="mt-1.5 text-xs font-medium text-warmGray">
                          Foto produk segera menyusul
                        </span>
                      </div>
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-coral">
                        {item.editorialTag}
                      </span>
                      <h3 className="mt-1.5 text-xl font-extrabold text-espresso">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-warmGray">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-espresso/8 pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-espresso">
                        <span>{item.priceStart}</span>
                        <span className="text-warmGray">
                          {item.minOrder} • {item.leadTime}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center gap-2.5">
                        <Link
                          href={`/karya/${item.slug}`}
                          className="clay-btn-sand flex-1 py-2.5 text-center text-xs font-bold"
                        >
                          Detail &amp; Galeri
                        </Link>
                        <Link
                          href={`/kontak?service=${item.slug}`}
                          className="clay-btn-coral flex-1 py-2.5 text-center text-xs font-bold"
                        >
                          Pesan Sekarang
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Panduan Bahan */}
          <section aria-labelledby="bahan-heading" className="mt-16">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emeraldDeep">
              <Layers className="h-4 w-4" strokeWidth={2.2} />
              <span>Spesifikasi Kain</span>
            </div>
            <h2
              id="bahan-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-espresso sm:text-3xl"
            >
              Panduan Memilih{' '}
              <span className="font-serif font-normal italic text-coral">
                Bahan
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-warmGray">
              Semua bahan sesuai kesepakatan awal—tidak diganti diam-diam saat
              produksi berlangsung.
            </p>

            <div className="mt-8 space-y-8">
              {MATERIAL_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="clay-card rounded-[28px] bg-white p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${group.badgeClass}`}
                      >
                        {group.title}
                      </span>
                      <p className="mt-2 text-sm text-warmGray">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {MATERIAL_GUIDES[group.id].map((mat) => (
                      <div
                        key={mat.name}
                        className="rounded-2xl bg-linen p-5 ring-1 ring-espresso/6"
                      >
                        <h3 className="text-base font-extrabold text-espresso">
                          {mat.name}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-warmGray">
                          {mat.summary}
                        </p>
                        <p className="mt-3 flex items-start gap-1.5 text-xs font-bold text-emeraldDeep">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            strokeWidth={2.2}
                          />
                          <span>{mat.bestFor}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Bahan Outdoor & Olahraga */}
              <div className="clay-card rounded-[28px] bg-white p-6 sm:p-8">
                <span className="inline-block rounded-full bg-softOat px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-espresso">
                  Bahan Vest, Jaket &amp; Jersey
                </span>
                <p className="mt-2 text-sm text-warmGray">
                  Material teknis untuk kebutuhan lapangan, ekspedisi, dan
                  olahraga.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {EXTRA_MATERIALS.map((mat) => (
                    <div
                      key={mat.name}
                      className="rounded-2xl bg-linen p-5 ring-1 ring-espresso/6"
                    >
                      <h3 className="text-base font-extrabold text-espresso">
                        {mat.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-warmGray">
                        {mat.summary}
                      </p>
                      <p className="mt-3 flex items-start gap-1.5 text-xs font-bold text-emeraldDeep">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          strokeWidth={2.2}
                        />
                        <span>{mat.bestFor}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Size Chart */}
          <section aria-labelledby="sizechart-heading" className="mt-16">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
              <Ruler className="h-4 w-4" strokeWidth={2.2} />
              <span>Panduan Ukuran</span>
            </div>
            <h2
              id="sizechart-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-espresso sm:text-3xl"
            >
              Size Chart{' '}
              <span className="font-serif font-normal italic text-coral">
                Resmi
              </span>
            </h2>

            <div className="mt-5 flex flex-wrap gap-2">
              {SIZE_TABS.map((tab) => {
                const isActive = activeSize === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveSize(tab.id)}
                    className={`px-4 py-2 text-xs font-bold sm:text-sm ${
                      isActive ? 'clay-pill-active' : 'clay-pill-idle'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="clay-card mt-6 overflow-hidden rounded-[28px] bg-white p-6 sm:p-8">
              <h3 className="text-lg font-extrabold text-espresso">
                {currentChart.title}
              </h3>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[460px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-espresso/10 text-xs font-bold uppercase tracking-wider text-warmGray">
                      {currentChart.columns.map((col) => (
                        <th key={col} className="py-3 pr-4">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-espresso/6">
                    {currentChart.rows.map((row) => (
                      <tr key={row.size} className="font-semibold text-espresso">
                        <td className="py-3 pr-4 font-extrabold text-coral">
                          {row.size}
                        </td>
                        <td className="py-3 pr-4">{row.width}</td>
                        <td className="py-3 pr-4">{row.length}</td>
                        <td className="py-3 pr-4 text-warmGray">{row.extra}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="mt-5 space-y-1.5 text-xs text-warmGray">
                {currentChart.notes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
