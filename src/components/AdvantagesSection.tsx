import { ADVANTAGES } from '@/data/siteData';

export function AdvantagesSection() {
  return (
    <section
      id="keunggulan"
      aria-labelledby="keunggulan-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mb-8 max-w-xl">
        <h2
          id="keunggulan-heading"
          className="text-[28px] font-extrabold tracking-tight text-espresso sm:text-[34px]"
        >
          Kenapa Banyak yang Balik{' '}
          <span className="font-serif font-normal italic text-coral">
            Produksi Lagi
          </span>
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-warmGray sm:text-base">
          Bukan sekadar janji manis, ini standar kerja kami dari meja potong
          sampai paket diterima panitia.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-espresso/10 pt-8 md:grid-cols-2">
        {ADVANTAGES.map((item, idx) => (
          <article key={item.id} className="flex items-start gap-4">
            <span className="mt-0.5 text-xs font-extrabold tracking-wider text-coral">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="text-lg font-extrabold leading-snug text-espresso">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-warmGray">
                {item.desc}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
