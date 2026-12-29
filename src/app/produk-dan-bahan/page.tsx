import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Layers, Ruler } from 'lucide-react';
import { SIZE_CHARTS, type SizeChartType } from '@/data/siteData';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductPhoto } from '@/components/ProductPhoto';
import { Footer } from '@/components/Footer';

interface ProductMaterialItem {
  id: string;
  name: string;
  categoryTag: string;
  materials: string[];
  summary: string;
  minOrder: string;
  leadTime: string;
  coverImg?: string;
  isPortrait?: boolean;
  karyaHref: string;
  orderHref: string;
}

const PRODUCT_MATERIALS: ProductMaterialItem[] = [
  {
    id: 'pdh',
    name: 'PDH',
    categoryTag: 'Pakaian Dinas Harian',
    materials: ['Nagata', 'American', 'Unione'],
    summary:
      'Kemeja seragam harian organisasi dan instansi dengan kerah tegas, saku simetris, serta bordir komputer padat.',
    minOrder: 'Min. 12 Pcs',
    leadTime: '2 hingga 3 Minggu',
    coverImg: '/images/partnership/bem-feb-unej-01.webp',
    karyaHref: '/karya/pdh',
    orderHref: '/kontak?service=pdh',
  },
  {
    id: 'pdl',
    name: 'PDL',
    categoryTag: 'Pakaian Dinas Lapangan',
    materials: ['Nagata', 'American', 'Unione'],
    summary:
      'Seragam lapangan tangguh dengan jahitan rantai kuat, saku utilitas fungsional, dan emblem bordir organisasi.',
    minOrder: 'Min. 12 Pcs',
    leadTime: '2 hingga 3 Minggu',
    coverImg: '/images/pdl/pdl-biru-putih.webp',
    karyaHref: '/karya/workshirt',
    orderHref: '/kontak?service=workshirt',
  },
  {
    id: 'jaket',
    name: 'Jaket',
    categoryTag: 'Outerwear & Komunitas',
    materials: ['Nagata', 'American', 'Unione', 'Corduroy', 'Canvas', 'Fleece'],
    summary:
      'Mulai dari coach jacket, varsity, hoodie, hingga jaket himpunan dengan pilihan bahan drill, canvas, corduroy, maupun fleece hangat.',
    minOrder: 'Min. 12 Pcs',
    leadTime: '2 hingga 3 Minggu',
    coverImg: '/images/customer/customer-08.webp',
    isPortrait: true,
    karyaHref: '/karya/jaket',
    orderHref: '/kontak?service=jaket',
  },
  {
    id: 'workshirt',
    name: 'Workshirt',
    categoryTag: 'Overshirt & Crew',
    materials: ['Nagata', 'American', 'Unione'],
    summary:
      'Potongan boxy atau reguler yang rapi dipakai terbuka maupun terkancing untuk panitia acara, tim kreatif, dan komunitas.',
    minOrder: 'Min. 12 Pcs',
    leadTime: '2 hingga 3 Minggu',
    coverImg: '/images/customer/customer-06.webp',
    karyaHref: '/karya/workshirt',
    orderHref: '/kontak?service=workshirt',
  },
  {
    id: 'kaos',
    name: 'Kaos',
    categoryTag: 'T-Shirt Custom & Event',
    materials: ['Cotton Combed', 'Nirwana', 'Tencel', 'Bamboe'],
    summary:
      'Kaos panitia, angkatan, dan brand dengan pilihan bahan katun adem hingga serat premium yang lembut di kulit dan sablon tajam.',
    minOrder: 'Min. 12 Pcs',
    leadTime: '2 hingga 3 Minggu',
    coverImg: '/images/customer/customer-16.webp',
    karyaHref: '/karya/kaos',
    orderHref: '/kontak?service=kaos',
  },
  {
    id: 'polo',
    name: 'Polo',
    categoryTag: 'Kaos Berkerah',
    materials: ['PE Pique', 'Cotton Combed 24s & 30s'],
    summary:
      'Tampilan semi-formal yang rapi dan tetap adem dipakai seharian untuk panitia seminar, staf acara, maupun perusahaan.',
    minOrder: 'Min. 12 Pcs',
    leadTime: '2 hingga 3 Minggu',
    karyaHref: '/karya/polo',
    orderHref: '/kontak?service=polo',
  },
  {
    id: 'jersey',
    name: 'Jersey',
    categoryTag: 'Sport & Turnamen',
    materials: ['Dryfit Milano'],
    summary:
      'Kain berpori zig-zag yang ringan, cepat menyerap keringat, dan mendukung cetak full sublimasi warna pekat anti-luntur.',
    minOrder: 'Min. 12 Pcs',
    leadTime: '2 hingga 3 Minggu',
    coverImg: '/images/customer/customer-13.webp',
    karyaHref: '/karya/jersey',
    orderHref: '/kontak?service=jersey',
  },
  {
    id: 'vest',
    name: 'Vest',
    categoryTag: 'Rompi Lapangan & KKN',
    materials: ['Ripstop'],
    summary:
      'Rompi multi-saku berbahan kotak-kotak Ripstop yang ringan, kuat menahan sobekan, dan ideal untuk tim KKN serta kegiatan outdoor.',
    minOrder: 'Min. 12 Pcs',
    leadTime: '2 hingga 3 Minggu',
    coverImg: '/images/vest/vest-cream-mun.webp',
    karyaHref: '/karya/jaket',
    orderHref: '/kontak?service=jaket',
  },
  {
    id: 'jaslab',
    name: 'Jaslab',
    categoryTag: 'Laboratorium & Praktikum',
    materials: ['Oxford'],
    summary:
      'Jas laboratorium berbahan Oxford yang rapi, cukup tebal namun tetap sejuk untuk aktivitas praktikum dan akademik.',
    minOrder: 'Min. 12 Pcs',
    leadTime: '2 hingga 3 Minggu',
    karyaHref: '/karya/jas-lab',
    orderHref: '/kontak?service=jas-lab',
  },
  {
    id: 'totebag',
    name: 'Totebag',
    categoryTag: 'Merchandise & Seminar Kit',
    materials: ['Canvas', 'Spunbond'],
    summary:
      'Tas custom untuk seminar kit, acara kampus, dan merchandise komunitas dengan pilihan Canvas tebal atau Spunbond ekonomis.',
    minOrder: 'Min. 24 Pcs',
    leadTime: '1 hingga 2 Minggu',
    karyaHref: '/karya/totebag',
    orderHref: '/kontak?service=totebag',
  },
  {
    id: 'lanyard-id-card',
    name: 'Lanyard & ID Card',
    categoryTag: 'Identitas Panitia & Event',
    materials: ['PVC', 'Akrilik', 'Plastik'],
    summary:
      'Tali lanyard cetak full color lengkap dengan pilihan holder/kartu berbahan PVC tebal, Akrilik bening, atau casing Plastik.',
    minOrder: 'Min. 24 Pcs',
    leadTime: '3 hingga 7 Hari',
    coverImg: '/images/customer/customer-26.webp',
    karyaHref: '/karya/lanyard',
    orderHref: '/kontak?service=lanyard',
  },
];

