import type { Metadata } from 'next';
import { CATEGORY_CASE_STUDIES } from '@/data/siteData';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = CATEGORY_CASE_STUDIES.find((c) => c.slug === slug);

  if (!study) {
    return {
      title: { absolute: 'Kategori Produksi | Rising Sun Konveksi Jember' },
      alternates: { canonical: `/karya/${slug}` },
    };
  }

  return {
    title: {
      absolute: `${study.title} Custom Konveksi Jember | Rising Sun`,
    },
    description: `${study.summary} ${study.priceStart}, ${study.minOrder}, pengerjaan ${study.leadTime}.`,
    alternates: {
      canonical: `/karya/${study.slug}`,
    },
  };
}

export default function KaryaSlugLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
