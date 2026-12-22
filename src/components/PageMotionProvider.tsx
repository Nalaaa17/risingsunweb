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
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const isFirstMount = useRef(true);

  // Start top progress bar immediately when user clicks any internal navigation link
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const handleLinkClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as HTMLElement | null)?.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/') || anchor.target === '_blank') return;

      const targetPath = href.split('?')[0].split('#')[0];
      if (targetPath === pathname) return;

      const bar = progressBarRef.current;
      if (!bar) return;

      gsap.killTweensOf(bar);
      gsap.set(bar, { scaleX: 0, opacity: 1 });
      gsap.to(bar, {
        scaleX: 0.72,
        duration: 0.55,
        ease: 'power2.out',
      });
    };

    document.addEventListener('click', handleLinkClick, true);
    return () => document.removeEventListener('click', handleLinkClick, true);
  }, [pathname]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const root = wrapperRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // 0. Complete top progress bar on route navigation (skip initial mount handled by Opening)
      const bar = progressBarRef.current;
      if (isFirstMount.current) {
        isFirstMount.current = false;
      } else if (bar) {
        gsap.killTweensOf(bar);
        gsap.timeline()
          .to(bar, {
            scaleX: 1,
            opacity: 1,
            duration: 0.35,
            ease: 'power2.inOut',
          })
          .to(bar, {
            opacity: 0,
            duration: 0.25,
            ease: 'power1.out',
            delay: 0.08,
          })
          .set(bar, { scaleX: 0 });
      }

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
    <>
      {/* Top Route Transition Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-[3px] overflow-hidden"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#EE8137] via-coral to-[#FF5588] opacity-0 shadow-[0_0_10px_rgba(234,38,97,0.6)]"
        />
      </div>
      <div ref={wrapperRef} className="min-h-screen">
        {children}
      </div>
    </>
  );
}
