import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Konsultasi & Form Order Konveksi Jember | Rising Sun',
  },
  description:
    'Susun brief pesanan PDH, PDL, kaos event, vest, atau lanyard dan kirim langsung ke WhatsApp admin Rising Sun Konveksi Jember.',
  alternates: {
    canonical: '/kontak',
  },
};

export default function KontakLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
