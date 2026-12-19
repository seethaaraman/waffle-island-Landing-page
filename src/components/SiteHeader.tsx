import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { WaffleLogo } from './WaffleLogo';

export type PageId = 'home' | 'menu' | 'outlets' | 'events' | 'franchise' | 'community';

interface SiteHeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'outlets', label: 'Outlets' },
  { id: 'events', label: 'Events' },
  { id: 'franchise', label: 'Franchise' },
  { id: 'community', label: 'Community' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'frosted-nav border-b border-[#EAD6BA]/80'
          : currentPage === 'home'
            ? 'bg-[#DDF4FF]/80 backdrop-blur-md border-b border-white/40'
            : 'bg-[#FFF8EE]/90 backdrop-blur-md border-b border-[#EAD6BA]/70'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-2.5 sm:px-8 lg:px-10">
        {/* Left: Tropical Waffle Island Logo */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="cursor-pointer text-left shrink-0"
          aria-label="Waffle Island Home"
        >
          <WaffleLogo />
        </button>

        {/* Center: Clean Pill Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full bg-white/65 px-2 py-1 border border-[#EAD6BA]/70 shadow-xs"
        >
          {NAV_LINKS.map((link) => {
            const active = currentPage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSelect(link.id)}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-3 xl:px-4 py-1.5 text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#1A66FF] text-white shadow-sm'
                    : 'text-[#4E230B]/85 hover:bg-[#FFF3E0] hover:text-[#4E230B]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Warm Amber Pill CTA + Mobile/Tablet Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => handleSelect('outlets')}
            className="btn-tactile hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] px-4 lg:px-5 py-2 text-xs sm:text-sm font-extrabold text-white whitespace-nowrap shadow-[0_6px_16px_rgba(245,158,11,0.34)] cursor-pointer"
          >
            <span>Visit Outlets</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAD6BA] bg-white text-[#4E230B] shadow-xs lg:hidden cursor-pointer"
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
          className="border-t border-[#EAD6BA] bg-[#FFFDF9] px-5 py-4 shadow-xl lg:hidden"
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
                        : 'text-[#4E230B] hover:bg-[#FFF5E6]'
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
            className="mt-3 w-full rounded-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] py-2.5 text-sm font-extrabold text-white shadow-md cursor-pointer"
          >
            Find Our Puducherry Outlets
          </button>
        </nav>
      )}
    </header>
  );
};
