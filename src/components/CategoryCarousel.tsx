'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { CategoryCaseStudy } from '@/data/siteData';
import { ProductPhoto } from '@/components/ProductPhoto';

interface CategoryCarouselProps {
  studies: CategoryCaseStudy[];
}

export function CategoryCarousel({ studies }: CategoryCarouselProps) {
  const total = studies.length;
  const tripled = useMemo(
    () => [...studies, ...studies, ...studies],
    [studies]
  );

  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  // Start in the middle copy so both left and right neighbors are always visible
  const [virtualIndex, setVirtualIndex] = useState(total);
  const [isPaused, setIsPaused] = useState(false);

  // Mouse drag state
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const movedRef = useRef(false);
  const teleportTimerRef = useRef<number | null>(null);

  const getCenteredScrollLeft = useCallback((idx: number) => {
    const track = trackRef.current;
    const card = cardRefs.current[idx];
    if (!track || !card) return 0;
    return card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
  }, []);

  const jumpToVirtual = useCallback(
    (idx: number) => {
      const track = trackRef.current;
      if (!track) return;
      track.scrollTo({
        left: getCenteredScrollLeft(idx),
        behavior: 'auto',
      });
      setVirtualIndex(idx);
    },
    [getCenteredScrollLeft]
  );

  const slideToVirtual = useCallback(
    (nextIdx: number) => {
      const track = trackRef.current;
      if (!track) return;

      if (teleportTimerRef.current !== null) {
        window.clearTimeout(teleportTimerRef.current);
        teleportTimerRef.current = null;
      }

      const clamped = Math.max(0, Math.min(nextIdx, tripled.length - 1));
      track.scrollTo({
        left: getCenteredScrollLeft(clamped),
        behavior: 'smooth',
      });
      setVirtualIndex(clamped);

      // Silently re-center into the middle copy after the smooth scroll finishes
      if (clamped >= total * 2 || clamped < total) {
        const normalized = total + (((clamped % total) + total) % total);
        teleportTimerRef.current = window.setTimeout(() => {
          jumpToVirtual(normalized);
          teleportTimerRef.current = null;
        }, 520);
      }
    },
    [getCenteredScrollLeft, jumpToVirtual, total, tripled.length]
  );

  // Center the initial middle-copy card on mount and on resize
  useEffect(() => {
    jumpToVirtual(total);
    const onResize = () => {
      const normalized = total + (((virtualIndex % total) + total) % total);
      jumpToVirtual(normalized);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (teleportTimerRef.current !== null) {
        window.clearTimeout(teleportTimerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  const handleNext = useCallback(() => {
    slideToVirtual(virtualIndex + 1);
  }, [slideToVirtual, virtualIndex]);

  const handlePrev = useCallback(() => {
    slideToVirtual(virtualIndex - 1);
  }, [slideToVirtual, virtualIndex]);

  // Continuous rightward auto-advance every 3.8 seconds
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      slideToVirtual(virtualIndex + 1);
    }, 3800);

    return () => window.clearInterval(timer);
  }, [isPaused, slideToVirtual, total, virtualIndex]);

  // Sync active index during manual swipe/drag
  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || teleportTimerRef.current !== null) return;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = virtualIndex;
    let minDistance = Infinity;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(trackCenter - cardCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== virtualIndex) {
      setVirtualIndex(closestIdx);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    isDraggingRef.current = true;
    movedRef.current = false;
    startXRef.current = e.pageX - track.offsetLeft;
    scrollLeftRef.current = track.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!isDraggingRef.current || !track) return;
    const x = e.pageX - track.offsetLeft;
    const walk = x - startXRef.current;
    if (Math.abs(walk) > 6) {
      movedRef.current = true;
    }
    track.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    // If user dragged into outer copies, normalize quietly once settled
    if (virtualIndex >= total * 2 || virtualIndex < total) {
      const normalized = total + (((virtualIndex % total) + total) % total);
      window.setTimeout(() => jumpToVirtual(normalized), 250);
    }
  };

  const activeDotIndex = ((virtualIndex % total) + total) % total;

  return (
    <div
      className="relative mt-10 w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        handleMouseUpOrLeave();
      }}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Left Arrow Button */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Geser kategori ke kiri"
        className="clay-btn-sand absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-espresso shadow-[0_12px_28px_rgba(30,27,24,0.18)] transition-transform hover:scale-105 hover:text-coral sm:left-6 sm:h-12 sm:w-12 lg:left-10"
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={2.4} />
      </button>

      {/* Right Arrow Button */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Geser kategori ke kanan"
        className="clay-btn-sand absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-espresso shadow-[0_12px_28px_rgba(30,27,24,0.18)] transition-transform hover:scale-105 hover:text-coral sm:right-6 sm:h-12 sm:w-12 lg:right-10"
      >
        <ChevronRight className="h-5 w-5" strokeWidth={2.4} />
      </button>

      {/* Full-Width 1-Row Infinite Center-Focused Carousel */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        aria-label="Karya per kategori"
        role="region"
        className="flex cursor-grab snap-x snap-mandatory items-center gap-5 overflow-x-auto pb-8 pt-4 select-none active:cursor-grabbing sm:gap-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {tripled.map((study, idx) => {
          const isActive = idx === virtualIndex;
          return (
            <Link
              key={`${study.slug}-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              href={`/karya/${study.slug}`}
              draggable={false}
              onClick={(e) => {
                if (movedRef.current) {
                  e.preventDefault();
                  return;
                }
                if (!isActive) {
                  e.preventDefault();
                  slideToVirtual(idx);
                }
              }}
              className={`group block w-[86vw] max-w-[660px] shrink-0 snap-center overflow-hidden rounded-[32px] bg-white transition-all duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:w-[70vw] md:w-[58vw] lg:w-[46vw] ${
                isActive
                  ? 'z-20 scale-100 opacity-100 blur-0 shadow-[0_28px_60px_-16px_rgba(30,27,24,0.22)]'
                  : 'z-10 scale-[0.86] opacity-55 blur-[2.5px] shadow-[0_10px_24px_-12px_rgba(30,27,24,0.1)] hover:opacity-80'
              }`}
            >
              {study.coverImg ? (
                <ProductPhoto
                  src={study.coverImg}
                  alt={study.title}
                  categoryLabel={study.editorialTag}
                  aspectClass="aspect-[4/3]"
                  isPortrait={study.coverPortrait}
                  objectPos={study.coverPos}
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-warmSand via-linen to-softOat p-6 text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-coral">
                    {study.editorialTag}
                  </span>
                  <p className="mt-2 text-2xl font-extrabold text-espresso">
                    {study.title}
                  </p>
                  <span className="mt-2 text-xs font-medium text-warmGray">
                    Foto produk segera menyusul
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between gap-4 p-6 sm:p-7">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-warmGray">
                    {study.editorialTag}
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-espresso transition-colors group-hover:text-coral sm:text-2xl">
                    {study.title}
                  </h3>
                </div>
                <span className="clay-badge flex h-12 w-12 shrink-0 items-center justify-center bg-softPeach text-coral transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-5 w-5" strokeWidth={2.2} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Centered Progress Dots */}
      <div
        className="mt-1 flex items-center justify-center gap-2"
        aria-label="Indikator slide kategori"
      >
        {studies.map((study, idx) => {
          const isActive = idx === activeDotIndex;
          return (
            <button
              key={study.slug}
              type="button"
              aria-label={`Lihat kategori ${study.title}`}
              aria-current={isActive ? 'true' : undefined}
              onClick={() => slideToVirtual(total + idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-coral'
                  : 'w-2.5 bg-sandstone hover:bg-warmGray/50'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
