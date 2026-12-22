# Product Requirements Document (PRD)
## Rising Sun Konveksi Jember — Website Pemasaran & Katalog Interaktif

| Informasi Dokumen | Detail |
| :--- | :--- |
| **Nama Proyek** | Website Resmi Rising Sun Konveksi Jember |
| **Klien** | Rising Sun Konveksi (`@risingsun.convect`) — Jember, Jawa Timur |
| **Versi Dokumen** | 1.0 (Final Baseline — Claymorphism Ringan) |
| **Target Rilis** | Fase 1 (Landing Page & Katalog Interaktif) |
| **Tujuan Utama** | Meningkatkan kredibilitas brand, menangkap trafik pencarian Google (SEO Lokal), dan mengonversi pengunjung menjadi *lead* WhatsApp yang siap *closing*. |

---

## 1. Latar Belakang & Masalah Bisnis
Mayoritas website konveksi di Jawa Timur (termasuk Jember, Malang, dan Surabaya) masih menggunakan desain *company profile* kaku dengan teks padat dan foto kurang menarik. Padahal, **Rising Sun Konveksi** sudah memiliki identitas *branding* yang segar dan dekat dengan anak muda di Instagram.

### Masalah yang Ingin Diselesaikan
1. **Ketergantungan Penuh pada Instagram:** Calon klien dari instansi, panitia kampus, atau luar kota yang mencari via Google (*"konveksi PDH Jember"*, *"buat vest KKN Jember"*) belum bisa menemukan Rising Sun secara organik.
2. **Pertanyaan Berulang ke Admin:** Calon klien sering menanyakan hal dasar (minimal order, bahan, estimasi waktu, *size chart*, harga mulai berapa) sebelum masuk ke tahap diskusi desain.
3. **Alur Sponsorship Belum Terstruktur:** Panitia event kampus/komunitas membutuhkan pintu masuk khusus yang jelas untuk mengajukan kolaborasi *sponsorship* atau *media partner*.

---

## 2. Target Audiens (User Personas)
1. **Mahasiswa & Pengurus Organisasi (BEM, HMJ, UKM, Tim KKN):** Mencari PDH/PDL, vest lapangan, atau kaos panitia dengan desain modern, harga transparan, dan admin yang ramah diajak diskusi.
2. **Panitia Event & Komunitas:** Membutuhkan kaos event, lanyard/ID card cepat, serta peluang kerja sama *sponsorship*.
3. **Instansi / Perusahaan / Tim Olahraga:** Mencari seragam kerja (*workwear*), jaket angkatan, atau jersey *full print* dengan standar QC rapi dan pengiriman aman ke seluruh Indonesia.

---

## 3. Ruang Lingkup Fitur (Scope)

### A. Fitur Wajib (In-Scope — Fase 1)
1. **Sticky Navigation Bar:** Logo Rising Sun, tautan navigasi cepat (`Karya`, `Keunggulan`, `Sponsorship`, `Alur Order`), tombol CTA WhatsApp utama, dan menu *dropdown* responsif untuk *mobile*.
2. **Hero Section (Split Asimetris 7/5):**
   - Sisi kiri: Badge lokasi, *headline* **"MADE TO *Represent.*"**, subjudul ramah, 2 tombol CTA (`Chat Admin via WA` & `Lihat Katalog Karya`), dan **5-Pill Interactive Product Switcher** (`01 PDH & PDL`, `02 Kaos 60K`, `03 Custom Jacket`, `04 Vest & Jersey`, `05 Lanyard 5K`).
   - Sisi kanan: Panggung foto produk tajam (*high-contrast*) yang berganti halus saat pil diklik, dilengkapi *tag* kategori dan kartu informasi melayang berisi harga mulai, bahan, dan tombol `Detail & Size Chart`.
3. **Section Keunggulan (4 Kartu Fitur):**
   - Menyoroti 4 nilai jual utama: *Min. Order Santai (12 pcs)*, *Bahan Nggak Asal*, *Detail Presisi*, dan *Kirim Se-Indonesia*.
