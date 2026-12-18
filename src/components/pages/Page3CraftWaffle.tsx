import React, { useState } from 'react';
import { ArrowRight, Check, Flame, RotateCcw, Sparkles, Wrench } from 'lucide-react';
import { BASE_IMAGES, RealisticWafflePreview } from '../RealisticWafflePreview';
import type { PageId } from '../SiteHeader';
import {
  DRIZZLE_OPTIONS,
  TOPPING_OPTIONS,
  WAFFLE_BASES,
  type DrizzleOption,
  type ToppingOption,
  type WaffleBaseOption,
} from '../../data/waffleData';

interface Page3CraftWaffleProps {
  onNavigate: (page: PageId) => void;
}

export const Page3CraftWaffle: React.FC<Page3CraftWaffleProps> = ({ onNavigate }) => {
  const [baseId, setBaseId] = useState<WaffleBaseOption['id']>('classic');
  const [drizzleId, setDrizzleId] = useState<DrizzleOption['id']>('milk-choco');
  const [toppings, setToppings] = useState<ToppingOption['id'][]>([
    'kitkat',
    'ice-cream',
    'oreo',
  ]);

  const activeBase = WAFFLE_BASES.find((b) => b.id === baseId) ?? WAFFLE_BASES[0];
  const activeDrizzle =
    DRIZZLE_OPTIONS.find((d) => d.id === drizzleId) ?? DRIZZLE_OPTIONS[0];

  const toggleTopping = (id: ToppingOption['id']) => {
    setToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mx-auto w-full max-w-[1480px] px-5 pt-7 pb-8 sm:px-8 lg:px-12">
      {/* Compact Header */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="in-fade inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-[#1A66FF]">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            CRAFT YOUR WAFFLE • LIVE COUNTER STUDIO
          </div>

          <h1 className="in-blur mt-2.5 font-[Fredoka] text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.04] font-bold tracking-tight text-[#0B1B3B]">
            BUILD YOUR OWN{' '}
            <span className="text-[#1A66FF]">WAFFLE EXPERIENCE!</span>
          </h1>
        </div>

        <p className="max-w-sm text-sm font-medium text-[#0B1B3B]/80">
          Pick your crisp base, warm drizzle, and toppings—then show your custom creation at any Waffle Island counter.
        </p>
      </header>

      {/* Main 12-Column Interactive Studio */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Step-by-Step Controls */}
        <div className="lg:col-span-6 space-y-4">
          {/* Step 1 */}
          <section aria-labelledby="step-1-heading" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h2 id="step-1-heading" className="font-[Fredoka] text-base font-bold text-[#0B1B3B]">
                Step 1: Choose Base
              </h2>
              <span className="font-mono text-[11px] font-bold text-[#1A66FF]">01 / 03</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {WAFFLE_BASES.map((base) => {
                const selected = base.id === baseId;
                return (
                  <button
                    key={base.id}
                    type="button"
                    onClick={() => setBaseId(base.id)}
                    aria-pressed={selected}
                    className={`flex flex-col items-center rounded-xl p-3 text-center transition-colors cursor-pointer border-2 ${
                      selected
                        ? 'border-[#1A66FF] bg-blue-50/75 shadow-[0_3px_0_#1A66FF]'
                        : 'border-slate-200 bg-white hover:border-[#1A66FF]/50'
                    }`}
                  >
                    <div className="mb-1.5 h-12 w-16 overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <img
                        src={BASE_IMAGES[base.id]}
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full scale-[1.45] object-cover"
                        draggable={false}
                      />
                    </div>
                    <span className="text-xs font-bold text-[#0B1B3B]">{base.name}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-xs font-medium text-slate-500">{activeBase.description}</p>
          </section>

          {/* Step 2 */}
          <section aria-labelledby="step-2-heading" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h2 id="step-2-heading" className="font-[Fredoka] text-base font-bold text-[#0B1B3B]">
                Step 2: Pick Your Drizzle
              </h2>
              <span className="font-mono text-[11px] font-bold text-[#1A66FF]">02 / 03</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {DRIZZLE_OPTIONS.map((drizzle) => {
                const selected = drizzle.id === drizzleId;
                return (
                  <button
                    key={drizzle.id}
                    type="button"
                    onClick={() => setDrizzleId(drizzle.id)}
                    aria-pressed={selected}
                    className={`flex flex-col items-center rounded-xl p-2.5 text-center transition-colors cursor-pointer border-2 ${
                      selected
                        ? 'border-[#1A66FF] bg-blue-50/75 shadow-[0_3px_0_#1A66FF]'
                        : 'border-slate-200 bg-white hover:border-[#1A66FF]/50'
                    }`}
                  >
                    <span className="relative mb-1.5 flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-slate-200 bg-[#FFFDF8] shadow-inner">
                      <img
                        src={`/assets/overlays/drizzle-${drizzle.id}.png`}
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full scale-[2.4] object-cover"
                        draggable={false}
                      />
                      {selected && (
                        <span className="absolute inset-0 flex items-center justify-center bg-[#0B1B3B]/35">
                          <Check className="h-4 w-4 text-white drop-shadow" aria-hidden="true" />
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] font-bold leading-tight text-[#0B1B3B]">
                      {drizzle.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 3 */}
          <section aria-labelledby="step-3-heading" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h2 id="step-3-heading" className="font-[Fredoka] text-base font-bold text-[#0B1B3B]">
                Step 3: Load Toppings
              </h2>
              <button
                type="button"
                onClick={() => setToppings([])}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#1A66FF] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Clear all
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {TOPPING_OPTIONS.map((topping) => {
                const active = toppings.includes(topping.id);
                return (
                  <button
                    key={topping.id}
                    type="button"
                    onClick={() => toggleTopping(topping.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer sm:text-sm ${
                      active
                        ? 'border-[#0B1B3B] bg-[#1A66FF] text-white shadow-[0_2px_0_#0B1B3B]'
                        : 'border-slate-200 bg-white text-[#0B1B3B] hover:border-[#1A66FF]'
                    }`}
                  >
                    <span>{topping.name}</span>
                    {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Sticky 3D Waffle Assembly Centerpiece */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
          <div className="relative flex flex-col items-center justify-between rounded-3xl bg-gradient-to-b from-[#EFF6FF]/75 via-[#FCFCFC] to-[#FFFBEB]/80 p-5">
            <div className="flex w-full flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0B1B3B] border border-slate-200">
                Base: <strong className="text-[#1A66FF]">{activeBase.name}</strong>
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0B1B3B] border border-slate-200">
                Drizzle: <strong className="text-[#1A66FF]">{activeDrizzle.name}</strong>
              </span>
            </div>

            <RealisticWafflePreview
              base={activeBase}
              drizzle={activeDrizzle}
              toppings={toppings}
            />

            <div className="mt-1 flex flex-wrap justify-center gap-1.5">
              {toppings.length === 0 ? (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                  Select toppings on the left to load your custom waffle!
                </span>
              ) : (
                toppings.map((id) => {
                  const t = TOPPING_OPTIONS.find((opt) => opt.id === id);
                  if (!t) return null;
                  return (
                    <span
                      key={t.id}
                      style={{ backgroundColor: t.badgeColor }}
                      className="rounded-full px-3 py-1 text-xs font-bold text-white shadow-xs"
                    >
                      {t.name}
                    </span>
                  );
                })
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="space-y-0.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A66FF]">
                <Flame className="h-3.5 w-3.5 text-[#FF3B5C]" aria-hidden="true" />
                100% Custom • Made Fresh on Order
              </div>
              <h3 className="font-[Fredoka] text-base font-bold text-[#0B1B3B]">
                See It Freshly Baked at Our Counter!
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('outlets')}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-full bg-[#FFC700] px-4 py-2 text-xs font-extrabold text-[#0B1B3B] border-2 border-[#0B1B3B] shadow-[0_2px_0_#0B1B3B] cursor-pointer"
            >
              <span>Find Counter</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Compact Counter Note */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 border border-slate-200 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 text-[#1A66FF]" aria-hidden="true" />
          <p className="text-xs font-semibold text-[#0B1B3B] sm:text-sm">
            Show this combo to our waffle chef at Kirumampakkam (MGMC), Mission Street, Beach, or Kottakuppam!
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="text-xs font-bold text-[#1A66FF] hover:underline cursor-pointer sm:text-sm"
        >
          Browse Pre-Crafted Specials →
        </button>
      </div>
    </div>
  );
};
