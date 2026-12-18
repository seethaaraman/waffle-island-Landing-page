import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Flame,
  MapPin,
  Sparkles,
  Star,
} from 'lucide-react';
import { Reveal } from '../Reveal';
import type { PageId } from '../SiteHeader';
import { FLAVOR_LAB_ITEMS, type MenuItem } from '../../data/waffleData';

interface Page1HomeProps {
  onNavigate: (page: PageId) => void;
  onInspectFlavor: (item: MenuItem) => void;
}

const SPOTLIGHT_FLAVORS = [
  {
    id: 'nutella',
    word: 'NUTELLA',
    title: 'Wow Nutella Waffle',
    subtitle: 'Warm crispy waffle generously coated in pure hazelnut Nutella with optional roasted almond slivers.',
    bg: '#DCEBFF',
    image: '/assets/cutout-hero.png',
    item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'sig-wow-nutella') ?? FLAVOR_LAB_ITEMS[0],
  },
  {
    id: 'biscoff',
    word: 'BISCOFF',
    title: 'Biscoff Cookie Charcoal',
    subtitle: 'Crisp activated charcoal batter filled with warm caramelized Lotus Biscoff butter & biscuit crumble.',
    bg: '#FFE8C7',
    image: '/assets/cutout-biscoff.png',
    item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'charcoal-biscoff-cookie') ?? FLAVOR_LAB_ITEMS[1],
  },
  {
    id: 'berries',
    word: 'BERRIES',
    title: 'Berries In Blue',
    subtitle: 'Tangy blueberry compote folded inside crisp golden waffle batter with silky white chocolate.',
    bg: '#FFF3B8',
    image: '/assets/cutout-mango.png',
    item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'fruit-berries-in-blue') ?? FLAVOR_LAB_ITEMS[2],
  },
  {
    id: 'double',
    word: 'DELIGHT',
    title: 'Double Delight Waffle',
    subtitle: 'Signature chocolate batter layered in rich milk and white chocolate spreads — our #1 ordered counter hit.',
    bg: '#DFF2FF',
    image: '/assets/cutout-snow.png',
    item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'choco-double-delight') ?? FLAVOR_LAB_ITEMS[3],
  },
];