const FABRIC_FAMILIES = [
  {
    badge: 'Seragam Drill & Lapangan',
    badgeClass: 'bg-softPeach text-coral',
    items: [
      {
        name: 'Nagata Drill',
        desc: 'Serat rapat, lembut, tidak berbulu, dan nyaman dipakai di cuaca tropis. Standar terbaik untuk PDH, PDL, Workshirt, dan Jaket.',
      },
      {
        name: 'American Drill',
        desc: 'Ketebalan pas, struktur kain kokoh, dan pilihan warna sangat lengkap untuk seragam organisasi maupun crew.',
      },
      {
        name: 'Unione Drill',
        desc: 'Opsi ekonomis dengan tenunan tetap rapi dan awet untuk produksi skala besar atau panitia angkatan.',
      },
    ],
  },
  {
    badge: 'Kaos, Polo & Sport',
    badgeClass: 'bg-sageMist text-emeraldDeep',
    items: [
      {
        name: 'Cotton Combed, Nirwana, Tencel & Bamboe',
        desc: 'Pilihan bahan kaos mulai dari Combed yang adem, Nirwana yang lembut, hingga Tencel & Bamboe dengan sirkulasi udara ekstra sejuk.',
      },
      {
        name: 'PE Pique & Combed 24s / 30s',
        desc: 'Dipakai untuk Polo berkerah agar tetap rapi tanpa gerah, dengan opsi rajutan Pique maupun katun halus.',
      },
      {
        name: 'Dryfit Milano',
        desc: 'Tekstur zig-zag ringan yang cepat mengeringkan keringat dan optimal untuk cetak jersey full sublimasi.',
      },
    ],
  },
  {
    badge: 'Outerwear, Tas, Jaslab & ID Card',
    badgeClass: 'bg-warmSand text-espresso',
    items: [
      {
        name: 'Corduroy, Canvas & Fleece',
        desc: 'Karakter bahan bertekstur dan hangat untuk Jaket custom, serta Canvas & Spunbond yang kuat untuk Totebag acara.',
      },
      {
        name: 'Ripstop & Oxford',
        desc: 'Ripstop tahan sobek untuk Vest lapangan/KKN, sedangkan Oxford memberikan tampilan bersih dan sejuk untuk Jaslab.',
      },
      {
        name: 'PVC, Akrilik & Plastik',
        desc: 'Material kaku, awet, dan hasil cetak tajam untuk kebutuhan ID Card serta holder Lanyard kepanitiaan.',
      },
    ],
  },
];

