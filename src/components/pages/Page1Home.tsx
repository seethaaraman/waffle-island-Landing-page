import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChefHat,
  Clock,
  Flame,
  Heart,
  Leaf,
  MapPin,
  Quote,
  Star,
  Store,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { Reveal } from '../Reveal';
import type { PageId } from '../SiteHeader';
import {
  FLAVOR_LAB_ITEMS,
  OUTLETS,
  STATIC_GOOGLE_REVIEWS,
  type MenuItem,
} from '../../data/waffleData';

interface Page1HomeProps {
  onNavigate: (page: PageId, outletId?: string) => void;
  onInspectFlavor: (item: MenuItem) => void;
}

const ACCENT_RAYS = (
  <svg
    aria-hidden="true"
    viewBox="0 0 36 28"
    className="inline-block h-6 w-7 -mt-3 ml-1 text-[#F59E0B]"
    fill="none"
  >
    <path d="M5 10L16 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M8 17L24 14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M7 24L18 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const PALM_CORNER_SVG = (
  <svg
    aria-hidden="true"
    viewBox="0 0 180 180"
    className="h-full w-full text-[#0284C7]"
    fill="currentColor"
  >
    <path d="M0 0 C45 10, 82 32, 112 68 C78 48, 42 40, 0 42 Z" opacity="0.9" />
    <path d="M0 14 C56 26, 102 58, 134 106 C92 78, 48 64, 0 64 Z" opacity="0.78" />
    <path d="M0 32 C42 54, 76 92, 92 146 C60 108, 30 88, 0 88 Z" opacity="0.65" />
    <path d="M18 0 C68 6, 120 18, 168 42 C118 28, 72 24, 24 26 Z" opacity="0.72" />
  </svg>
);

const SPOTLIGHT_FLAVORS = [
  {
    id: 'biscoff',
    word: 'BISCOFF',
    tag: 'Signature Charcoal',
    title: 'Biscoff Cookie Waffle',
    subtitle:
      'Crisp activated charcoal batter filled with warm caramelized Lotus Biscoff spread & whole biscuit crumble.',
    bg: 'from-[#FFF4DF] via-[#FFF8EE] to-[#FDE7C6]',
    image: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/16.jpg',
    item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'charcoal-biscoff-cookie') ?? FLAVOR_LAB_ITEMS[1],
  },
  {
    id: 'ferrero',
    word: 'FERRERO',
    tag: 'Luxury Treat',
    title: 'Celebrate With Ferrero Waffle',
    subtitle:
      'Crisp golden waffle dressed in rich hazelnut cream and crowned with Ferrero Rocher chocolates & roasted nuts.',
    bg: 'from-[#EFFAFF] via-[#FFF8EE] to-[#FCECD4]',
    image: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/14.jpg',
    item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'sig-celebrate-ferrero') ?? FLAVOR_LAB_ITEMS[0],
  },
  {
    id: 'berries',
    word: 'BERRIES',
    tag: 'Berry Burst',
    title: 'Berries In Blue Waffle',
    subtitle:
      'Tangy-sweet blueberry compote folded inside crisp golden waffle batter.',
    bg: 'from-[#E3F6FF] via-[#F4FAFF] to-[#FFF6E5]',
    image: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/24.jpg',
    item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'fruit-berries-in-blue') ?? FLAVOR_LAB_ITEMS[2],
  },
  {
    id: 'redvelvet',
    word: 'RED VELVET',
    tag: 'Showstopper',
    title: 'Red Velvet Waffle',
    subtitle:
      'Vibrant ruby red velvet batter baked crisp with creamy white chocolate filling & fresh strawberries.',
    bg: 'from-[#FFF1F2] via-[#FFF8EE] to-[#FFEED6]',
    image: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/15.jpg',
    item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'red-velvet-waffle') ?? FLAVOR_LAB_ITEMS[3],
  },
];

