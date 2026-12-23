import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Clock } from 'lucide-react';
import { ARTICLES } from '@/data/articles';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductPhoto } from '@/components/ProductPhoto';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    absolute: 'Panduan Bahan & Tips Order Konveksi | Rising Sun Jember',
  },
  description:
    'Artikel panduan memilih bahan Nagata Drill, Combed 24s/30s, persiapan file desain, dan tips produksi seragam tepat waktu.',
  alternates: {
    canonical: '/article',
  },
};

export default function ArticleListPage() {
  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Article' }]}
      />
      <main id="main-content" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-5 sm:px-6 lg:px-8 lg:pt-6">
          <header className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
              <BookOpen className="h-4 w-4" strokeWidth={2.2} />
              <span>Jurnal &amp; Edukasi Konveksi</span>
            </div>
            <h1 className="mt-2 text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              Article &amp;{' '}
              <span className="font-serif font-normal italic text-coral">
                Panduan Produksi.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-warmGray sm:text-lg">
              Catatan praktis seputar pemilihan bahan kain, persiapan desain,
              dan tips pemesanan seragam agar hasil produksi tim kamu maksimal.
            </p>
          </header>

          <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="clay-card flex flex-col overflow-hidden rounded-[28px] bg-white"
              >
                <Link
                  href={`/article/${article.slug}`}
                  className="block overflow-hidden"
                >
                  <ProductPhoto
                    src={article.coverImg}
                    alt={article.title}
                    categoryLabel={article.category}
                    aspectClass="aspect-[16/10]"
                    className="transition-transform duration-300 hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                      <span className="rounded-full bg-softPeach px-3 py-1 text-coral">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-warmGray">
                        <Clock className="h-3.5 w-3.5" strokeWidth={2} />
                        {article.readTime}
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-extrabold leading-snug text-espresso">
                      <Link
                        href={`/article/${article.slug}`}
                        className="hover:text-coral"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-warmGray">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-espresso/8 pt-4 text-xs font-bold">
                    <span className="text-warmGray">{article.publishedAt}</span>
                    <Link
                      href={`/article/${article.slug}`}
                      className="inline-flex items-center gap-1 text-coral hover:underline"
                    >
                      <span>Baca selengkapnya</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
