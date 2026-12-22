'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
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
  const count = items.length;
  const isCircular = count > 1;
  const slides = useMemo(
    () => (isCircular ? [...items, ...items, ...items] : items),
    [isCircular, items]
  );

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [virtualIndex, setVirtualIndex] = useState(isCircular ? count : 0);
  const [isPaused, setIsPaused] = useState(false);

  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const movedRef = useRef(false);
  const teleportTimerRef = useRef<number | null>(null);

  const getSlideLeft = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track) return 0;
    const child = track.children[idx] as HTMLElement | undefined;
    return child ? child.offsetLeft : 0;
  }, []);

  const jumpToVirtual = useCallback(
    (idx: number) => {
      const track = trackRef.current;
      if (!track) return;
      track.scrollTo({ left: getSlideLeft(idx), behavior: 'auto' });
      setVirtualIndex(idx);
    },
    [getSlideLeft]
  );

  const slideToVirtual = useCallback(
    (nextIdx: number) => {
      const track = trackRef.current;
      if (!track) return;

      if (teleportTimerRef.current !== null) {
        window.clearTimeout(teleportTimerRef.current);
        teleportTimerRef.current = null;
      }

      const clamped = Math.max(0, Math.min(nextIdx, slides.length - 1));
      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      track.scrollTo({
        left: getSlideLeft(clamped),
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      setVirtualIndex(clamped);

      if (isCircular && (clamped >= count * 2 || clamped < count)) {
        const normalized = count + (((clamped % count) + count) % count);
        teleportTimerRef.current = window.setTimeout(() => {
          jumpToVirtual(normalized);
          teleportTimerRef.current = null;
        }, 520);
      }
    },
    [count, getSlideLeft, isCircular, jumpToVirtual, slides.length]
  );

  // Align to middle copy on mount and resize
  useEffect(() => {
    if (!isCircular) return;
    jumpToVirtual(count);
    const onResize = () => {
      const normalized = count + (((virtualIndex % count) + count) % count);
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
  }, [count, isCircular]);

  // Continuous rightward auto-advance every 3.8s
  useEffect(() => {
    if (!isCircular || isPaused) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      slideToVirtual(virtualIndex + 1);
    }, 3800);

    return () => window.clearInterval(timer);
  }, [isCircular, isPaused, slideToVirtual, virtualIndex]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || teleportTimerRef.current !== null) return;
    const width = track.clientWidth;
    if (width <= 0) return;
    const closest = Math.round(track.scrollLeft / width);
    const clamped = Math.max(0, Math.min(closest, slides.length - 1));
    if (clamped !== virtualIndex) {
      setVirtualIndex(clamped);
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
    if (isCircular && (virtualIndex >= count * 2 || virtualIndex < count)) {
      const normalized = count + (((virtualIndex % count) + count) % count);
      window.setTimeout(() => jumpToVirtual(normalized), 250);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!isCircular) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      slideToVirtual(virtualIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      slideToVirtual(virtualIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      slideToVirtual(count);
    } else if (e.key === 'End') {
      e.preventDefault();
      slideToVirtual(count + count - 1);
    }
  };

  const activeIndex = isCircular
    ? ((virtualIndex % count) + count) % count
    : 0;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        handleMouseUpOrLeave();
      }}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="mx-auto max-w-4xl space-y-4 rounded-[28px] focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4 focus-visible:ring-offset-linen"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-bold tabular-nums text-warmGray">
          {activeIndex + 1} / {count} Foto Produksi
        </span>

        {isCircular && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slideToVirtual(virtualIndex - 1)}
              aria-label="Foto sebelumnya"
              className="clay-badge flex h-10 w-10 items-center justify-center bg-warmSand text-espresso transition-transform hover:-translate-y-0.5 hover:text-coral"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={() => slideToVirtual(virtualIndex + 1)}
              aria-label="Foto berikutnya"
              className="clay-badge flex h-10 w-10 items-center justify-center bg-warmSand text-espresso transition-transform hover:-translate-y-0.5 hover:text-coral"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        className="flex cursor-grab snap-x snap-mandatory overflow-x-auto rounded-[28px] pb-2 select-none active:cursor-grabbing [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((item, idx) => (
          <figure
            key={`${item.id}-${idx}`}
            onClick={() => {
              if (movedRef.current) return;
              onSelectItem?.(item);
            }}
            className="w-full shrink-0 cursor-pointer snap-start overflow-hidden rounded-[28px] bg-white shadow-[0_14px_34px_-14px_rgba(30,27,24,0.14)]"
          >
            <ProductPhoto
              src={item.img}
              alt={item.name}
              categoryLabel={item.catLabel}
              aspectClass="aspect-[16/10]"
              isPortrait={item.isPortrait}
              priority={idx < count + 2}
            />
            <figcaption className="flex items-center justify-between gap-3 px-6 py-4 text-xs sm:text-sm">
              <span className="font-extrabold text-espresso">{item.name}</span>
              <span className="font-semibold text-warmGray">
                {item.material.split('•')[0]?.trim()}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {isCircular && (
        <div
          className="flex items-center justify-center gap-2 pt-1"
          aria-label="Indikator foto produksi"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Lihat foto ${item.name}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => slideToVirtual(count + idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-coral'
                    : 'w-2 bg-sandstone hover:bg-warmGray/50'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
