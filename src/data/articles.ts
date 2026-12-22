export interface ArticleItem {
  slug: string;
  category: 'Panduan Bahan' | 'Tips Produksi' | 'Event & KKN';
  title: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  coverImg: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const ARTICLES: ArticleItem[] = [
  {
    slug: 'memilih-bahan-pdh-nagata-american-unione-drill',
    category: 'Panduan Bahan',
    title: 'Perbedaan Nagata Drill, American Drill, dan Unione Drill untuk PDH Organisasi',
    excerpt:
      'Bingung menentukan kain untuk seragam harian himpunan atau instansi? Kenali karakter ketebalan, sirkulasi udara, dan harga dari tiga jenis kain drill paling populer.',
    readTime: '4 menit baca',
    publishedAt: 'Desember 2026',
    coverImg: '/images/pdh/pdh-putih-himahi.webp',
    sections: [
      {
        heading: '1. Nagata Drill — Nyaman & Dominan Katun',
        body: [
          'Nagata Drill memiliki komposisi katun yang lebih dominan dibanding polyester. Permukaannya halus, lembut di kulit, dan cukup tebal namun tetap sejuk karena mampu menyerap keringat dengan baik.',
          'Jenis kain ini menjadi pilihan favorit untuk PDH formal organisasi mahasiswa, BEM, himpunan jurusan, hingga seragam kerja harian yang dipakai berjam-jam di dalam maupun luar ruangan.',
        ],
      },
      {
        heading: '2. American Drill — Seimbang & Tahan Kusut',
        body: [
          'American Drill menawarkan keseimbangan antara serat katun dan polyester. Teksturnya sedikit lebih kaku sehingga siluet kemeja terlihat rapi sepanjang hari dan tidak mudah kusut.',
          'Sangat cocok untuk aktivitas padat di kampus atau kantor dengan mobilitas tinggi.',
        ],
      },
      {
        heading: '3. Unione Drill — Hemat untuk Kebutuhan Singkat',
        body: [
          'Unione Drill didominasi serat polyester dengan ketebalan sedang. Kain ini tidak mudah kusut, namun terasa lebih kaku dan hangat dibanding Nagata.',
          'Pilihan tepat apabila organisasi memiliki anggaran terbatas atau membutuhkan seragam untuk periode kegiatan yang singkat.',
        ],
      },
    ],
  },
  {
    slug: 'cotton-combed-24s-vs-30s-kaos-event',
    category: 'Panduan Bahan',
    title: 'Cotton Combed 24s vs 30s: Mana yang Pas untuk Kaos Panitia & Komunitas?',
    excerpt:
      'Keduanya 100% katun combed yang adem, tetapi punya gramasi dan karakter jatuh kain yang berbeda. Simak panduan memilihnya sebelum produksi kaos event.',
    readTime: '3 menit baca',
    publishedAt: 'Desember 2026',
    coverImg: '/images/kaos/kaos-putih-model.webp',
    sections: [
      {
        heading: 'Mengenal Angka 24s dan 30s',
        body: [
          'Dalam dunia tekstil, semakin kecil angkanya berarti benang yang digunakan lebih tebal. Cotton Combed 24s memiliki gramasi sekitar 175–185 gsm, sedangkan 30s berada di kisaran 140–150 gsm.',
        ],
      },
      {
        heading: 'Kapan Memilih Combed 24s?',
        body: [
          'Combed 24s terasa lebih kokoh, tidak menerawang (terutama untuk warna putih atau cream), dan tetap nyaman dipakai di ruangan ber-AC maupun kegiatan lapangan.',
          'Sangat direkomendasikan untuk kaos angkatan, merchandise berbayar, dan potongan oversized.',
        ],
      },
      {
        heading: 'Kapan Memilih Combed 30s?',
        body: [
          'Combed 30s lebih tipis, ringan, dan cepat mengalirkan udara. Jika acara digelar outdoor di cuaca terik dengan aktivitas fisik yang padat, 30s membuat panitia lebih leluasa bergerak.',
        ],
      },
    ],
  },
  {
    slug: 'tips-mempersiapkan-desain-bordir-sablon',
    category: 'Tips Produksi',
    title: 'Tips Menyiapkan File Desain & Data Ukuran Agar Produksi Tepat Waktu',
    excerpt:
      'Persiapan file logo, penentuan titik bordir, serta rekap ukuran anggota adalah kunci agar proses produksi berjalan mulus tanpa revisi berulang.',
    readTime: '4 menit baca',
    publishedAt: 'November 2026',
    coverImg: '/images/pdl/pdl-biru-putih.webp',
    sections: [
      {
        heading: 'Siapkan Logo Resolusi Tinggi atau Vektor',
        body: [
          'Untuk hasil bordir komputer dan sablon yang tajam, usahakan mengirim file vektor (AI, CDR, PDF, atau SVG) atau PNG beresolusi tinggi dengan latar transparan.',
          'Jika belum memiliki file siap cetak, tim Rising Sun Konveksi siap membantu merapikan mockup sebelum masuk tahap DP dan produksi.',
        ],
      },
      {
        heading: 'Gunakan Size Chart Resmi Saat Mendata Anggota',
        body: [
          'Setiap konveksi memiliki standar lebar dan panjang yang sedikit berbeda. Bagikan tabel size chart resmi kepada seluruh anggota sebelum pengumpulan data ukuran agar tidak ada yang kekecilan atau kebesaran.',
        ],
      },
    ],
  },
  {
    slug: 'panduan-pesan-seragam-kkn-organisasi',
    category: 'Event & KKN',
    title: 'Checklist Pesan Vest & Seragam KKN Anti-Telat: Dari Konsultasi hingga QC',
    excerpt:
      'Jadwal penerjunan KKN atau acara kampus sudah dekat? Ikuti alur pemesanan 5 langkah agar seragam tim selesai tepat waktu dan siap pakai.',
    readTime: '3 menit baca',
    publishedAt: 'November 2026',
    coverImg: '/images/vest/vest-cream-mun.webp',
    sections: [
      {
        heading: 'Mulai Konsultasi Minimal 3–4 Minggu Sebelum Hari-H',
        body: [
          'Durasi produksi normal umumnya memakan waktu 2 hingga 3 minggu tergantung antrian workshop dan tingkat kerumitan bordir atau saku kargo.',
          'Dengan memulai konsultasi lebih awal, tim punya ruang cukup untuk finalisasi desain, pembayaran DP 50%, hingga proses Quality Control.',
        ],
      },
      {
        heading: 'Lengkapi Paket Identitas Tim',
        body: [
          'Selain vest lapangan atau PDH, banyak tim KKN dan panitia event sekalian memesan kaos kerja harian dan lanyard ID card agar tampilan tim terlihat seragam dan profesional di lapangan.',
        ],
      },
    ],
  },
];
