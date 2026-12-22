'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_INFO } from '@/data/siteData';
import { getGeneralConsultWaUrl } from '@/lib/whatsapp';

interface NavSubItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Produk & Bahan', href: '/produk-dan-bahan' },
  { label: 'Layanan', href: '/layanan' },
  {
    label: 'Client',
    href: '/client',
    children: [
      { label: 'Customer', href: '/client/customer' },
      { label: 'Partnership', href: '/client/partnership' },
    ],
  },
  { label: 'Article', href: '/article' },
  {
    label: 'Tentang Kami',
    href: '/tentang',
    children: [
      { label: 'Company Profile', href: '/tentang' },
      { label: 'Hasil Kami', href: '/karya' },
    ],
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const waUrl = getGeneralConsultWaUrl();

  const isPathActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(`${href}/`);

  const isItemActive = (item: NavItem) =>
    isPathActive(item.href) ||
    Boolean(item.children?.some((child) => isPathActive(child.href)));

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Reveal Navbar on top-edge cursor hover or upward wheel/touch pull at top of Homepage
  useEffect(() => {
    if (!isHome) return;

    let touchStartY = 0;

    const onMouseMove = (e: MouseEvent) => {
      if (window.scrollY > 80) return;
      if (e.clientY <= 56) {
        setManualOpen(true);
      } else if (e.clientY > 125 && !mobileOpen) {
        setManualOpen(false);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (window.scrollY <= 10 && e.deltaY < -8) {
        setManualOpen(true);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (window.scrollY <= 10) {
        const currentY = e.touches[0]?.clientY ?? 0;
        if (currentY - touchStartY > 24) {
          setManualOpen(true);
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [isHome, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen && !manualOpen && !openDropdown) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setManualOpen(false);
        setOpenDropdown(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [mobileOpen, manualOpen, openDropdown]);

  const showFullNavbar = !isHome || isScrolled || manualOpen;

  return (
    <>
      {/* Full Sticky / Slide-Down Navbar */}
      <header
        className={`${
          isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'
        } z-40 border-b border-espresso/6 bg-linen/90 backdrop-blur-md transition-transform duration-300 ease-out ${
          showFullNavbar ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex w-full items-center justify-between px-[5vw] py-3.5">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-linen"
          >
            <img
              src="/images/logo-risingsun.png"
              alt={BRAND_INFO.name}
              className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-10"
            />
          </Link>

          {/* Quiet Pill Desktop Navigation */}
          <nav
            ref={navRef}
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 rounded-full bg-warmSand/75 p-1.5 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = isItemActive(item);
              if (item.children) {
                const isOpen = openDropdown === item.label;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === item.label ? null : item.label,
                        )
                      }
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-coral xl:px-3.5 xl:text-sm ${
                        active
                          ? 'bg-espresso text-linen'
                          : 'text-warmGray hover:bg-white/70 hover:text-espresso'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={2.2}
                      />
                    </button>

                    {isOpen && (
                      <div
                        role="menu"
                        className="absolute left-0 top-full z-50 pt-2"
                      >
                        <div className="clay-card min-w-[190px] rounded-2xl bg-white p-1.5 shadow-lg">
                          {item.children.map((sub) => {
                            const subActive = isPathActive(sub.href);
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                role="menuitem"
                                onClick={() => {
                                  setOpenDropdown(null);
                                  setManualOpen(false);
                                }}
                                className={`block rounded-xl px-3.5 py-2 text-xs font-bold transition-colors xl:text-sm ${
                                  subActive
                                    ? 'bg-softPeach text-coral'
                                    : 'text-espresso hover:bg-warmSand'
                                }`}
                              >
                                {sub.label}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setOpenDropdown(null);
                    setManualOpen(false);
                  }}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-coral xl:px-3.5 xl:text-sm ${
                    active
                      ? 'bg-espresso text-linen'
                      : 'text-warmGray hover:bg-white/70 hover:text-espresso'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA, Collapse (if manually opened on Home) & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-btn-coral hidden items-center gap-2 whitespace-nowrap px-4 py-2.5 text-xs font-bold lg:inline-flex xl:px-5 xl:text-sm"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
              <span>Konsultasi WA</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="clay-badge flex h-10 w-10 items-center justify-center bg-warmSand text-espresso lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={2} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="border-t border-espresso/5 bg-linen px-4 pb-5 pt-3 lg:hidden">
            <nav
              aria-label="Navigasi mobile"
              className="clay-card flex flex-col gap-1 rounded-[24px] bg-white p-3"
            >
              {NAV_LINKS.map((item) => {
                const active = isItemActive(item);
                if (item.children) {
                  const isExpanded = openMobileGroup === item.label;
                  return (
                    <div key={item.label} className="flex flex-col">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setOpenMobileGroup((prev) =>
                            prev === item.label ? null : item.label,
                          )
                        }
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-bold transition-colors ${
                          active
                            ? 'bg-softPeach text-coral'
                            : 'text-espresso hover:bg-warmSand'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          strokeWidth={2.2}
                        />
                      </button>
                      {isExpanded && (
                        <div className="mt-1 flex flex-col gap-1 pl-4">
                          {item.children.map((sub) => {
                            const subActive = isPathActive(sub.href);
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => {
                                  setMobileOpen(false);
                                  setOpenMobileGroup(null);
                                  setManualOpen(false);
                                }}
                                className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
                                  subActive
                                    ? 'bg-softPeach/70 text-coral'
                                    : 'text-warmGray hover:bg-warmSand hover:text-espresso'
                                }`}
                              >
                                {sub.label}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setMobileOpen(false);
                      setManualOpen(false);
                    }}
                    className={`rounded-2xl px-4 py-3 text-sm font-bold transition-colors ${
                      active
                        ? 'bg-softPeach text-coral'
                        : 'text-espresso hover:bg-warmSand'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="clay-btn-coral mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                <span>Konsultasi WA</span>
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
