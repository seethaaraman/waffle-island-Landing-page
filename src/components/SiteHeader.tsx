import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Camera, Menu, X } from 'lucide-react';
import { WaffleLogo } from './WaffleLogo';

export type PageId = 'home' | 'menu' | 'craft' | 'outlets' | 'community';

interface SiteHeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'craft', label: 'Craft Waffle' },
  { id: 'outlets', label: 'Outlets' },
  { id: 'community', label: 'Community' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<PageId, HTMLButtonElement | null>>({
    home: null,
    menu: null,
    craft: null,
    outlets: null,
    community: null,
  });

  const updateIndicator = useCallback(() => {
    const activeBtn = linkRefs.current[currentPage];
    if (!activeBtn) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [currentPage]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator);
    document.fonts?.ready.then(updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'frosted-nav border-slate-200/90'
          : 'bg-white/95 backdrop-blur-md border-slate-200/80'
      }`}
    >
      <div className="flex w-full items-center justify-between px-4 py-2.5 sm:px-8 lg:px-10">
        {/* Left: Logo */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="cursor-pointer text-left shrink-0"
          aria-label="Waffle Island Home"
        >
          <WaffleLogo />
        </button>

        {/* Right: Clean Underline-Only Nav Links + Follow Us CTA */}
        <div className="flex items-center gap-7">
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="relative hidden md:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => {
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  ref={(el) => {
                    linkRefs.current[link.id] = el;
                  }}
                  type="button"
                  onClick={() => handleSelect(link.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-sm font-bold transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'text-[#1A66FF]'
                      : 'text-[#0B1B3B]/75 hover:text-[#1A66FF]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            {/* Gliding Active Underline Bar */}
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
                opacity: indicator.ready ? 1 : 0,
              }}
              className="pointer-events-none absolute bottom-0 left-0 h-[2.5px] rounded-full bg-[#1A66FF] transition-[transform,width,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </nav>

          <button
            type="button"
            onClick={() => handleSelect('community')}
            className="btn-tactile hidden sm:inline-flex items-center gap-2 rounded-full bg-[#1A66FF] px-5 py-2 text-sm font-bold text-white border-2 border-[#0B1B3B] shadow-[0_3px_0_#0B1B3B] cursor-pointer"
          >
            <span>Follow Us</span>
            <Camera className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1B3B] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-5 py-4 shadow-xl md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const active = currentPage === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(link.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full rounded-xl px-4 py-2.5 text-left text-base font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1A66FF] text-white'
                        : 'text-[#0B1B3B] hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => handleSelect('outlets')}
            className="mt-3 w-full rounded-xl bg-[#FFC700] py-2.5 text-sm font-extrabold text-[#0B1B3B] border-2 border-[#0B1B3B] shadow-[0_3px_0_#0B1B3B] cursor-pointer"
          >
            Find Our Puducherry Outlets
          </button>
        </nav>
      )}
    </header>
  );
};
