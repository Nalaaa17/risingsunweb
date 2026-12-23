import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_CASE_STUDIES } from '@/data/siteData';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { OrderFlowSection } from '@/components/OrderFlowAndFaq';
import { SponsorshipSection } from '@/components/SponsorshipSection';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    absolute: 'Layanan Konveksi Jember & Alur Order | Rising Sun',
  },
  description:
    'Layanan produksi PDH, workshirt, kaos event, polo, jaket, jersey, jas lab, totebag, dan lanyard di Jember dengan alur order transparan.',
  alternates: {
    canonical: '/layanan',
  },
};

export default function LayananPage() {
  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Layanan' }]}
      />
      <main id="main-content" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 lg:px-8 lg:pt-6">

          <header className="max-w-3xl">
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              Layanan Produksi{' '}
              <span className="font-serif font-normal italic text-coral">
                Apparel Custom.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-warmGray sm:text-lg">
              Mulai dari konsultasi bahan, pembuatan mockup, bordir komputer
              maupun sablon, hingga QC ketat dan pengiriman ke seluruh
              Indonesia.
            </p>
          </header>

          {/* Services / Category Capabilities Grid */}
          <section className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_CASE_STUDIES.map((service) => (
              <Link
                key={service.slug}
                href={`/kontak?service=${service.slug}`}
                className="clay-card clay-card-interactive group flex flex-col justify-between rounded-[26px] bg-white p-6"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-coral">
                    {service.editorialTag}
                  </span>
                  <h2 className="mt-2 text-xl font-extrabold text-espresso group-hover:text-coral">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-warmGray">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-espresso/8 pt-4 text-xs font-bold">
                  <span className="text-espresso">
                    {service.priceStart} • {service.minOrder}
                  </span>
                  <span className="inline-flex items-center gap-1 text-coral">
                    <span>Pesan</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2.2}
                    />
                  </span>
                </div>
              </Link>
            ))}
          </section>
        </div>

        <OrderFlowSection />
        <SponsorshipSection />
      </main>
      <Footer />
    </div>
  );
}
