import React, { useState } from 'react';
import { Clock, ExternalLink, Film, MapPin, Phone, Sparkles } from 'lucide-react';
import type { PageId } from '../SiteHeader';
import { OUTLETS } from '../../data/waffleData';

interface Page4OutletsProps {
  onNavigate: (page: PageId) => void;
}

const FILMSTRIP_MOMENTS = [
  { id: 'f1', title: 'Crispy Iron Batch', caption: 'Fresh waffles pulled hot off the iron every evening', image: '/assets/hero-waffle.jpg' },
  { id: 'f2', title: 'Biscoff & Chill', caption: 'Crispy charcoal waffles & hangout at Kirumampakkam ECR', image: '/assets/biscoff-waffle.jpg' },
  { id: 'f3', title: 'Berry & Blue', caption: 'Mission Street counter berry waffles & mini pancakes', image: '/assets/mango-waffle.jpg' },
  { id: 'f4', title: 'Thickshake Crew', caption: 'Late-night Belgian Choco thickshakes on ECR Kottakuppam', image: '/assets/thickshake.jpg' },
  { id: 'f5', title: 'Sundae Night', caption: 'Weekend waffle bowl sundaes with friends', image: '/assets/choco-sundae.jpg' },
];

export const Page4Outlets: React.FC<Page4OutletsProps> = ({ onNavigate }) => {
  const [selectedOutletId, setSelectedOutletId] = useState<string>(OUTLETS[0].id);
  const [activeMoment, setActiveMoment] = useState(FILMSTRIP_MOMENTS[0]);

  const activeOutlet = OUTLETS.find((o) => o.id === selectedOutletId) ?? OUTLETS[0];

  return (
    <div className="mx-auto w-full max-w-[1480px] px-5 pt-7 pb-8 sm:px-8 lg:px-12">
      {/* Compact Header */}
      <header className="text-center max-w-2xl mx-auto">
        <div className="in-fade inline-flex items-center gap-2 rounded-full border-2 border-[#0B1B3B] bg-white px-3.5 py-1 text-xs font-bold text-[#1A66FF] shadow-[0_2px_0_#0B1B3B]">
          <MapPin className="h-3.5 w-3.5 text-[#FF3B5C]" aria-hidden="true" />
          OUR OUTLETS &amp; VIBE • PUDUCHERRY
        </div>

        <h1 className="in-blur mt-3 font-[Fredoka] text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.04] font-bold tracking-tight text-[#0B1B3B]">
          VISIT OUR{' '}
          <span className="text-[#1A66FF]">PUDUCHERRY OUTLETS</span>
        </h1>

        <p className="in-fade mt-2 text-sm font-semibold text-[#0B1B3B]/80 sm:text-base">
          Freshly baked waffles, mini pancakes, brownies, and thickshakes at all four Puducherry outlets until 11 PM daily.
        </p>
      </header>

      {/* Top Grid: 3 Outlet Cards + Cafe Facade side-by-side on desktop for tight space efficiency */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* 3 Outlet Cards */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-3.5">
          {OUTLETS.map((outlet) => {
            const isSelected = outlet.id === selectedOutletId;
            return (
              <button
                key={outlet.id}
                type="button"
                onClick={() => setSelectedOutletId(outlet.id)}
                aria-pressed={isSelected}
                className={`w-full text-left rounded-2xl border-2 bg-white p-4 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#1A66FF] ring-2 ring-[#1A66FF]/15 shadow-[0_5px_0_#1A66FF]'
                    : 'border-slate-200 hover:border-[#1A66FF]/60 shadow-xs'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                        isSelected ? 'bg-[#FF3B5C] text-white' : 'bg-rose-50 text-[#FF3B5C]'
                      }`}
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-[Fredoka] text-lg font-bold text-[#0B1B3B] leading-tight">
                        {outlet.name}
                      </h2>
                      <span className="text-xs font-medium text-slate-600">{outlet.address}</span>
                    </div>
                  </div>

                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-[#1A66FF]">
                    {outlet.vibeTag}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs font-semibold text-[#0B1B3B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-[#1A66FF]" aria-hidden="true" />
                    {outlet.phone}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#FFC700]" aria-hidden="true" />
                    {outlet.hours}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 3D Illustrated Coastal Cafe Facade */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-gradient-to-b from-[#EFF6FF]/80 via-white to-[#FFFBEB]/80 p-5">
          <div className="flex-1 flex items-center justify-center">
            <img
              src="/assets/cafe-facade.jpg"
              alt="3D illustrated coastal Waffle Island cafe kiosk with blue and yellow striped awning, palm trees, and outdoor seating"
              className="h-56 w-auto object-contain mix-blend-multiply sm:h-64"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#0B1B3B]/15 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1B3B]">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#FFC700]" aria-hidden="true" />
              <strong className="text-[#1A66FF]">{activeOutlet.name}</strong>
            </span>
            <a
              href={activeOutlet.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#1A66FF] px-3 py-1 text-[11px] font-bold text-white hover:brightness-110"
            >
              Directions <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Compact Cafe Vibes & Moments Filmstrip */}
      <section aria-labelledby="cafe-vibes-heading" className="mt-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Film className="h-4 w-4 text-[#1A66FF]" aria-hidden="true" />
            <h2 id="cafe-vibes-heading" className="font-[Fredoka] text-xl font-bold text-[#0B1B3B]">
              Cafe Vibes &amp; Moments
            </h2>
          </div>
          <span className="text-xs font-bold text-[#1A66FF]">Click any film frame to preview</span>
        </div>

        <div className="rounded-3xl bg-[#0B1B3B] p-4 text-white shadow-lg">
          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
            <div className="lg:col-span-8 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {FILMSTRIP_MOMENTS.map((moment) => {
                const isActive = activeMoment.id === moment.id;
                return (
                  <button
                    key={moment.id}
                    type="button"
                    onClick={() => setActiveMoment(moment)}
                    className={`overflow-hidden rounded-xl border-2 bg-white p-1 transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#FFC700]'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={moment.image}
                      alt={moment.title}
                      className="h-20 w-full rounded-lg object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl bg-white p-3 text-[#0B1B3B] shadow-md">
                <div className="flex items-center gap-3">
                  <img
                    src={activeMoment.image}
                    alt={activeMoment.title}
                    className="h-16 w-16 shrink-0 rounded-lg object-cover bg-slate-100"
                  />
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#1A66FF]">
                      Fresh Waffles, Great Vibes
                    </span>
                    <h3 className="font-[Fredoka] text-base font-bold">{activeMoment.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-600">{activeMoment.caption}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => onNavigate('community')}
            className="text-xs font-bold text-[#1A66FF] hover:underline cursor-pointer sm:text-sm"
          >
            See what our guests are saying in Island Community →
          </button>
        </div>
      </section>
    </div>
  );
};
