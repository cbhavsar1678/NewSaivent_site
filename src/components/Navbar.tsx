import { useState } from 'react';
import { Menu, X, Bookmark } from 'lucide-react';
import type { ModalMode, PageRoute } from '../types';
import { BRAND_ASSETS } from '../data/portalData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  shortlistCount: number;
  onOpenModal: (mode: ModalMode, prefill?: string) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'Buy', route: '/buy' },
  { label: 'Rent', route: '/rent' },
  { label: 'Portfolio', route: '/portfolio' },
  { label: 'Buying Guide', route: '/buying-guide' },
  { label: 'Localities', route: '/locality-insights' },
  { label: 'Blogs', route: '/blogs' },
  { label: 'FAQ', route: '/faq' },
  { label: 'About', route: '/about' },
];

export function Navbar({
  currentRoute,
  onNavigate,
  shortlistCount,
  onOpenModal,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 h-20 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-[1320px] mx-auto h-full px-5 lg:px-10 flex items-center justify-between gap-6">
        {/* Brand Lockup — transparent Saiven logo directly on light alabaster header */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="flex items-center gap-3 shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-700 rounded-lg py-1"
          aria-label="Saiven Realty Home"
        >
          <img
            src={BRAND_ASSETS.logo}
            alt="Saiven Realty Logo"
            className="h-12 w-auto object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif-display text-xl sm:text-[22px] font-bold tracking-[0.14em] text-stone-900 whitespace-nowrap uppercase hidden sm:inline">
            SAIVEN <span className="text-amber-700">REALTY</span>
          </span>
        </button>

        {/* Primary Navigation Links */}
        <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`text-[11.5px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer py-1 border-b-2 ${
                  isActive
                    ? 'text-amber-800 border-amber-700'
                    : 'text-stone-700 border-transparent hover:text-amber-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          {shortlistCount > 0 && (
            <button
              type="button"
              onClick={() => onOpenModal('visit')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap"
              aria-label={`Open shortlist with ${shortlistCount} saved properties`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="tabular-nums">{shortlistCount}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
              currentRoute === '/contact'
                ? 'bg-amber-700 text-white'
                : 'bg-stone-900 text-amber-100 hover:bg-stone-800 shadow-sm'
            }`}
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="xl:hidden p-2.5 rounded-xl border border-stone-300 bg-white text-stone-800 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#FAF8F5] border-b border-stone-200 px-5 py-5 shadow-lg">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-amber-100/80 text-amber-950'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                currentRoute === '/contact'
                  ? 'bg-stone-900 text-amber-100'
                  : 'border border-stone-300 bg-white text-stone-800'
              }`}
            >
              Contact
            </button>
          </nav>

          <div className="mt-4 pt-4 border-t border-stone-200 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('requirement');
              }}
              className="flex-1 min-w-[140px] py-2.5 px-4 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-800 hover:bg-stone-100 transition-colors cursor-pointer"
            >
              Post Requirement
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('property');
              }}
              className="flex-1 min-w-[140px] py-2.5 px-4 rounded-xl bg-stone-900 text-amber-100 text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
            >
              Post Property
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
