'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Factory,
  MessageCircle,
  Truck,
  Wallet,
} from 'lucide-react';
import { FAQS, ORDER_FLOW, type OrderStep } from '@/data/siteData';

function StepIcon({ name }: { name: OrderStep['iconName'] }) {
  switch (name) {
    case 'message':
      return <MessageCircle className="h-4 w-4 text-coral" strokeWidth={2.2} />;
    case 'wallet':
      return <Wallet className="h-4 w-4 text-emeraldDeep" strokeWidth={2.2} />;
    case 'factory':
      return <Factory className="h-4 w-4 text-espresso" strokeWidth={2.2} />;
    case 'check':
      return <CheckCircle2 className="h-4 w-4 text-coralDark" strokeWidth={2.2} />;
    case 'truck':
      return <Truck className="h-4 w-4 text-coral" strokeWidth={2.2} />;
  }
}

export function OrderFlowSection() {
  return (
    <section
      id="alur-order"
      aria-labelledby="alur-order-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="max-w-2xl">
        <h2
          id="alur-order-heading"
          className="text-[30px] font-extrabold tracking-tight text-espresso sm:text-[36px]"
        >
          Alur Order{' '}
          <span className="font-serif font-normal italic text-coral">
            Anti Ribet
          </span>
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-warmGray sm:text-base">
          Lima langkah jelas dari konsultasi desain di workshop Sumbersari atau
          WhatsApp sampai pesanan siap pakai.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {ORDER_FLOW.map((item) => (
          <article
            key={item.step}
            className="clay-card clay-card-interactive flex flex-col rounded-[26px] bg-white p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div
                className={`clay-badge flex h-10 w-10 items-center justify-center text-xs font-extrabold tabular-nums text-espresso ${item.badgeSurface}`}
              >
                {item.step}
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-linen">
                <StepIcon name={item.iconName} />
              </span>
            </div>

            <h3 className="mt-4 text-base font-extrabold leading-snug text-espresso">
              {item.title}
            </h3>

            <p className="mt-2 flex-1 text-[13px] leading-relaxed text-warmGray">
              {item.desc}
            </p>

            {item.highlight && (
              <span className="mt-4 inline-block self-start rounded-full bg-linen px-3 py-1 text-[11px] font-bold text-espresso">
                {item.highlight}
              </span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="max-w-2xl">
        <h2
          id="faq-heading"
          className="text-[30px] font-extrabold leading-tight tracking-tight text-espresso sm:text-[36px]"
        >
          Pertanyaan yang Sering{' '}
          <span className="font-serif font-normal italic text-coral">
            Ditanyakan
          </span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-warmGray sm:text-base">
          Masih ragu soal minimal order, DP 50%, pilihan bahan, atau pengiriman
          ke luar kota? Cek rangkuman jawaban cepat berikut.
        </p>
      </div>

      <div className="mt-8 space-y-3.5">
        {FAQS.map((faq) => {
          const isOpen = openFaqId === faq.id;
          const panelId = `${faq.id}-panel`;
          return (
            <div
              key={faq.id}
              className="clay-card overflow-hidden rounded-[24px] bg-white"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleFaq(faq.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span className="text-sm font-extrabold leading-snug text-espresso sm:text-base">
                  {faq.question}
                </span>
                <span
                  className={`clay-badge flex h-9 w-9 shrink-0 items-center justify-center transition-transform duration-200 ${
                    isOpen
                      ? 'rotate-180 bg-softPeach text-coral'
                      : 'bg-warmSand text-espresso'
                  }`}
                >
                  <ChevronDown className="h-4 w-4" strokeWidth={2.2} />
                </span>
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  className="border-t border-espresso/6 px-5 pb-5 pt-3 text-sm leading-relaxed text-warmGray sm:px-6"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
