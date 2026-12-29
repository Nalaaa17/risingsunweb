import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Tentang Workshop Konveksi Jember | Rising Sun Convect',
  },
  description:
    'Profil workshop Rising Sun Konveksi di Sumbersari, Jember. Melayani pembuatan seragam organisasi, komunitas, dan instansi se-Indonesia.',
  alternates: {
    canonical: '/tentang',
  },
};

export default function TentangLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
