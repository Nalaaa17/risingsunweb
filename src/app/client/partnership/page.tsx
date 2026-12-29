'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, X } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SponsorshipSection } from '@/components/SponsorshipSection';
import { Footer } from '@/components/Footer';

interface PartnerPhoto {
  src: string;
  alt: string;
  isPortrait?: boolean;
  objectPos?: string;
}

interface PartnerEntry {
  id: string;
  name: string;
  category: string;
  summary: string;
  deliverables: string;
  photos: PartnerPhoto[];
}

const PARTNERS: PartnerEntry[] = [
  {
    id: 'arkesma',
    name: 'ARKESMA',
    category: 'Event & Organisasi Kampus',
    summary:
      'Kolaborasi produksi seragam PDH abu-abu dan lanyard panitia untuk mendukung kelancaran kegiatan dan identitas tim ARKESMA di Jember.',
    deliverables: 'PDH Organisasi & Lanyard Full Print',
    photos: [
      {
        src: '/images/partnership/arkesma-01.webp',
        alt: 'Tim ARKESMA berfoto bersama mengenakan seragam PDH abu-abu',
        isPortrait: true,
        objectPos: 'object-[center_68%]',
      },
      {
        src: '/images/partnership/arkesma-02.webp',
        alt: 'Anggota ARKESMA berpose di tangga mengenakan seragam PDH abu-abu',
        isPortrait: true,
        objectPos: 'object-[center_45%]',
      },
      {
        src: '/images/partnership/arkesma-03.webp',
        alt: 'Tim olahraga ARKESMA mengenakan seragam PDH abu-abu',
        isPortrait: true,
        objectPos: 'object-[center_68%]',
      },
      {
        src: '/images/partnership/arkesma-04.webp',
        alt: 'Tim basket ARKESMA mengenakan seragam PDH abu-abu di taman kampus',
        isPortrait: true,
        objectPos: 'object-[center_42%]',
      },
      {
        src: '/images/partnership/arkesma-05.webp',
        alt: 'Tim badminton ARKESMA mengenakan seragam PDH abu-abu',
        isPortrait: true,
        objectPos: 'object-[center_48%]',
      },
    ],
  },
  {
    id: 'ukm-basket-unej',
    name: 'UKM Basket UNEJ',
    category: 'Turnamen & Olahraga Kampus',
    summary:
      'Kolaborasi apparel panitia UNEJ CUP 2026 bersama UKM Basket Universitas Jember: kaos panitia maroon dan lanyard identitas tim lapangan.',
    deliverables: 'Kaos Panitia Custom & Lanyard Event',
    photos: [
      {
        src: '/images/partnership/basket-unej-01.webp',
        alt: 'Barisan panitia UKM Basket UNEJ mengenakan kaos maroon dan lanyard UNEJ CUP',
      },
      {
        src: '/images/partnership/basket-unej-02.webp',
        alt: 'Panitia UKM Basket UNEJ di area lapangan turnamen',
      },
      {
        src: '/images/partnership/basket-unej-03.webp',
        alt: 'Tim panitia malam UKM Basket UNEJ mengenakan kaos UNEJ CUP',
      },
      {
        src: '/images/partnership/basket-unej-04.webp',
        alt: 'Panitia meja pertandingan UKM Basket UNEJ saat bertugas',
      },
      {
        src: '/images/partnership/basket-unej-05.webp',
        alt: 'Anggota panitia UKM Basket UNEJ mengenakan kaos dan lanyard event',
      },
    ],
  },
  {
    id: 'bem-feb-unej',
    name: 'BEM FEB UNEJ',
    category: 'Organisasi Eksekutif Mahasiswa',
    summary:
      'Kolaborasi produksi seragam PDH pengurus dan lanyard identitas untuk Badan Eksekutif Mahasiswa Fakultas Ekonomi dan Bisnis Universitas Jember.',
    deliverables: 'PDH Pengurus & Lanyard Full Print',
    photos: [
      {
        src: '/images/partnership/bem-feb-unej-01.webp',
        alt: 'Foto bersama pengurus BEM FEB UNEJ mengenakan PDH hijau tua dan lanyard',
      },
      {
        src: '/images/partnership/bem-feb-unej-02.webp',
        alt: 'Pengurus BEM FEB UNEJ berpose dengan seragam PDH hijau tua',
      },
      {
        src: '/images/partnership/bem-feb-unej-03.webp',
        alt: 'Kolaborasi pengurus BEM FEB UNEJ dalam balutan PDH hijau tua dan cream',
      },
      {
        src: '/images/partnership/bem-feb-unej-04.webp',
        alt: 'Potret kompak tim BEM FEB UNEJ dengan seragam PDH',
        isPortrait: true,
      },
      {
        src: '/images/partnership/bem-feb-unej-05.webp',
        alt: 'Seluruh tim pengurus BEM FEB UNEJ mengenakan PDH dan lanyard',
      },
    ],
  },
  {
    id: 'himakes-unej',
    name: 'HIMAKES UNEJ',
    category: 'Himpunan Mahasiswa',
    summary:
      'Kolaborasi produksi workshirt corduroy hijau tua dan lanyard event Navantera Talk untuk Himpunan Mahasiswa Kesejahteraan Sosial Universitas Jember.',
    deliverables: 'WorkShirt Corduroy & Lanyard Event',
    photos: [
      {
        src: '/images/partnership/himakes-unej-01.webp',
        alt: 'Foto bersama pengurus HIMAKES UNEJ di gerbang Universitas Jember mengenakan workshirt hijau tua',
      },
      {
        src: '/images/partnership/himakes-unej-02.webp',
        alt: 'Anggota HIMAKES UNEJ mengenakan workshirt hijau tua',
      },
      {
        src: '/images/partnership/himakes-unej-03.webp',
        alt: 'Panitia Navantera Talk HIMAKES UNEJ mengenakan lanyard event',
      },
      {
        src: '/images/partnership/himakes-unej-04.webp',
        alt: 'Panitia HIMAKES UNEJ dengan lanyard dan ID card Navantera Talk',
        isPortrait: true,
      },
      {
        src: '/images/partnership/himakes-unej-05.webp',
        alt: 'Anggota HIMAKES UNEJ mengenakan workshirt corduroy berdetail ritsleting putih',
        isPortrait: true,
      },
    ],
  },
  {
    id: 'himasos-unej',
    name: 'HIMASOS UNEJ',
    category: 'Himpunan Mahasiswa',
    summary:
      'Kolaborasi produksi jaket kombinasi maroon-putih dan lanyard identitas untuk Himpunan Mahasiswa Sosiologi Universitas Jember.',
    deliverables: 'Jaket Organisasi & Lanyard Full Print',
    photos: [
      {
        src: '/images/partnership/himasos-unej-01.webp',
        alt: 'Anggota HIMASOS UNEJ berfoto di lapangan mengenakan jaket kombinasi maroon putih',
        isPortrait: true,
        objectPos: 'object-[center_88%]',
      },
      {
        src: '/images/partnership/himasos-unej-02.webp',
        alt: 'Tim HIMASOS UNEJ menunjukkan detail punggung jaket bertuliskan HIMASOS',
        isPortrait: true,
        objectPos: 'object-[center_88%]',
      },
      {
        src: '/images/partnership/himasos-unej-03.webp',
        alt: 'Dokumentasi kebersamaan anggota HIMASOS UNEJ mengenakan jaket dan lanyard',
        isPortrait: true,
        objectPos: 'object-[center_88%]',
      },
    ],
  },
  {
    id: 'hmjie-unej',
    name: 'HMJIE UNEJ',
    category: 'Himpunan Mahasiswa',
    summary:
      'Kolaborasi produksi seragam PDH maroon kombinasi batik dan paket lanyard + ID card untuk Himpunan Mahasiswa Jurusan Ilmu Ekonomi Universitas Jember.',
    deliverables: 'PDH Kombinasi Batik & Lanyard + ID Card',
    photos: [
      {
        src: '/images/partnership/hmjie-unej-01.webp',
        alt: 'Foto bersama pengurus HMJIE UNEJ di gerbang Universitas Jember mengenakan PDH maroon batik',
        objectPos: 'object-center',
      },
      {
        src: '/images/partnership/hmjie-unej-02.webp',
        alt: 'Pengurus HMJIE UNEJ menunjukkan detail PDH batik, lanyard, dan ID card',
        isPortrait: true,
        objectPos: 'object-[center_45%]',
      },
      {
        src: '/images/partnership/hmjie-unej-03.webp',
        alt: 'Tim HMJIE UNEJ berfoto di tangga taman mengenakan PDH maroon',
        isPortrait: true,
        objectPos: 'object-[center_72%]',
      },
      {
        src: '/images/partnership/hmjie-unej-04.webp',
        alt: 'Anggota HMJIE UNEJ mengenakan seragam PDH maroon batik dan lanyard',
        isPortrait: true,
        objectPos: 'object-[center_65%]',
      },
    ],
  },
];

