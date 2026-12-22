'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_CASE_STUDIES } from '@/data/siteData';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AdvantagesSection } from '@/components/AdvantagesSection';
import { CategoryCarousel } from '@/components/CategoryCarousel';
import { Footer } from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-linen text-espresso">
      {/* Warm Ambient Canvas Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[620px] bg-[radial-gradient(ellipse_60%_50%_at_78%_28%,rgba(253,238,232,0.85),transparent_70%),radial-gradient(ellipse_45%_40%_at_15%_18%,rgba(244,237,226,0.7),transparent_70%)]"
      />

      <div className="relative z-10">
        <Navbar />
        <main id="main-content" ref={mainRef} tabIndex={-1}>
          <HeroSection />

          {/* Large Category Panels Carousel (Links to /karya/[slug]) */}
          <section
            aria-labelledby="selected-work-heading"
            className="pb-8 pt-14 lg:pb-12 lg:pt-16"
          >
            <div className="reveal-up mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <h2
                id="selected-work-heading"
                className="text-[30px] font-extrabold tracking-tight text-espresso sm:text-[38px]"
              >
                Karya per{' '}
                <span className="font-serif font-normal italic text-coral">
                  Kategori
                </span>
              </h2>
              <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-warmGray sm:text-base">
                Pilih kategori untuk melihat galeri produksi lengkap, pilihan
                bahan, dan size chart.
              </p>
            </div>

            <CategoryCarousel studies={CATEGORY_CASE_STUDIES} />
          </section>

          <AdvantagesSection />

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
              <Link
                href="/kontak"
                className="clay-btn-coral inline-flex shrink-0 items-center gap-2 px-6 py-4 text-sm font-bold"
              >
                <span>Buat Brief Pesanan</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
