'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock, MapPin, X } from 'lucide-react';
import { BRAND_INFO } from '@/data/siteData';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FaqSection } from '@/components/OrderFlowAndFaq';
import { Footer } from '@/components/Footer';

interface ProductionPhoto {
  src: string;
  alt: string;
}

interface ProductionVideo {
  src: string;
  label: string;
}

const OPERATING_HOURS = [
  { day: 'Senin', hours: '09.00 – 17.00 WIB', isOpen: true },
  { day: 'Selasa', hours: '09.00 – 17.00 WIB', isOpen: true },
  { day: 'Rabu', hours: '09.00 – 17.00 WIB', isOpen: true },
  { day: 'Kamis', hours: '09.00 – 17.00 WIB', isOpen: true },
  { day: 'Jumat', hours: '09.00 – 17.00 WIB', isOpen: true },
  { day: 'Sabtu', hours: '09.00 – 17.00 WIB', isOpen: true },
  { day: 'Minggu', hours: 'Tutup', isOpen: false },
];

const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Rising+Sun+Konveksi,+Jl.+Jawa+2B+No.+5,+Sumbersari,+Jember&t=&z=17&ie=UTF8&iwloc=&output=embed';
const MAPS_LINK_URL =
  'https://www.google.com/maps/search/?api=1&query=Rising+Sun+Konveksi,+Jl.+Jawa+2B+No.+5,+Sumbersari,+Jember';

const PRODUCTION_VIDEOS: ProductionVideo[] = [
  {
    src: '/videos/customer/customer-vid-02.mp4',
    label: 'Proses bordir komputer logo pada seragam PDH',
  },
  {
    src: '/videos/customer/customer-vid-03.mp4',
    label: 'Proses sablon manual di meja produksi',
  },
  {
    src: '/videos/customer/customer-vid-04.mp4',
    label: 'Hasil sablon detail pada kaos hitam',
  },
];

const PRODUCTION_PHOTOS: ProductionPhoto[] = [
  {
    src: '/images/produksi/produksi-01.webp',
    alt: 'Meja sablon panjang di workshop Rising Sun Konveksi Jember',
  },
  {
    src: '/images/produksi/produksi-02.webp',
    alt: 'Pengerjaan sablon kaos secara massal dan presisi',
  },
  {
    src: '/images/produksi/produksi-03.webp',
    alt: 'Detail hasil sablon raster tajam pada kaos hitam',
  },
  {
    src: '/images/produksi/produksi-04.webp',
    alt: 'Tumpukan kaos maroon siap tahap Quality Control',
  },
  {
    src: '/images/produksi/produksi-05.webp',
    alt: 'Hasil cetak sablon warna solid di papan produksi',
  },
];

