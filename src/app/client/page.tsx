import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Award, Building2, GraduationCap, Users } from 'lucide-react';
import { PRODUCTS } from '@/data/siteData';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductPhoto } from '@/components/ProductPhoto';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    absolute: 'Klien & Mitra Konveksi Jember | Rising Sun Convect',
  },
  description:
    'Dipercaya himpunan kampus, panitia event, komunitas, dan instansi di Jember serta seluruh Indonesia untuk produksi apparel custom.',
  alternates: {
    canonical: '/client',
  },
};

const CLIENT_SEGMENTS = [
  {
    title: 'Organisasi & Himpunan Kampus',
    desc: 'BEM, himpunan jurusan, UKM, hingga kepanitiaan fakultas seperti HIMAHI, FISIP, Farmasi, HIMASOS, dan Pormaba.',
    badge: 'PDH, PDL & Lanyard',
    surface: 'bg-softPeach',
    icon: GraduationCap,
  },
  {
    title: 'Tim KKN & Pengabdian',
    desc: 'Rompi multi-pocket, seragam lapangan, dan kaos kerja harian untuk kelompok KKN serta ekspedisi mahasiswa.',
    badge: 'Vest & PDL Lapangan',
    surface: 'bg-sageMist',
    icon: Users,
  },
  {
    title: 'Event, Turnamen & Komunitas',
    desc: 'Kaos panitia, jersey full print turnamen Rektor Cup, hingga merchandise komunitas dengan sablon presisi.',
    badge: 'Kaos & Jersey',
    surface: 'bg-warmSand',
    icon: Award,
  },
  {
    title: 'Instansi & Lembaga Profesional',
    desc: 'Seragam kerja harian dan lanyard identitas untuk lembaga sertifikasi, studio kreatif, dan tim operasional.',
    badge: 'Custom Apparel',
    surface: 'bg-softOat',
    icon: Building2,
  },
];

const FEATURED_CLIENT_IDS = [
  'pdh-putih-himahi',
  'pdh-maroon-fisip',
  'pdh-hitam-farmasi',
  'pdl-maroon-himasos',
  'pdl-maroon-lsp',
  'vest-cream-mun',
  'jersey-cream-rektorcup',
  'id-card-pormaba',
];

export default function ClientPage() {
  const clientProjects = PRODUCTS.filter((p) =>
    FEATURED_CLIENT_IDS.includes(p.id),
  );

  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Client' }]}
      />
      <main id="main-content" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-5 sm:px-6 lg:px-8 lg:pt-6">
          {/* Header */}
          <header className="max-w-3xl">
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              Dipercaya{' '}
              <span className="font-serif font-normal italic text-coral">
                Organisasi &amp; Tim.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-warmGray sm:text-lg">
              Dari himpunan mahasiswa di Jember, kepanitiaan event skala kampus,
              tim KKN, hingga instansi di berbagai kota Indonesia mempercayakan
              produksi seragamnya kepada Rising Sun Konveksi.
            </p>
          </header>

          {/* Client Segments */}
          <section aria-labelledby="segmen-heading" className="mt-10">
            <h2 id="segmen-heading" className="sr-only">
              Segmen Klien
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {CLIENT_SEGMENTS.map((seg) => {
                const Icon = seg.icon;
                return (
                  <div
                    key={seg.title}
                    className={`clay-card rounded-[28px] ${seg.surface} p-7`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-espresso shadow-sm">
                        <Icon className="h-5 w-5 text-coral" strokeWidth={2.2} />
                      </span>
                      <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold text-espresso">
                        {seg.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-extrabold text-espresso">
                      {seg.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-warmGray">
                      {seg.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Featured Client Projects */}
          <section aria-labelledby="proyek-klien-heading" className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2
                  id="proyek-klien-heading"
                  className="text-2xl font-extrabold tracking-tight text-espresso sm:text-3xl"
                >
                  Rekam Jejak{' '}
                  <span className="font-serif font-normal italic text-coral">
                    Produksi Klien
                  </span>
                </h2>
                <p className="mt-1 text-sm text-warmGray">
                  Beberapa dokumentasi seragam, vest, jersey, dan lanyard yang
                  telah kami selesaikan.
                </p>
              </div>
              <Link
                href="/karya"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-coral hover:underline"
              >
                <span>Jelajahi seluruh galeri karya</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {clientProjects.map((project) => (
                <article
                  key={project.id}
                  className="clay-card flex flex-col overflow-hidden rounded-[24px] bg-white"
                >
                  <Link href={`/karya/${project.cat === 'jaket' ? 'vest' : project.cat}`}>
                    <ProductPhoto
                      src={project.img}
                      alt={project.name}
                      categoryLabel={project.catLabel}
                      aspectClass="aspect-[4/3]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-coral">
                        {project.catLabel} • {project.tag}
                      </span>
                      <h3 className="mt-1 text-base font-extrabold text-espresso">
                        {project.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-warmGray">
                        {project.material}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="mt-14">
            <div className="clay-card flex flex-col items-start justify-between gap-6 rounded-[32px] bg-softPeach p-8 sm:flex-row sm:items-center sm:p-10">
              <div className="max-w-xl">
                <h2 className="text-2xl font-extrabold text-espresso sm:text-3xl">
                  Siap Jadi Partner Produksi{' '}
                  <span className="font-serif font-normal italic text-coral">
                    Event atau Organisasimu?
                  </span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-warmGray">
                  Ajukan brief pesanan atau kerja sama sponsorship untuk acara
                  kampus dan komunitas kamu sekarang.
                </p>
              </div>
              <Link
                href="/kontak"
                className="clay-btn-coral inline-flex shrink-0 items-center gap-2 px-6 py-3.5 text-sm font-bold"
              >
                <span>Hubungi Tim Kami</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
