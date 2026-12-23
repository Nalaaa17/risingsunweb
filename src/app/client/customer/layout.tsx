import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Galeri Customer & Organisasi | Rising Sun Konveksi Jember',
  },
  description:
    'Dokumentasi kepuasan himpunan mahasiswa, panitia event, komunitas, dan instansi yang memproduksi seragam di Rising Sun Konveksi Jember.',
  alternates: {
    canonical: '/client/customer',
  },
};

export default function ClientCustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