const VISIBLE_SIZE_CHARTS: SizeChartType[] = [
  'pdh',
  'kaos',
  'kaos-oversized',
  'jaket',
  'lanyard',
];

export default function ProdukDanBahanPage() {
  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Produk & Bahan' }]}
      />
      <main id="main-content" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-5 sm:px-6 lg:px-8 lg:pt-6">
          {/* Header */}
          <header className="max-w-3xl">
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              Produk &amp;{' '}
              <span className="font-serif font-normal italic text-coral">
                Pilihan Bahan.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-warmGray sm:text-lg">
              Seluruh daftar produk Rising Sun Konveksi Jember beserta pilihan
              bahan kain dan panduan ukuran resmi—ditampilkan langsung dalam
              satu halaman agar mudah dibandingkan.
            </p>
          </header>

          {/* Daftar Lengkap 11 Produk & Bahan */}
          <section aria-labelledby="produk-heading" className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2
                  id="produk-heading"
                  className="text-2xl font-extrabold tracking-tight text-espresso sm:text-3xl"
                >
                  Daftar Produk &amp;{' '}
                  <span className="font-serif font-normal italic text-coral">
                    Material
                  </span>
                </h2>
                <p className="mt-1 text-sm text-warmGray">
                  Setiap kartu langsung menampilkan pilihan bahan yang tersedia
                  untuk masing-masing item.
                </p>
              </div>
              <Link
                href="/kontak"
                className="clay-btn-coral inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold"
              >
                <span>Konsultasi &amp; Cek Estimasi</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PRODUCT_MATERIALS.map((item) => (
                <article
                  key={item.id}
                  className="clay-card flex flex-col overflow-hidden rounded-[26px] bg-white"
                >
                  {item.coverImg ? (
                    <ProductPhoto
                      src={item.coverImg}
                      alt={`${item.name} produksi Rising Sun Konveksi Jember`}
                      categoryLabel={item.categoryTag}
                      aspectClass="aspect-[16/10]"
                      isPortrait={item.isPortrait}
                    />
                  ) : (
                    <div className="flex aspect-[16/10] w-full flex-col justify-between bg-gradient-to-br from-warmSand via-linen to-softOat p-6">
                      <span className="inline-flex w-fit rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-coral">
                        {item.categoryTag}
                      </span>
                      <div>
                        <p className="text-2xl font-extrabold tracking-tight text-espresso">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-warmGray">
                          {item.materials.join(' • ')}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-coral">
                          {item.categoryTag}
                        </span>
                        <span className="text-[11px] font-semibold text-warmGray">
                          {item.minOrder}
                        </span>
                      </div>

                      <h3 className="mt-1 text-xl font-extrabold text-espresso">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-warmGray">
                        {item.summary}
                      </p>

                      {/* Pilihan Bahan Langsung Terlihat */}
                      <div className="mt-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-espresso/70">
                          Pilihan Bahan
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {item.materials.map((mat) => (
                            <span
                              key={mat}
                              className="rounded-full bg-linen px-3 py-1 text-xs font-bold text-espresso ring-1 ring-espresso/10"
                            >
                              {mat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-espresso/8 pt-4 text-xs">
                      <span className="font-semibold text-warmGray">
                        Estimasi {item.leadTime}
                      </span>
                      <div className="flex items-center gap-3">
                        <Link
                          href={item.karyaHref}
                          className="font-bold text-espresso hover:text-coral"
                        >
                          Galeri
                        </Link>
                        <Link
                          href={item.orderHref}
                          className="inline-flex items-center gap-1 font-extrabold text-coral hover:underline"
                        >
                          <span>Pesan</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Karakteristik Bahan */}
          <section aria-labelledby="bahan-heading" className="mt-16">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emeraldDeep">
              <Layers className="h-4 w-4" strokeWidth={2.2} />
              <span>Karakteristik Kain</span>
            </div>
            <h2
              id="bahan-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-espresso sm:text-3xl"
            >
              Ringkasan Karakter{' '}
              <span className="font-serif font-normal italic text-coral">
                Bahan
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-warmGray">
              Semua bahan sesuai kesepakatan awal—tidak diganti diam-diam saat
              produksi berlangsung.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {FABRIC_FAMILIES.map((family) => (
                <div
                  key={family.badge}
                  className="clay-card rounded-[28px] bg-white p-6"
                >
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${family.badgeClass}`}
                  >
                    {family.badge}
                  </span>
                  <div className="mt-5 space-y-4">
                    {family.items.map((fab) => (
                      <div
                        key={fab.name}
                        className="rounded-2xl bg-linen p-4 ring-1 ring-espresso/6"
                      >
                        <h3 className="flex items-center gap-2 text-sm font-extrabold text-espresso">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-emeraldDeep"
                            strokeWidth={2.2}
                          />
                          <span>{fab.name}</span>
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-warmGray">
                          {fab.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Panduan Size Chart Langsung Terbuka */}
          <section aria-labelledby="sizechart-heading" className="mt-16">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
              <Ruler className="h-4 w-4" strokeWidth={2.2} />
              <span>Panduan Ukuran</span>
            </div>
            <h2
              id="sizechart-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-espresso sm:text-3xl"
            >
              Size Chart{' '}
              <span className="font-serif font-normal italic text-coral">
                Resmi
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-warmGray">
              Seluruh tabel ukuran ditampilkan langsung agar mudah dicek saat
              mendata ukuran tim.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {VISIBLE_SIZE_CHARTS.map((chartKey) => {
                const chart = SIZE_CHARTS[chartKey];
                return (
                  <div
                    key={chartKey}
                    className="clay-card rounded-[28px] bg-white p-6 sm:p-7"
                  >
                    <h3 className="text-lg font-extrabold text-espresso">
                      {chart.title}
                    </h3>

                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full min-w-[380px] text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-espresso/10 text-[11px] font-bold uppercase tracking-wider text-warmGray">
                            {chart.columns.map((col) => (
                              <th key={col} className="py-2.5 pr-3">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-espresso/6">
                          {chart.rows.map((row) => (
                            <tr
                              key={row.size}
                              className="font-semibold text-espresso"
                            >
                              <td className="py-2.5 pr-3 font-extrabold text-coral">
                                {row.size}
                              </td>
                              <td className="py-2.5 pr-3">{row.width}</td>
                              <td className="py-2.5 pr-3">{row.length}</td>
                              <td className="py-2.5 pr-3 text-warmGray">
                                {row.extra}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <ul className="mt-4 space-y-1 text-xs text-warmGray">
                      {chart.notes.map((note) => (
                        <li key={note}>• {note}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
