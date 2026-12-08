import { MessageCircle } from 'lucide-react';
import type { ModalMode, PageRoute } from '../types';
import {
  BRAND_ASSETS,
  COMPANY_INFO,
  MICRO_MARKETS,
  buildWhatsAppUrl,
} from '../data/portalData';

interface FooterProps {
  onNavigate: (route: PageRoute, localityFilter?: string) => void;
  onOpenModal: (mode: ModalMode, prefill?: string) => void;
}

export function Footer({ onNavigate, onOpenModal }: FooterProps) {
  return (
    <footer className="bg-[#F2EFE9] border-t border-stone-200 pt-16 pb-8 text-[13px] text-stone-700">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          {/* Brand & NAP */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={BRAND_ASSETS.logo}
                alt="Saiven Realty"
                className="h-11 w-auto object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <span className="font-serif-display text-lg font-bold tracking-[0.14em] text-stone-900 uppercase">
                SAIVEN <span className="text-amber-700">REALTY</span>
              </span>
            </div>
            <p className="text-stone-600 leading-relaxed mb-4">
              Premier boutique real estate consultancy and luxury property advisory firm headquartered in Kudasan, Gandhinagar. Est. {COMPANY_INFO.founded}.
            </p>
            <p className="text-stone-600 text-xs leading-relaxed">
              <strong className="text-stone-900">Corporate Office:</strong>{' '}
              {COMPANY_INFO.address}
            </p>
          </div>

          {/* Core Portfolios */}
          <div>
            <h5 className="text-[11px] font-bold tracking-[0.16em] uppercase text-amber-800 mb-4">
              Core Portfolios
            </h5>
            <ul className="space-y-2.5 text-stone-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/buy')}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  Buy Luxury Properties
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/rent')}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  GIFT City Corporate Rentals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/portfolio')}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  Portfolio &amp; Landmark Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/buying-guide')}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  Buying Guide &amp; Mortgage Calculator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/blogs')}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  Blogs &amp; Real Estate Guides
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/faq')}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  Frequently Asked Questions (FAQ)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('requirement')}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  Post Property Requirement
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('property')}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  List / Sell a Property
                </button>
              </li>
            </ul>
          </div>

          {/* Key Locations */}
          <div>
            <h5 className="text-[11px] font-bold tracking-[0.16em] uppercase text-amber-800 mb-4">
              Key Micro-Markets (11)
            </h5>
            <div className="flex flex-wrap gap-x-3 gap-y-2 text-stone-600">
              {MICRO_MARKETS.map((loc) => (
                <button
                  key={loc.name}
                  type="button"
                  onClick={() => onNavigate('/buy', loc.name)}
                  className="hover:text-amber-800 transition-colors cursor-pointer text-left"
                >
                  {loc.name}
                </button>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-stone-300/70">
              <button
                type="button"
                onClick={() => onNavigate('/locality-insights')}
                className="text-xs font-semibold text-amber-800 hover:text-amber-950 transition-colors cursor-pointer"
              >
                Explore All 11 Localities →
              </button>
            </div>
          </div>

          {/* Contact Advisory */}
          <div>
            <h5 className="text-[11px] font-bold tracking-[0.16em] uppercase text-amber-800 mb-4">
              Contact Advisory
            </h5>
            <div className="space-y-2.5 text-stone-600">
              <p>
                <strong className="text-stone-900">Phone:</strong>{' '}
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-amber-800 transition-colors tabular-nums font-medium"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <strong className="text-stone-900">Email:</strong>{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-amber-800 transition-colors font-medium"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p>
                <strong className="text-stone-900">Hours:</strong>{' '}
                {COMPANY_INFO.hours}
              </p>
              <p className="text-xs text-stone-500 pt-1">
                Sunday: {COMPANY_INFO.sundayHours}
              </p>
              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Saiven Realty, I would like assistance with properties in Gandhinagar / GIFT City.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Support
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-stone-300/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>
            &copy; 2026 Saiven Realty. All Rights Reserved. Kudasan, Gandhinagar, Gujarat 382419, India.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('/blogs')}
              className="hover:text-amber-800 transition-colors cursor-pointer"
            >
              Blogs
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/faq')}
              className="hover:text-amber-800 transition-colors cursor-pointer"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="hover:text-amber-800 transition-colors cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="hover:text-amber-800 transition-colors cursor-pointer"
            >
              Contact Desk
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
