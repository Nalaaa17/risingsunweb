'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function Opening() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const alreadyShown =
      typeof window !== 'undefined' &&
      window.sessionStorage.getItem('rs_opening_seen') === '1';

    if (prefersReduced || alreadyShown) {
      const id = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(id);
    }

    const dismiss = () => {
      window.sessionStorage.setItem('rs_opening_seen', '1');
      window.dispatchEvent(new Event('rs-opening-done'));
      setVisible(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Watchdog cap at 4.2s
    const watchdog = window.setTimeout(dismiss, 4200);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: dismiss,
      });

      tl.fromTo(
        wordmarkRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }
      )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75, ease: 'power2.inOut' },
          '-=0.25'
        )
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.65,
          ease: 'power3.inOut',
          delay: 0.15,
        });
    }, rootRef);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(watchdog);
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Memuat Rising Sun Konveksi Jember"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-espresso px-6 py-8 text-linen"
    >
      <div className="flex w-full max-w-6xl items-center justify-between text-xs font-bold uppercase tracking-[0.2em] text-linen/60">
        <span>Jember, Jawa Timur</span>
        <button
          type="button"
          onClick={() => {
            window.sessionStorage.setItem('rs_opening_seen', '1');
            window.dispatchEvent(new Event('rs-opening-done'));
            setVisible(false);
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
