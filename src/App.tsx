import { useEffect, useState } from 'react';
import { FlavorModal } from './components/FlavorModal';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader, type PageId } from './components/SiteHeader';
import { Page1Home } from './components/pages/Page1Home';
import { Page2FlavorLab } from './components/pages/Page2FlavorLab';
import { Page4Outlets } from './components/pages/Page4Outlets';
import { Page5Community } from './components/pages/Page5Community';
import { PageEvents } from './components/pages/PageEvents';
import { PageFranchise } from './components/pages/PageFranchise';
import { OUTLETS, type MenuItem } from './data/waffleData';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Waffle Island — Pondicherry Waffle, Mini Pancake & Thickshake Bar',
  menu: 'Menu | Waffle Island',
  outlets: 'Our Outlets | Waffle Island',
  events: 'Events & Catering | Waffle Island',
  franchise: 'Become a Franchise Partner | Waffle Island',
  community: 'Island Community & Google Reviews | Waffle Island',
};

function readPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (
    raw === 'menu' ||
    raw === 'outlets' ||
    raw === 'events' ||
    raw === 'franchise' ||
    raw === 'community'
  ) {
    return raw;
  }
  return 'home';
}

const PAGE_BG_CLASS: Record<PageId, string> = {
  home: 'bg-page-home',
  menu: 'bg-page-menu pb-10',
  outlets: 'bg-page-outlets pb-10',
  events: 'bg-page-events',
  franchise: 'bg-page-franchise',
  community: 'bg-page-community pb-10',
};

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => readPageFromHash());
  const [inspectedFlavor, setInspectedFlavor] = useState<MenuItem | null>(null);
  const [selectedOutletId, setSelectedOutletId] = useState<string>(OUTLETS[0].id);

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

  const navigate = (page: PageId, outletId?: string) => {
    if (outletId) {
      setSelectedOutletId(outletId);
    }
    setCurrentPage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-dvh flex flex-col bg-[#FFF8EE] text-[#4E230B]">
      <SiteHeader currentPage={currentPage} onNavigate={(p) => navigate(p)} />

      <main key={currentPage} className={`page-enter flex-1 ${PAGE_BG_CLASS[currentPage]}`}>
        {currentPage === 'home' && (
          <Page1Home
            onNavigate={navigate}
            onInspectFlavor={setInspectedFlavor}
          />
        )}
        {currentPage === 'menu' && (
          <Page2FlavorLab
            onNavigate={(p) => navigate(p)}
            onInspectFlavor={setInspectedFlavor}
          />
        )}
        {currentPage === 'outlets' && (
          <Page4Outlets
            selectedOutletId={selectedOutletId}
            onSelectOutlet={setSelectedOutletId}
            onNavigate={(p) => navigate(p)}
          />
        )}
        {currentPage === 'events' && <PageEvents onNavigate={(p) => navigate(p)} />}
        {currentPage === 'franchise' && <PageFranchise onNavigate={(p) => navigate(p)} />}
        {currentPage === 'community' && <Page5Community onNavigate={(p) => navigate(p)} />}
      </main>

      <SiteFooter onNavigate={(p) => navigate(p)} />

      <FlavorModal
        item={inspectedFlavor}
        onClose={() => setInspectedFlavor(null)}
        onVisitOutlets={() => navigate('outlets')}
      />
    </div>
  );
}

export default App;
