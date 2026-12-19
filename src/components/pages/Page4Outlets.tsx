import React, { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Compass,
  ExternalLink,
  Film,
  MapPin,
  Navigation,
  Phone,
  RotateCcw,
  Search,
  Store,
} from 'lucide-react';
import type { PageId } from '../SiteHeader';
import { OUTLETS } from '../../data/waffleData';
import { SelectDropdown } from '../FormFields';

interface Page4OutletsProps {
  onNavigate: (page: PageId) => void;
  selectedOutletId?: string;
  onSelectOutlet?: (id: string) => void;
}

const FILMSTRIP_MOMENTS = [
  {
    id: 'f1',
    title: 'Wow Nutella Batch',
    caption: 'Fresh Nutella waffles pulled hot off the iron every evening',
    image: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/21.jpg',
  },
  {
    id: 'f2',
    title: 'Biscoff & Charcoal',
    caption: 'Crispy charcoal Biscoff waffles at Kirumampakkam ECR',
    image: '/assets/menu/waffle-20261219T182010Z-1-001/waffle/16.jpg',
  },
  {
    id: 'f3',
    title: 'Berry Mini Pancakes',
    caption: 'Mission Street counter blueberry compote mini pancakes',
    image: '/assets/menu/Pancakes-20261219T181908Z-1-001/Pancakes/20.jpg',
  },
  {
    id: 'f4',
    title: 'Oreo Sundae Jars',
    caption: 'Late-night loaded Oreo waffle sundae jars on ECR Kottakuppam',
    image: '/assets/menu/Sundaes-20261219T181950Z-1-001/Sundaes/7.jpg',
  },
  {
    id: 'f5',
    title: 'Biscoff Brownie',
    caption: 'Warm lotus Biscoff fudge brownies plated fresh with friends',
    image: '/assets/menu/Brownies-20261219T182109Z-1-001/Brownies/1.jpg',
  },
];

const AREA_OPTIONS = [
  { value: 'all', label: 'All Pondicherry Areas', hint: 'Show all 4 Island outlets' },
  {
    value: 'kirumampakkam',
    label: 'Kirumampakkam / MGMC (ECR)',
    hint: 'Kamala Murugalan Avenue, ECR',
  },
  {
    value: 'mission-street',
    label: 'Mission Street (Heritage Town)',
    hint: 'Central Town Dessert Bar',
  },
  {
    value: 'beach',
    label: 'Promenade Beach (White Town)',
    hint: 'Near Rock Beach & Old Port',
  },
  {
    value: 'kottakuppam',
    label: 'Kottakuppam (ECR North)',
    hint: 'East Coast Road Hangout',
  },
];

const STORE_STATS = [
  { value: '4', label: 'Pondicherry Outlets' },
  { value: '67', label: 'Fresh Creations' },
  { value: '11 AM – 11 PM', label: 'Open Daily' },
];

