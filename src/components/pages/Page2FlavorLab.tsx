import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, ChefHat, Search, Sparkles, X } from 'lucide-react';
import { Reveal } from '../Reveal';
import type { PageId } from '../SiteHeader';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../../data/waffleData';

interface Page2FlavorLabProps {
  onNavigate: (page: PageId) => void;
  onInspectFlavor: (item: MenuItem) => void;
}

export const Page2FlavorLab: React.FC<Page2FlavorLabProps> = ({
  onNavigate,
  onInspectFlavor,
}) => {
  const [selectedTab, setSelectedTab] = useState<MenuCategory | 'All'>('Waffles');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleSelectTab = (tabId: MenuCategory | 'All') => {
    setSelectedTab(tabId);
    setSelectedSubCategory('All');
    tabRefs.current[tabId]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest',
    });
  };

  const categoryItems = useMemo(() => {
    if (selectedTab === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === selectedTab);
  }, [selectedTab]);

  const subCategories = useMemo(() => {
    const unique = Array.from(new Set(categoryItems.map((item) => item.subCategory)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [categoryItems]);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categoryItems.filter((item) => {
      if (selectedSubCategory !== 'All' && item.subCategory !== selectedSubCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.notes.some((note) => note.toLowerCase().includes(q))
      );
    });
  }, [categoryItems, selectedSubCategory, searchQuery]);

  const getCountForTab = (tabId: MenuCategory | 'All') => {
    if (tabId === 'All') return MENU_ITEMS.length;
    return MENU_ITEMS.filter((item) => item.category === tabId).length;
  };

  return (
    <div className="mx-auto w-full max-w-[1480px] px-4 py-7 sm:px-6 lg:px-10">
      {/* Header Banner */}
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white px-6 py-8 shadow-[0_14px_40px_rgba(11,27,59,0.06)] sm:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A66FF]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1A66FF]">
                <Sparkles className="h-3.5 w-3.5" /> Waffle Island Kitchen Menu • 85 Counter Creations
              </span>
              <h1 className="mt-3 font-[Fredoka] text-3xl font-bold tracking-tight sm:text-5xl">
                <span className="text-[#0B1B3B]">FRESHLY BAKED </span>
                <span className="text-[#1A66FF]">FLAVORS</span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm font-medium text-slate-600 sm:text-base">
                Browse every Classic, Chocolate, Red Velvet, Fruit, Charcoal &amp; Signature Waffle, Mini Pancake, Sundae, Brownie,
                Thickshake, Cooler, Savory Tot, and Waffle Cake made fresh at our Puducherry
                counters. Click any item to explore ingredients and serving notes.
              </p>
            </div>

            {/* Search Filter */}
            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Nutella, Biscoff, Charcoal..."
                aria-label="Search Waffle Island menu items"
                className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm font-semibold text-[#0B1B3B] placeholder:text-slate-400 focus:border-[#1A66FF] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-[#0B1B3B]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Single-row Horizontally Scrollable Accessible Tab Bar */}
          <div className="mt-7 border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Waffle Island menu categories"
              className="tabs-scroll flex flex-nowrap items-center gap-2 overflow-x-auto pb-3"
            >
              {MENU_CATEGORIES.map((cat) => {
                const active = selectedTab === cat.id;
                const count = getCountForTab(cat.id);
                return (
                  <button
                    key={cat.id}
                    ref={(el) => {
                      tabRefs.current[cat.id] = el;
                    }}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => handleSelectTab(cat.id)}
                    className={`relative flex-none cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                      active
                        ? 'border-2 border-[#0B1B3B] bg-[#FFC700] text-[#0B1B3B] shadow-[0_3px_0_#0B1B3B]'
                        : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-[#0B1B3B]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {active && <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />}
                      <span>{cat.id === 'All' ? 'All Items' : cat.label}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          active ? 'bg-[#0B1B3B] text-[#FFC700]' : 'bg-slate-200/80 text-slate-600'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub-category / Batter Base Filter */}
          {subCategories.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Batter / Style:
              </span>
              {subCategories.map((sub) => {
                const active = selectedSubCategory === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubCategory(sub)}
                    className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'bg-[#0B1B3B] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#0B1B3B]'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </Reveal>

      {/* Results Count */}
      <div className="mt-5 flex items-center justify-between px-1">
        <p className="inline-block rounded-full bg-white/90 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0B1B3B] shadow-xs border border-[#0B1B3B]/10">
          Showing {visibleItems.length} {visibleItems.length === 1 ? 'creation' : 'creations'}
          {selectedTab !== 'All' ? ` in ${selectedTab}` : ''}
          {selectedSubCategory !== 'All' ? ` • ${selectedSubCategory}` : ''}
        </p>
        {(searchQuery || selectedSubCategory !== 'All') && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedSubCategory('All');
            }}
            className="cursor-pointer rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#1A66FF] shadow-xs border border-[#0B1B3B]/15 hover:bg-blue-50"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Menu Grid (Discovery Only — No Prices) */}
      {visibleItems.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="font-[Fredoka] text-xl font-bold text-[#0B1B3B]">
            No matching flavors found
          </p>
          <p className="mt-1 text-sm font-medium text-slate-500">
            Try clearing your search or switching back to All Items.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedTab('All');
              setSelectedSubCategory('All');
            }}
            className="btn-tactile mt-4 cursor-pointer rounded-full border-2 border-[#0B1B3B] bg-[#FFC700] px-5 py-2 text-sm font-bold text-[#0B1B3B] shadow-[0_3px_0_#0B1B3B]"
          >
            Show Full 85-Item Menu
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delay={Math.min(idx * 25, 220)}>
              <article
                onClick={() => onInspectFlavor(item)}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_8px_24px_rgba(11,27,59,0.04)] transition hover:-translate-y-1 hover:border-[#1A66FF]/40 hover:shadow-[0_18px_36px_rgba(11,27,59,0.09)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0B1B3B]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
                      {item.subCategory}
                    </span>
                    {item.badge && (
                      <span className="rounded-full border border-[#0B1B3B] bg-[#FFC700] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B1B3B]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-[Fredoka] text-lg font-bold leading-snug text-[#0B1B3B] group-hover:text-[#1A66FF] transition-colors">
                      {item.name}
                    </h2>
                  </div>

                  <p className="mt-1.5 line-clamp-2 text-xs font-medium leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.notes.slice(0, 2).map((note) => (
                      <span
                        key={note}
                        className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3.5 mt-4">
                    <span className="text-[11px] font-bold text-slate-500">
                      {item.servingStyle}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1A66FF]">
                      Inspect <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      {/* Craft Customizer CTA */}
      <Reveal delay={100}>
        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl border border-slate-200 bg-gradient-to-r from-[#0B1B3B] to-[#1A66FF] p-7 text-white shadow-[0_18px_40px_rgba(26,102,255,0.2)] sm:flex-row sm:px-10">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#0B1B3B] bg-[#FFC700] text-[#0B1B3B] shadow-[0_3px_0_#0B1B3B]">
              <ChefHat className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-[Fredoka] text-2xl font-bold">
                Want to mix your own batter &amp; add-ons?
              </h3>
              <p className="text-sm font-medium text-blue-100">
                Try Classic, Chocolate, Red Velvet, or Activated Charcoal in Craft Your Waffle.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('craft')}
            className="btn-tactile inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border-2 border-[#0B1B3B] bg-[#FFC700] px-6 py-3 text-sm font-extrabold text-[#0B1B3B] shadow-[0_4px_0_#0B1B3B]"
          >
            Open Waffle Studio <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </Reveal>
    </div>
  );
};
