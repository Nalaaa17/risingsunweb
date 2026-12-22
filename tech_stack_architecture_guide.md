# Tech Stack & Architecture Guide
## Rising Sun Konveksi Jember

Dokumen ini merekomendasikan arsitektur teknologi yang paling tepat untuk kebutuhan bisnis konveksi: **super cepat (Core Web Vitals hijau), ramah SEO Google, mudah diperbarui oleh admin tanpa coding rumit, dan biaya operasional/hosting minimal.**

---

## 1. Rekomendasi Stack Utama (Production-Ready)

| Lapisan | Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework Frontend** | **Next.js (App Router)** atau **Astro** | Mendukung *Static Site Generation (SSG)* sehingga halaman terbuka instan dan sangat disukai mesin pencari Google untuk SEO lokal Jember. |
| **Bahasa Pemrograman** | **TypeScript** | Menjaga konsistensi struktur data produk, *size chart*, dan mencegah *bug* saat pengembangan jangka panjang. |
| **Styling** | **Tailwind CSS v3/v4** | Selaras 100% dengan prototipe, mudah mengelola *design tokens* (`linen`, `coral`, `espresso`, `clay-card`), dan menghasilkan ukuran CSS sangat kecil. |
| **Ikon** | **Lucide React** (atau Inline SVG) | Ringan, tajam, dan konsisten dengan gaya garis `stroke-width: 2`. |
| **Optimasi Gambar** | `next/image` atau Astro `<Image />` | Otomatis mengonversi foto produk Instagram ke format **WebP/AVIF** dengan *lazy loading* agar tidak memberatkan kuota pengunjung *mobile*. |
| **Manajemen Konten (CMS)** | **Sanity.io (Free Tier)** atau **JSON/Markdown Lokal** | Memungkinkan admin Rising Sun mengganti foto katalog, menambah produk baru, atau memperbarui harga mulai tanpa menyentuh kode. |
| **Hosting & CDN** | **Vercel** atau **Cloudflare Pages** | Gratis untuk skala *landing page* UMKM, dilengkapi SSL otomatis, dan server *edge* cepat di Asia Tenggara (Singapura/Jakarta). |
| **Analytics** | **Google Analytics 4 (GA4)** + **Meta Pixel** | Melacak jumlah klik tombol WhatsApp, produk paling banyak dilihat, serta mendukung iklan Instagram/Meta Ads di masa depan. |

---

## 2. Struktur Folder Proyek (Rekomendasi Next.js App Router)

```text
rising-sun-web/
├── public/
│   ├── images/
│   │   ├── products/        # Foto asli hasil produksi (PDH, Kaos, Jaket, dll.)
│   │   └── og-image.jpg     # Gambar pratinjau saat link dibagikan ke WA/IG
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Konfigurasi font (Plus Jakarta Sans & Instrument Serif) + Metadata SEO
│   │   ├── page.tsx         # Halaman utama (Landing Page)
│   │   └── globals.css      # Utility class Claymorphism (.clay-btn-coral, .clay-card, dll.)
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AdvantagesSection.tsx
│   │   ├── CatalogSection.tsx
│   │   ├── QuickViewDrawer.tsx
│   │   ├── SponsorshipSection.tsx
│   │   ├── OrderFlowAndFaq.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   ├── products.ts      # Data 6+ produk, harga mulai, bahan, & foto
│   │   ├── sizeCharts.ts    # Data ukuran S-XXL per kategori produk
│   │   └── faqs.ts          # Daftar pertanyaan FAQ
│   └── lib/
│       └── whatsapp.ts      # Helper generator link wa.me dengan pesan terformat
├── tailwind.config.ts       # Definisi warna & font dari design.md
└── package.json
```

---

## 3. Skema Data Produk (`src/data/products.ts`)
Struktur data terstandar agar sinkron antara **Hero Switcher**, **Katalog Grid**, dan **Quick-View Drawer**:

```typescript
export type ProductCategory = 'pdh' | 'kaos' | 'jaket' | 'jersey' | 'lanyard';
export type SizeChartType = 'kaos' | 'pdh' | 'jaket' | 'lanyard';

export interface Product {
  id: string;
  cat: ProductCategory;
  catLabel: string;
  tag: string;          // Contoh: "BEST SELLER", "MULAI 60K"
  name: string;         // Contoh: "PDH & PDL Organisasi"
  priceShort: string;   // Contoh: "Mulai 135K"
  priceFull: string;    // Contoh: "Mulai Rp 135.000"
  material: string;     // Contoh: "Nagata / American Drill • Bordir Komputer"
  lead: string;         // Contoh: "14–21 Hari • Min. 12 Pcs"
  desc: string;
  img: string;
  sizeType: SizeChartType;
  featuredInHero?: boolean;
}
```

---

## 4. Integrasi WhatsApp & Event Tracking
Setiap tombol CTA menggunakan *helper* terpusat (`src/lib/whatsapp.ts`) sehingga nomor admin hanya perlu diubah di **satu tempat** (`NEXT_PUBLIC_WA_NUMBER`):

1. **Konsultasi Umum (Navbar & Hero):** Mengirim sapaan standar.
2. **Order Produk (Quick-View Drawer):** Otomatis menyisipkan `Nama Produk`, `Bahan`, `Harga Mulai`, dan `Ukuran (S–XXL)` yang dipilih pengunjung.
3. **Sponsorship Hub:** Otomatis menyisipkan `Nama Event`, `Asal Kampus/Komunitas`, dan `Jenis Kebutuhan`.
4. **Tracking:** Pasang *event* GA4 (`click_whatsapp_cta`, `open_product_drawer`, `submit_sponsorship_wa`) pada setiap tombol untuk mengukur performa konversi.

---

## 5. Checklist SEO Lokal & Deployment
* **Title Tag:** `Rising Sun Konveksi Jember — Buat PDH, Kaos Custom, Jaket, Vest & Lanyard`
* **Meta Description:** `Konveksi apparel custom modern di Jember. Melayani pembuatan PDH/PDL organisasi, kaos event mulai 60K, jaket, vest, jersey full print, dan lanyard mulai 5K. Pengiriman se-Indonesia.`
* **Structured Data (JSON-LD):** Tambahkan schema `LocalBusiness` berisi nama bisnis, alamat workshop Jember, jam operasional (`Senin–Sabtu 09.00–17.00`), nomor WhatsApp, dan link Instagram.
* **Custom Domain:** Rekomendasikan domain `.com` atau `.id` (misal `risingsunkonveksi.com` atau `risingsunconvect.id`) untuk ditaruh di bio Instagram menggantikan atau mendampingi Linktree.