import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChefHat,
  Clock,
  ExternalLink,
  Leaf,
  MapPin,
  Search,
  ShoppingBag,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { Reveal } from '../Reveal';
import type { PageId } from '../SiteHeader';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  OUTLETS,
  type MenuCategory,
  type MenuItem,
} from '../../data/waffleData';

interface Page2FlavorLabProps {
  onNavigate: (page: PageId) => void;
  onInspectFlavor: (item: MenuItem) => void;
}

const CATEGORY_BLURBS: Record<MenuCategory | 'All', string> = {
  All: 'All 85 freshly prepared Belgian waffles, mini pancakes, waffle sundaes, brownies, milkshakes, thickshakes, mojitos, tartor tots & waffle cakes.',
  Waffles: 'Crisp-outside, tender-inside Belgian waffles across Classic, Chocolate, Red Velvet, Fruit, Activated Charcoal & Signature batters.',
  'Mini Pancakes': 'Warm bite-sized mini pancake trays glazed to order—ideal for sharing around the table.',
  'Waffle Sundaes': 'Hot crispy waffle & brownie pieces paired with cold ice cream scoops & Belgian fudge in Waffle Island jars.',
  Brownies: 'Warm, dense dark-cocoa fudge brownies finished with Belgian chocolate, Nutella, Oreo, or Lotus Biscoff.',
  Milkshakes: 'Chilled, smooth milkshakes spun fresh with Belgian chocolate, Nutella, Lotus Biscoff, Oreo & tropical fruit.',
  Thickshakes: 'Ultra-thick spoonable Belgian chocolate, brownie, Nutella, Oreo & fruit thickshakes blended with ice cream.',
  Mojitos: 'Refreshing chilled Virgin Mojito, coastal Blue Mojito, and zesty Lemon Ice Tea coolers.',
  'Tartor Tots': 'Crispy hot savory potato tots tossed in zesty Peri Peri or smoky BBQ seasoning.',
  'Waffle Cakes': 'Full celebration-sized layered waffle cakes in Red Velvet, Kit Kat, and Death By Chocolate.',
};

const QUICK_SEARCH_CHIPS = ['Nutella', 'Biscoff', 'Oreo', 'Thickshake', 'Mojito', 'Tots'];

