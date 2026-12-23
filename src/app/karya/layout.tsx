import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Portofolio Hasil Produksi Konveksi Jember | Rising Sun',
  },
  description:
    'Lihat portofolio nyata produksi PDH, workshirt, kaos event, polo, jaket, jersey, dan lanyard dari Rising Sun Konveksi Jember.',
  alternates: {
    canonical: '/karya',
  },
};

export default function KaryaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
