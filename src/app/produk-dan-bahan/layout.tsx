import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Pilihan Bahan Kain & Produk Konveksi | Rising Sun Jember',
  },
  description:
    'Kenali pilihan bahan kain terbaik seperti Nagata Drill, American Drill, Cotton Combed 24s/30s, Dryfit, dan Taslan di Rising Sun Konveksi Jember.',
  alternates: {
    canonical: '/produk-dan-bahan',
  },
};

export default function ProdukDanBahanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
