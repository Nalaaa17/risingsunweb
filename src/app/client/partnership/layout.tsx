import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Sponsorship & Partnership Event Jember | Rising Sun',
  },
  description:
    'Ajukan kolaborasi sponsorship apparel panitia, lanyard event, atau media partner untuk acara kampus dan komunitas di Jember.',
  alternates: {
    canonical: '/client/partnership',
  },
};

export default function PartnershipLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
