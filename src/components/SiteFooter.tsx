import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { WaffleLogo } from './WaffleLogo';
import type { PageId } from './SiteHeader';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

const EXPLORE_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'outlets', label: 'Outlets' },
  { id: 'events', label: 'Events & Catering' },
  { id: 'franchise', label: 'Franchise' },
  { id: 'community', label: 'Community' },
];

const OUTLET_NAMES = [
  'Kirumampakkam (ECR)',
  'Mission Street, Heritage Town',
  'Kottakuppam (ECR North)',
  'Beach Promenade',
];

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#3A1907] text-[#FFF8EE]">
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-11 pb-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Social */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer text-left"
              aria-label="Waffle Island Home"
            >
              <WaffleLogo size="lg" inverted />
            </button>

            <p className="max-w-sm text-sm leading-relaxed text-[#EAD6BA]">
              Pondicherry&apos;s coastal waffle café — freshly baked Belgian waffles, crispy mini pancakes, loaded waffle sundaes, and warm fudge brownies crafted hot to order daily.
            </p>

            <a
              href="https://instagram.com/waffleislandpdy"
              target="_blank"
              rel="noreferrer"
              className="btn-tactile inline-flex items-center gap-2 rounded-full bg-[#1A66FF] px-4 py-2 text-xs font-bold text-white shadow-sm"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              @waffleislandpdy
            </a>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FBBF24]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#EAD6BA]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#FBBF24] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Puducherry Outlets */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FBBF24]">
              Our Outlets
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EAD6BA]">
              {OUTLET_NAMES.map((spot) => (
                <li key={spot}>
                  <button
                    type="button"
                    onClick={() => onNavigate('outlets')}
                    className="inline-flex items-center gap-2 text-left hover:text-[#FBBF24] transition-colors cursor-pointer"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <span>{spot}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Hours & Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FBBF24]">
              Hours &amp; Contact
            </h2>
            <div className="mt-4 space-y-3 text-sm text-[#EAD6BA]">
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                <span>Open Daily: 11:00 AM – 11:00 PM</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <a
                  href="tel:+919600831634"
                  className="font-semibold text-white hover:text-[#FBBF24] transition-colors"
                >
                  +91 96008 31634
                </a>
              </p>
              <p className="pt-1 text-xs leading-relaxed text-[#C9A885]">
                100% Fresh In-Cafe Discovery — baked live at our Pondicherry counters.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#C9A885]">
          <span>© 2026 Waffle Island Puducherry. All rights reserved.</span>
          <span className="font-mono text-[11px] tracking-wider text-[#C9A885]">
            BAKED FRESH DAILY • PONDICHERRY
          </span>
        </div>
      </div>
    </footer>
  );
};
