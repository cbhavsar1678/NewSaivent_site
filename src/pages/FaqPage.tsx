import { useMemo, useState } from 'react';
import {
  Calculator,
  ChevronDown,
  MessageCircle,
  RotateCcw,
  Search,
} from 'lucide-react';
import type { FaqItem, PageRoute } from '../types';
import {
  ABOUT_FAQS,
  BUYING_GUIDE_FAQS,
  COMPANY_INFO,
  CONTACT_FAQS,
  HOME_FAQS,
  PORTFOLIO_FAQS,
  RENT_FAQS,
  buildWhatsAppUrl,
} from '../data/portalData';

interface FaqPageProps {
  onNavigate: (route: PageRoute) => void;
}

type FaqCategoryId =
  | 'all'
  | 'general'
  | 'buying'
  | 'rent'
  | 'portfolio'
  | 'office';

interface CategorizedFaq extends FaqItem {
  id: string;
  category: Exclude<FaqCategoryId, 'all'>;
  categoryLabel: string;
}

const ALL_CATEGORIZED_FAQS: CategorizedFaq[] = [
  ...HOME_FAQS.map((item, idx) => ({
    ...item,
    id: `home-${idx}`,
    category: 'general' as const,
    categoryLabel: 'General & RERA',
  })),
  ...BUYING_GUIDE_FAQS.map((item, idx) => ({
    ...item,
    id: `buying-${idx}`,
    category: 'buying' as const,
    categoryLabel: 'Buying, Stamp Duty & Legal',
  })),
  ...RENT_FAQS.map((item, idx) => ({
    ...item,
    id: `rent-${idx}`,
    category: 'rent' as const,
    categoryLabel: 'Rentals & Corporate Leasing',
  })),
  ...PORTFOLIO_FAQS.map((item, idx) => ({
    ...item,
    id: `portfolio-${idx}`,
    category: 'portfolio' as const,
    categoryLabel: 'Portfolio & Projects',
  })),
  ...ABOUT_FAQS.map((item, idx) => ({
    ...item,
    id: `about-${idx}`,
    category: 'office' as const,
    categoryLabel: 'About & Office Visits',
  })),
  ...CONTACT_FAQS.map((item, idx) => ({
    ...item,
    id: `contact-${idx}`,
    category: 'office' as const,
    categoryLabel: 'About & Office Visits',
  })),
];

const CATEGORY_TABS: { id: FaqCategoryId; label: string }[] = [
  { id: 'all', label: `All Questions (${ALL_CATEGORIZED_FAQS.length})` },
  { id: 'general', label: 'General & RERA' },
  { id: 'buying', label: 'Buying & Stamp Duty' },
  { id: 'rent', label: 'Rentals & Leasing' },
  { id: 'portfolio', label: 'Portfolio & Projects' },
  { id: 'office', label: 'About & Office' },
];

export function FaqPage({ onNavigate }: FaqPageProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'home-0': true,
    'home-1': true,
  });

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_CATEGORIZED_FAQS.filter((item) => {
      const matchCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [activeCategory, searchQuery]);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllVisible = () => {
    const next: Record<string, boolean> = {};
    filteredFaqs.forEach((f) => {
      next[f.id] = true;
    });
    setOpenIds(next);
  };

  const collapseAll = () => {
    setOpenIds({});
  };

  const handleReset = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6 pb-20">
      {/* Hero */}
      <section className="pt-14 pb-10 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-3">
          Help &amp; Advisory Knowledge Base
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-stone-900 leading-[1.12] mb-5 text-balance">
          Frequently Asked Questions on Gandhinagar &amp; GIFT City Real Estate
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Verified answers covering GujRERA project checks, Gujarat stamp duty
          and Jantri valuation, NA/TP land records, GIFT City corporate leasing,
          NRI documentation, and visiting our Kudasan advisory office.
        </p>
      </section>

      {/* Search & Category Filter Console */}
      <section
        aria-label="Filter FAQs"
        className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-7 shadow-sm mb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center mb-5">
          <div className="md:col-span-9 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search e.g. RERA, stamp duty, Jantri, 7/12, security deposit, NRI, Kudasan..."
              aria-label="Search frequently asked questions"
              className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 pl-11 pr-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
            />
          </div>
          <div className="md:col-span-3 flex items-center gap-2">
            <button
              type="button"
              onClick={expandAllVisible}
              className="flex-1 py-2.5 px-3 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="flex-1 py-2.5 px-3 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Collapse
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="FAQ categories"
          className="flex flex-wrap gap-2 pt-4 border-t border-stone-100"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-stone-900 text-amber-100'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Results Count */}
      <div className="flex items-center justify-between gap-4 mb-5 text-xs sm:text-sm text-stone-600 tabular-nums">
        <p>
          Showing <strong className="text-stone-900">{filteredFaqs.length}</strong>{' '}
          {filteredFaqs.length === 1 ? 'question' : 'questions'}
        </p>
        {(activeCategory !== 'all' || searchQuery.trim() !== '') && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-950 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        )}
      </div>

      {/* FAQ Accordion List */}
      {filteredFaqs.length > 0 ? (
        <section className="space-y-3.5 mb-16">
          {filteredFaqs.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-xs transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(item.id)}
                  className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left hover:bg-amber-50/40 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-amber-800 mb-1">
                      {item.categoryLabel}
                    </p>
                    <span className="text-[15px] sm:text-base font-semibold text-stone-900 leading-snug block">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-800 shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-stone-600 leading-relaxed border-t border-stone-100">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      ) : (
        <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center shadow-xs mb-16">
          <h2 className="font-serif-display text-2xl font-semibold text-stone-900">
            No FAQs match &ldquo;{searchQuery}&rdquo;
          </h2>
          <p className="mt-2 text-sm text-stone-600 max-w-md mx-auto">
            Reset your search or message our Kudasan advisory desk directly on
            WhatsApp for a specific question.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 rounded-xl bg-stone-900 text-amber-100 text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer"
            >
              Show All Questions
            </button>
            <a
              href={buildWhatsAppUrl(
                `Hello Saiven Realty, I have a question regarding: ${searchQuery}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold uppercase tracking-[0.1em]"
            >
              <MessageCircle className="w-4 h-4" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* Still Have Questions CTA */}
      <section className="rounded-2xl bg-stone-900 text-stone-100 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-400">
            Direct Advisory Support
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-white mt-2">
            Need Clarity on a Specific Property, RERA Filing, or Lease?
          </h2>
          <p className="mt-3 text-sm text-stone-300 leading-relaxed max-w-2xl">
            Visit our corporate desk at {COMPANY_INFO.address} (
            {COMPANY_INFO.hours}) or connect directly with our team for
            requirement-based guidance. Always consult an independent property
            advocate and chartered accountant for formal legal or tax advice.
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="w-full py-3 px-5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer"
          >
            Contact Saiven Realty
          </button>
          <a
            href={buildWhatsAppUrl(
              'Hello Saiven Realty, I was reading your FAQ page and have a question about a property in Gandhinagar / GIFT City.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold tracking-[0.1em] uppercase transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Support
          </a>
          <button
            type="button"
            onClick={() => onNavigate('/buying-guide')}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl border border-stone-600 hover:bg-stone-800 text-stone-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5 text-amber-400" />
            Mortgage &amp; Stamp Duty Calculator
          </button>
        </div>
      </section>
    </div>
  );
}
