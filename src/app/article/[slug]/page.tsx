import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react';
import { ARTICLES } from '@/data/articles';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductPhoto } from '@/components/ProductPhoto';
import { Footer } from '@/components/Footer';

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: { absolute: 'Artikel | Rising Sun Konveksi Jember' },
      alternates: { canonical: `/article/${slug}` },
    };
  }

  return {
    title: {
      absolute: `${article.title} | Rising Sun Jember`,
    },
    description: article.excerpt,
    alternates: {
      canonical: `/article/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      images: [article.coverImg],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: `https://www.konveksirisingsun.my.id${article.coverImg}`,
    author: {
      '@type': 'Organization',
      name: 'Rising Sun Konveksi Jember',
      url: 'https://www.konveksirisingsun.my.id',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Rising Sun Konveksi Jember',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.konveksirisingsun.my.id/images/logo-risingsun.png',
      },
    },
    mainEntityOfPage: `https://www.konveksirisingsun.my.id/article/${article.slug}`,
  };

  return (
    <div className="min-h-screen bg-linen text-espresso">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar />
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Article', href: '/article' },
          { label: article.title },
        ]}
      />
      <main id="main-content" tabIndex={-1}>
        <article className="mx-auto max-w-3xl px-4 pb-16 pt-5 sm:px-6 lg:pt-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <span className="rounded-full bg-softPeach px-3 py-1 text-coral">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-warmGray">
              <Clock className="h-3.5 w-3.5" strokeWidth={2} />
              {article.readTime}
            </span>
            <span className="text-warmGray">• {article.publishedAt}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-espresso sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-warmGray sm:text-lg">
            {article.excerpt}
          </p>

          <div className="mt-7 overflow-hidden rounded-[28px] bg-white shadow-sm">
            <ProductPhoto
              src={article.coverImg}
              alt={article.title}
              categoryLabel={article.category}
              aspectClass="aspect-[16/10]"
            />
          </div>

          <div className="mt-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-extrabold text-espresso sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-warmGray sm:text-base">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="clay-card mt-12 flex flex-col items-start justify-between gap-5 rounded-[28px] bg-softPeach p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-extrabold text-espresso">
                Butuh Rekomendasi Bahan untuk Tim Kamu?
              </h2>
              <p className="mt-1 text-sm text-warmGray">
                Konsultasikan desain dan estimasi biaya langsung dengan tim
                Rising Sun Konveksi.
              </p>
            </div>
            <Link
              href="/kontak"
              className="clay-btn-coral inline-flex shrink-0 items-center gap-2 px-5 py-3 text-xs font-bold"
            >
              <span>Konsultasi &amp; Brief</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </div>

          <div className="mt-8">
            <Link
              href="/article"
              className="inline-flex items-center gap-2 text-xs font-extrabold text-espresso hover:text-coral"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
              <span>Kembali ke daftar article</span>
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
