# Design System & UI/UX Guidelines
## Rising Sun Konveksi Jember — Light Claymorphism & Sharp Editorial

Dokumen ini menjadi panduan visual tunggal (*single source of truth*) agar seluruh halaman, komponen, dan pengembangan lanjutan tetap konsisten, estetik, dan sesuai karakter **Rising Sun Konveksi Jember**.

---

## 1. Filosofi Desain: "Claymorphism Ringan sebagai Aksen"
* **Karakter Brand:** Ramah, santai, *approachable*, muda, namun tetap serius dan profesional dalam kualitas jahitan.
* **Aturan Emas (Golden Rule):**
  * **Gunakan Claymorphism (3D empuk & membulat)** HANYA pada elemen interaktif dan aksen fitur: Tombol CTA utama, Pil aktif, Badge angka/ikon, dan 4 Kartu Keunggulan.
  * **JANGAN terapkan Claymorphism pada foto produk.** Foto hasil baju, PDH, jaket, dan katalog **wajib tampil tajam, bersih, dan kontras tinggi** tanpa bayangan buram atau efek *glassmorphism* agar kualitas kain dan jahitan terlihat jelas.

---

## 2. Palet Warna (Color Tokens)

### A. Warna Dasar & Teks (Neutral Base)
| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `linen` (Canvas) | `#FBF9F6` | Latar belakang utama halaman (*Warm Alabaster*) |
| `espresso` (Primary Text) | `#1E1B18` | Judul utama, teks penting, tombol sekunder gelap |
| `warmGray` (Secondary Text) | `#635C54` | Paragraf deskripsi, label metadata, tautan navigasi |
| `white` (Surface) | `#FFFFFF` | Kartu katalog, form, drawer, footer |

### B. Warna Aksen Utama (Brand Accents)
| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `coral` (Primary CTA) | `#E85D3F` | Tombol utama WA, aksen tipografi *serif*, harga, pil aktif |
| `coralDark` | `#D1482A` | Gradien bawah tombol clay coral |
| `emeraldDeep` | `#1B4D3E` | Teks & tombol utama khusus section **Sponsorship** |
| `sage` | `#2D6A4F` | Aksen sekunder & ikon pada section **Sponsorship** |

### C. Warna Permukaan Earth-Pastel (Soft Clay Surfaces)
| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `softPeach` | `#FDEEE8` | Badge Hero, Kartu Keunggulan 1, Badge Kategori Drawer |
| `sageMist` | `#E8F3EC` | Kartu Keunggulan 2, Badge Langkah 02 |
| `sageBg` | `#E6F2EC` | Latar besar container **Sponsorship Hub** |
| `warmSand` | `#F4EDE2` | Kartu Keunggulan 3, pil tidak aktif, tombol sekunder |
| `softOat` | `#EFEAE1` | Kartu Keunggulan 4, hover state tombol sekunder |

---

## 3. Tipografi (Typography)
Menggabungkan kesan modern-ramah dengan sentuhan editorial majalah:
* **Primary Font (Sans-Serif):** `Plus Jakarta Sans` (Weights: `400`, `500`, `600`, `700`, `800`). Digunakan untuk seluruh UI, judul tebal, label, harga, dan paragraf.
* **Editorial Accent Font (Serif):** `Instrument Serif` (Style: `Italic`, Weight: `400`). Digunakan secara selektif pada kata penekanan di judul besar (contoh: *Represent.*, *Terbaru Kami*, *Anti Ribet*).

### Skala Tipografi
* **Hero H1:** `48px` (mobile) hingga `76px` (desktop), `line-height: 0.98`, `tracking-tight`.
* **Section H2:** `30px` – `36px`, `font-extrabold`.
* **Card Title H3:** `18px` – `20px`, `font-extrabold`.
* **Body Text:** `14px` – `16px`, `leading-relaxed` (`1.625`).
* **Micro Labels / Tags:** `10px` – `12px`, `font-bold`, `uppercase`, `tracking-wider`.

---

## 4. Sistem Elevasi & Claymorphism (Shadows & Depth)

### 1. Tombol Clay 3D (`.clay-btn-coral` & `.clay-btn-emerald`)
* Menggunakan gradien vertikal halus (lebih terang di atas, lebih pekat di bawah).
* **Shadow:** Gabungan *outer drop shadow* berwarna senada + *top inner highlight* putih lembut + *bottom inner shadow* gelap tipis.
* **Interaksi:** Saat *hover* naik `-2px`; saat ditekan (*active*) turun `1px` dengan `scale(0.98)` memberikan sensasi empuk/taktil.

### 2. Kartu Fitur Clay Ringan (`.clay-card`)
* Diterapkan pada 4 Kartu Keunggulan dan container Sponsorship.
* **Shadow:** `0 12px 28px -12px rgba(30,27,24,0.08)` + *inner top highlight* `rgba(255,255,255,0.78)`.

### 3. Badge Ikon & Angka (`.clay-badge`)
* Wadah `40px–48px` dengan sudut `16px` (`rounded-2xl`) dan efek timbul halus.

---

## 5. Radius Sudut (Border Radius)
Konsistensi kelengkungan sudut menjaga kesan ramah dan modern:
* **Container Besar (Sponsorship):** `32px` (`rounded-[32px]`)
* **Hero Photo Stage & Kartu Keunggulan:** `28px` (`rounded-[28px]`)
* **Kartu Katalog, Form, & Alur Order:** `26px` (`rounded-[26px]`)
* **Input Field, Size Tab, & Badge Ikon:** `16px` (`rounded-2xl`)
* **Tombol CTA, Filter Pil, & Tag:** `9999px` (`rounded-full`)

---

## 6. Panduan Fotografi & Aset Visual
Agar website terlihat seperti *brand apparel* premium:
1. **Rasio Aspek:**
   - Hero Photo Stage: `4:5` (Portrait) — ideal untuk foto *lookbook* model memakai PDH/Jaket/Kaos.
   - Kartu Katalog & Drawer: `4:3` (Landscape/Standard) — ideal untuk menampilkan detail produk.
2. **Posisi Crop:** Selalu gunakan `object-cover object-top` agar wajah atau bagian kerah/bahu model tidak terpotong.
3. **Kualitas Foto:** Gunakan foto asli hasil produksi dari *feed* Instagram `@risingsun.convect` dengan pencahayaan terang dan latar bersih. Hindari *mockup* kaku yang terlihat palsu.