export const Page1Home: React.FC<Page1HomeProps> = ({
  onNavigate,
  onInspectFlavor,
}) => {
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [locked, setLocked] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const bestSellers = [
    {
      ...(FLAVOR_LAB_ITEMS.find((i) => i.id === 'choco-double-delight') ?? FLAVOR_LAB_ITEMS[0]),
      image: '/assets/cutout-snow.png',
      badgeColor: 'bg-[#FF6B35] text-white',
    },
    {
      ...(FLAVOR_LAB_ITEMS.find((i) => i.id === 'sig-wow-nutella') ?? FLAVOR_LAB_ITEMS[1]),
      image: '/assets/cutout-hero.png',
      badgeColor: 'bg-[#FF3B5C] text-white',
    },
    {
      ...(FLAVOR_LAB_ITEMS.find((i) => i.id === 'charcoal-biscoff-cookie') ?? FLAVOR_LAB_ITEMS[2]),
      image: '/assets/cutout-biscoff.png',
      badgeColor: 'bg-[#D97706] text-white',
    },
    {
      ...(FLAVOR_LAB_ITEMS.find((i) => i.id === 'fruit-berries-in-blue') ?? FLAVOR_LAB_ITEMS[3]),
      image: '/assets/cutout-mango.png',
      badgeColor: 'bg-[#1A66FF] text-white',
    },
  ];

  const stepSpotlight = (dir: 1 | -1) => {
    if (locked) return;
    setLocked(true);
    setSpotlightIdx((prev) => (prev + dir + SPOTLIGHT_FLAVORS.length) % SPOTLIGHT_FLAVORS.length);
    setTimeout(() => setLocked(false), 520);
  };

  const activeSpotlight = SPOTLIGHT_FLAVORS[spotlightIdx];

  return (
    <div>
      {/* SECTION 1: Full-Bleed Video Hero Banner with Soft Bottom Fade */}
      <section className="relative w-full overflow-hidden bg-[#FCFCFC] min-h-[620px] lg:min-h-[700px] flex items-center">
        {/* Background Video Layer */}
        {!reducedMotion ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/hero-waffle.jpg"
            onLoadedData={() => setVideoReady(true)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${videoReady ? 'opacity-100' : 'opacity-0'
              }`}
          >
            <source src="/assets/hero-video-1.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/assets/hero-waffle.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-contain object-right opacity-90"
          />
        )}

        {/* Soft Left-to-Right Directional Scrim for Crisp Headline Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FCFCFC]/95 via-[#FCFCFC]/75 to-transparent lg:via-[#FCFCFC]/55"
        />

        {/* Smooth Bottom Fade into Light White Section 2 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#FCFCFC]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1480px] grid-cols-1 items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-16">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="in-fade inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1 text-xs font-bold text-[#1A66FF] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#FFC700]" aria-hidden="true" />
              PUDUCHERRY&apos;S WAFFLE, MINI PANCAKE &amp; THICKSHAKE BAR
            </div>

            <h1 className="font-[Fredoka] text-[clamp(2.8rem,5.2vw,4.6rem)] leading-[0.95] font-bold tracking-tight">
              <span className="in-blur block text-chunky-yellow" style={{ '--d': '80ms' } as React.CSSProperties}>
                THE WAFFLE
              </span>
              <span className="in-blur block" style={{ '--d': '160ms' } as React.CSSProperties}>
                <span className="text-chunky-white">THAT </span>
                <span className="text-chunky-yellow">MELTS</span>
              </span>
              <span className="in-blur block text-chunky-blue" style={{ '--d': '240ms' } as React.CSSProperties}>
                YOUR HEART!
              </span>
            </h1>

            <p className="in-fade max-w-lg text-base font-medium leading-relaxed text-[#0B1B3B]/85 drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)]" style={{ '--d': '320ms' } as React.CSSProperties}>
              Freshly baked crispy waffles and warm mini pancakes made hot on order, loaded with Nutella, Lotus Biscoff, chocolate spreads, and chilled thickshakes.
            </p>

            <div className="in-fade flex flex-wrap items-center gap-3 pt-1" style={{ '--d': '400ms' } as React.CSSProperties}>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="btn-tactile inline-flex items-center gap-2 rounded-full bg-[#FFC700] px-6 py-3 text-sm font-extrabold text-[#0B1B3B] border-2 border-[#0B1B3B] shadow-[0_3px_0_#0B1B3B] cursor-pointer"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('outlets')}
                className="btn-tactile inline-flex items-center gap-2 rounded-full bg-[#1A66FF] px-6 py-3 text-sm font-bold text-white border-2 border-[#0B1B3B] shadow-[0_3px_0_#0B1B3B] cursor-pointer"
              >
                <span>Find Our Outlets</span>
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-bold text-[#0B1B3B]/75">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-[#FFC700] text-[#FFC700]" aria-hidden="true" />
                85+ Menu Creations
              </span>
              <span>•</span>
              <span>4 Puducherry Outlets</span>
              <span>•</span>
              <span>11 AM – 11 PM Daily</span>
            </div>
          </div>

          {/* Right Column: Clean Transparent 3D Waffle Floating Over the Background Video */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div className="relative flex items-center justify-center w-full max-w-[460px]">
              <img
                src="/assets/cutout-hero.png"
                alt="Fresh Waffle Island waffle loaded with chocolate drizzle, fruit, and vanilla ice cream"
                className="w-full max-w-[420px] h-auto object-contain drop-shadow-[0_24px_30px_rgba(11,27,59,0.28)]"
              />

              <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-[#FFC700] px-3.5 py-1.5 font-[Fredoka] text-xs font-bold text-[#0B1B3B] border-2 border-[#0B1B3B] shadow-[0_3px_0_#0B1B3B] -rotate-2">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                100% CRISPY!
              </span>

              <span className="absolute top-6 -right-3 inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 font-[Fredoka] text-xs font-bold text-[#0B1B3B] border-2 border-[#0B1B3B] shadow-[0_3px_0_#0B1B3B] rotate-2">
                <Flame className="h-3.5 w-3.5 text-[#FF3B5C]" aria-hidden="true" />
                FRESH BAKED
              </span>

              <span className="absolute -bottom-3 right-6 inline-flex items-center gap-1.5 rounded-full bg-[#1A66FF] px-4 py-1.5 font-[Fredoka] text-xs font-bold text-white border-2 border-[#0B1B3B] shadow-[0_3px_0_#0B1B3B]">
                <Award className="h-3.5 w-3.5 text-[#FFC700]" aria-hidden="true" />
                MADE HOT ON ORDER
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Light White Band with Smooth Bottom Fade */}
      <div className="w-full bg-[#FCFCFC]">
        <div className="mx-auto w-full max-w-[1480px] px-5 pt-10 pb-10 sm:px-8 lg:px-12">
          {/* Best Sellers (Full-Width 4-Card Row) */}
          <section>
            <div className="mb-5 flex items-end justify-between">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
                  01 / Crowd Favorites
                </span>
                <h2 className="font-[Fredoka] text-2xl font-bold text-[#0B1B3B] sm:text-3xl">
                  Best Sellers
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="text-sm font-bold text-[#1A66FF] hover:underline cursor-pointer"
              >
                See all 85+ flavors →
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {bestSellers.map((item) => (
                <article
                  key={item.id}
                  className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1A66FF]/50 hover:shadow-md"
                >
                  <div>
                    <div className="relative mb-3 flex h-40 items-center justify-center rounded-xl bg-slate-50/90 p-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-32 w-40 object-contain"
                      />
                      <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#0B1B3B] shadow-xs">
                        <Star className="h-3 w-3 fill-[#FFC700] text-[#FFC700]" aria-hidden="true" />
                        {item.subCategory}
                      </span>
                    </div>
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${item.badgeColor}`}>
                      {item.badge ?? 'Counter Favorite'}
                    </span>
                    <h3 className="mt-1.5 font-[Fredoka] text-lg font-bold text-[#0B1B3B]">
                      {item.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectFlavor(item)}
                    className="mt-4 w-full rounded-xl border border-slate-300 bg-white py-2.5 text-xs font-bold text-[#0B1B3B] hover:border-[#1A66FF] hover:bg-blue-50/50 transition-colors cursor-pointer"
                  >
                    Flavor Details
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* SECTION 3: Full-Bleed Borderless Signature Spotlight Band with Smooth Fades */}
      <section
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Signature Waffle Flavors"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') stepSpotlight(1);
          if (e.key === 'ArrowLeft') stepSpotlight(-1);
        }}
        style={{ backgroundColor: activeSpotlight.bg }}
        className="relative w-full overflow-hidden transition-colors duration-500 pt-16 pb-14"
      >
        {/* Smooth Top Fade from Light White */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-[#FCFCFC] to-transparent"
        />
        {/* Smooth Bottom Fade back to Light White */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#FCFCFC] to-transparent"
        />
        <div className="relative z-20 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="relative">
              <div className="relative z-30 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B1B3B]/70">
                    Signature Spotlight • 0{spotlightIdx + 1} / 0{SPOTLIGHT_FLAVORS.length}
                  </span>
                  <h2 className="font-[Fredoka] text-2xl font-bold text-[#0B1B3B] sm:text-3xl">
                    {activeSpotlight.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepSpotlight(-1)}
                    aria-label="Previous signature flavor"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1B3B]/15 bg-white text-[#0B1B3B] shadow-xs hover:bg-[#FFC700] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSpotlight(1)}
                    aria-label="Next signature flavor"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1A66FF] text-white shadow-xs hover:brightness-110 transition cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center z-0"
              >
                <span className="font-[Fredoka] text-[14vw] lg:text-[150px] font-black leading-none tracking-tight text-white/90 whitespace-nowrap">
                  {activeSpotlight.word}
                </span>
              </div>

              <div className="dc-stage mt-2">
                {SPOTLIGHT_FLAVORS.map((flav, i) => {
                  const n = SPOTLIGHT_FLAVORS.length;
                  const off = (i - spotlightIdx + n) % n;
                  const role =
                    off === 0
                      ? 'center'
                      : off === 1
                        ? 'right'
                        : off === n - 1
                          ? 'left'
                          : 'back';
                  return (
                    <button
                      key={flav.id}
                      type="button"
                      data-role={role}
                      onClick={() =>
                        role === 'center'
                          ? onInspectFlavor(flav.item)
                          : setSpotlightIdx(i)
                      }
                      aria-label={
                        role === 'center'
                          ? `Inspect ${flav.title}`
                          : `Select ${flav.title}`
                      }
                      className="dc-item cursor-pointer bg-transparent border-0 p-0"
                    >
                      <img
                        src={flav.image}
                        alt={flav.title}
                        className="h-48 w-full object-contain drop-shadow-[0_18px_24px_rgba(11,27,59,0.22)] sm:h-56"
                        draggable={false}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="relative z-30 mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#0B1B3B]/10 pt-4">
                <p className="max-w-xl text-xs font-semibold text-[#0B1B3B]/80 sm:text-sm">
                  {activeSpotlight.subtitle}
                </p>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onInspectFlavor(activeSpotlight.item)}
                    className="rounded-full border border-[#0B1B3B]/20 bg-white px-4 py-1.5 text-xs font-extrabold text-[#0B1B3B] hover:bg-[#FFC700] transition-colors cursor-pointer"
                  >
                    View Flavor Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="rounded-full bg-[#0B1B3B] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#1A66FF] transition-colors cursor-pointer"
                  >
                    Full Menu →
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
