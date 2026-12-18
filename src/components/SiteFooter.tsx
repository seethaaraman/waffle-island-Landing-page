import React from 'react';
import { Camera, Clock, MapPin, Phone } from 'lucide-react';
import { WaffleLogo } from './WaffleLogo';
import type { PageId } from './SiteHeader';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

const EXPLORE_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'craft', label: 'Craft Waffle' },
  { id: 'outlets', label: 'Outlets' },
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
    <footer className="w-full bg-[#0B1B3B] text-white">
      <div className="mx-auto w-full max-w-[1480px] px-5 pt-12 pb-8 sm:px-8 lg:px-12">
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

            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              Puducherry&apos;s freshly baked Belgian waffles, crispy mini pancakes, warm brownies, and velvety thickshakes—crafted hot to order daily.
            </p>

            <a
              href="https://instagram.com/waffleislandpdy"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1A66FF] px-4 py-2 text-xs font-bold text-white hover:brightness-110 transition"
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              @waffleislandpdy
            </a>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FFC700]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-slate-300">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#FFC700] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Puducherry Outlets */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FFC700]">
              Our Outlets
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {OUTLET_NAMES.map((spot) => (
                <li key={spot}>
                  <button
                    type="button"
                    onClick={() => onNavigate('outlets')}
                    className="inline-flex items-center gap-2 text-left hover:text-[#FFC700] transition-colors cursor-pointer"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FFC700]/80" aria-hidden="true" />
                    <span>{spot}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Hours & Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FFC700]">
              Hours &amp; Contact
            </h2>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#FFC700]" aria-hidden="true" />
                <span>Open Daily: 11:00 AM – 11:00 PM</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FFC700]" aria-hidden="true" />
                <a
                  href="tel:+919600831634"
                  className="font-semibold text-white hover:text-[#FFC700] transition-colors"
                >
                  +91 96008 31634
                </a>
              </p>
              <p className="pt-1 text-xs leading-relaxed text-slate-400">
                100% Fresh In-Cafe Discovery — baked live at our Puducherry counters.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400">
          <span>© 2026 Waffle Island Puducherry. All rights reserved.</span>
          <span className="font-mono text-[11px] tracking-wider text-slate-400">
            BAKED FRESH DAILY • PUDUCHERRY
          </span>
        </div>
      </div>
    </footer>
  );
};
