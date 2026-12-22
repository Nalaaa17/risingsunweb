'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type Product } from '@/data/siteData';
import { ProductPhoto } from '@/components/ProductPhoto';

interface HorizontalGalleryProps {
  items: Product[];
  label: string;
  onSelectItem?: (item: Product) => void;
}

export function HorizontalGallery({
  items,
  label,
  onSelectItem,
}: HorizontalGalleryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const count = items.length;

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const handleScroll = () => {
      const children = Array.from(el.children) as HTMLElement[];
      if (children.length === 0) return;

      // Report final count at actual end of track
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
        setCurrentIndex(children.length - 1);
        return;
      }

      let closestIdx = 0;
      let minDist = Infinity;
      children.forEach((child, idx) => {
        const dist = Math.abs(child.offsetLeft - el.scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setCurrentIndex(closestIdx);
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToIndex = (targetIdx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(count - 1, targetIdx));
    const child = el.children[clamped] as HTMLElement | undefined;
    if (!child) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    el.scrollTo({
      left: child.offsetLeft,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
    setCurrentIndex(clamped);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToIndex(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToIndex(currentIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      scrollToIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      scrollToIndex(count - 1);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="space-y-4 rounded-[28px] focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4 focus-visible:ring-offset-linen"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-bold tabular-nums text-warmGray">
          {currentIndex + 1} / {count} Foto Produksi
        </span>

        {count > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToIndex(currentIndex - 1)}
              disabled={currentIndex === 0}
              aria-label="Foto sebelumnya"
              className="clay-badge flex h-10 w-10 items-center justify-center bg-warmSand text-espresso transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(currentIndex + 1)}
              disabled={currentIndex >= count - 1}
              aria-label="Foto berikutnya"
              className="clay-badge flex h-10 w-10 items-center justify-center bg-warmSand text-espresso transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <figure
            key={item.id}
            onClick={() => onSelectItem?.(item)}
            className="w-[86%] shrink-0 snap-start overflow-hidden rounded-[26px] bg-white shadow-[0_14px_34px_-14px_rgba(30,27,24,0.14)] sm:w-[68%] lg:w-[56%]"
          >
            <ProductPhoto
              src={item.img}
              alt={item.name}
              categoryLabel={item.catLabel}
              aspectClass="aspect-[4/3]"
              isPortrait={item.isPortrait}
              priority
            />
            <figcaption className="flex items-center justify-between gap-3 px-5 py-3.5 text-xs">
              <span className="font-extrabold text-espresso">{item.name}</span>
              <span className="font-semibold text-warmGray">
                {item.material.split('•')[0]?.trim()}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
