'use client';

import { useEffect, useState } from 'react';
import { Clock, Layers, MessageCircle, Ruler, X } from 'lucide-react';
import {
  MATERIAL_GUIDES,
  SIZE_CHARTS,
  type Product,
  type SizeChartType,
} from '@/data/siteData';
import { getProductOrderWaUrl } from '@/lib/whatsapp';
import { ProductPhoto } from '@/components/ProductPhoto';

interface QuickViewDrawerProps {
  product: Product | null;
  onClose: () => void;
}

function MeasurementDiagram({ type }: { type: SizeChartType }) {
  if (type === 'lanyard') return null;

  const isPdh = type === 'pdh' || type === 'jaket';

  return (
    <div className="mt-4 flex items-center gap-4 rounded-2xl bg-linen p-4">
      <svg
        viewBox="0 0 120 100"
        className="h-20 w-24 shrink-0 text-espresso"
        fill="none"
        aria-hidden="true"
      >
        {isPdh ? (
          <>
            <path
              d="M36 16 L48 10 L60 18 L72 10 L84 16 L104 32 L96 54 L84 48 L84 88 L36 88 L36 48 L24 54 L16 32 Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M60 18 V88" stroke="currentColor" strokeWidth="1.5" />
          </>
        ) : (
          <path
            d="M38 14 Q60 24 82 14 L104 30 L94 50 L82 44 L82 88 L38 88 L38 44 L26 50 L16 30 Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
        <line
          x1="38"
          y1="54"
          x2="82"
          y2="54"
          stroke="#E85D3F"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <line
          x1="68"
          y1="16"
          x2="68"
          y2="88"
          stroke="#1B4D3E"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
      </svg>

      <div className="space-y-1.5 text-xs sm:text-sm">
        <p className="font-extrabold text-espresso">Panduan Ukur (cm)</p>
        <p className="flex items-center gap-2 text-espresso/80">
          <span className="inline-block h-0.5 w-4 bg-coral" />
          <span>
            <strong className="text-espresso">Lebar:</strong> Ketiak kiri ke
            kanan
          </span>
        </p>
        <p className="flex items-center gap-2 text-espresso/80">
          <span className="inline-block h-0.5 w-4 bg-emeraldDeep" />
          <span>
            <strong className="text-espresso">Panjang:</strong> Bahu atas ke
            ujung bawah
          </span>
        </p>
      </div>
    </div>
  );
}

function QuickViewContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const [kaosFit, setKaosFit] = useState<'kaos' | 'kaos-oversized'>(() =>
    product.id.includes('oversized') ? 'kaos-oversized' : 'kaos'
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const isLanyard = product.sizeType === 'lanyard';
  const activeChartKey: SizeChartType =
    product.sizeType === 'kaos' ? kaosFit : product.sizeType;
  const sizeChart = SIZE_CHARTS[activeChartKey];

  const guideKey =
    product.cat === 'pdh' || product.cat === 'pdl'
      ? 'pdh'
      : product.cat === 'kaos'
        ? 'kaos'
        : product.cat === 'lanyard'
          ? 'lanyard'
          : null;
  const materialGuide = guideKey ? MATERIAL_GUIDES[guideKey] : null;

  const waUrl = getProductOrderWaUrl({
    name: product.name,
    material: product.material,
    priceFull: product.priceFull,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-espresso/55 backdrop-blur-xs transition-opacity duration-200"
      />

      {/* Large Near-Fullscreen Centered Modal Card */}
      <div className="relative z-10 flex max-h-[92vh] w-[94vw] max-w-[1160px] flex-col overflow-hidden rounded-[28px] bg-linen shadow-[0_32px_70px_-15px_rgba(30,27,24,0.35)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-espresso/8 bg-linen px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-softPeach px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-coral">
              {product.catLabel}
            </span>
            <span className="text-xs font-bold text-espresso/75">
              {product.tag}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail produk"
            className="clay-badge flex h-10 w-10 items-center justify-center bg-warmSand text-espresso transition-transform hover:-translate-y-0.5"
          >
            <X className="h-5 w-5" strokeWidth={2.2} />
          </button>
        </div>

        {/* Scrollable 2-Column Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Large Photo + Details */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_12px_28px_-14px_rgba(30,27,24,0.12)]">
                <ProductPhoto
                  src={product.img}
                  alt={product.name}
                  categoryLabel={product.catLabel}
                  aspectClass="aspect-[4/3]"
                  isPortrait={product.isPortrait}
                  priority
                />
              </div>

              <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
                <h2
                  id="drawer-product-title"
                  className="text-2xl font-extrabold leading-tight text-espresso sm:text-3xl"
                >
                  {product.name}
                </h2>
                <span className="shrink-0 rounded-full bg-softPeach px-4 py-1.5 text-sm font-extrabold text-coral sm:text-base">
                  {product.priceFull}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-espresso/85 sm:text-base">
                {product.desc}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_-12px_rgba(30,27,24,0.08)]">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-warmGray">
                    <Layers className="h-4 w-4 text-coral" strokeWidth={2} />
                    <span>Bahan &amp; Teknik</span>
                  </div>
                  <p className="mt-1.5 text-sm font-extrabold text-espresso">
                    {product.material}
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_-12px_rgba(30,27,24,0.08)]">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-warmGray">
                    <Clock className="h-4 w-4 text-emeraldDeep" strokeWidth={2} />
                    <span>Estimasi &amp; MOQ</span>
                  </div>
                  <p className="mt-1.5 text-sm font-extrabold text-espresso">
                    {product.lead}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Size Chart & Material Guide */}
            <div className="space-y-5 lg:col-span-6">
              {isLanyard ? (
                <div className="rounded-[24px] bg-white p-5 shadow-[0_10px_24px_-14px_rgba(30,27,24,0.08)] sm:p-6">
                  <div className="flex items-center gap-2">
                    <Ruler className="h-4 w-4 text-coral" strokeWidth={2.2} />
                    <h3 className="text-base font-extrabold text-espresso">
                      {product.id.includes('id-card')
                        ? 'Spesifikasi Ukuran ID Card (All Size)'
                        : 'Spesifikasi Ukuran Lanyard & ID Card (All Size)'}
                    </h3>
                  </div>

                  <div className="mt-3.5 rounded-2xl bg-linen p-4 text-sm leading-relaxed">
                    {product.id.includes('id-card') ? (
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <span className="block text-xs font-bold uppercase text-warmGray">
                            Bahan
                          </span>
                          <span className="font-extrabold text-espresso">PVC</span>
                        </div>
                        <div>
                          <span className="block text-xs font-bold uppercase text-warmGray">
                            Ukuran
                          </span>
                          <span className="font-extrabold text-espresso">
                            54 × 86 mm
                          </span>
                        </div>
                        <div>
                          <span className="block text-xs font-bold uppercase text-warmGray">
                            Ketebalan
                          </span>
                          <span className="font-extrabold text-espresso">
                            0,95 mm
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div>
                          <span className="block text-xs font-bold uppercase text-warmGray">
                            Bahan
                          </span>
                          <span className="font-extrabold text-espresso">
                            Kain Tisu
                          </span>
                        </div>
                        <div>
                          <span className="block text-xs font-bold uppercase text-warmGray">
                            Lebar
                          </span>
                          <span className="font-extrabold text-espresso">2 cm</span>
                        </div>
                        <div>
                          <span className="block text-xs font-bold uppercase text-warmGray">
                            Panjang
                          </span>
                          <span className="font-extrabold text-espresso">
                            90 cm
                          </span>
                        </div>
                        <div>
                          <span className="block text-xs font-bold uppercase text-warmGray">
                            Pengait
                          </span>
                          <span className="font-extrabold text-espresso">
                            Besi + Stopper
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="rounded-[24px] bg-white p-5 shadow-[0_10px_24px_-14px_rgba(30,27,24,0.08)] sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Ruler className="h-4 w-4 text-coral" strokeWidth={2.2} />
                      <h3 className="text-base font-extrabold text-espresso">
                        {sizeChart.title}
                      </h3>
                    </div>

                    {product.sizeType === 'kaos' && (
                      <div className="flex rounded-full bg-warmSand p-1">
                        <button
                          type="button"
                          onClick={() => setKaosFit('kaos')}
                          className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                            kaosFit === 'kaos'
                              ? 'bg-espresso text-white'
                              : 'text-warmGray hover:text-espresso'
                          }`}
                        >
                          Regular
                        </button>
                        <button
                          type="button"
                          onClick={() => setKaosFit('kaos-oversized')}
                          className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                            kaosFit === 'kaos-oversized'
                              ? 'bg-espresso text-white'
                              : 'text-warmGray hover:text-espresso'
                          }`}
                        >
                          Oversized
                        </button>
                      </div>
                    )}
                  </div>

                  <MeasurementDiagram type={activeChartKey} />

                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-espresso/12 text-xs font-extrabold uppercase tracking-wider text-warmGray">
                          {sizeChart.columns.map((col) => (
                            <th key={col} className="pb-2.5 pr-4">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-espresso/8 tabular-nums text-espresso">
                        {sizeChart.rows.map((row) => (
                          <tr key={row.size}>
                            <td className="py-2.5 pr-4 font-extrabold">
                              {row.size}
                            </td>
                            <td className="py-2.5 pr-4 font-medium">
                              {row.width}
                            </td>
                            <td className="py-2.5 pr-4 font-medium">
                              {row.length}
                            </td>
                            <td className="py-2.5 pr-2 font-medium text-espresso/80">
                              {row.extra ?? '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {sizeChart.notes.length > 0 && (
                    <ul className="mt-4 space-y-1 border-t border-espresso/8 pt-3 text-xs font-medium text-espresso/75">
                      {sizeChart.notes.map((note) => (
                        <li key={note}>• {note}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {materialGuide && (
                <div className="rounded-[24px] bg-white p-5 shadow-[0_10px_24px_-14px_rgba(30,27,24,0.08)] sm:p-6">
                  <h3 className="text-base font-extrabold text-espresso">
                    Pilihan &amp; Karakteristik Bahan
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {materialGuide.map((mat) => (
                      <div
                        key={mat.name}
                        className="rounded-2xl bg-linen p-4 text-xs leading-relaxed sm:text-sm"
                      >
                        <p className="font-extrabold text-espresso">{mat.name}</p>
                        <p className="mt-1 text-espresso/80">{mat.summary}</p>
                        <p className="mt-1 font-bold text-emeraldDeep">
                          {mat.bestFor}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Footer General WhatsApp CTA */}
        <div className="border-t border-espresso/8 bg-white px-6 py-4">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="clay-btn-coral flex w-full items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold sm:text-base"
          >
            <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
            <span>Tanya Produk Ini via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function QuickViewDrawer({ product, onClose }: QuickViewDrawerProps) {
  if (!product) return null;
  return (
    <QuickViewContent key={product.id} product={product} onClose={onClose} />
  );
}