export default function TentangPage() {
  const [lightboxPhoto, setLightboxPhoto] = useState<ProductionPhoto | null>(null);
  const [lightboxVideo, setLightboxVideo] = useState<ProductionVideo | null>(null);

  const [leadPhoto, ...restPhotos] = PRODUCTION_PHOTOS;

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

          {/* Alamat Workshop & Peta Lokasi */}
          <section
            aria-labelledby="lokasi-workshop-heading"
            className="mt-10 space-y-6"
          >
            <div className="clay-card overflow-hidden rounded-[26px] bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex flex-col justify-between p-7 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
                      <MapPin className="h-4 w-4" strokeWidth={2.2} />
                      <span>Alamat Workshop</span>
                    </div>
                    <h2
                      id="lokasi-workshop-heading"
                      className="mt-3 text-xl font-extrabold text-espresso sm:text-2xl"
                    >
                      {BRAND_INFO.address}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-warmGray">
                      Terbuka untuk konsultasi langsung pemilihan kain,
                      pengecekan sampel ukuran, maupun pengambilan hasil
                      produksi area Jember.
                    </p>
                    <p className="mt-4 text-xs font-bold text-warmGray tabular-nums">
                      Koordinat: -8.1694° S, 113.7133° E
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={MAPS_LINK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="clay-btn-coral inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold"
                    >
                      <span>Buka di Google Maps</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </a>
                    <Link
                      href="/kontak"
                      className="clay-btn-sand inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold"
                    >
                      <span>Buat Brief Pesanan</span>
                    </Link>
                  </div>
                </div>

                <div className="min-h-[280px] bg-warmSand lg:col-span-7 lg:min-h-[340px]">
                  <iframe
                    title="Peta Lokasi Workshop Rising Sun Konveksi Jember"
                    src={MAPS_EMBED_URL}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[280px] w-full border-0 lg:min-h-[340px]"
                  />
                </div>
              </div>
            </div>

            {/* Jam Operasional (Senin - Sabtu) */}
            <div className="clay-card rounded-[26px] bg-white p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-espresso/10 pb-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
                  <Clock className="h-4 w-4" strokeWidth={2.2} />
                  <span>Jam Operasional</span>
                </div>
                <p className="text-xs font-medium text-warmGray">
                  Melayani pengiriman kargo &amp; ekspedisi ke seluruh Indonesia
                </p>
              </div>

              <dl className="mt-2 divide-y divide-espresso/8">
                {OPERATING_HOURS.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <dt className="font-bold text-espresso">{item.day}</dt>
                    <dd
                      className={`font-semibold tabular-nums ${
                        item.isOpen ? 'text-warmGray' : 'text-coral'
                      }`}
                    >
                      {item.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* Di Balik Layar Proses Produksi */}
          <section
            aria-labelledby="proses-produksi-heading"
            className="mt-16 border-t border-espresso/10 pt-12"
          >
            <div className="max-w-2xl">
              <h2
                id="proses-produksi-heading"
                className="text-3xl font-extrabold tracking-tight text-espresso sm:text-4xl"
              >
                Di Balik Layar{' '}
                <span className="font-serif font-normal italic text-coral">
                  Produksi.
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-warmGray sm:text-base">
                Dikerjakan langsung di workshop kami—mulai dari bordir komputer
                presisi, sablon meja panjang, hingga pengecekan kualitas
                sebelum pengiriman.
              </p>
            </div>

            {/* 3 Video Proses Produksi (Auto-play) */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PRODUCTION_VIDEOS.map((video) => (
                <button
                  key={video.src}
                  type="button"
                  onClick={() => setLightboxVideo(video)}
                  aria-label={video.label}
                  className="group aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-espresso/5 shadow-[0_12px_28px_-14px_rgba(30,27,24,0.14)] transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                >
                  <video
                    src={video.src}
                    autoPlay
                    muted
                    playsInline
                    loop
                    preload="auto"
                    className="h-full w-full object-cover object-center"
                  />
                </button>
              ))}
            </div>

            {/* 5 Foto Proses Workshop (1 Utama + 4 Detail) */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {leadPhoto && (
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(leadPhoto)}
                  aria-label={leadPhoto.alt}
                  className="group col-span-2 row-span-2 aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-warmSand focus:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:aspect-auto sm:h-full"
                >
                  <img
                    src={leadPhoto.src}
                    alt={leadPhoto.alt}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </button>
              )}

              {restPhotos.map((photo) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  aria-label={photo.alt}
                  className="group aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-warmSand focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </button>
              ))}
            </div>
          </section>
        </div>

        <FaqSection />
      </main>

      {/* Photo Lightbox */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.alt}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/85 p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Tutup foto"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-espresso shadow-lg transition-transform hover:scale-105"
          >
            <X className="h-5 w-5" strokeWidth={2.2} />
          </button>
          <img
            src={lightboxPhoto.src}
            alt={lightboxPhoto.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-[20px] object-contain shadow-2xl"
          />
        </div>
      )}

      {/* Video Lightbox */}
      {lightboxVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxVideo.label}
          onClick={() => setLightboxVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/85 p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxVideo(null)}
            aria-label="Tutup video"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-espresso shadow-lg transition-transform hover:scale-105"
          >
            <X className="h-5 w-5" strokeWidth={2.2} />
          </button>
          <video
            src={lightboxVideo.src}
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-[20px] bg-black shadow-2xl"
          />
        </div>
      )}

      <Footer />
    </div>
  );
}
