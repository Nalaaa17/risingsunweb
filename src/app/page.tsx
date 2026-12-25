'use client';

import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { CATEGORY_CASE_STUDIES } from '@/data/siteData';
import { getGeneralConsultWaUrl } from '@/lib/whatsapp';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { CategoryCarousel } from '@/components/CategoryCarousel';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const featuredStudies = CATEGORY_CASE_STUDIES.filter((s) => Boolean(s.coverImg));

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-linen text-espresso">
      {/* Warm Ambient Canvas Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[620px] bg-[radial-gradient(ellipse_60%_50%_at_78%_28%,rgba(255,187,145,0.45),transparent_70%),radial-gradient(ellipse_45%_40%_at_15%_18%,rgba(255,242,226,0.9),transparent_70%)]"
      />

      <div className="relative z-10">
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <HeroSection />

          {/* Large Category Panels Carousel (Links to /karya/[slug]) */}
          <section
            aria-labelledby="selected-work-heading"
            className="pb-8 pt-14 lg:pb-12 lg:pt-16"
          >
            <div className="reveal-up mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <div>
                <h2
                  id="selected-work-heading"
                  className="text-[30px] font-extrabold tracking-tight text-espresso sm:text-[38px]"
                >
                  Hasil{' '}
                  <span className="font-serif font-normal italic text-coral">
                    Kami
                  </span>
                </h2>
                <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-warmGray sm:text-base">
                  Pilih kategori untuk melihat galeri produksi konveksi Jember,
                  pilihan bahan, dan size chart.
                </p>
              </div>
              <Link
                href="/karya"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-coral hover:underline sm:text-sm"
              >
                <span>Lihat semua hasil kami</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>
            </div>

            <CategoryCarousel studies={featuredStudies} />
          </section>

          {/* Contained Contact / Order Brief Callout */}
          <section className="reveal-up mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
            <div className="clay-card flex flex-col items-start justify-between gap-6 rounded-[32px] bg-softPeach p-8 sm:flex-row sm:items-center sm:p-12">
              <div className="max-w-xl">
                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-espresso sm:text-4xl">
                  Siap Produksi untuk{' '}
                  <span className="font-serif font-normal italic text-coral">
                    Tim Kamu?
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-warmGray sm:text-base">
                  Susun brief pesanan atau pengajuan sponsorship dalam 1 menit,
                  lalu kirim langsung ke admin WhatsApp kami di Jember.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getGeneralConsultWaUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clay-btn-coral inline-flex shrink-0 items-center gap-2 px-6 py-4 text-sm font-bold"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                  <span>Konsultasi WhatsApp</span>
                </a>
                <Link
                  href="/produk-dan-bahan"
                  className="clay-btn-sand inline-flex shrink-0 items-center gap-2 px-6 py-4 text-sm font-bold"
                >
                  <span>Cek Produk &amp; Bahan</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