const CRAVING_PILLS = [
  { label: 'Belgian Waffles', count: '24', img: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/8.jpg' },
  { label: 'Mini Pancakes', count: '21', img: '/assets/menu/Pancakes-20261219T181908Z-1-001/Pancakes/11.jpg' },
  { label: 'Waffle Sundaes', count: '13', img: '/assets/menu/Sundaes-20261219T181950Z-1-001/Sundaes/10.jpg' },
  { label: 'Warm Brownies', count: '9', img: '/assets/menu/Brownies-20261219T182109Z-1-001/Brownies/7.jpg' },
];

export const Page1Home: React.FC<Page1HomeProps> = ({
  onNavigate,
  onInspectFlavor,
}) => {
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [locked, setLocked] = useState(false);

  const stepSpotlight = (dir: 1 | -1) => {
    if (locked) return;
    setLocked(true);
    setSpotlightIdx((prev) => (prev + dir + SPOTLIGHT_FLAVORS.length) % SPOTLIGHT_FLAVORS.length);
    setTimeout(() => setLocked(false), 520);
  };

  const activeSpotlight = SPOTLIGHT_FLAVORS[spotlightIdx];

  const signatureDelights: {
    id: string;
    title: string;
    subtitle: string;
    badge: string;
    image: string;
    item: MenuItem;
  }[] = [
      {
        id: 'sig-wow-nutella',
        title: 'Wow Nutella',
        subtitle: 'Pure hazelnut Nutella & crisp golden crust',
        badge: 'Signature Hit',
        image: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/21.jpg',
        item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'sig-wow-nutella') ?? FLAVOR_LAB_ITEMS[0],
      },
      {
        id: 'sundae-lotus-biscoff',
        title: 'Lotus Biscoff Sundae',
        subtitle: 'Warm waffle chunks, Biscoff drizzle & cold scoop',
        badge: 'Hot + Cold',
        image: '/assets/menu/Sundaes-20261219T181950Z-1-001/Sundaes/10.jpg',
        item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'sundae-lotus-biscoff') ?? FLAVOR_LAB_ITEMS[1],
      },
      {
        id: 'mp-choco-double-delight',
        title: 'Mini Pancakes',
        subtitle: 'Bite-sized warm tray with milk & white choco',
        badge: 'Share Favorite',
        image: '/assets/menu/Pancakes-20261219T181908Z-1-001/Pancakes/1.jpg',
        item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'mp-choco-double-delight') ?? FLAVOR_LAB_ITEMS[2],
      },
      {
        id: 'brownie-kitkat',
        title: 'KitKat Brownie',
        subtitle: 'Warm cocoa fudge brownie with crisp KitKat bites',
        badge: 'Warm Fudge',
        image: '/assets/menu/Brownies-20261219T182109Z-1-001/Brownies/9.jpg',
        item: FLAVOR_LAB_ITEMS.find((i) => i.id === 'brownie-kitkat') ?? FLAVOR_LAB_ITEMS[3],
      },
    ];

  const homeOutlets = [
    { id: 'mission-street', shortName: 'Mission St\nOutlet', area: 'Heritage Town' },
    { id: 'beach', shortName: 'Beach St\nOutlet', area: 'Near Rock Beach' },
    { id: 'kirumampakkam', shortName: 'MGMC\nOutlet', area: 'Kirumampakkam ECR' },
    { id: 'kottakuppam', shortName: 'Kottakuppam\nOutlet', area: 'ECR North' },
  ];

  const featuredReviews = STATIC_GOOGLE_REVIEWS.slice(0, 3);

  return (
    <div className="bg-[#FFF8EE]">
      {/* =========================================================
          SECTION 1: Tropical Pondicherry Coastal Hero Banner
          ========================================================= */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#CBEFFF] via-[#E6F7FF] to-[#FFF8EE] min-h-[600px] lg:min-h-[660px] flex items-center">
        {/* Soft Left-to-Right Sky-Cream Scrim for Crisp Headline Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#E6F6FF]/95 via-[#EBF9FF]/75 to-transparent lg:via-[#EBF9FF]/50"
        />

        {/* Decorative Top-Left Coastal Silhouette */}
        <div className="pointer-events-none absolute -top-4 -left-4 h-36 w-36 sm:h-48 sm:w-48 opacity-20">
          {PALM_CORNER_SVG}
        </div>

        {/* Soft Fade Into Cream Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#FFF8EE]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-5 pt-10 pb-14 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:pt-12 lg:pb-16">
          {/* Left Hero Copy Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="in-fade flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF]/95 px-3 py-1 text-[11px] font-extrabold tracking-[0.14em] uppercase text-[#1A66FF] shadow-xs">
                <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                100% Pure Veg &bull; Pondicherry&apos;s Favourite
              </span>
              {ACCENT_RAYS}
            </div>

            <div className="in-blur" style={{ '--d': '80ms' } as React.CSSProperties}>
              <h1 className="font-[Fredoka] text-[clamp(3.3rem,6.5vw,5.4rem)] leading-[0.88] font-bold tracking-tight text-[#4E230B] drop-shadow-[0_3px_0_rgba(255,255,255,0.85)]">
                <span className="block">Waffle</span>
                <span className="block">Island</span>
              </h1>
              {/* Signature Green Hand-Drawn Brush Swoosh Underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 22"
                className="mt-1.5 h-4 w-48 sm:w-64 text-[#1A66FF]"
                fill="none"
              >
                <path
                  d="M6 15C68 4 175 3 252 13"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p
              className="in-fade text-base font-extrabold text-[#4E230B] sm:text-lg"
              style={{ '--d': '160ms' } as React.CSSProperties}
            >
              Waffles &bull; Mini Pancakes &bull; Waffle Sundaes &bull; Brownies
            </p>

            <p
              className="in-fade max-w-md text-sm font-medium leading-relaxed text-[#5C361E] sm:text-base"
              style={{ '--d': '220ms' } as React.CSSProperties}
            >
              A whole island of waffle delights. Baked hot on order with Belgian chocolate, Nutella, Lotus Biscoff, and fresh berries until 11 PM daily.
            </p>

            {/* Primary & Secondary Action Pills */}
            <div
              className="in-fade flex flex-wrap items-center gap-3.5 pt-1"
              style={{ '--d': '280ms' } as React.CSSProperties}
            >
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="btn-tactile inline-flex items-center gap-2 rounded-full bg-[#1A66FF] px-6 py-3 text-sm font-extrabold text-white shadow-[0_8px_20px_rgba(26,102,255,0.3)] cursor-pointer"
              >
                <span>Explore 67 Creations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('outlets')}
                className="btn-tactile inline-flex items-center gap-2 rounded-full border border-[#EAD6BA] bg-[#FFFDF9]/95 px-5 py-3 text-sm font-bold text-[#4E230B] shadow-sm hover:border-[#1A66FF]/50 cursor-pointer"
              >
                <MapPin className="h-4 w-4 text-[#1A66FF]" aria-hidden="true" />
                <span>Find Our Outlets</span>
              </button>
            </div>

            {/* Warm Cream Stats Pill Bar */}
            <div
              className="in-fade grid w-full max-w-md grid-cols-3 divide-x divide-[#EAD6BA] rounded-2xl border border-[#EAD6BA]/90 bg-[#FFFDF9]/95 px-2 py-3 shadow-[0_10px_28px_rgba(78,35,11,0.08)] sm:inline-flex sm:w-auto sm:max-w-none sm:items-center sm:gap-6 sm:divide-x-0 sm:px-5"
              style={{ '--d': '340ms' } as React.CSSProperties}
            >
              <div className="flex flex-col items-center gap-1 px-2 text-center sm:flex-row sm:gap-2.5 sm:px-0 sm:text-left">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1A66FF] sm:h-9 sm:w-9">
                  <Store className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <strong className="block font-[Fredoka] text-sm font-bold text-[#4E230B]">4</strong>
                  <span className="text-[10.5px] font-semibold text-[#7C5438] sm:text-[11px]">Outlets</span>
                </div>
              </div>

              <div className="hidden h-7 w-px bg-[#EAD6BA] sm:block" aria-hidden="true" />

              <div className="flex flex-col items-center gap-1 px-2 text-center sm:flex-row sm:gap-2.5 sm:px-0 sm:text-left">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1A66FF] sm:h-9 sm:w-9">
                  <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <strong className="block font-[Fredoka] text-sm font-bold text-[#4E230B]">67</strong>
                  <span className="text-[10.5px] font-semibold text-[#7C5438] sm:text-[11px]">Creations</span>
                </div>
              </div>

              <div className="hidden h-7 w-px bg-[#EAD6BA] sm:block" aria-hidden="true" />

              <div className="flex flex-col items-center gap-1 px-2 text-center sm:flex-row sm:gap-2.5 sm:px-0 sm:text-left">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1A66FF] sm:h-9 sm:w-9">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <strong className="block font-[Fredoka] text-sm font-bold text-[#4E230B]">10K+</strong>
                  <span className="text-[10.5px] font-semibold text-[#7C5438] sm:text-[11px]">Happy Foodies</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Layered Dessert Collage */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] py-4 sm:px-6 sm:py-6">
              {/* Warm sunlit halo behind photos */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#FDE68A]/55 via-[#FFF8EE]/70 to-[#93C5FD]/40 blur-2xl"
              />

              {/* Main Hero Card: Wow Nutella Waffle */}
              <div className="relative z-10 overflow-hidden rounded-[2rem] border-[5px] border-white bg-white shadow-[0_26px_54px_rgba(78,35,11,0.18)]">
                <img
                  src="/assets/menu/waffle-20261219T182010Z-1-001/waffle/21.jpg"
                  alt="Waffle Island Wow Nutella Belgian waffle served fresh with hazelnut spread"
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute top-3.5 right-3.5 rounded-full bg-white/95 px-3 py-1 font-[Fredoka] text-xs font-bold text-[#4E230B] shadow-sm">
                  11 AM &ndash; 11 PM Daily
                </span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3A1907]/85 via-[#3A1907]/30 to-transparent px-5 pt-10 pb-4 text-white">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#1A66FF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                    <Flame className="h-3 w-3 text-[#FDE68A]" aria-hidden="true" />
                    Baked Hot To Order
                  </span>
                  <p className="mt-1 font-[Fredoka] text-lg font-bold leading-tight">
                    Wow Nutella Waffle
                  </p>
                </div>
              </div>

              {/* Floating Top-Left Card: Waffle Island Sundae Jar */}
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                aria-label="Explore Waffle Sundae Jars"
                className="hidden sm:flex flex-col items-start absolute -top-2 -left-2 z-20 w-36 -rotate-6 rounded-2xl border-[3px] border-white bg-white p-1.5 shadow-[0_16px_32px_rgba(78,35,11,0.18)] transition-transform duration-300 hover:rotate-0 hover:scale-105 cursor-pointer"
              >
                <img
                  src="/assets/menu/Sundaes-20261219T181950Z-1-001/Sundaes/4.jpg"
                  alt="Waffle Island signature sundae jar"
                  className="h-24 w-full rounded-xl object-cover"
                />
                <span className="mt-1 px-1 font-[Fredoka] text-[11px] font-bold text-[#4E230B]">
                  Sundae Jars
                </span>
              </button>

              {/* Floating Bottom-Right Card: Lotus Biscoff Brownie */}
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                aria-label="Explore Warm Fudge Brownies"
                className="hidden sm:flex flex-col items-start absolute -bottom-3 -right-1 z-20 w-36 rotate-4 rounded-2xl border-[3px] border-white bg-white p-1.5 shadow-[0_16px_32px_rgba(78,35,11,0.18)] transition-transform duration-300 hover:rotate-0 hover:scale-105 cursor-pointer"
              >
                <img
                  src="/assets/menu/Brownies-20261219T182109Z-1-001/Brownies/1.jpg"
                  alt="Lotus Biscoff warm fudge brownie"
                  className="h-24 w-full rounded-xl object-cover"
                />
                <span className="mt-1 px-1 font-[Fredoka] text-[11px] font-bold text-[#4E230B]">
                  Biscoff Brownies
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CATEGORY STRIP: Quick Discovery Ribbon (8 Menu Families)
          ========================================================= */}
      <section aria-label="Menu categories" className="mx-auto w-full max-w-[1440px] px-5 pt-2 pb-6 sm:px-8 lg:px-12">
        <div className="tabs-scroll flex items-center gap-2.5 overflow-x-auto pb-2">
          {CRAVING_PILLS.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => onNavigate('menu')}
              className="btn-tactile flex flex-none items-center gap-2.5 rounded-full border border-[#EAD6BA] bg-[#FFFDF9] py-1.5 pl-1.5 pr-4 shadow-xs hover:border-[#1A66FF]/55 cursor-pointer"
            >
              {cat.img ? (
                <img
                  src={cat.img}
                  alt=""
                  aria-hidden="true"
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1A66FF]">
                  <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              )}
              <span className="text-xs font-bold text-[#4E230B] whitespace-nowrap">{cat.label}</span>
              <span className="rounded-full bg-[#EFF6FF] px-1.5 py-0.5 text-[10px] font-extrabold text-[#1A66FF]">
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* =========================================================
          SECTION 2: Our Signature Delights (4-Card Showcase)
          ========================================================= */}
      <section className="relative mx-auto w-full max-w-[1440px] px-5 pt-6 pb-12 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Intro Copy */}
            <div className="lg:col-span-3 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
                01 / Crowd Favourites
              </span>
              <h2 className="font-[Fredoka] text-3xl font-bold leading-tight text-[#4E230B] sm:text-4xl">
                Our Signature{' '}
                <span className="font-script block text-[#1A66FF] text-[2.2rem] sm:text-[2.5rem] leading-tight">
                  Delights{ACCENT_RAYS}
                </span>
              </h2>
              <p className="text-sm font-medium leading-relaxed text-[#6B3A1F]/90">
                The freshly baked favourites that keep Pondicherry coming back every evening.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="btn-tactile inline-flex items-center gap-2 rounded-full border border-[#1A66FF]/35 bg-[#FFFDF9] px-5 py-2.5 text-xs font-extrabold text-[#1A66FF] shadow-xs hover:bg-[#1A66FF] hover:text-white cursor-pointer"
              >
                <span>View Full Menu</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Right 4 Signature Delight Cards */}
            <div className="lg:col-span-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {signatureDelights.map((card) => (
                <article
                  key={card.id}
                  onClick={() => onInspectFlavor(card.item)}
                  className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-[#EAD6BA]/85 bg-[#FFFDF9] p-4 shadow-[0_8px_24px_rgba(78,35,11,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1A66FF]/45 hover:shadow-[0_16px_34px_rgba(78,35,11,0.11)]"
                >
                  <div className="relative mb-3 flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFF4E0] via-[#FFF8EE] to-[#EFF6FF]">
                    {card.image ? (
                      <img
                        src={card.image}
                        alt={card.title}
                        className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${card.image.includes('cutout-') ? 'object-contain p-2' : 'object-cover'
                          }`}
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-1.5 text-center p-4">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#EAD6BA] bg-white/95 text-[#1A66FF] shadow-xs">
                          <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A5A3C]">
                          Photo Coming Soon
                        </span>
                      </div>
                    )}
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-[#4E230B]/85 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                      {card.badge}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-2 pt-1">
                    <div className="min-w-0">
                      <h3 className="font-[Fredoka] text-lg font-bold text-[#4E230B] truncate group-hover:text-[#1A66FF] transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-xs font-medium text-[#7C5438]">
                        {card.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectFlavor(card.item);
                      }}
                      aria-label={`Inspect ${card.title}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EAD6BA] bg-[#FFF8EE] text-[#4E230B] transition-colors group-hover:border-[#1A66FF] group-hover:bg-[#1A66FF] group-hover:text-white cursor-pointer"
                    >
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* =========================================================
          SECTION 2B: Interactive Signature Spotlight Editorial Showcase
          ========================================================= */}
      <section
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Signature Waffle Flavors"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') stepSpotlight(1);
          if (e.key === 'ArrowLeft') stepSpotlight(-1);
        }}
        className={`relative w-full overflow-hidden border-y border-[#EAD6BA]/80 bg-gradient-to-br ${activeSpotlight.bg} py-12 transition-colors duration-500`}
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="rounded-[2rem] border border-[#EAD6BA]/90 bg-[#FFFDF9]/90 p-5 shadow-[0_18px_42px_rgba(78,35,11,0.08)] sm:p-8">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                {/* Left: Clean Large Featured Waffle Photo */}
                <div className="lg:col-span-6">
                  <div
                    onClick={() => onInspectFlavor(activeSpotlight.item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onInspectFlavor(activeSpotlight.item);
                      }
                    }}
                    aria-label={`Inspect ${activeSpotlight.title}`}
                    className="group relative overflow-hidden rounded-3xl border-4 border-white bg-[#FFF4E2] shadow-[0_20px_40px_rgba(78,35,11,0.14)] cursor-pointer"
                  >
                    <img
                      src={activeSpotlight.image}
                      alt={activeSpotlight.title}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      draggable={false}
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="rounded-full bg-[#1A66FF] px-3 py-1 text-[11px] font-extrabold text-white shadow-sm">
                        {activeSpotlight.tag}
                      </span>
                      <span className="rounded-full bg-[#4E230B]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                        {activeSpotlight.item.subCategory}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Editorial Details, Notes & Thumbnail Switcher */}
                <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
                        Signature Spotlight &bull; 0{spotlightIdx + 1} / 0{SPOTLIGHT_FLAVORS.length}
                      </span>
                      <h2 className="mt-1.5 font-[Fredoka] text-3xl font-bold leading-tight text-[#4E230B] sm:text-4xl">
                        {activeSpotlight.title}
                      </h2>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => stepSpotlight(-1)}
                        aria-label="Previous signature flavor"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAD6BA] bg-white text-[#4E230B] shadow-xs hover:bg-[#1A66FF] hover:text-white transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepSpotlight(1)}
                        aria-label="Next signature flavor"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1A66FF] text-white shadow-sm hover:brightness-110 transition cursor-pointer"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <p className="text-sm font-medium leading-relaxed text-[#5C361E] sm:text-base">
                    {activeSpotlight.subtitle}
                  </p>

                  {/* Flavor Notes & Prep */}
                  <div className="flex flex-wrap items-center gap-2">
                    {activeSpotlight.item.notes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-[#EAD6BA] bg-[#FFF8EE] px-3 py-1 text-xs font-semibold text-[#4E230B]"
                      >
                        {note}
                      </span>
                    ))}
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1A66FF]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {activeSpotlight.item.prepTime}
                    </span>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectFlavor(activeSpotlight.item)}
                      className="btn-tactile rounded-full bg-[#1A66FF] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm cursor-pointer"
                    >
                      View Flavor Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('menu')}
                      className="btn-tactile rounded-full border border-[#EAD6BA] bg-white px-5 py-2.5 text-xs font-bold text-[#4E230B] hover:border-[#1A66FF] hover:text-[#1A66FF] transition-colors cursor-pointer"
                    >
                      Explore Full Menu &rarr;
                    </button>
                  </div>

                  {/* Clean 4-Thumb Switcher */}
                  <div className="border-t border-[#EAD6BA]/80 pt-4">
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#8A5A3C]">
                      Switch Signature Flavour
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {SPOTLIGHT_FLAVORS.map((flav, i) => {
                        const isActive = i === spotlightIdx;
                        return (
                          <button
                            key={flav.id}
                            type="button"
                            onClick={() => setSpotlightIdx(i)}
                            className={`flex items-center gap-2 rounded-2xl border p-1.5 text-left transition-all cursor-pointer ${isActive
                                ? 'border-[#1A66FF] bg-[#EFF6FF] ring-2 ring-[#1A66FF]/15 shadow-xs'
                                : 'border-[#EAD6BA]/80 bg-white hover:border-[#1A66FF]/50'
                              }`}
                          >
                            <img
                              src={flav.image}
                              alt={flav.title}
                              className="h-10 w-10 shrink-0 rounded-xl object-cover"
                            />
                            <span className="line-clamp-2 text-[11px] font-bold leading-tight text-[#4E230B]">
                              {flav.title.replace(' Waffle', '')}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: Our Story — Green Striped Pondicherry Cafe Facade
          ========================================================= */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
        <Reveal>
          <div className="rounded-[2rem] border border-[#EAD6BA] bg-gradient-to-br from-[#FFFDF9] via-[#FFF9EF] to-[#F5E6D0]/65 p-6 shadow-[0_14px_38px_rgba(78,35,11,0.06)] sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Branded Outlet Showcase Photo */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="relative w-full max-w-[480px] overflow-hidden rounded-3xl border-4 border-white bg-white p-2 shadow-[0_16px_34px_rgba(78,35,11,0.14)]">
                  <img
                    src="/assets/menu/Sundaes-20261219T181950Z-1-001/Sundaes/4.jpg"
                    alt="Waffle Island Pondicherry signature waffle sundae jar with chocolate fudge and roasted almonds"
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                </div>
              </div>

              {/* Right Story Copy & Feature Badges */}
              <div className="lg:col-span-6 space-y-5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
                  02 / Coastal Café Culture
                </span>
                <h2 className="font-[Fredoka] text-3xl font-bold text-[#4E230B] sm:text-4xl">
                  Our{' '}
                  <span className="font-script text-[#1A66FF] text-[2.2rem] sm:text-[2.6rem]">
                    Story
                  </span>
                  {ACCENT_RAYS}
                </h2>

                <p className="max-w-lg text-sm font-medium leading-relaxed text-[#6B3A1F] sm:text-base">
                  Born in Pondicherry, Waffle Island is more than a dessert café &mdash; it&apos;s a sunny hangout for 100% pure veg crispy Belgian waffles, mini pancakes, and good vibes from Mission Street to Rock Beach.
                </p>

                <div className="grid grid-cols-3 gap-3 max-w-md">
                  {[
                    { icon: Leaf, label: '100% Pure Veg\nIngredients' },
                    { icon: ChefHat, label: 'Baked Hot\nOn Order' },
                    { icon: Heart, label: '67 Unique\nFlavours' },
                  ].map((badge) => {
                    const Icon = badge.icon;
                    return (
                      <div
                        key={badge.label}
                        className="flex flex-col items-center justify-center rounded-2xl border border-[#EAD6BA]/85 bg-white p-3.5 text-center shadow-[0_6px_18px_rgba(78,35,11,0.05)]"
                      >
                        <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1A66FF]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="whitespace-pre-line text-xs font-bold leading-tight text-[#4E230B]">
                          {badge.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('community')}
                    className="btn-tactile inline-flex items-center gap-2 rounded-full bg-[#1A66FF] px-6 py-2.5 text-xs font-extrabold text-white shadow-sm cursor-pointer"
                  >
                    <span>Know More &amp; Reviews</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('outlets')}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-full border border-[#EAD6BA] bg-white px-5 py-2.5 text-xs font-bold text-[#4E230B] hover:border-[#1A66FF] cursor-pointer"
                  >
                    <Clock className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                    <span>Open 11 AM &ndash; 11 PM</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* =========================================================
          SECTION 3B: Pondicherry Guest Love Teaser
          ========================================================= */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pt-2 pb-14 sm:px-8 lg:px-12">
        <Reveal>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
                03 / Pondicherry Guest Love
              </span>
              <h2 className="font-[Fredoka] text-2xl font-bold text-[#4E230B] sm:text-3xl">
                Loved Across <span className="font-script text-[#1A66FF]">Pondicherry</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('community')}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-full border border-[#EAD6BA] bg-[#FFFDF9] px-4 py-2 text-xs font-extrabold text-[#1A66FF] hover:bg-[#1A66FF] hover:text-white cursor-pointer"
            >
              <span>Read All Reviews &amp; Vote</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {featuredReviews.map((rev) => (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] p-5 shadow-[0_6px_18px_rgba(78,35,11,0.05)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${i < rev.rating ? 'fill-[#F59E0B] text-[#F59E0B]' : 'fill-[#EAD6BA] text-[#EAD6BA]'
                            }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="h-4 w-4 text-[#EAD6BA]" aria-hidden="true" />
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4E230B]">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F4E3CC] pt-3">
                  <div className="flex items-center gap-2">
                    <span
                      style={{ backgroundColor: rev.avatarBg }}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold text-white"
                    >
                      {rev.author.slice(0, 1).toUpperCase()}
                    </span>
                    <span className="text-xs font-bold text-[#4E230B]">{rev.author}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#1A66FF]">
                    {rev.outletTag ?? 'Google Review'}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* =========================================================
          SECTION 5: Visit Our Outlets in Pondicherry — Ocean Wave Band
          ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#33C4F3] via-[#0EA5E9] to-[#0284C7] text-white">
        {/* Top Cream Wave Divider */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14"
        >
          <path
            d="M0,0 L1440,0 L1440,26 C1180,68 920,12 680,38 C420,66 180,14 0,42 Z"
            fill="#FFF8EE"
          />
        </svg>

        {/* Subtle Right Palm Silhouette */}
        <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-32 rotate-180 opacity-45">
          {PALM_CORNER_SVG}
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-6 px-5 pt-4 pb-12 sm:px-8 lg:flex-row lg:px-12">
          <div className="flex items-center gap-3.5 text-center lg:text-left">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0284C7] shadow-md">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-[Fredoka] text-2xl font-bold leading-tight sm:text-3xl">
                Visit Our Outlets<br />in Pondicherry
              </h2>
              <p className="mt-1 text-xs font-semibold text-white/90">
                Open Daily 11:00 AM &ndash; 11:00 PM
              </p>
            </div>
          </div>

          <div className="grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {homeOutlets.map((o) => {
              const matched = OUTLETS.find((item) => item.id === o.id);
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => onNavigate('outlets', matched?.id)}
                  className="btn-tactile flex flex-col items-center justify-center rounded-2xl bg-[#FFFDF9] px-3 py-4 text-center text-[#4E230B] shadow-[0_10px_24px_rgba(11,27,59,0.16)] cursor-pointer"
                >
                  <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1A66FF]">
                    <Store className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="whitespace-pre-line font-[Fredoka] text-xs font-bold leading-snug text-[#4E230B] sm:text-sm">
                    {o.shortName}
                  </span>
                  <span className="mt-1 text-[10px] font-semibold text-[#1A66FF]">
                    {o.area} &rarr;
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
