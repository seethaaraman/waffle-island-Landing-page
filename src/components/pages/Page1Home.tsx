import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  ChefHat,
  Clock,
  ExternalLink,
  Heart,
  Leaf,
  MapPin,
  Navigation,
  Quote,
  ShoppingBag,
  Star,
  Store,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { HeroIslandScene } from '../HeroIslandScene';
import { Reveal } from '../Reveal';
import type { PageId } from '../SiteHeader';
import {
  FLAVOR_LAB_ITEMS,
  OUTLET_REVIEW_SUMMARY,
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
    className="h-full w-full text-[#16A34A]"
    fill="currentColor"
  >
    <path d="M0 0 C45 10, 82 32, 112 68 C78 48, 42 40, 0 42 Z" opacity="0.9" />
    <path d="M0 14 C56 26, 102 58, 134 106 C92 78, 48 64, 0 64 Z" opacity="0.78" />
    <path d="M0 32 C42 54, 76 92, 92 146 C60 108, 30 88, 0 88 Z" opacity="0.65" />
    <path d="M18 0 C68 6, 120 18, 168 42 C118 28, 72 24, 24 26 Z" opacity="0.72" />
  </svg>
);

interface SignatureCarouselCard {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  categoryLabel: string;
  image: string;
  item: MenuItem;
}

const findMenuItem = (id: string, fallbackIdx: number): MenuItem =>
  FLAVOR_LAB_ITEMS.find((item) => item.id === id) ?? FLAVOR_LAB_ITEMS[fallbackIdx];

// Ordered Signature Carousel: real photos mapped for existing assets; blank image slot reserved for upcoming photos.
const SIGNATURE_CAROUSEL_ITEMS: SignatureCarouselCard[] = [
  {
    id: 'carousel-triple-waffle',
    title: 'Triple Waffle',
    subtitle: 'Dark, milk & white Belgian chocolate over warm cocoa waffle',
    badge: 'Belgian Waffle',
    categoryLabel: 'Waffles',
    image: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/9.jpg',
    item: {
      id: 'sig-triple-waffle-spotlight',
      sopCode: 'SOP-TRIPLE',
      name: 'Triple Waffle',
      category: 'Waffles',
      subCategory: 'Signature Waffle',
      image: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/9.jpg',
      description:
        'Warm chocolate waffle layered generously with dark, white & milk Belgian chocolate spreads and roasted almonds.',
      badge: 'Triple Choco',
      notes: ['Dark + Milk + White', 'Warm Cocoa Base', 'Roasted Almonds'],
      prepTime: '5 mins',
      servingStyle: 'Freshly Baked Waffle',
      counterNote: 'Three Belgian chocolates in every bite',
    },
  },
  {
    id: 'carousel-brownie-sundaes',
    title: 'Brownie Sundaes',
    subtitle: 'Warm fudge brownie chunks, crisp waffle bites & chilled ice cream',
    badge: 'Waffle Sundae',
    categoryLabel: 'Sundae Jar',
    image: '/assets/menu/Sundaes-20261219T181950Z-1-001/Sundaes/11.jpg',
    item: findMenuItem('sundae-brownie', 1),
  },
  {
    id: 'carousel-freaking-sundaes',
    title: 'Freaking Sundaes',
    subtitle: 'Hot chocolate mini treats topped with vanilla scoop & Oreo crunch',
    badge: 'Hot + Cold',
    categoryLabel: 'Freaking Sundae',
    image: '/assets/menu/Pancakes-20261219T181908Z-1-001/Pancakes/16.jpg',
    item: findMenuItem('mp-sig-freaking-sundae', 2),
  },
  {
    id: 'carousel-deathby-brownie',
    title: 'Death by Chocolate Brownie',
    subtitle: 'Triple-chocolate fudge brownie drizzled with dark, milk & white choco',
    badge: 'Triple Choco',
    categoryLabel: 'Warm Brownie',
    image: '/assets/menu/Brownies-20261219T182109Z-1-001/Brownies/5.jpg',
    item: findMenuItem('brownie-deathby-choco', 3),
  },
  {
    id: 'carousel-belgium-choco-shake',
    title: 'Belgium Chocolate Shake',
    subtitle: 'Thick spun Belgian dark cocoa shake topped with velvety chocolate',
    badge: 'Thickshake',
    categoryLabel: 'Thickshakes',
    image: '/assets/menu/Thickshakes/1.jpg',
    item: findMenuItem('thickshake-belgian-choco', 4),
  },
  {
    id: 'carousel-death-by-cake',
    title: 'Death by Cake',
    subtitle: 'Celebration-layered chocolate waffle cake drenched in rich cocoa fudge',
    badge: 'Waffle Cake',
    categoryLabel: 'Waffle Cakes',
    image: '/assets/menu/cakes/deathby-chocolate.jpg',
    item: findMenuItem('cake-death-by-choco', 5),
  },
  {
    id: 'carousel-mojito-blue',
    title: 'Mojito Blue',
    subtitle: 'Chilled coastal blue curacao cooler muddled with mint & zesty lime',
    badge: 'Coastal Cooler',
    categoryLabel: 'Mojitos',
    image: '/assets/menu/Mojitos/2.jpg',
    item: findMenuItem('mojito-blue', 6),
  },
];

