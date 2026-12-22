import React from 'react';
import { Leaf, Megaphone, Star, Store, Users } from 'lucide-react';
import { GoogleReviewsSection } from '../GoogleReviewsSection';
import type { PageId } from '../SiteHeader';

interface Page5CommunityProps {
  onNavigate: (page: PageId) => void;
}

export const Page5Community: React.FC<Page5CommunityProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-7 pb-10 sm:px-8 lg:px-12">
      {/* Compact Header */}
      <header className="mx-auto max-w-2xl text-center">
        <div className="in-fade inline-flex items-center gap-2 rounded-full border border-[#EAD6BA] bg-[#FFFDF9] px-4 py-1 text-xs font-bold text-[#1A66FF] shadow-xs">
          <Megaphone className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
          ISLAND COMMUNITY &bull; GOOGLE REVIEWS
        </div>

        <h1 className="in-blur mt-3 font-[Fredoka] text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.06] font-bold tracking-tight text-[#4E230B]">
          Island Moments &amp;{' '}
          <span className="font-script text-[#1A66FF]">Community</span>
        </h1>

        <p className="in-fade mt-2 text-sm font-semibold text-[#6B3A1F]/90 sm:text-base">
          Read verified Google reviews from our guests and explore feedback across every Waffle Island outlet in Pondicherry.
        </p>
      </header>

      {/* Community Highlights Bar */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: Star, value: '4.8 / 5.0', label: 'Google Maps Rating', color: 'text-[#F59E0B]' },
          { icon: Users, value: '2,389+', label: '@waffleislandpdy Foodies', color: 'text-[#1A66FF]' },
          { icon: Leaf, value: '100% Veg', label: 'Pure Veg Kitchen', color: 'text-[#1A66FF]' },
          { icon: Store, value: '4 Counters', label: 'Across Pondicherry', color: 'text-[#0EA5E9]' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center gap-3 rounded-2xl border border-[#EAD6BA] bg-[#FFFDF9] px-4 py-3 shadow-xs"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF5E6]">
                <Icon className={`h-4 w-4 ${stat.color}`} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <strong className="block truncate font-[Fredoka] text-sm font-bold text-[#4E230B]">
                  {stat.value}
                </strong>
                <span className="block truncate text-[11px] font-medium text-[#7C5438]">
                  {stat.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Google Reviews Carousel + Per-Outlet Review Carousels */}
      <GoogleReviewsSection />

      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="cursor-pointer text-xs font-bold text-[#1A66FF] hover:underline sm:text-sm"
        >
          &larr; Back to Waffle Island Home
        </button>
      </div>
    </div>
  );
};
