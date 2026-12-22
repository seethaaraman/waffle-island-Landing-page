import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { FLAVOR_LAB_ITEMS, type MenuItem } from '../data/waffleData';

interface HeroIslandSceneProps {
  onInspectSignature: (item?: MenuItem) => void;
  onVisitOutlets: () => void;
}

interface HeroStageItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

// Cohesive real Waffle Island studio photography that blends natively with the warm cream & coastal palette
// Opens with our signature baked Belgian waffle first
const HERO_STAGE_ITEMS: HeroStageItem[] = [
  {
    id: 'sig-wow-nutella',
    title: 'Wow Nutella Waffle',
    category: 'Signature Waffle',
    image: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/21.jpg',
  },
  {
    id: 'sig-deathby-chocolate',
    title: 'Deathby Chocolate Waffle',
    category: 'Triple Choco Melt',
    image: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/9.jpg',
  },
  {
    id: 'sundae-lotus-biscoff',
    title: 'Lotus Biscoff Sundae',
    category: 'House Signature Jar',
    image: '/assets/menu/Sundaes-20261219T181950Z-1-001/Sundaes/12.jpg',
  },
  {
    id: 'cake-death-by-choco',
    title: 'Death By Chocolate Cake',
    category: 'Celebration Waffle Cake',
    image: '/assets/menu/cakes/deathby-chocolate.jpg',
  },
];

const MINI_PAIR_ITEM: HeroStageItem = {
  id: 'mp-choco-double-delight',
  title: 'Mini Pancakes',
  category: 'Fresh Platter',
  image: '/assets/menu/Pancakes-20261219T181908Z-1-001/Pancakes/7.jpg',
};

const lookupItem = (id: string): MenuItem | undefined =>
  FLAVOR_LAB_ITEMS.find((item) => item.id === id);

export const HeroIslandScene: React.FC<HeroIslandSceneProps> = ({
  onInspectSignature,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_STAGE_ITEMS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
    setPaused(false);
  };

  const activeItem = HERO_STAGE_ITEMS[activeIdx];

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex w-full max-w-[490px] select-none items-center justify-center py-4 lg:mr-2"
    >
      {/* Subtle Sunlit Cream & Sky Glow Behind the Arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#38BDF8]/20 via-[#FFF8EE]/75 to-[#FDE68A]/35 blur-3xl wi-glow-pulse"
      />

      {/* Grounded Decorative Soft Coastal Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-4 bottom-8 rounded-t-full rounded-b-[3rem] border border-[#1A66FF]/12 bg-white/30 backdrop-blur-[2px]"
      />

      {/* Main Grounded Pondicherry Arch Portrait Frame */}
      <div
        style={{
          transform: `perspective(1200px) rotateX(${(-tilt.y * 2.8).toFixed(2)}deg) rotateY(${(tilt.x * 3.4).toFixed(2)}deg)`,
          transition: 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative z-10 w-full max-w-[390px] sm:max-w-[410px]"
      >
        {/* Elegant Coastal Arch Container */}
        <div className="relative overflow-hidden rounded-t-[13rem] rounded-b-[2.25rem] border-[3px] border-[#FFFDF9] bg-[#FFFDF9] p-2.5 shadow-[0_24px_56px_rgba(78,35,11,0.13)] ring-1 ring-[#EAD6BA]">
          {/* Square/Tall Softly Arched Photo Viewport */}
          <div className="relative aspect-[4/4.25] w-full overflow-hidden rounded-t-[12rem] rounded-b-[1.6rem] bg-[#FFF6E9]">
            {HERO_STAGE_ITEMS.map((item, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onInspectSignature(lookupItem(item.id))}
                  aria-label={`Inspect ${item.title}`}
                  className={`absolute inset-0 block h-full w-full cursor-pointer transition-opacity duration-700 ease-out focus-visible:outline-none ${
                    isCurrent ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`h-full w-full object-cover transition-transform duration-[4500ms] ease-out ${
                      isCurrent ? 'scale-[1.04]' : 'scale-100'
                    }`}
                    draggable={false}
                  />
                </button>
              );
            })}

            {/* Soft Bottom Warm Gradient Scrim for Integrated Caption */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-[#2F1507]/85 via-[#2F1507]/35 to-transparent"
            />

            {/* Integrated Caption & Inspect Pill inside Arch Base */}
            <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex items-end justify-between gap-2 text-left text-white">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FDE68A] backdrop-blur-xs">
                  <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                  {activeItem.category}
                </span>
                <p className="mt-1 truncate font-[Fredoka] text-lg font-bold leading-tight sm:text-xl drop-shadow-xs">
                  {activeItem.title}
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#FFFDF9] px-3 py-1.5 text-[11px] font-extrabold text-[#1A66FF] shadow-md">
                View <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Grounded Lower Selector Strip Settled on Cream Frame */}
          <div className="mt-2.5 flex items-center justify-between gap-2 px-1.5 pb-0.5">
            <div className="flex items-center gap-1.5">
              {HERO_STAGE_ITEMS.map((item, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Show ${item.title}`}
                    className={`h-9 w-9 overflow-hidden rounded-full border-2 bg-[#FFF8EE] transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#1A66FF] ring-2 ring-[#1A66FF]/20 scale-105'
                        : 'border-[#EAD6BA] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                      draggable={false}
                    />
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] border border-[#FDE68A] px-2.5 py-1 text-[11px] font-extrabold text-[#4E230B]">
              <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
              <span>4.8 &bull; Fresh</span>
            </div>
          </div>
        </div>

        {/* Calm Grounded Side Pairing Inset (Settled Naturally at Left Edge — No Floating Air Stickers) */}
        <button
          type="button"
          onClick={() => onInspectSignature(lookupItem(MINI_PAIR_ITEM.id))}
          style={{
            transform: `translate3d(${(-tilt.x * 5).toFixed(1)}px, ${(-tilt.y * 4).toFixed(1)}px, 0)`,
            transition: 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="animate-float hidden lg:flex absolute top-28 -left-20 z-20 items-center gap-2.5 rounded-2xl border border-[#EAD6BA] bg-[#FFFDF9]/98 p-2 pr-3.5 text-left shadow-[0_14px_30px_rgba(78,35,11,0.12)] backdrop-blur-xs hover:border-[#1A66FF] cursor-pointer"
        >
          <img
            src={MINI_PAIR_ITEM.image}
            alt={MINI_PAIR_ITEM.title}
            className="h-12 w-12 rounded-xl object-cover shadow-xs"
            draggable={false}
          />
          <div className="leading-tight">
            <span className="block text-[9.5px] font-extrabold uppercase tracking-wider text-[#1A66FF]">
              {MINI_PAIR_ITEM.category}
            </span>
            <strong className="block font-[Fredoka] text-xs font-bold text-[#4E230B]">
              {MINI_PAIR_ITEM.title}
            </strong>
          </div>
        </button>
      </div>
    </div>
  );
};
