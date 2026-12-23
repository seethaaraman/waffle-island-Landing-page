import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { FLAVOR_LAB_ITEMS, type MenuItem } from '../data/waffleData';

interface HeroIslandSceneProps {
  onInspectSignature: (item?: MenuItem) => void;
  onVisitOutlets: () => void;
}

const HERO_VIDEO_SRC =
  '/assets/Home%20page%20animation%20vedio/Create_website_animation_76bb1f90.mp4';
const HERO_POSTER_SRC = '/assets/menu/waffle-20261219T182010Z-1-001/waffle/14.jpg';

const lookupItem = (id: string): MenuItem | undefined =>
  FLAVOR_LAB_ITEMS.find((item) => item.id === id);

export const HeroIslandScene: React.FC<HeroIslandSceneProps> = ({
  onInspectSignature,
}) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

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
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full select-none py-2"
    >
      {/* Multi-Tone Sunlit Amber & Coastal Sky Halo Behind Video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-[#38BDF8]/30 via-[#FEF3C7]/70 to-[#FDBA74]/35 blur-3xl wi-glow-pulse"
      />

      {/* Tilted Layered Editorial Cards Behind Video for Rich Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -rotate-[2.2deg] rounded-[2rem] border border-[#93C5FD]/60 bg-gradient-to-br from-[#EFF6FF]/90 to-[#DBEAFE]/60 shadow-[0_14px_32px_rgba(26,102,255,0.10)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rotate-[2deg] rounded-[2rem] border border-[#FCD34D]/65 bg-gradient-to-tr from-[#FFFBEB]/95 via-[#FFF8EE]/85 to-[#FDE68A]/55 shadow-[0_16px_36px_rgba(180,105,30,0.12)]"
      />

      {/* Subtle Floating Golden Sunlit Sparkle Accents */}
      <span
        aria-hidden="true"
        className="animate-float pointer-events-none absolute -top-2.5 right-6 z-20 h-4 w-4 rounded-full bg-gradient-to-br from-[#FDE68A] to-[#F59E0B] shadow-[0_0_16px_rgba(245,158,11,0.55)]"
      />
      <span
        aria-hidden="true"
        className="wi-glow-pulse-delayed pointer-events-none absolute -bottom-2 left-8 z-20 h-3 w-3 rounded-full bg-gradient-to-br from-[#60A5FA] to-[#1A66FF] shadow-[0_0_14px_rgba(26,102,255,0.45)]"
      />

      {/* Edge-to-Edge Full-Bleed Widescreen Video Frame */}
      <div
        style={{
          transform: `perspective(1200px) rotateX(${(-tilt.y * 2).toFixed(2)}deg) rotateY(${(tilt.x * 2.4).toFixed(2)}deg)`,
          transition: 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="group relative z-10 aspect-video w-full overflow-hidden rounded-[1.75rem] border-[3px] border-[#FFFDF9] bg-[#2F1507] shadow-[0_28px_64px_rgba(78,35,11,0.22)] ring-1 ring-[#D4A977]/65"
      >
        <button
          type="button"
          onClick={() => onInspectSignature(lookupItem('sig-celebrate-ferrero'))}
          aria-label="Inspect Celebrate With Ferrero Waffle"
          className="block h-full w-full cursor-pointer focus-visible:outline-none"
        >
          <video
            src={HERO_VIDEO_SRC}
            poster={HERO_POSTER_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="block h-full w-full object-cover"
          />
        </button>

        {/* Subtle Top-Left Live Pour Badge */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#2F1507]/70 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#FFF8EE] backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[#F59E0B] animate-pulse" aria-hidden="true" />
          Poured Hot On Order
        </div>

        {/* Soft Bottom Warm Gradient Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#2F1507]/85 via-[#2F1507]/35 to-transparent"
        />

        {/* Integrated Caption & View Pill inside Video Base */}
        <div className="pointer-events-none absolute inset-x-4 bottom-3.5 z-20 flex items-end justify-between gap-2 text-left text-white sm:inset-x-5 sm:bottom-4">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FDE68A] backdrop-blur-xs">
              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
              Signature Waffle
            </span>
            <p className="mt-1 truncate font-[Fredoka] text-lg font-bold leading-tight sm:text-2xl drop-shadow-xs">
              Celebrate With Ferrero
            </p>
          </div>
          <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-extrabold text-[#1A66FF] shadow-md transition-transform group-hover:translate-x-0.5">
            View <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
};
