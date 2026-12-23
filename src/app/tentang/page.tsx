import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { BRAND_INFO } from '@/data/siteData';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { AdvantagesSection } from '@/components/AdvantagesSection';
import { FaqSection } from '@/components/OrderFlowAndFaq';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    absolute: 'Tentang Workshop Konveksi Jember | Rising Sun Convect',
  },
  description:
    'Profil workshop Rising Sun Konveksi di Sumbersari, Jember. Melayani pembuatan seragam organisasi, komunitas, dan instansi se-Indonesia.',
  alternates: {
    canonical: '/tentang',
  },
};

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Tentang Kami' }]}
      />
      <main id="main-content" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 lg:px-8 lg:pt-6">

          <header className="max-w-3xl">
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              Tentang{' '}
              <span className="font-serif font-normal italic text-coral">
                Rising Sun.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-warmGray sm:text-lg">
              Workshop konveksi berbasis di Sumbersari, Jember yang berfokus
              membantu himpunan mahasiswa, panitia event, komunitas, dan
              instansi memproduksi seragam serta merchandise berkualitas.
            </p>
          </header>

          {/* Workshop Details Card */}
          <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="clay-card rounded-[28px] bg-white p-7">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-coral">
                <MapPin className="h-4 w-4" strokeWidth={2.2} />
                <span>Alamat Workshop</span>
              </div>
              <h2 className="mt-3 text-xl font-extrabold text-espresso">
                {BRAND_INFO.address}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-warmGray">
                Terbuka untuk konsultasi langsung pemilihan kain, pengecekan
                sampel ukuran, maupun pengambilan hasil produksi area Jember.
              </p>
            </div>

            <div className="clay-card rounded-[28px] bg-white p-7">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-emeraldDeep">
                <Clock className="h-4 w-4" strokeWidth={2.2} />
                <span>Jam Operasional</span>
              </div>
              <h2 className="mt-3 text-xl font-extrabold text-espresso">
                {BRAND_INFO.hours}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-warmGray">
                Melayani pemesanan dari seluruh Indonesia melalui pengiriman
                kargo dan ekspedisi terpercaya.
              </p>
              <Link
                href="/kontak"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-coral hover:underline"
              >
                <span>Buat brief pesanan sekarang</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </Link>
            </div>
          </section>
        </div>

        <AdvantagesSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