export const Page2FlavorLab: React.FC<Page2FlavorLabProps> = ({
  onNavigate,
  onInspectFlavor,
}) => {
  const [selectedTab, setSelectedTab] = useState<MenuCategory | 'All'>('All');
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
    <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-10">
      {/* Header Banner */}
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-[#EAD6BA] bg-[#FFFDF9] px-6 py-8 shadow-[0_14px_40px_rgba(78,35,11,0.06)] sm:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1A66FF]">
                  <UtensilsCrossed className="h-3.5 w-3.5 text-[#1A66FF]" /> Waffle Island Kitchen Menu &bull; 85 Creations
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4E0] border border-[#EAD6BA] px-3 py-1 text-[11px] font-bold text-[#4E230B]">
                  <Leaf className="h-3 w-3 text-[#1A66FF]" aria-hidden="true" />
                  100% Pure Veg
                </span>
              </div>

              <h1 className="mt-3 font-[Fredoka] text-3xl font-bold tracking-tight sm:text-5xl">
                <span className="text-[#4E230B]">Freshly Baked </span>
                <span className="font-script text-[#1A66FF]">Delights</span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm font-medium text-[#6B3A1F]/90 sm:text-base">
                {CATEGORY_BLURBS[selectedTab]}
              </p>
            </div>

            {/* Search Filter + Popular Craving Chips */}
            <div className="w-full lg:w-96 space-y-2.5">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A5A3C]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Nutella, Biscoff, Charcoal..."
                  aria-label="Search Waffle Island menu items"
                  className="w-full rounded-2xl border border-[#EAD6BA] bg-[#FFF8EE] py-2.5 pl-10 pr-9 text-sm font-semibold text-[#4E230B] placeholder:text-[#9C765A] focus:border-[#1A66FF] focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[#8A5A3C] hover:bg-[#F4E3CC] hover:text-[#4E230B]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-[#8A5A3C] mr-0.5">Popular:</span>
                {QUICK_SEARCH_CHIPS.map((chip) => {
                  const active = searchQuery.toLowerCase() === chip.toLowerCase();
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => {
                        setSelectedTab('All');
                        setSelectedSubCategory('All');
                        setSearchQuery(active ? '' : chip);
                      }}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition cursor-pointer ${
                        active
                          ? 'bg-[#1A66FF] text-white'
                          : 'bg-[#FFF5E6] text-[#6B3A1F] border border-[#EAD6BA]/80 hover:border-[#1A66FF]/50'
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Responsive Wrapping Accessible Category Tab Bar (Zero Right-Edge Clipping) */}
          <div className="mt-7 border-b border-[#EAD6BA]/80">
            <div
              role="tablist"
              aria-label="Waffle Island menu categories"
              className="flex flex-wrap items-center gap-2 pb-4"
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
                    className={`relative flex-none cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-extrabold transition sm:text-sm ${
                      active
                        ? 'bg-[#1A66FF] text-white shadow-[0_6px_16px_rgba(26,102,255,0.24)]'
                        : 'border border-[#EAD6BA] bg-[#FFF8EE] text-[#6B3A1F] hover:border-[#1A66FF]/50 hover:bg-white hover:text-[#4E230B]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {active && <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />}
                      <span>{cat.id === 'All' ? 'All Items' : cat.label}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          active ? 'bg-white/20 text-white' : 'bg-[#F4E3CC] text-[#4E230B]'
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
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#8A5A3C]">
                Batter / Style:
              </span>
              {subCategories.map((sub) => {
                const active = selectedSubCategory === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubCategory(sub)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'bg-[#4E230B] text-white shadow-sm'
                        : 'bg-[#FFF5E6] text-[#6B3A1F] border border-[#EAD6BA]/70 hover:bg-[#F4E3CC] hover:text-[#4E230B]'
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
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="inline-block rounded-full bg-[#FFFDF9] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#4E230B] shadow-xs border border-[#EAD6BA]">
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
            className="cursor-pointer rounded-full bg-[#FFFDF9] px-3.5 py-1 text-xs font-extrabold text-[#1A66FF] shadow-xs border border-[#EAD6BA] hover:bg-[#EFF6FF]"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Menu Grid (Discovery Only — No Prices) */}
      {visibleItems.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-[#D7B991] bg-[#FFFDF9] p-12 text-center">
          <p className="font-[Fredoka] text-xl font-bold text-[#4E230B]">
            No matching flavors found
          </p>
          <p className="mt-1 text-sm font-medium text-[#7C5438]">
            Try clearing your search or switching back to All Items.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedTab('All');
              setSelectedSubCategory('All');
            }}
            className="btn-tactile mt-4 cursor-pointer rounded-full bg-[#1A66FF] px-5 py-2.5 text-sm font-bold text-white shadow-sm"
          >
            Show Full 85-Item Menu
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delay={Math.min(idx * 20, 180)}>
              <article
                onClick={() => onInspectFlavor(item)}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#EAD6BA]/85 bg-[#FFFDF9] shadow-[0_8px_24px_rgba(78,35,11,0.05)] transition hover:-translate-y-1 hover:border-[#1A66FF]/50 hover:shadow-[0_18px_36px_rgba(78,35,11,0.1)]"
              >
                <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#FFF4E2] via-[#FFF8EE] to-[#EFF6FF]">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#EAD6BA] bg-white/90 text-[#1A66FF] shadow-xs">
                        <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-[Fredoka] text-xs font-bold text-[#6B3A1F]">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9C765A]">
                        Real Menu Photo Coming Soon
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#4E230B]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
                      {item.subCategory}
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-[#F59E0B] px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
                        {item.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-[Fredoka] text-lg font-bold leading-snug text-[#4E230B] group-hover:text-[#1A66FF] transition-colors">
                      {item.name}
                    </h2>
                  </div>

                  <p className="mt-1.5 line-clamp-2 text-xs font-medium leading-relaxed text-[#6B3A1F]/85">
                    {item.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.notes.slice(0, 2).map((note) => (
                      <span
                        key={note}
                        className="rounded-lg bg-[#FFF5E6] border border-[#EAD6BA]/60 px-2 py-0.5 text-[11px] font-semibold text-[#6B3A1F]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-[#F4E3CC] pt-3.5 mt-4">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8A5A3C]">
                      <Clock className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                      {item.prepTime}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-2.5 py-1 text-xs font-extrabold text-[#1A66FF] group-hover:bg-[#1A66FF] group-hover:text-white transition-colors">
                      Inspect <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      {/* Outlets & Swiggy Order CTA */}
      <Reveal delay={100}>
        <div className="mt-10 rounded-[2rem] border border-[#EAD6BA] bg-gradient-to-r from-[#4E230B] via-[#5F2C0F] to-[#1A66FF] p-7 text-white shadow-[0_18px_40px_rgba(78,35,11,0.18)] sm:px-10">
          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F59E0B] text-white shadow-md">
                <ChefHat className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-[Fredoka] text-2xl font-bold">
                  Craving these freshly baked flavours right now?
                </h3>
                <p className="text-sm font-medium text-[#FDE68A]">
                  Baked hot to order daily from 11 AM to 11 PM across our 4 Pondicherry outlets.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('community')}
                className="btn-tactile inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
              >
                Read Guest Reviews
              </button>
              <button
                type="button"
                onClick={() => onNavigate('outlets')}
                className="btn-tactile inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] px-6 py-3 text-sm font-extrabold text-white shadow-lg"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Find Outlets <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/15 pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FDE68A] mr-1">
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              Order Online:
            </span>
            {OUTLETS.map((outlet) => (
              <a
                key={outlet.id}
                href={outlet.swiggyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#1A66FF] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-xs hover:brightness-110 transition"
              >
                <span>{outlet.name.replace(' Outlet', '').replace(' / MGMC (ECR)', ' (MGMC)')}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
};
