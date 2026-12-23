import Link from 'next/link';
import { Clock, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '@/data/siteData';
import { getGeneralConsultWaUrl, getWhatsAppNumber } from '@/lib/whatsapp';

const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Produk & Bahan', href: '/produk-dan-bahan' },
  { label: 'Layanan & Alur Order', href: '/layanan' },
  { label: 'Customer', href: '/client/customer' },
  { label: 'Partnership', href: '/client/partnership' },
  { label: 'Article', href: '/article' },
  { label: 'Company Profile', href: '/tentang' },
  { label: 'Hasil Kami', href: '/karya' },
];

export function Footer() {
  const waUrl = getGeneralConsultWaUrl();
  const waNumber = getWhatsAppNumber();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BRAND_INFO.name,
    url: 'https://www.konveksirisingsun.my.id',
    image: 'https://www.konveksirisingsun.my.id/images/logo-risingsun.png',
    priceRange: 'Rp 5.000 - Rp 200.000',
    description:
      'Konveksi apparel custom modern di Jember. Melayani PDH, PDL, kaos event, vest KKN, jersey full print, dan lanyard dengan pengiriman se-Indonesia.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Jawa 2B No. 5, Sumbersari',
      addressLocality: 'Jember',
      addressRegion: 'Jawa Timur',
      addressCountry: 'ID',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -8.1659,
      longitude: 113.7169,
    },
    areaServed: ['Jember', 'Jawa Timur', 'Indonesia'],
    openingHours: 'Mo-Sa 09:00-17:00',
    telephone: `+${waNumber}`,
    sameAs: [BRAND_INFO.instagramUrl, BRAND_INFO.tiktokUrl],
  };

  return (
    <footer className="mt-16 border-t border-espresso/8 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center">
              <img
                src="/images/logo-risingsun.png"
                alt={BRAND_INFO.name}
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-warmGray">
              Partner produksi PDH, PDL, kaos panitia, vest lapangan, jersey,
              dan lanyard untuk kampus, komunitas, serta instansi di Jember dan
              seluruh Indonesia.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-btn-coral inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                <span>Chat WhatsApp</span>
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-btn-sand inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold"
              >
                <Instagram className="h-4 w-4 text-coral" strokeWidth={2.2} />
                <span>{BRAND_INFO.instagramHandle}</span>
              </a>

              <a
                href={BRAND_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-btn-sand inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4 fill-coral"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06Z" />
                </svg>
                <span>{BRAND_INFO.tiktokHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigation Routes */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-espresso">
              Halaman
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-warmGray transition-colors hover:text-coral"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Workshop & Operational Hours */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-espresso">
              Workshop &amp; Layanan
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-warmGray">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-coral"
                  strokeWidth={2.2}
                />
                <span>
                  <strong className="font-bold text-espresso">
                    {BRAND_INFO.address}
                  </strong>
                  <br />
                  Bisa ambil di tempat atau kirim aman se-Indonesia.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-emeraldDeep"
                  strokeWidth={2.2}
                />
                <span>
                  <strong className="font-bold text-espresso">
                    Jam Operasional
                  </strong>
                  <br />
                  {BRAND_INFO.hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-espresso/8 pt-6 text-xs font-medium text-warmGray sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name}. All rights
            reserved.
          </p>
          <p>Made to Represent — Jember, Jawa Timur.</p>
        </div>
      </div>
    </footer>
  );
}
