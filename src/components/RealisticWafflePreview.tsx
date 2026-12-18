import React from 'react';
import type { DrizzleOption, WaffleBase } from '../data/waffleData';

interface RealisticWafflePreviewProps {
  base: WaffleBase;
  drizzle: DrizzleOption;
  toppings: string[];
}

export const BASE_IMAGES: Record<WaffleBase['id'], string> = {
  classic: '/assets/base-classic.jpg',
  chocolate: '/assets/base-chocolate.jpg',
  redvelvet: '/assets/base-red-velvet.jpg',
  charcoal: '/assets/base-charcoal.jpg',
};

const TOPPING_Z_ORDER = [
  'almonds',
  'oreo',
  'kitkat',
  'ice-cream',
  'choco-chips',
  'choco-sprinkles',
  'rainbow-sprinkles',
] as const;

export const RealisticWafflePreview: React.FC<RealisticWafflePreviewProps> = ({
  base,
  drizzle,
  toppings,
}) => {
  const extraFilling = toppings.includes('extra-filling');
  const drizzleSrc = `/assets/overlays/drizzle-${drizzle.id}${extraFilling ? '-extra' : ''}.png`;

  return (
    <div className="relative flex w-full items-center justify-center select-none">
      <div
        role="img"
        aria-label={`Custom ${base.name} waffle with ${drizzle.name}${
          extraFilling ? ', extra filling' : ''
        } and ${toppings.length} toppings`}
        className="relative aspect-square w-full max-w-[440px] flex items-center justify-center"
      >
        {/* Studio-Photographed 4x4 Waffle Stack */}
        <img
          src={BASE_IMAGES[base.id]}
          alt={`${base.name} waffle base`}
          className="h-full w-full object-contain mix-blend-multiply"
          draggable={false}
        />

        {/* Physically-Shaded Glossy Sauce Drizzle Overlay */}
        <img
          src={drizzleSrc}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-200"
          draggable={false}
        />

        {/* Photorealistic Layered Topping Cutouts */}
        {TOPPING_Z_ORDER.map((toppingId) =>
          toppings.includes(toppingId) ? (
            <img
              key={toppingId}
              src={`/assets/overlays/topping-${toppingId}.png`}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-200"
              draggable={false}
            />
          ) : null
        )}
      </div>
    </div>
  );
};
