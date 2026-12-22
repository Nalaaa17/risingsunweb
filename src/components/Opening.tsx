'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

export function Opening() {
  const pathname = usePathname();
  const [isActive, setIsActive] = useState(true);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const isFirstMount = useRef(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const dismiss = () => {
      window.sessionStorage.setItem('rs_opening_seen', '1');
      window.dispatchEvent(new Event('rs-opening-done'));
      setIsActive(false);
    };

    if (prefersReduced) {
      const id = window.requestAnimationFrame(dismiss);
      return () => window.cancelAnimationFrame(id);
    }

    const firstMount = isFirstMount.current;
    isFirstMount.current = false;

    const root = rootRef.current;
    const bar = barRef.current;
    const wordmark = wordmarkRef.current;
    if (!root || !bar || !wordmark) return;

    const showId = window.requestAnimationFrame(() => setIsActive(true));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const watchdog = window.setTimeout(dismiss, firstMount ? 4200 : 2800);

    const ctx = gsap.context(() => {
      gsap.killTweensOf([root, bar, wordmark]);

      const tl = gsap.timeline({
        onComplete: dismiss,
      });

      if (firstMount) {
        gsap.set(root, { yPercent: 0, autoAlpha: 1 });
        gsap.set(bar, { scaleX: 0 });

        tl.fromTo(
          wordmark,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
        )
          .fromTo(
            bar,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.7, ease: 'power2.inOut' },
            '-=0.2',
          )
          .to(root, {
            yPercent: 100,
            duration: 0.55,
            ease: 'power3.inOut',
            delay: 0.12,
          });
      } else {
        gsap.set(root, { yPercent: -100, autoAlpha: 1 });
        gsap.set(bar, { scaleX: 0 });
        gsap.set(wordmark, { y: 16, opacity: 0 });

        // 1. Turun dari atas menutupi layar
        tl.to(root, {
          yPercent: 0,
          duration: 0.35,
          ease: 'power3.out',
        })
          // 2. Wordmark masuk
          .to(
            wordmark,
            {
              y: 0,
              opacity: 1,
              duration: 0.25,
              ease: 'power2.out',
            },
            '-=0.12',
          )
          // 3. Bar di tengah bergerak mengisi penuh
          .to(
            bar,
            {
              scaleX: 1,
              duration: 0.55,
              ease: 'power2.inOut',
            },
            '-=0.08',
          )
          // 4. Turun ke bawah membuka halaman baru
          .to(root, {
            yPercent: 100,
            duration: 0.48,
            ease: 'power3.inOut',
            delay: 0.08,
          });
      }
    }, rootRef);

    return () => {
      window.cancelAnimationFrame(showId);
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(watchdog);
      ctx.revert();
    };
  }, [pathname]);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-hidden={!isActive}
      aria-label="Memuat Rising Sun Konveksi Jember"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between bg-espresso px-6 py-8 text-linen ${
        isActive ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
      }`}
    >
      <div className="flex w-full max-w-6xl items-center justify-between text-xs font-bold uppercase tracking-[0.2em] text-linen/60">
        <span>Jember, Jawa Timur</span>
        <button
          type="button"
          onClick={() => {
            window.sessionStorage.setItem('rs_opening_seen', '1');
            window.dispatchEvent(new Event('rs-opening-done'));
            setIsActive(false);
          }}
          className="rounded-full border border-linen/20 px-4 py-1.5 text-[11px] font-bold text-linen transition-colors hover:bg-linen hover:text-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        >
          Lewati
        </button>
      </div>

      <div ref={wordmarkRef} className="text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-softPeach/80">
          Custom Apparel &amp; Merchandise
        </p>
        <p className="mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl">
          RISING SUN{' '}
          <span className="font-serif font-normal italic text-coral">
            Convect.
          </span>
        </p>
        <div className="mx-auto mt-6 h-1 w-48 overflow-hidden rounded-full bg-linen/15">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-coral"
          />
        </div>
      </div>

      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-linen/50">
        Made to Represent
      </p>
    </div>
  );
}
