'use client';

import { useState } from 'react';
import { Camera } from 'lucide-react';

interface ProductPhotoProps {
  src: string;
  alt: string;
  categoryLabel: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
  isPortrait?: boolean;
  objectPos?: string;
}

/**
 * Sharp, high-contrast product photo frame (no blur/clay/glassmorphism).
 * Uses smart focal positioning so portrait models never have their heads clipped.
 */
export function ProductPhoto({
  src,
  alt,
  categoryLabel,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
  isPortrait = false,
  objectPos,
}: ProductPhotoProps) {
  const [hasError, setHasError] = useState(false);
  const focalClass = objectPos ?? (isPortrait ? 'object-[center_20%]' : 'object-center');

  return (
    <div
      className={`relative w-full overflow-hidden bg-espresso/5 ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${focalClass} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-warmSand via-linen to-softOat p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-espresso text-linen">
            <Camera className="h-5 w-5" strokeWidth={2} />
          </div>
          <span className="mt-3 text-[11px] font-bold uppercase tracking-wider text-coral">
            {categoryLabel}
          </span>
          <p className="mt-1 max-w-[22ch] text-sm font-bold leading-snug text-espresso">
            {alt}
          </p>
          <span className="mt-2 text-[11px] font-medium text-warmGray">
            Foto asli @risingsun.convect
          </span>
        </div>
      )}
    </div>
  );
}
