'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const router = useRouter();
  const parentHref =
    [...items]
      .reverse()
      .find((item) => item.href)?.href ?? '/';

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(parentHref);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pt-6 sm:px-8 lg:px-12">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleBack}
          className="clay-btn-sand inline-flex items-center gap-2 px-4 py-2 text-xs font-extrabold text-espresso"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-coral" strokeWidth={2.4} />
          <span>Kembali</span>
        </button>

        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-warmGray">
            {items.map((item, idx) => {
              const isLast = idx === items.length - 1;
              return (
                <li key={item.label} className="flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight
                      className="h-3.5 w-3.5 text-warmGray/50"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  )}
                  {item.href && !isLast ? (
                    <Link
                      href={item.href}
                      className="rounded-md px-1 py-0.5 transition-colors hover:text-coral focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? 'page' : undefined}
                      className="px-1 py-0.5 font-bold text-espresso"
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
}