const OTHER_PARTNERS = [
  'ASE FKIP',
  'BEM FF',
  'BIOLOGI LUMBA LUMBA',
  'ESA FKIP',
  'HIMAHI',
];

const COLLABORATION_TERMS = [
  {
    num: '01',
    title: 'Sponsorship Apparel Panitia',
    detail:
      'Potongan harga khusus untuk produksi seragam PDH, kaos panitia, dan lanyard acara kampus atau komunitas.',
  },
  {
    num: '02',
    title: 'Media Partner & Publikasi',
    detail:
      'Kolaborasi publikasi timbal balik melalui kanal media sosial untuk memperluas jangkauan acara di Jember.',
  },
];

export default function PartnershipPage() {
  const [lightbox, setLightbox] = useState<PartnerPhoto | null>(null);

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
        {/* Editorial Intro */}
        <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              <span className="font-serif font-normal italic text-coral">
                Partnership.
              </span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-warmGray sm:text-base">
              Rising Sun Konveksi membuka kerja sama sponsorship apparel,
              lanyard event, dan media partner bagi organisasi mahasiswa,
              kepanitiaan acara, maupun komunitas kreatif.
            </p>
          </div>
        </section>

        {/* Partner Showcase */}
        <section
          aria-labelledby="partner-list-heading"
          className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8 lg:pt-16"
        >
          <div className="border-b border-espresso/10 pb-4">
            <h2
              id="partner-list-heading"
              className="text-2xl font-extrabold tracking-tight text-espresso sm:text-3xl"
            >
              Partner{' '}
              <span className="font-serif font-normal italic text-coral">
                Kami
              </span>
            </h2>
          </div>

          <div className="mt-10 space-y-14">
            {PARTNERS.map((partner) => {
              const [leadPhoto, ...restPhotos] = partner.photos;
              return (
                <article
                  key={partner.id}
                  className="grid grid-cols-1 gap-8 lg:grid-cols-12"
                >
                  {/* Partner Info Column */}
                  <div className="lg:col-span-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-coral">
                      {partner.category}
                    </p>
                    <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-espresso">
                      {partner.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-warmGray">
                      {partner.summary}
                    </p>

                    <div className="mt-5 border-t border-espresso/10 pt-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-warmGray">
                        Produk
                      </p>
                      <p className="mt-1 text-sm font-bold text-espresso">
                        {partner.deliverables}
                      </p>
                    </div>
                  </div>

                  {/* Curated Partner Photos */}
                  {partner.photos.length === 3 ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-8">
                      {partner.photos.map((photo, idx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setLightbox(photo)}
                          aria-label={photo.alt}
                          className="group aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-warmSand focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            fetchPriority={idx === 0 ? 'high' : undefined}
                            loading={idx === 0 ? undefined : 'lazy'}
                            className={`h-full w-full object-cover ${
                              photo.objectPos ?? 'object-[center_85%]'
                            } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                          />
                        </button>
                      ))}
                    </div>
                  ) : partner.photos.length === 4 ? (
                    <div className="grid grid-cols-2 gap-3 lg:col-span-8">
                      {partner.photos.map((photo, idx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setLightbox(photo)}
                          aria-label={photo.alt}
                          className="group aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-warmSand focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            fetchPriority={idx === 0 ? 'high' : undefined}
                            loading={idx === 0 ? undefined : 'lazy'}
                            className={`h-full w-full object-cover ${
                              photo.objectPos ?? 'object-center'
                            } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                          />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8">
                      {leadPhoto && (
                        <button
                          type="button"
                          onClick={() => setLightbox(leadPhoto)}
                          aria-label={leadPhoto.alt}
                          className={`group col-span-2 row-span-2 w-full overflow-hidden rounded-[22px] bg-warmSand focus:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
                            leadPhoto.isPortrait
                              ? 'aspect-[3/4] sm:aspect-auto sm:h-full'
                              : 'aspect-[4/3] sm:aspect-auto sm:h-full'
                          }`}
                        >
                          <img
                            src={leadPhoto.src}
                            alt={leadPhoto.alt}
                            fetchPriority="high"
                            className={`h-full w-full object-cover ${
                              leadPhoto.objectPos ??
                              (leadPhoto.isPortrait ? 'object-[center_25%]' : 'object-center')
                            } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                          />
                        </button>
                      )}

                      {restPhotos.map((photo) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setLightbox(photo)}
                          aria-label={photo.alt}
                          className="group aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-warmSand focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className={`h-full w-full object-cover ${
                              photo.objectPos ??
                              (photo.isPortrait ? 'object-[center_25%]' : 'object-center')
                            } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Catatan Partner Lainnya */}
          <div className="mt-14 border-t border-espresso/10 pt-8">
            <h3 className="text-lg font-extrabold text-espresso">
              Partner Lainnya
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {OTHER_PARTNERS.map((name) => (
                <li
                  key={name}
                  className="rounded-full bg-warmSand px-4 py-2 text-xs font-bold tracking-wide text-espresso"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Skema Kerja Sama — Typographic List */}
        <section
          aria-labelledby="skema-heading"
          className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8"
        >
          <h2
            id="skema-heading"
            className="text-2xl font-extrabold tracking-tight text-espresso sm:text-3xl"
          >
            Bentuk{' '}
            <span className="font-serif font-normal italic text-coral">
              Dukungan
            </span>
          </h2>

          <div className="mt-6 divide-y divide-espresso/10 border-y border-espresso/10">
            {COLLABORATION_TERMS.map((item) => (
              <div
                key={item.num}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <span className="text-xs font-extrabold tracking-wider text-coral sm:col-span-1">
                  {item.num}
                </span>
                <h3 className="text-base font-extrabold text-espresso sm:col-span-4">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-warmGray sm:col-span-7">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SponsorshipSection />

        <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-espresso/10 pt-6">
            <p className="text-sm font-medium text-warmGray">
              Ingin melihat dokumentasi pesanan reguler dari organisasi lain?
            </p>
            <Link
              href="/client/customer"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-coral hover:underline"
            >
              <span>Buka halaman Customer</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </main>

      {/* Photo Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/85 p-4"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Tutup foto"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-espresso shadow-lg transition-transform hover:scale-105"
          >
            <X className="h-5 w-5" strokeWidth={2.2} />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-[20px] object-contain shadow-2xl"
          />
        </div>
      )}

      <Footer />
    </div>
  );
}