4. **Section Katalog Karya Interaktif:**
   - Filter kategori tanpa *reload* (`Semua`, `PDH & PDL`, `Kaos`, `Jaket & Vest`, `Jersey`, `Lanyard`).
   - Grid 3 kolom (desktop) menampilkan foto produk tajam, kategori, harga mulai (*starting price*), ringkasan bahan, dan tombol `Cek Detail & Ukuran`.
5. **Quick-View Slide-Over Drawer:**
   - Terbuka saat kartu produk di Hero atau Katalog diklik.
   - Menampilkan foto produk, deskripsi, spesifikasi bahan & teknik, estimasi waktu & MOQ.
   - **Size Chart Interaktif (`S`, `M`, `L`, `XL`, `XXL`):** Mengubah dimensi ukuran (cm) secara dinamis sesuai tipe produk (Kaos, PDH, Jaket, Lanyard).
   - **Dynamic WhatsApp CTA:** Tombol WhatsApp yang otomatis mengisi pesan dengan nama produk, bahan, harga mulai, dan ukuran yang sedang dipilih pengguna.
6. **Section Sponsorship & Media Partner:**
   - Formulir ringkas (Nama Event/Organisasi, Asal Kampus/Komunitas, Jenis Kebutuhan) yang saat dikirim langsung membuka WhatsApp dengan format pengajuan rapi.
7. **Alur Order (4 Langkah) & FAQ Accordion:**
   - 4 langkah pemesanan visual yang mudah dipahami.
   - 4 pertanyaan yang paling sering diajukan dalam bentuk akordeon interaktif.
8. **Footer:** Ringkasan brand, jam operasional, tautan Instagram `@risingsun.convect`, dan hak cipta.

### B. Di Luar Ruang Lingkup (Out-of-Scope — Sengaja Dihindari)
* **Kalkulator Estimasi Harga Otomatis:** Dihapus sesuai kesepakatan agar pengunjung langsung fokus pada kualitas visual produk dan berdiskusi langsung dengan admin WhatsApp.
* **Auto-Scrolling Carousel / Marquee:** Dihindari agar tampilan tetap tenang, fokus, dan tidak mengganggu keterbacaan.
* **Sistem Pembayaran Online / Keranjang Belanja (E-Commerce):** Konveksi bersifat *custom order* (butuh konsultasi desain & DP), sehingga konversi utama diarahkan ke WhatsApp.

---

## 4. User Flows Utama
1. **Alur Eksplorasi & Order Produk:**
   `Buka Website` → `Cek Hero Switcher / Filter Katalog` → `Klik Produk` → `Buka Quick-View Drawer` → `Cek Bahan & Pilih Ukuran (S–XXL)` → `Klik Tanya di WhatsApp` → `Pesan Terformat Otomatis di WA Admin`.
2. **Alur Pengajuan Sponsorship:**
   `Scroll ke Section Sponsorship` → `Isi 3 Field Singkat` → `Klik Ajukan via WhatsApp` → `Pesan Proposal Terformat Otomatis di WA Partnership`.

---

## 5. Kebutuhan Non-Fungsional (Non-Functional Requirements)
* **Performa:** Skor Google Lighthouse ≥ 90 untuk Performance, Accessibility, Best Practices, dan SEO.
* **Responsivitas:** Tampilan optimal di *Mobile* (prioritas utama trafik dari bio Instagram), *Tablet*, dan *Desktop*.
* **SEO Lokal:** Meta tags lengkap, Open Graph (untuk pratinjau link di WA/IG), *semantic HTML*, dan kata kunci lokal (*Konveksi Jember, PDH Jember, Kaos Custom Jember, Lanyard Murah Jember*).
* **Kemudahan Update Konten:** Data produk (foto, harga, bahan) harus terpisah dalam struktur data rapi agar mudah diperbarui saat ada *drop* produk baru di Instagram.

---

## 6. Metrik Keberhasilan (KPI)
* **Click-Through Rate (CTR) WhatsApp:** Persentase pengunjung yang mengklik tombol CTA WhatsApp (Hero, Drawer, atau Sponsorship).
* **Interaksi Katalog:** Jumlah klik pada filter kategori dan pembukaan *Quick-View Drawer*.
* **Peringkat SEO Lokal:** Muncul di halaman pertama Google untuk kata kunci *"konveksi jember"* dan *"konveksi pdh jember"* dalam 3–6 bulan setelah rilis.