const CRAVING_PILLS = [
  { label: 'Waffles', count: '22', img: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/8.jpg' },
  { label: 'Mini Pancakes', count: '22', img: '/assets/menu/Pancakes-20261219T181908Z-1-001/Pancakes/11.jpg' },
  { label: 'Waffle Sundaes', count: '6', img: '/assets/menu/Sundaes-20261219T181950Z-1-001/Sundaes/12.jpg' },
  { label: 'Brownies', count: '9', img: '/assets/menu/Brownies-20261219T182109Z-1-001/Brownies/7.jpg' },
  { label: 'Milkshakes', count: '10', img: '/assets/menu/Milkshakes/5.jpg' },
  { label: 'Thickshakes', count: '8', img: '/assets/menu/Thickshakes/6.jpg' },
  { label: 'Mojitos', count: '3', img: '/assets/menu/Mojitos/2.jpg' },
  { label: 'Tartor Tots', count: '2', img: '/assets/menu/TartorTots/1.jpg' },
  { label: 'Waffle Cakes', count: '3', img: '/assets/menu/cakes/red-velvet.jpg' },
];

export const Page1Home: React.FC<Page1HomeProps> = ({
  onNavigate,
  onInspectFlavor,
}) => {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [carouselInView, setCarouselInView] = useState(false);
  const carouselSectionRef = useRef<HTMLElement>(null);

  const selectCarouselIndex = (nextIdx: number) => {
    const wrapped =
      (nextIdx + SIGNATURE_CAROUSEL_ITEMS.length) % SIGNATURE_CAROUSEL_ITEMS.length;
    setCarouselIdx(wrapped);
  };

  const stepCarousel = (dir: 1 | -1) => {
    selectCarouselIndex(carouselIdx + dir);
  };

  // Start auto-rotation only when Signature Delights is visible so Triple Waffle (01) always leads on first scroll
  useEffect(() => {
    const el = carouselSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setCarouselInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCarouselInView(true);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (carouselPaused || !carouselInView) return;
    const timer = window.setInterval(() => {
      setCarouselIdx((prev) => (prev + 1) % SIGNATURE_CAROUSEL_ITEMS.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [carouselPaused, carouselInView]);

  const heroSignatureItem =
    FLAVOR_LAB_ITEMS.find((i) => i.id === 'sig-celebrate-ferrero') ??
    SIGNATURE_CAROUSEL_ITEMS[0].item;

  const homeOutlets = [
    {
      id: 'mission-street' as const,
      title: 'Mission Street Outlet',
      area: 'Heritage Town',
      locationLine: 'Mission Street, Heritage Town, Puducherry',
    },
    {
      id: 'beach' as const,
      title: 'Beach Outlet',
      area: 'Near Rock Beach',
      locationLine: 'Near Promenade Beach, White Town, Puducherry',
    },
    {
      id: 'kirumampakkam' as const,
      title: 'MGMC (ECR) Outlet',
      area: 'Kirumampakkam ECR',
      locationLine: 'ECR Main Road, Kirumampakkam, Puducherry',
    },
    {
      id: 'kottakuppam' as const,
      title: 'Kottakuppam Outlet',
      area: 'ECR North',
      locationLine: 'East Coast Road (ECR), Kottakuppam, Puducherry',
    },
  ];

  const featuredReviews = STATIC_GOOGLE_REVIEWS.slice(0, 3);

  return (
    <div className="bg-[#FFF8EE]">
      {/* =========================================================
          SECTION 1: Tropical Pondicherry Coastal Hero Banner
          ========================================================= */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#BDE9FF] via-[#E1F5FF] to-[#FFF8EE] min-h-[600px] lg:min-h-[660px] flex items-center">
        {/* Sunlit Upper-Right Warm Glow + Coastal Sky Atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-6%] h-[520px] w-[520px] rounded-full bg-gradient-to-br from-[#FDE68A]/55 via-[#FED7AA]/30 to-transparent blur-3xl wi-glow-pulse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-10%] right-[12%] h-[380px] w-[480px] rounded-full bg-gradient-to-tr from-[#38BDF8]/25 via-[#93C5FD]/25 to-transparent blur-3xl wi-glow-pulse-delayed"
        />

        {/* Subtle Belgian Waffle-Grid Texture Across Right Hero Sky */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgba(166,102,42,0.22) 1px, transparent 1px), linear-gradient(45deg, rgba(166,102,42,0.22) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage:
              'radial-gradient(ellipse 70% 80% at 75% 48%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 55%, transparent 85%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 80% at 75% 48%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 55%, transparent 85%)',
          }}
        />

        {/* Soft Left-to-Right Sky-Cream Scrim for Crisp Headline Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#E6F6FF]/95 via-[#EBF9FF]/70 to-transparent lg:via-[#EBF9FF]/40"
        />

        {/* Decorative Top-Left & Top-Right Tropical Palm Silhouettes */}
        <div className="pointer-events-none absolute -top-4 -left-4 h-36 w-36 sm:h-48 sm:w-48 opacity-20">
          {PALM_CORNER_SVG}
        </div>
        <div className="pointer-events-none absolute -top-2 -right-4 h-40 w-40 sm:h-56 sm:w-56 -scale-x-100 opacity-18">
          {PALM_CORNER_SVG}
        </div>

        {/* Soft Layered Coastal Wave Ribbon Into Cream Section */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full sm:h-24"
        >
          <path
            d="M0,48 C280,108 560,8 920,64 C1160,102 1320,42 1440,54 L1440,120 L0,120 Z"
            fill="rgba(125, 211, 252, 0.22)"
          />
          <path
            d="M0,74 C340,24 680,114 1060,68 C1260,44 1360,72 1440,66 L1440,120 L0,120 Z"
            fill="#FFF8EE"
          />
        </svg>

        {/* Subtle Animated Marquee Ribbon Across Top of Hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 overflow-hidden border-b border-[#EAD6BA]/70 bg-[#4E230B] py-2 text-[#FFF8EE]"
        >
          <div className="wi-marquee flex w-max items-center gap-8 whitespace-nowrap text-[11px] font-extrabold uppercase tracking-[0.22em]">
            {Array.from({ length: 2 }).map((_, dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8">
                <span>Belgian Waffles</span>
                <span className="text-[#F59E0B]">&bull;</span>
                <span>Mini Pancakes</span>
                <span className="text-[#F59E0B]">&bull;</span>
                <span>Waffle Sundaes</span>
                <span className="text-[#F59E0B]">&bull;</span>
                <span>Warm Brownies</span>
                <span className="text-[#F59E0B]">&bull;</span>
                <span>Thickshakes</span>
                <span className="text-[#F59E0B]">&bull;</span>
                <span>Coastal Mojitos</span>
                <span className="text-[#F59E0B]">&bull;</span>
                <span>Waffle Cakes</span>
                <span className="text-[#F59E0B]">&bull;</span>
                <span>Tartor Tots</span>
                <span className="text-[#F59E0B]">&bull;</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-5 pt-16 pb-14 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-18 lg:pb-16">
          {/* Left Hero Copy Column */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-5">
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
                <span>Explore 85 Creations</span>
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
                  <strong className="block font-[Fredoka] text-sm font-bold text-[#4E230B]">85</strong>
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

          {/* Right Hero Animated Video Showcase */}
          <div className="lg:col-span-6 xl:col-span-7 relative flex items-center justify-center lg:justify-end">
            <HeroIslandScene
              onInspectSignature={(item) => onInspectFlavor(item ?? heroSignatureItem)}
              onVisitOutlets={() => onNavigate('outlets')}
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          CATEGORY STRIP: Quick Discovery Ribbon (8 Menu Families)
          ========================================================= */}
      <section aria-label="Menu categories" className="mx-auto w-full max-w-[1440px] px-5 pt-2 pb-6 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-center gap-2.5 pb-2">
          {CRAVING_PILLS.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => onNavigate('menu')}
              className="btn-tactile flex flex-none items-center gap-2 rounded-full border border-[#EAD6BA] bg-[#FFFDF9] py-1.5 pl-1.5 pr-3.5 shadow-xs hover:border-[#1A66FF]/55 cursor-pointer"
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
          SECTION 2: Centered Auto-Rotating Signature Delights Carousel
          ========================================================= */}
      <section
        ref={carouselSectionRef}
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Our Signature Delights Carousel"
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
        onFocus={() => setCarouselPaused(true)}
        onBlur={() => setCarouselPaused(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') stepCarousel(1);
          if (e.key === 'ArrowLeft') stepCarousel(-1);
        }}
        className="relative mx-auto w-full max-w-[1440px] px-5 pt-6 pb-14 sm:px-8 lg:px-12 focus:outline-none"
      >
        <Reveal>
          {/* Centered Section Header */}
          <div className="mx-auto max-w-2xl text-center space-y-2.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
              01 / Crowd Favourites &bull; 0{carouselIdx + 1} / 0{SIGNATURE_CAROUSEL_ITEMS.length}
            </span>
            <h2 className="font-[Fredoka] text-3xl font-bold leading-tight text-[#4E230B] sm:text-4xl">
              Our Signature{' '}
              <span className="font-script text-[#1A66FF] text-[2.2rem] sm:text-[2.6rem] leading-tight">
                Delights{ACCENT_RAYS}
              </span>
            </h2>
            <p className="text-sm font-medium leading-relaxed text-[#6B3A1F]/90">
              Auto-rotating through Pondicherry&apos;s top 7 Waffle Island creations &mdash; hover or click any dish to inspect ingredients.
            </p>
          </div>

          {/* Centered 3-Slot Stage Carousel (Prev Left + Featured Center + Next Right) */}
          <div className="mt-8 flex items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => stepCarousel(-1)}
              aria-label="Previous signature delight"
              className="btn-tactile hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#EAD6BA] bg-white text-[#4E230B] shadow-sm hover:border-[#1A66FF] hover:bg-[#1A66FF] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
            </button>

            <div className="grid w-full max-w-[1040px] grid-cols-1 items-center gap-5 md:grid-cols-12">
              {([-1, 0, 1] as const).map((offset) => {
                const idx =
                  (carouselIdx + offset + SIGNATURE_CAROUSEL_ITEMS.length) %
                  SIGNATURE_CAROUSEL_ITEMS.length;
                const card = SIGNATURE_CAROUSEL_ITEMS[idx];
                const isCenter = offset === 0;

                return (
                  <article
                    key={`${card.id}-${offset}`}
                    onClick={() => {
                      if (isCenter) {
                        onInspectFlavor(card.item);
                      } else {
                        selectCarouselIndex(idx);
                      }
                    }}
                    className={`group cursor-pointer flex-col justify-between rounded-3xl border bg-[#FFFDF9] p-4 transition-all duration-500 ${isCenter
                      ? 'flex md:col-span-6 border-[#1A66FF] ring-4 ring-[#1A66FF]/12 shadow-[0_22px_48px_rgba(26,102,255,0.16)] md:scale-[1.03] z-10'
                      : 'hidden md:flex md:col-span-3 border-[#EAD6BA]/85 opacity-80 hover:opacity-100 hover:border-[#1A66FF]/50 shadow-[0_8px_22px_rgba(78,35,11,0.06)] scale-[0.95]'
                      }`}
                  >
                    <div
                      className={`relative mb-3.5 flex w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFF4E0] via-[#FFF8EE] to-[#EFF6FF] p-2 ${isCenter ? 'h-56 sm:h-64' : 'aspect-square'
                        }`}
                    >
                      {card.image ? (
                        <img
                          src={card.image}
                          alt={card.title}
                          className="h-full w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-105"
                          draggable={false}
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#1A66FF]/25 bg-gradient-to-br from-[#EFF6FF] via-[#FFFDF9] to-[#FEF3C7]/60 p-4 text-center">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#BFDBFE] bg-white text-[#1A66FF] shadow-xs">
                            <Camera className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-[Fredoka] text-xs font-bold text-[#4E230B]">
                              {card.categoryLabel}
                            </p>
                            <p className="mt-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1A66FF]">
                              Photo Coming Soon
                            </p>
                          </div>
                        </div>
                      )}

                      <span className="absolute top-2.5 left-2.5 rounded-full bg-[#4E230B]/88 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                        {card.badge}
                      </span>

                      <span className="absolute top-2.5 right-2.5 rounded-full bg-white/92 px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#1A66FF] shadow-xs">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-2 pt-0.5">
                      <div className="min-w-0">
                        <h3
                          className={`font-[Fredoka] font-bold text-[#4E230B] truncate group-hover:text-[#1A66FF] transition-colors ${isCenter ? 'text-xl sm:text-2xl' : 'text-base'
                            }`}
                        >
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
                          selectCarouselIndex(idx);
                          onInspectFlavor(card.item);
                        }}
                        aria-label={`Inspect ${card.title}`}
                        className={`flex shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${isCenter
                          ? 'h-10 w-10 border-[#1A66FF] bg-[#1A66FF] text-white shadow-xs'
                          : 'h-8 w-8 border-[#EAD6BA] bg-[#FFF8EE] text-[#4E230B] group-hover:border-[#1A66FF] group-hover:bg-[#1A66FF] group-hover:text-white'
                          }`}
                      >
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => stepCarousel(1)}
              aria-label="Next signature delight"
              className="btn-tactile hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1A66FF] text-white shadow-[0_6px_16px_rgba(26,102,255,0.28)] hover:brightness-110 transition cursor-pointer"
            >
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Prev/Next + Centered Ordered Pills + Dots */}
          <div className="mt-6 flex flex-col items-center gap-3.5">
            <div className="flex sm:hidden items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => stepCarousel(-1)}
                aria-label="Previous signature delight"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAD6BA] bg-white text-[#4E230B] shadow-xs cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs font-bold text-[#1A66FF]">
                0{carouselIdx + 1} / 0{SIGNATURE_CAROUSEL_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={() => stepCarousel(1)}
                aria-label="Next signature delight"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1A66FF] text-white shadow-xs cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {SIGNATURE_CAROUSEL_ITEMS.map((card, idx) => {
                const active = idx === carouselIdx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => selectCarouselIndex(idx)}
                    aria-label={`Go to ${card.title}`}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all cursor-pointer ${active
                      ? 'bg-[#1A66FF] text-white shadow-xs'
                      : 'border border-[#EAD6BA] bg-white text-[#6B3A1F] hover:border-[#1A66FF]/50 hover:text-[#1A66FF]'
                      }`}
                  >
                    {card.title}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {SIGNATURE_CAROUSEL_ITEMS.map((card, idx) => (
                  <span
                    key={card.id}
                    className={`h-2 rounded-full transition-all duration-300 ${idx === carouselIdx ? 'w-6 bg-[#1A66FF]' : 'w-2 bg-[#EAD6BA]'
                      }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-full border border-[#1A66FF]/35 bg-[#FFFDF9] px-4 py-1.5 text-xs font-extrabold text-[#1A66FF] shadow-xs hover:bg-[#1A66FF] hover:text-white cursor-pointer"
              >
                <span>View Full Menu</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* =========================================================
          SECTION 3: Our Story — Coastal Pondicherry Cafe Culture
          ========================================================= */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] border border-[#EAD6BA] bg-gradient-to-br from-[#FFFDF9] via-[#FFF9EF] to-[#EFF6FF]/75 p-6 shadow-[0_18px_46px_rgba(78,35,11,0.08)] sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none -top-16 -left-16 absolute h-64 w-64 rounded-full bg-[#38BDF8]/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none -bottom-16 -right-16 absolute h-64 w-64 rounded-full bg-[#F59E0B]/10 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Branded Outlet Showcase Photo (Full Uncropped Storefront + Coastal Frame) */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="relative w-full max-w-[360px]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -rotate-3 rounded-[2rem] bg-gradient-to-br from-[#1A66FF]/15 via-[#38BDF8]/20 to-[#FDE68A]/30"
                  />
                  <div className="relative overflow-hidden rounded-[1.85rem] border-4 border-white bg-white p-2 shadow-[0_20px_42px_rgba(26,102,255,0.14)]">
                    <img
                      src="/assets/Shop logo for our story/c826d3c2-5789-4659-9bfe-f3ac819199ea.png"
                      alt="Waffle Island Pondicherry café exterior storefront and coastal signage"
                      className="h-auto w-full rounded-[1.35rem] object-contain"
                    />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-[#1A66FF] shadow-sm backdrop-blur-xs">
                      <MapPin className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                      Pondicherry&apos;s Dessert Bar
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Story Copy, 2x2 Pillars & Action Row */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
                    02 / Coastal Café Culture
                  </span>
                  <h2 className="mt-1 font-[Fredoka] text-3xl font-bold text-[#4E230B] sm:text-4xl">
                    Our{' '}
                    <span className="font-script text-[#1A66FF] text-[2.2rem] sm:text-[2.6rem]">
                      Story
                    </span>
                    {ACCENT_RAYS}
                  </h2>
                </div>

                <p className="max-w-2xl text-sm font-medium leading-relaxed text-[#5C361E] sm:text-base">
                  Born in Pondicherry, Waffle Island is more than a dessert café &mdash; it&apos;s a bright coastal hangout built for late-evening cravings. From crisp golden Belgian waffles and warm brownie sundaes to hand-spun thickshakes and chill mojitos, every order is baked fresh right in front of you.
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      icon: Leaf,
                      title: '100% Pure Veg Kitchen',
                      sub: 'Eggless waffle batters & authentic spreads',
                    },
                    {
                      icon: ChefHat,
                      title: 'Baked Hot On Order',
                      sub: 'Freshly ironed crisp crust & warm cocoa',
                    },
                    {
                      icon: Heart,
                      title: '85 Unique Creations',
                      sub: 'Waffles, pancakes, sundaes, shakes & cakes',
                    },
                    {
                      icon: Store,
                      title: '4 Pondicherry Outlets',
                      sub: 'Kirumampakkam, Mission St, Beach & Kottakuppam',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-3 rounded-2xl border border-[#EAD6BA]/85 bg-white/95 p-3.5 shadow-[0_6px_18px_rgba(78,35,11,0.04)]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1A66FF]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-[Fredoka] text-sm font-bold text-[#4E230B]">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium leading-snug text-[#7C5438]">
                            {item.sub}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('community')}
                    className="btn-tactile inline-flex items-center gap-2 rounded-full bg-[#1A66FF] px-6 py-2.5 text-xs font-extrabold text-white shadow-[0_8px_18px_rgba(26,102,255,0.26)] cursor-pointer"
                  >
                    <span>Know More &amp; Reviews</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('outlets')}
                    className="btn-tactile inline-flex items-center gap-2 rounded-full border border-[#EAD6BA] bg-white px-5 py-2.5 text-xs font-bold text-[#4E230B] hover:border-[#1A66FF]/50 hover:text-[#1A66FF] cursor-pointer"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#1A66FF]" aria-hidden="true" />
                    <span>Explore Our Outlets</span>
                  </button>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAD6BA] bg-[#FFF8EE] px-4 py-2 text-xs font-bold text-[#4E230B]">
                    <Clock className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                    Open 11 AM &ndash; 11 PM
                  </span>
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
              <span>Read All Outlet Reviews</span>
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
          SECTION 5: Visit Our Outlets in Pondicherry — Coastal Cream Showcase
          ========================================================= */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pt-2 pb-16 sm:px-8 lg:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] border border-[#EAD6BA] bg-gradient-to-br from-[#FFFDF9] via-[#FFF8EE] to-[#EAF5FF] p-6 sm:p-8 lg:p-10 shadow-[0_18px_46px_rgba(78,35,11,0.06)]">
            {/* Soft Coastal Palm Motif */}
            <div className="pointer-events-none absolute -right-4 -bottom-4 h-44 w-44 rotate-180 opacity-10">
              {PALM_CORNER_SVG}
            </div>

            <div className="relative z-10">
              {/* Header Bar */}
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
                    04 / Pondicherry Outlets &bull; Open Daily 11 AM &ndash; 11 PM
                  </span>

                  <h2 className="mt-1 font-[Fredoka] text-2xl font-bold leading-tight text-[#4E230B] sm:text-3xl lg:text-4xl">
                    Visit Our Outlets{' '}
                    <span className="font-script font-normal text-[#1A66FF]">
                      in Pondicherry
                    </span>
                  </h2>
                  <p className="mt-1.5 max-w-xl text-sm font-medium text-[#6B3A1F]">
                    Drop in across Heritage Town, Promenade Beach, Kirumampakkam ECR, and Kottakuppam — or order freshly baked straight to your door.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('outlets')}
                  className="btn-tactile inline-flex w-fit items-center gap-2 rounded-full bg-[#1A66FF] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-[0_8px_18px_rgba(26,102,255,0.24)] cursor-pointer"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Live Outlet Maps</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* 4 Soft Ivory Outlet Cards */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {homeOutlets.map((o) => {
                  const matched = OUTLETS.find((item) => item.id === o.id);
                  const reviewMeta = OUTLET_REVIEW_SUMMARY[o.id];
                  return (
                    <article
                      key={o.id}
                      className="group flex flex-col justify-between rounded-3xl border border-[#EAD6BA]/90 bg-[#FFFDF9] p-4 sm:p-5 text-[#4E230B] shadow-[0_8px_22px_rgba(78,35,11,0.05)] transition hover:-translate-y-1 hover:border-[#1A66FF]/50 hover:shadow-[0_14px_30px_rgba(26,102,255,0.12)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1A66FF]">
                            {matched?.vibeTag ?? o.area}
                          </span>
                          {reviewMeta && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] border border-[#FDE68A] px-2 py-0.5 text-[11px] font-extrabold text-[#4E230B]">
                              <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                              {reviewMeta.rating.toFixed(1)}
                            </span>
                          )}
                        </div>

                        <div className="mt-3.5 flex items-start gap-2.5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1A66FF] group-hover:bg-[#1A66FF] group-hover:text-white transition-colors">
                            <Store className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-[Fredoka] text-base font-bold leading-snug text-[#4E230B] group-hover:text-[#1A66FF] transition-colors">
                              {o.title}
                            </h3>
                            <p className="mt-0.5 text-xs font-semibold text-[#1A66FF]">
                              {o.area}
                            </p>
                          </div>
                        </div>

                        <p className="mt-2.5 line-clamp-2 text-[11.5px] leading-relaxed text-[#7C5438]">
                          {o.locationLine}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center gap-2 border-t border-[#F4E3CC] pt-3">
                        <button
                          type="button"
                          onClick={() => onNavigate('outlets', matched?.id)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#EAD6BA] bg-[#FFF8EE] px-3 py-1.5 text-[11px] font-extrabold text-[#4E230B] hover:border-[#1A66FF] hover:bg-[#EFF6FF] hover:text-[#1A66FF] transition-colors cursor-pointer"
                        >
                          <MapPin className="h-3 w-3 text-[#1A66FF]" aria-hidden="true" />
                          <span>View Map</span>
                        </button>

                        {matched?.swiggyUrl && (
                          <a
                            href={matched.swiggyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-tactile inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#1A66FF] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-xs"
                          >
                            <ShoppingBag className="h-3 w-3" aria-hidden="true" />
                            <span>Order</span>
                            <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