export const Page4Outlets: React.FC<Page4OutletsProps> = ({
  onNavigate,
  selectedOutletId: controlledId,
  onSelectOutlet,
}) => {
  const [internalId, setInternalId] = useState<string>(OUTLETS[0].id);
  const selectedOutletId = controlledId ?? internalId;
  const setSelectedOutletId = (id: string) => {
    setInternalId(id);
    onSelectOutlet?.(id);
  };

  const [areaFilter, setAreaFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showOverviewMap, setShowOverviewMap] = useState<boolean>(false);
  const [activeMoment, setActiveMoment] = useState(FILMSTRIP_MOMENTS[0]);

  const filteredOutlets = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return OUTLETS.filter((outlet) => {
      if (areaFilter !== 'all' && outlet.id !== areaFilter) return false;
      if (!q) return true;
      return (
        outlet.name.toLowerCase().includes(q) ||
        outlet.address.toLowerCase().includes(q) ||
        outlet.tag.toLowerCase().includes(q) ||
        outlet.vibeTag.toLowerCase().includes(q)
      );
    });
  }, [areaFilter, searchTerm]);

  const activeOutlet =
    OUTLETS.find((o) => o.id === selectedOutletId) ??
    filteredOutlets[0] ??
    OUTLETS[0];

  const handleSelectOutlet = (id: string) => {
    setSelectedOutletId(id);
    setShowOverviewMap(false);
  };

  const handleAreaChange = (val: string) => {
    setAreaFilter(val);
    if (val === 'all') {
      setShowOverviewMap(false);
    } else {
      setSelectedOutletId(val);
      setShowOverviewMap(false);
    }
  };

  const handleResetFilters = () => {
    setAreaFilter('all');
    setSearchTerm('');
    setShowOverviewMap(false);
  };

  const mapQuery = showOverviewMap
    ? 'Waffle Island Puducherry'
    : activeOutlet.googleQuery;
  const mapZoom = showOverviewMap ? 12 : 16;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    mapQuery
  )}&t=m&z=${mapZoom}&ie=UTF8&iwloc=B&output=embed`;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-7 pb-10 sm:px-8 lg:px-12">
      {/* Page Header */}
      <header className="text-center max-w-2xl mx-auto">
        <div className="in-fade inline-flex items-center gap-2 rounded-full border border-[#EAD6BA] bg-[#FFFDF9] px-4 py-1 text-xs font-bold text-[#1A66FF] shadow-xs">
          <MapPin className="h-3.5 w-3.5 text-[#0EA5E9]" aria-hidden="true" />
          OUR OUTLETS &bull; PUDUCHERRY
        </div>

        <h1 className="in-blur mt-3 font-[Fredoka] text-[clamp(2.1rem,4.3vw,3.2rem)] leading-[1.06] font-bold tracking-tight text-[#4E230B]">
          Visit Our{' '}
          <span className="font-script text-[#1A66FF]">Pondicherry</span> Outlets
        </h1>

        <p className="in-fade mt-2 text-sm font-semibold text-[#6B3A1F]/90 sm:text-base">
          Select any Pondicherry branch on the left to inspect its live location on Google Maps or launch instant directions.
        </p>
      </header>

      {/* Top Filter Row (Area Dropdown + Landmark Search) */}
      <div className="mt-6 rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] p-4 shadow-[0_8px_24px_rgba(78,35,11,0.05)]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
          <div className="md:col-span-4">
            <SelectDropdown
              label="City / Territory"
              value="puducherry"
              onChange={() => {}}
              options={[
                {
                  value: 'puducherry',
                  label: 'Puducherry (Pondicherry)',
                  hint: '4 active Waffle Island outlets',
                },
              ]}
              icon={<Compass className="h-4 w-4 text-[#1A66FF]" aria-hidden="true" />}
            />
          </div>

          <div className="md:col-span-4">
            <SelectDropdown
              label="Filter by Area"
              value={areaFilter}
              onChange={handleAreaChange}
              options={AREA_OPTIONS}
              placeholder="All Pondicherry Areas"
              icon={<MapPin className="h-4 w-4 text-[#1A66FF]" aria-hidden="true" />}
            />
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="outlet-search-input"
              className="mb-1.5 block text-xs font-bold tracking-wide text-[#4E230B]"
            >
              Search Street or Landmark
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#1A66FF]"
                aria-hidden="true"
              />
              <input
                id="outlet-search-input"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="e.g. ECR, Mission St, White Town..."
                className="w-full rounded-2xl border border-[#EAD6BA] bg-[#FFF8EE] py-2.5 pr-9 pl-10 text-sm font-medium text-[#4E230B] placeholder-[#9B7759] transition-all focus:border-[#1A66FF] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1A66FF]/12"
              />
              {(searchTerm || areaFilter !== 'all' || showOverviewMap) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  title="Reset store filters"
                  aria-label="Reset store filters"
                  className="absolute right-2.5 flex h-7 w-7 items-center justify-center rounded-full text-[#7C5438] hover:bg-[#EFF6FF] hover:text-[#1A66FF] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Store Locator Split View: Left Scrollable Outlet List + Right Real Interactive Google Map */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Outlet Cards */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="mb-2.5 flex items-center justify-between px-1">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#6B3A1F]">
              {filteredOutlets.length}{' '}
              {filteredOutlets.length === 1 ? 'Outlet Found' : 'Outlets Found'}
            </span>
            <span className="text-[11px] font-bold text-[#1A66FF]">
              <span className="lg:hidden">Tap a branch for map &darr;</span>
              <span className="hidden lg:inline">Click a card to locate on map &rarr;</span>
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-3 lg:max-h-[540px] lg:overflow-y-auto lg:pr-1.5">
            {filteredOutlets.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] p-8 text-center">
                <MapPin className="h-8 w-8 text-[#1A66FF]/60" aria-hidden="true" />
                <p className="mt-2 font-[Fredoka] text-lg font-bold text-[#4E230B]">
                  No matching outlets found
                </p>
                <p className="mt-1 text-xs text-[#7C5438]">
                  Try clearing your area filter or street search.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="btn-tactile mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#1A66FF] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Show All Outlets
                </button>
              </div>
            ) : (
              filteredOutlets.map((outlet) => {
                const isSelected = !showOverviewMap && outlet.id === activeOutlet.id;
                return (
                  <div
                    key={outlet.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelectOutlet(outlet.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectOutlet(outlet.id);
                      }
                    }}
                    aria-label={`${outlet.name} — Show on map`}
                    data-selected={isSelected ? 'true' : 'false'}
                    className={`group relative w-full text-left rounded-3xl border-2 bg-[#FFFDF9] p-4 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#1A66FF] ring-2 ring-[#1A66FF]/15 shadow-[0_8px_24px_rgba(26,102,255,0.14)]'
                        : 'border-[#EAD6BA]/85 hover:border-[#1A66FF]/55 shadow-xs'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isSelected
                              ? 'bg-[#1A66FF] text-white'
                              : 'bg-[#EFF6FF] text-[#1A66FF] group-hover:bg-[#1A66FF] group-hover:text-white'
                          }`}
                        >
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h2 className="font-[Fredoka] text-[17px] font-bold text-[#4E230B] leading-tight group-hover:text-[#1A66FF] transition-colors">
                            {outlet.name}
                          </h2>
                          <p className="mt-0.5 text-xs font-medium text-[#7C5438]">
                            {outlet.address}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[10px] font-bold text-[#0284C7]">
                        {outlet.vibeTag}
                      </span>
                    </div>

                    {/* Outlet Highlights */}
                    <div className="mt-2.5 flex flex-wrap gap-1.5 pl-11">
                      {outlet.highlights.map((hl) => (
                        <span
                          key={hl}
                          className="inline-flex items-center gap-1 rounded-full bg-[#FFF5E6] border border-[#EAD6BA]/70 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#6B3A1F]"
                        >
                          <Check className="h-2.5 w-2.5 text-[#1A66FF]" aria-hidden="true" />
                          {hl}
                        </span>
                      ))}
                    </div>

                    {/* Footer: Phone, Timings, Direct Google Maps Link */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F4E3CC] pt-2.5 text-xs font-semibold text-[#4E230B]">
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={`tel:${outlet.phone.replace(/\s+/g, '')}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 hover:text-[#1A66FF] transition-colors"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#1A66FF]" aria-hidden="true" />
                          {outlet.phone}
                        </a>
                        <span className="inline-flex items-center gap-1 text-[#6B3A1F]">
                          <Clock className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                          {outlet.hours}
                        </span>
                      </div>

                      <a
                        href={outlet.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Get directions to ${outlet.name}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-3 py-1 text-[11px] font-extrabold text-[#3A1907] shadow-xs hover:bg-[#1A66FF] hover:text-white transition-colors"
                      >
                        <Navigation className="h-3 w-3" aria-hidden="true" />
                        Directions
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Real Interactive Google Map */}
        <div className="lg:col-span-7 flex flex-col rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] p-3.5 shadow-[0_12px_32px_rgba(78,35,11,0.08)] sm:p-4">
          {/* Map Header Toolbar */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#EAD6BA]/80 bg-[#FFF8EE] px-4 py-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1A66FF] text-white shadow-xs">
                <Store className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1A66FF]">
                    {showOverviewMap ? 'All Pondicherry Branches' : activeOutlet.status}
                  </span>
                </div>
                <p className="truncate font-[Fredoka] text-sm font-bold text-[#4E230B] sm:text-base">
                  {showOverviewMap ? 'Waffle Island — Pondicherry Map' : activeOutlet.name}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowOverviewMap((prev) => !prev)}
                className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                  showOverviewMap
                    ? 'border-[#1A66FF] bg-[#1A66FF] text-white'
                    : 'border-[#EAD6BA] bg-white text-[#4E230B] hover:border-[#1A66FF] hover:text-[#1A66FF]'
                }`}
              >
                {showOverviewMap ? 'Focus Selected Branch' : 'Pondicherry Overview'}
              </button>

              <a
                href={activeOutlet.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-tactile inline-flex items-center gap-1.5 rounded-full bg-[#1A66FF] px-3.5 py-1.5 text-[11px] font-bold text-white"
              >
                Open Maps <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Embedded Real Google Map */}
          <div className="relative w-full h-[360px] sm:h-[440px] lg:flex-1 lg:min-h-[460px] overflow-hidden rounded-2xl border border-[#EAD6BA]/85 bg-[#EAF2FF]">
            <iframe
              key={mapEmbedUrl}
              title={`Google Map for ${showOverviewMap ? 'Waffle Island Pondicherry' : activeOutlet.name}`}
              src={mapEmbedUrl}
              className="absolute inset-0 block h-full w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Quick Branch Switcher Strip + Call Counter */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {OUTLETS.map((outlet) => {
                const isPinned = !showOverviewMap && outlet.id === activeOutlet.id;
                return (
                  <button
                    key={outlet.id}
                    type="button"
                    onClick={() => handleSelectOutlet(outlet.id)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                      isPinned
                        ? 'bg-[#1A66FF] text-white shadow-xs'
                        : 'bg-[#FFF5E6] text-[#6B3A1F] hover:bg-[#EFF6FF] hover:text-[#1A66FF]'
                    }`}
                  >
                    {outlet.name}
                  </button>
                );
              })}
            </div>

            <a
              href={`tel:${activeOutlet.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EAD6BA] bg-[#FFF8EE] px-3.5 py-1.5 text-xs font-bold text-[#4E230B] hover:border-[#1A66FF] hover:text-[#1A66FF] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#1A66FF]" aria-hidden="true" />
              Call {activeOutlet.name}
            </a>
          </div>
        </div>
      </div>

      {/* Store Locator Highlight Strip */}
      <section aria-label="Waffle Island Puducherry Highlights" className="mt-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STORE_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] px-6 py-5 text-center shadow-xs"
            >
              <span className="font-[Fredoka] text-3xl font-bold text-[#1A66FF]">
                {stat.value}
              </span>
              <span className="mt-1 text-xs font-bold uppercase tracking-wider text-[#6B3A1F]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Compact Cafe Vibes & Moments Filmstrip */}
      <section aria-labelledby="cafe-vibes-heading" className="mt-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Film className="h-4 w-4 text-[#1A66FF]" aria-hidden="true" />
            <h2 id="cafe-vibes-heading" className="font-[Fredoka] text-xl font-bold text-[#4E230B]">
              Cafe Vibes &amp; Moments
            </h2>
          </div>
          <span className="text-xs font-bold text-[#1A66FF]">Click any film frame to preview</span>
        </div>

        <div className="rounded-3xl bg-[#3A1907] p-4 text-white shadow-lg">
          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
            <div className="lg:col-span-8 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {FILMSTRIP_MOMENTS.map((moment) => {
                const isActive = activeMoment.id === moment.id;
                return (
                  <button
                    key={moment.id}
                    type="button"
                    onClick={() => setActiveMoment(moment)}
                    className={`group relative overflow-hidden rounded-xl border-2 bg-white p-1 transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#F59E0B] scale-[1.02]'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    {moment.image ? (
                      <img
                        src={moment.image}
                        alt={moment.title}
                        className="h-20 w-full rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-20 w-full items-center justify-center rounded-lg bg-[#FFF4E2] text-[#1A66FF]">
                        <Film className="h-5 w-5" aria-hidden="true" />
                      </div>
                    )}
                    <span className="mt-1 block truncate text-[10px] font-bold text-[#4E230B]">
                      {moment.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-[#FFFDF9] p-3.5 text-[#4E230B] shadow-md">
                <div className="flex items-center gap-3">
                  {activeMoment.image ? (
                    <img
                      src={activeMoment.image}
                      alt={activeMoment.title}
                      className="h-18 w-18 shrink-0 rounded-xl object-cover bg-[#FFF4E2]"
                    />
                  ) : (
                    <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1A66FF]">
                      <Film className="h-6 w-6" aria-hidden="true" />
                    </div>
                  )}
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#1A66FF]">
                      Fresh Waffles, Great Vibes
                    </span>
                    <h3 className="font-[Fredoka] text-base font-bold">{activeMoment.title}</h3>
                    <p className="mt-0.5 text-xs text-[#6B3A1F]">{activeMoment.caption}</p>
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
            See what our guests are saying in Island Community &rarr;
          </button>
        </div>
      </section>
    </div>
  );
};
