'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '@/data/siteData';
import { ProductPhoto } from '@/components/ProductPhoto';

interface CatalogSectionProps {
  onSelectProduct: (product: Product) => void;
}

interface CategoryRowConfig {
  id: ProductCategory;
  title: string;
}

const CATEGORY_ROWS: CategoryRowConfig[] = [
  { id: 'pdh', title: 'PDH Organisasi' },
  { id: 'pdl', title: 'PDL Lapangan' },
  { id: 'kaos', title: 'Kaos Custom & Event' },
  { id: 'vest', title: 'Vest Lapangan' },
  { id: 'jersey', title: 'Jersey Full Print' },
  { id: 'lanyard', title: 'Lanyard & ID Card' },
];

const AUTO_SLIDE_MS = 3800;

function getCircularOffset(
  index: number,
  activeIndex: number,
  count: number
): number {
  let diff = index - activeIndex;
  if (diff > count / 2) diff -= count;
  if (diff < -count / 2) diff += count;
  return diff;
}

function PhotoOnlyCard({
  product,
  isCenter,
  onClick,
}: {
  product: Product;
  isCenter: boolean;
  onClick: () => void;
}) {
  return (
    <article
      onClick={onClick}
      className={`group cursor-pointer overflow-hidden rounded-[28px] bg-white transition-shadow duration-700 ease-out ${
        isCenter
          ? 'shadow-[0_28px_60px_-16px_rgba(30,27,24,0.28)]'
          : 'shadow-[0_12px_28px_-12px_rgba(30,27,24,0.14)]'
      }`}
    >
      <ProductPhoto
        src={product.img}
        alt={product.name}
        categoryLabel={product.catLabel}
        aspectClass="aspect-[4/3]"
        priority
      />
    </article>
  );
}

function CategorySpotlightCarousel({
  config,
  items,
  staggerMs,
  onSelectProduct,
}: {
  config: CategoryRowConfig;
  items: Product[];
  staggerMs: number;
  onSelectProduct: (product: Product) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = items.length;
  const hasMultiple = count > 1;

  useEffect(() => {
    if (isPaused || !hasMultiple) return;

    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % count);
      }, AUTO_SLIDE_MS);
    }, staggerMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [isPaused, hasMultiple, count, staggerMs]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="space-y-4"
    >
      {/* Row Header */}
      <div className="flex items-center justify-between gap-4 border-b border-espresso/6 pb-3">
        <h3 className="text-xl font-extrabold tracking-tight text-espresso sm:text-2xl">
          {config.title}
        </h3>

        {hasMultiple && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Geser ${config.title} ke kiri`}
              className="clay-badge flex h-9 w-9 items-center justify-center bg-warmSand text-espresso transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Geser ${config.title} ke kanan`}
              className="clay-badge flex h-9 w-9 items-center justify-center bg-warmSand text-espresso transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </div>
        )}
      </div>

      {/* Large Photo-Only Animated Coverflow Stage */}
      {!hasMultiple ? (
        <div className="mx-auto max-w-[580px]">
          <PhotoOnlyCard
            product={items[0]}
            isCenter
            onClick={() => onSelectProduct(items[0])}
          />
        </div>
      ) : (
        <div className="relative mx-auto h-[290px] w-full overflow-hidden sm:h-[400px] md:h-[465px]">
          {items.map((item, idx) => {
            const offset = getCircularOffset(idx, activeIndex, count);
            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;

            let transformClass =
              '-translate-x-1/2 -translate-y-1/2 scale-[0.72] opacity-0 pointer-events-none blur-[4px] z-0';
            if (isCenter) {
              transformClass =
                '-translate-x-1/2 -translate-y-1/2 scale-100 opacity-100 blur-0 z-20';
            } else if (isLeft) {
              transformClass =
                'hidden md:block -translate-x-[112%] -translate-y-1/2 scale-[0.82] opacity-55 blur-[2px] z-10';
            } else if (isRight) {
              transformClass =
                'hidden md:block translate-x-[12%] -translate-y-1/2 scale-[0.82] opacity-55 blur-[2px] z-10';
            } else if (offset < -1) {
              transformClass =
                'hidden md:block -translate-x-[160%] -translate-y-1/2 scale-[0.7] opacity-0 pointer-events-none blur-[4px] z-0';
            } else if (offset > 1) {
              transformClass =
                'hidden md:block translate-x-[60%] -translate-y-1/2 scale-[0.7] opacity-0 pointer-events-none blur-[4px] z-0';
            }

            return (
              <div
                key={item.id}
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className={`absolute left-1/2 top-1/2 w-full max-w-[370px] transition-all duration-700 sm:max-w-[500px] md:max-w-[560px] ${transformClass}`}
              >
                <PhotoOnlyCard
                  product={item}
                  isCenter={isCenter}
                  onClick={() => {
                    if (isCenter) {
                      onSelectProduct(item);
                    } else if (isLeft) {
                      goPrev();
                    } else if (isRight) {
                      goNext();
                    }
                  }}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* Subtle Progress Dots */}
      {hasMultiple && (
        <div className="flex justify-center gap-1.5">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Pilih ${item.name}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === activeIndex
                  ? 'w-6 bg-coral'
                  : 'w-1.5 bg-warmSand hover:bg-warmGray/40'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function CatalogSection({ onSelectProduct }: CatalogSectionProps) {
  return (
    <section
      id="katalog"
      aria-labelledby="katalog-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="text-center">
        <h2
          id="katalog-heading"
          className="text-[30px] font-extrabold tracking-tight text-espresso sm:text-[38px]"
        >
          Katalog Karya{' '}
          <span className="font-serif font-normal italic text-coral">
            Terbaru Kami
          </span>
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-warmGray sm:text-base">
          Klik foto untuk melihat detail produk, bahan, dan size chart.
        </p>
      </div>

      {/* Stacked Large Photo-Only Spotlight Carousels */}
      <div className="mt-12 space-y-16 sm:space-y-20">
        {CATEGORY_ROWS.map((row, idx) => {
          const rowItems = PRODUCTS.filter((p) => p.cat === row.id);
          if (rowItems.length === 0) return null;
          return (
            <CategorySpotlightCarousel
              key={row.id}
              config={row}
              items={rowItems}
              staggerMs={idx * 700}
              onSelectProduct={onSelectProduct}
            />
          );
        })}
      </div>
    </section>
  );
}
