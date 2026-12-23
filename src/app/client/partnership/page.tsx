import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Handshake, Megaphone, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SponsorshipSection } from '@/components/SponsorshipSection';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    absolute: 'Sponsorship & Partnership Event Jember | Rising Sun',
  },
  description:
    'Ajukan kolaborasi sponsorship apparel panitia, lanyard event, atau media partner untuk acara kampus dan komunitas di Jember.',
  alternates: {
    canonical: '/client/partnership',
  },
};

const PARTNERSHIP_BENEFITS = [
  {
    title: 'Sponsorship Apparel Panitia',
    desc: 'Dukungan harga khusus atau subsidi produksi untuk seragam PDH, kaos panitia, dan lanyard acara kampus atau komunitas.',
    surface: 'bg-softPeach',
    icon: Handshake,
  },
  {
    title: 'Media Partner & Publikasi',
    desc: 'Kolaborasi publikasi timbal balik melalui kanal media sosial untuk memperluas jangkauan event Anda di Jember dan sekitarnya.',
    surface: 'bg-sageMist',
    icon: Megaphone,
  },
  {
    title: 'Prioritas Jadwal Produksi',
    desc: 'Koordinasi timeline khusus agar seragam dan merchandise event selesai tepat waktu sebelum hari-H acara.',
    surface: 'bg-warmSand',
    icon: Sparkles,
  },
];

export default function PartnershipPage() {
  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Client', href: '/client' },
          { label: 'Partnership' },
        ]}
      />
      <main id="main-content" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 lg:px-8 lg:pt-6">
          <header className="max-w-3xl">
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              Program{' '}
              <span className="font-serif font-normal italic text-coral">
                Partnership.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-warmGray sm:text-lg">
              Rising Sun Konveksi membuka peluang kerja sama sponsorship,
              media partner, dan kontrak produksi jangka panjang untuk event
              kampus, organisasi mahasiswa, maupun komunitas kreatif.
            </p>
          </header>

          <section aria-labelledby="benefit-partnership-heading" className="mt-10">
            <h2 id="benefit-partnership-heading" className="sr-only">
              Keuntungan Partnership
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {PARTNERSHIP_BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`clay-card rounded-[28px] ${item.surface} p-7`}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-espresso shadow-sm">
                      <Icon className="h-5 w-5 text-coral" strokeWidth={2.2} />
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold text-espresso">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-warmGray">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <SponsorshipSection />

        <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-warmGray">
              Ingin melihat daftar organisasi yang sudah pernah bekerja sama?
            </p>
            <Link
              href="/client/customer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-coral hover:underline"
            >
              <span>Lihat halaman Customer</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
