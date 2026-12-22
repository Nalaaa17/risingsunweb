'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function PageMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const root = wrapperRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // 1. Page transition entrance on every route navigation
      gsap.fromTo(
        root,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // 2. Scroll-down reveal for explicit .reveal-up elements
      const revealEls = gsap.utils.toArray<HTMLElement>('.reveal-up', root);
      revealEls.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // 3. Automatic scroll-down reveal for subpage sections & cards
      const mainEl = root.querySelector('main');
      if (mainEl) {
        const autoSections = Array.from(
          mainEl.querySelectorAll<HTMLElement>(':scope > section')
        ).filter(
          (sec, index) =>
            !(pathname === '/' && index === 0) &&
            !sec.classList.contains('reveal-up')
        );

        autoSections.forEach((sec) => {
          gsap.fromTo(
            sec,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: sec,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });

        // Staggered card entrance inside grids (e.g., /karya, /layanan, /tentang)
        const grids = mainEl.querySelectorAll<HTMLElement>('.grid');
        grids.forEach((grid) => {
          const cards = Array.from(grid.children) as HTMLElement[];
          if (cards.length === 0) return;
          gsap.fromTo(
            cards,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.07,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: grid,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
      }
    }, wrapperRef);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [pathname]);

  return (
    <div ref={wrapperRef} className="min-h-screen">
      {children}
    </div>
  );
}
