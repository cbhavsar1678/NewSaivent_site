/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type {
  ModalMode,
  PageRoute,
  PropertyDossier,
  ShortlistItem,
} from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { CompareModal } from './components/CompareModal';
import { HomePage } from './pages/HomePage';
import { BuyPage } from './pages/BuyPage';
import { RentPage } from './pages/RentPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { BuyingGuidePage } from './pages/BuyingGuidePage';
import { LocalitiesPage } from './pages/LocalitiesPage';
import { BlogsPage } from './pages/BlogsPage';
import { FaqPage } from './pages/FaqPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { ScrollToTopButton } from './components/ScrollToTopButton';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/buy',
  '/rent',
  '/portfolio',
  '/buying-guide',
  '/locality-insights',
  '/blogs',
  '/faq',
  '/about',
  '/contact',
];

function parseHashLocation(): { route: PageRoute; blogSlug: string | null } {
  const raw = window.location.hash.replace(/^#/, '');
  if (raw.startsWith('/blogs/')) {
    const slug = raw.slice('/blogs/'.length).trim();
    return { route: '/blogs', blogSlug: slug || null };
  }
  if (VALID_ROUTES.includes(raw as PageRoute)) {
    return { route: raw as PageRoute, blogSlug: null };
  }
  const pathRoute = window.location.pathname as PageRoute;
  if (VALID_ROUTES.includes(pathRoute)) {
    return { route: pathRoute, blogSlug: null };
  }
  return { route: '/', blogSlug: null };
}

export default function App() {
  const initialLoc = parseHashLocation();
  const [route, setRoute] = useState<PageRoute>(initialLoc.route);
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(
    initialLoc.blogSlug
  );
  const [localityFilter, setLocalityFilter] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [shortlist, setShortlist] = useState<ShortlistItem[]>(() => {
    try {
      const saved = window.localStorage.getItem('saiven_shortlist_v1');
      return saved ? (JSON.parse(saved) as ShortlistItem[]) : [];
    } catch {
      return [];
    }
  });

  const [compareList, setCompareList] = useState<PropertyDossier[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [activeDossier, setActiveDossier] = useState<PropertyDossier | null>(
    null
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('visit');
  const [modalPrefill, setModalPrefill] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'saiven_shortlist_v1',
        JSON.stringify(shortlist)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [shortlist]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashLocation();
      setRoute(parsed.route);
      setActiveBlogSlug(parsed.blogSlug);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (
    nextRoute: PageRoute,
    locality?: string,
    type?: string,
    query?: string
  ) => {
    setRoute(nextRoute);
    setActiveBlogSlug(null);
    setLocalityFilter(locality || '');
    setTypeFilter(type || '');
    setSearchQuery(query || '');
    window.location.hash = nextRoute === '/' ? '' : nextRoute;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBlog = (slug: string | null) => {
    setRoute('/blogs');
    setActiveBlogSlug(slug);
    window.location.hash = slug ? `/blogs/${slug}` : '/blogs';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleShortlist = (item: ShortlistItem) => {
    setShortlist((prev) => {
      const exists = prev.some((s) => s.id === item.id);
      return exists ? prev.filter((s) => s.id !== item.id) : [...prev, item];
    });
  };

  const handleRemoveShortlist = (id: string) => {
    setShortlist((prev) => prev.filter((s) => s.id !== id));
  };

  const handleToggleCompare = (dossier: PropertyDossier) => {
    setCompareList((prev) => {
      const exists = prev.some((c) => c.id === dossier.id);
      if (exists) {
        return prev.filter((c) => c.id !== dossier.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), dossier];
      }
      return [...prev, dossier];
    });
  };

  const handleRemoveCompare = (id: string) => {
    setCompareList((prev) => {
      const next = prev.filter((c) => c.id !== id);
      if (next.length === 0) setCompareOpen(false);
      return next;
    });
  };

  const handleOpenModal = (mode: ModalMode, prefill = '') => {
    setModalMode(mode);
    setModalPrefill(prefill);
    setModalOpen(true);
  };

  const compareIds = compareList.map((c) => c.id);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900">
      <Navbar
        currentRoute={route}
        onNavigate={(next) => handleNavigate(next)}
        shortlistCount={shortlist.length}
        onOpenModal={handleOpenModal}
      />

      <main className={`flex-1 ${compareList.length > 0 ? 'pb-16' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={route + (activeBlogSlug || '')}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
          >
            {route === '/' && (
              <HomePage
                onNavigate={handleNavigate}
                onOpenModal={handleOpenModal}
                onOpenBlog={(slug) => handleSelectBlog(slug)}
              />
            )}
            {route === '/buy' && (
              <BuyPage
                initialLocality={localityFilter || 'All'}
                initialType={typeFilter || 'All'}
                initialQuery={searchQuery}
                shortlist={shortlist}
                compareIds={compareIds}
                onToggleShortlist={handleToggleShortlist}
                onToggleCompare={handleToggleCompare}
                onOpenDossier={setActiveDossier}
                onOpenModal={handleOpenModal}
                onNavigate={(next) => handleNavigate(next)}
              />
            )}
            {route === '/rent' && (
              <RentPage
                initialLocality={localityFilter}
                shortlist={shortlist}
                compareIds={compareIds}
                onToggleShortlist={handleToggleShortlist}
                onToggleCompare={handleToggleCompare}
                onOpenDossier={setActiveDossier}
                onOpenModal={handleOpenModal}
              />
            )}
            {route === '/portfolio' && (
              <PortfolioPage
                initialCategory={typeFilter}
                shortlist={shortlist}
                compareIds={compareIds}
                onToggleShortlist={handleToggleShortlist}
                onToggleCompare={handleToggleCompare}
                onOpenDossier={setActiveDossier}
                onOpenModal={handleOpenModal}
              />
            )}
            {route === '/buying-guide' && (
              <BuyingGuidePage
                onNavigate={(next) => handleNavigate(next)}
                onOpenModal={handleOpenModal}
              />
            )}
            {route === '/locality-insights' && (
              <LocalitiesPage onNavigate={handleNavigate} />
            )}
            {route === '/blogs' && (
              <BlogsPage
                activeSlug={activeBlogSlug}
                onSelectBlog={handleSelectBlog}
                onNavigate={(next) => handleNavigate(next)}
                onOpenModal={handleOpenModal}
              />
            )}
            {route === '/faq' && (
              <FaqPage onNavigate={(next) => handleNavigate(next)} />
            )}
            {route === '/about' && <AboutPage />}
            {route === '/contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <ScrollToTopButton />

      <Footer onNavigate={handleNavigate} onOpenModal={handleOpenModal} />

      <PropertyDetailModal
        dossier={activeDossier}
        isSaved={
          activeDossier
            ? shortlist.some((s) => s.id === activeDossier.id)
            : false
        }
        isComparing={
          activeDossier ? compareIds.includes(activeDossier.id) : false
        }
        onClose={() => setActiveDossier(null)}
        onToggleShortlist={handleToggleShortlist}
        onToggleCompare={handleToggleCompare}
        onOpenModal={handleOpenModal}
        onNavigate={(next) => handleNavigate(next)}
      />

      <CompareModal
        items={compareList}
        isOpen={compareOpen}
        onOpen={() => setCompareOpen(true)}
        onClose={() => setCompareOpen(false)}
        onRemove={handleRemoveCompare}
        onClear={() => {
          setCompareList([]);
          setCompareOpen(false);
        }}
        onOpenModal={handleOpenModal}
      />

      <InquiryModal
        isOpen={modalOpen}
        mode={modalMode}
        prefillSubject={modalPrefill}
        shortlist={shortlist}
        onClose={() => setModalOpen(false)}
        onModeChange={setModalMode}
        onRemoveShortlist={handleRemoveShortlist}
        onClearShortlist={() => setShortlist([])}
      />

      <WhatsAppWidget hasCompareBar={compareList.length > 0 && !compareOpen} />
    </div>
  );
}
