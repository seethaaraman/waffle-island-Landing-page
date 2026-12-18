import { useEffect, useState } from 'react';
import { FlavorModal } from './components/FlavorModal';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader, type PageId } from './components/SiteHeader';
import { Page1Home } from './components/pages/Page1Home';
import { Page2FlavorLab } from './components/pages/Page2FlavorLab';
import { Page3CraftWaffle } from './components/pages/Page3CraftWaffle';
import { Page4Outlets } from './components/pages/Page4Outlets';
import { Page5Community } from './components/pages/Page5Community';
import type { MenuItem } from './data/waffleData';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Waffle Island — Puducherry Waffle, Mini Pancake & Thickshake Bar',
  menu: 'Menu | Waffle Island',
  craft: 'Craft Your Waffle Experience | Waffle Island',
  outlets: 'Our Outlets | Waffle Island',
  community: 'Island Community & Google Reviews | Waffle Island',
};

function readPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'menu' || raw === 'craft' || raw === 'outlets' || raw === 'community') {
    return raw;
  }
  return 'home';
}

const PAGE_BG_CLASS: Record<PageId, string> = {
  home: 'bg-page-home',
  menu: 'bg-page-menu pb-10',
  craft: 'bg-page-craft pb-10',
  outlets: 'bg-page-outlets pb-10',
  community: 'bg-page-community pb-10',
};

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => readPageFromHash());
  const [inspectedFlavor, setInspectedFlavor] = useState<MenuItem | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-dvh flex flex-col bg-[#FCFCFC] text-[#0B1B3B]">
      {/* Subtle Film Grain Overlay */}
      <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0 z-50" />

      <SiteHeader currentPage={currentPage} onNavigate={navigate} />

      <main key={currentPage} className={`page-enter flex-1 ${PAGE_BG_CLASS[currentPage]}`}>
        {currentPage === 'home' && (
          <Page1Home
            onNavigate={navigate}
            onInspectFlavor={setInspectedFlavor}
          />
        )}
        {currentPage === 'menu' && (
          <Page2FlavorLab
            onNavigate={navigate}
            onInspectFlavor={setInspectedFlavor}
          />
        )}
        {currentPage === 'craft' && <Page3CraftWaffle onNavigate={navigate} />}
        {currentPage === 'outlets' && <Page4Outlets onNavigate={navigate} />}
        {currentPage === 'community' && <Page5Community onNavigate={navigate} />}
      </main>

      <SiteFooter onNavigate={navigate} />

      <FlavorModal
        item={inspectedFlavor}
        onClose={() => setInspectedFlavor(null)}
        onVisitOutlets={() => navigate('outlets')}
      />
    </div>
  );
}

export default App;
