import { Layers, PackageCheck, Scissors, Truck } from 'lucide-react';
import { ADVANTAGES, type AdvantageItem } from '@/data/siteData';

function AdvantageIcon({ name }: { name: AdvantageItem['iconName'] }) {
  switch (name) {
    case 'package-check':
      return <PackageCheck className="h-5 w-5 text-coral" strokeWidth={2} />;
    case 'layers':
      return <Layers className="h-5 w-5 text-emeraldDeep" strokeWidth={2} />;
    case 'scissors':
      return <Scissors className="h-5 w-5 text-espresso" strokeWidth={2} />;
    case 'truck':
      return <Truck className="h-5 w-5 text-coralDark" strokeWidth={2} />;
  }
}

export function AdvantagesSection() {
  return (
    <section
      id="keunggulan"
      aria-labelledby="keunggulan-heading"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
    >
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="keunggulan-heading"
            className="text-[28px] font-extrabold tracking-tight text-espresso sm:text-[34px]"
          >
            Kenapa Banyak yang Balik{' '}
            <span className="font-serif font-normal italic text-coral">
              Produksi Lagi
            </span>
          </h2>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-warmGray sm:text-base">
            Bukan sekadar janji manis, ini standar kerja kami dari meja potong
            sampai paket diterima panitia.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {ADVANTAGES.map((item) => (
          <article
            key={item.id}
            className={`clay-card clay-card-interactive rounded-[28px] p-6 ${item.surfaceClass}`}
          >
            <div className="clay-badge flex h-12 w-12 items-center justify-center bg-white">
              <AdvantageIcon name={item.iconName} />
            </div>
            <h3 className="mt-5 text-lg font-extrabold leading-snug text-espresso">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-warmGray">
              {item.desc}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
