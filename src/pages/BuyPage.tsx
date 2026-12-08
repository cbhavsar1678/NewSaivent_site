import { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  GitCompareArrows,
  MessageCircle,
  RotateCcw,
  Search,
} from 'lucide-react';
import type {
  BuyProperty,
  ModalMode,
  PageRoute,
  PropertyDossier,
  ShortlistItem,
} from '../types';
import {
  BUY_PROPERTIES,
  MICRO_MARKETS,
  buildWhatsAppUrl,
  buyPropertyToDossier,
} from '../data/portalData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { GujaratCalculator } from '../components/GujaratCalculator';

interface BuyPageProps {
  initialLocality?: string;
  initialType?: string;
  initialQuery?: string;
  shortlist: ShortlistItem[];
  compareIds: string[];
  onToggleShortlist: (item: ShortlistItem) => void;
  onToggleCompare: (dossier: PropertyDossier) => void;
  onOpenDossier: (dossier: PropertyDossier) => void;
  onOpenModal: (mode: ModalMode, prefill?: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const PROPERTY_TYPES: ('All' | BuyProperty['type'])[] = [
  'All',
  '3 & 4 BHK Flats',
  'Villas & Penthouses',
  'Residential Plots',
  'GIFT City & Corridor',
];

export function BuyPage({
  initialLocality = 'All',
  initialType = 'All',
  initialQuery = '',
  shortlist,
  compareIds,
  onToggleShortlist,
  onToggleCompare,
  onOpenDossier,
  onOpenModal,
  onNavigate,
}: BuyPageProps) {
  const [activeType, setActiveType] = useState<'All' | BuyProperty['type']>(
    (PROPERTY_TYPES.includes(initialType as BuyProperty['type'])
      ? initialType
      : 'All') as 'All' | BuyProperty['type']
  );
  const [activeMarket, setActiveMarket] = useState<string>(
    initialLocality || 'All'
  );
  const [query, setQuery] = useState<string>(initialQuery);

  useEffect(() => {
    if (initialLocality) setActiveMarket(initialLocality);
  }, [initialLocality]);

  useEffect(() => {
    if (
      initialType &&
      PROPERTY_TYPES.includes(initialType as 'All' | BuyProperty['type'])
    ) {
      setActiveType(initialType as 'All' | BuyProperty['type']);
    }
  }, [initialType]);

  useEffect(() => {
    if (initialQuery !== undefined) setQuery(initialQuery);
  }, [initialQuery]);

  const q = query.trim().toLowerCase();
  const filteredProperties = BUY_PROPERTIES.filter((item) => {
    const matchType = activeType === 'All' || item.type === activeType;
    const matchMarket = activeMarket === 'All' || item.market === activeMarket;
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.market.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.areaNote.toLowerCase().includes(q);
    return matchType && matchMarket && matchQuery;
  });

  const handleReset = () => {
    setActiveType('All');
    setActiveMarket('All');
    setQuery('');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6">
      {/* Hero (Verbatim from saiven_realty_buy_page.html) */}
      <section className="pt-14 pb-10 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-3">
          Gandhinagar · GIFT City · Ahmedabad Corridor
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-stone-900 leading-[1.12] mb-5">
          Buy Homes, Villas &amp; Plots in Gandhinagar &amp; GIFT City
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Compare residential flats (3 and 4 BHK), villas and penthouses,
          residential plots, and GIFT City or corridor options with Saiven
          Realty. Use the filters below to explore sample purchase profiles and
          shortlist options for a visit.
        </p>
      </section>

      {/* Interactive Filter Console */}
      <section
        aria-label="Buy Property Filters"
        className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-7 shadow-sm mb-12"
      >
        <div className="mb-5">
          <span className="block text-xs font-bold tracking-[0.12em] uppercase text-stone-500 mb-3">
            Property Type
          </span>
          <div className="flex flex-wrap gap-2" role="tablist">
            {PROPERTY_TYPES.map((type) => {
              const selected = activeType === type;
              return (
                <button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveType(type)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-stone-900 text-amber-100'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
            <label
              htmlFor="buy-market"
              className="block text-xs font-bold tracking-[0.1em] uppercase text-stone-500 mb-1.5"
            >
              Micro-Market (11 Areas)
            </label>
            <select
              id="buy-market"
              value={activeMarket}
              onChange={(e) => setActiveMarket(e.target.value)}
              className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 px-4 py-3 text-sm font-medium text-stone-900 focus:border-amber-700 focus:outline-none"
            >
              <option value="All">All Micro-Markets</option>
              {MICRO_MARKETS.map((m) => (
                <option key={m.name} value={m.name}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-6">
            <label
              htmlFor="buy-search"
              className="block text-xs font-bold tracking-[0.1em] uppercase text-stone-500 mb-1.5"
            >
              Search Keyword, Configuration or Locality
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="buy-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search e.g. 3 BHK, 4 BHK, plot, villa, GIFT City, Kudasan…"
                className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 pl-10 pr-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={handleReset}
              className="w-full py-3 px-4 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </section>

      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-stone-200 mb-8">
        <div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-stone-900">
            Sample Purchase Profiles Across Gandhinagar &amp; GIFT City
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-1 tabular-nums">
            Showing{' '}
            <strong className="text-stone-900">
              {filteredProperties.length}
            </strong>{' '}
            sample {filteredProperties.length === 1 ? 'profile' : 'profiles'} —
            confirm active inventory, RERA details, and pricing directly with
            Saiven Realty.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenModal('requirement')}
          className="text-xs font-semibold tracking-[0.08em] uppercase text-amber-800 hover:text-amber-950 transition-colors cursor-pointer self-start sm:self-auto"
        >
          Don&apos;t see an exact match? Post Requirement →
        </button>
      </div>

      {/* Responsive Property Grid */}
      {filteredProperties.length > 0 ? (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
          {filteredProperties.map((prop) => {
            const isSaved = shortlist.some((s) => s.id === prop.id);
            const isComparing = compareIds.includes(prop.id);
            const dossier = buyPropertyToDossier(prop);
            return (
              <article
                key={prop.id}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-amber-700/40"
              >
                <button
                  type="button"
                  onClick={() => onOpenDossier(dossier)}
                  className="h-[210px] relative overflow-hidden bg-stone-100 text-left cursor-pointer group"
                >
                  <ImageWithFallback
                    src={prop.image}
                    alt={prop.title}
                    fallbackTitle={prop.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-semibold text-white gap-2">
                    <span className="truncate">{prop.stage}</span>
                    <span className="text-amber-200 truncate">
                      {prop.reraNote}
                    </span>
                  </div>
                </button>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-amber-800 mb-1.5">
                    <span>{prop.market}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-stone-500">{prop.type}</span>
                  </div>

                  <h3 className="text-lg font-bold text-stone-900 leading-snug mb-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenDossier(dossier)}
                      className="text-left hover:text-amber-800 transition-colors cursor-pointer"
                    >
                      {prop.title}
                    </button>
                  </h3>

                  <p className="text-sm text-stone-600 leading-relaxed mb-4 flex-1">
                    {prop.summary}
                  </p>

                  <div className="py-3 border-y border-stone-100 text-xs text-stone-600 space-y-1 mb-5">
                    <p>{prop.areaNote}</p>
                    <p className="text-stone-900 font-bold text-sm pt-1">
                      {prop.priceNote}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenDossier(dossier)}
                      className="flex-1 py-2.5 px-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleCompare(dossier)}
                      aria-pressed={isComparing}
                      aria-label={
                        isComparing
                          ? `Remove ${prop.title} from comparison`
                          : `Add ${prop.title} to comparison`
                      }
                      title={isComparing ? 'Remove from compare' : 'Compare'}
                      className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                        isComparing
                          ? 'bg-stone-900 border-stone-900 text-amber-100'
                          : 'border-stone-300 bg-white text-stone-600 hover:bg-stone-100'
                      }`}
                    >
                      <GitCompareArrows className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onToggleShortlist({
                          id: prop.id,
                          title: prop.title,
                          location: prop.market,
                          category: prop.type,
                          price: prop.priceNote,
                          image: prop.image,
                        })
                      }
                      aria-pressed={isSaved}
                      aria-label={
                        isSaved
                          ? `Remove ${prop.title} from shortlist`
                          : `Save ${prop.title} to shortlist`
                      }
                      title={isSaved ? 'Saved' : 'Save'}
                      className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                        isSaved
                          ? 'bg-amber-50 border-amber-700 text-amber-900'
                          : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      {isSaved ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Bookmark className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center shadow-sm mb-16">
          <h3 className="font-serif-display text-2xl font-semibold text-stone-900">
            No sample properties match your current filter
          </h3>
          <p className="mt-2 text-sm text-stone-600 max-w-md mx-auto">
            Try resetting filters or share your exact budget, locality, and
            configuration so our team can check current options.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-2.5 rounded-xl bg-stone-900 text-amber-100 text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer"
            >
              Reset All Filters
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-6 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-800 text-xs font-semibold tracking-[0.1em] uppercase hover:bg-stone-100 cursor-pointer"
            >
              Talk to Our Team
            </button>
          </div>
        </div>
      )}

      {/* 1. LOCATION & FORMAT FIT (Verbatim from saiven_realty_buy_page.html) */}
      <section
        aria-labelledby="compare-types-heading"
        className="py-14 border-t border-stone-200"
      >
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-2">
            Location &amp; Format Fit
          </p>
          <h2
            id="compare-types-heading"
            className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900"
          >
            How Should You Compare Property Types and Localities Before Buying?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
            Matching the property format to your daily commute, family needs,
            and holding horizon helps narrow choices across Gandhinagar, GIFT
            City, and the Ahmedabad corridor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
            <h3 className="text-lg font-bold text-stone-900">
              3 &amp; 4 BHK Flats in Established &amp; Growing Pockets
            </h3>
            <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
              Common across Kudasan, Randesan, Sargasan, Raysan, and Koba. Check
              society maintenance rules, parking allocation, elevator capacity,
              and school/market access.
            </p>
          </article>

          <article className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
            <h3 className="text-lg font-bold text-stone-900">
              GIFT City &amp; Corridor Commercial/Residential Context
            </h3>
            <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
              When evaluating GIFT City or corridor pockets along the
              Gandhinagar–Ahmedabad belt, check zone rules, road connectivity,
              commute times, and project completion status before committing
              capital.
            </p>
          </article>

          <article className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
            <h3 className="text-lg font-bold text-stone-900">
              Villas, Penthouses &amp; Larger Family Formats
            </h3>
            <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
              Suited to buyers prioritizing privacy, terrace/garden space, or
              multi-generational layouts. Review society bylaws, external
              maintenance costs, and private open-space rights carefully.
            </p>
          </article>

          <article className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
            <h3 className="text-lg font-bold text-stone-900">
              Residential Plots &amp; Outer Corridor Pockets
            </h3>
            <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
              Across areas such as PDPU, GNLU, Vavol, Pethapur, and Randheja,
              verify NA status, TP scheme details, plot dimensions, and road
              access before paying token money.
            </p>
          </article>
        </div>
      </section>

      {/* 2. READY-TO-MOVE VS UNDER-CONSTRUCTION (Verbatim from saiven_realty_buy_page.html) */}
      <section
        aria-labelledby="ready-vs-uc-heading"
        className="py-14 border-t border-stone-200"
      >
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-2">
            Construction Stage Comparison
          </p>
          <h2
            id="ready-vs-uc-heading"
            className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900"
          >
            How Should You Weigh Ready-to-Move vs. Under-Construction Homes?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-2xl bg-white border border-stone-200 shadow-xs">
            <h3 className="font-serif-display text-2xl font-semibold text-stone-900 mb-3">
              Ready-to-Move Properties
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              Allow you to inspect actual construction quality, natural light,
              ventilation, water pressure, and existing society management
              before paying the full amount.
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">
              Confirm Building Use (BU) permission or completion/occupancy
              status, pending society dues, and clear title/transfer paperwork.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-white border border-stone-200 shadow-xs">
            <h3 className="font-serif-display text-2xl font-semibold text-stone-900 mb-3">
              Under-Construction Projects
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              Typically involve milestone-linked payment schedules and longer
              delivery timelines. Check official Gujarat RERA registration,
              sanctioned plans, and stated completion timelines where
              applicable.
            </p>
            <p className="text-sm text-stone-600 leading-relaxed mb-4">
              Review agreement clauses on possession timelines, delays, and
              specifications before paying booking amounts.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/buying-guide')}
              className="text-xs font-semibold text-amber-800 hover:underline transition-colors cursor-pointer"
            >
              Read more in our Buying Guide →
            </button>
          </div>
        </div>
      </section>

      {/* 3. BUYER DUE DILIGENCE & COMMON MISTAKES (Verbatim from saiven_realty_buy_page.html) */}
      <section
        aria-labelledby="buy-diligence-heading"
        className="py-14 border-t border-stone-200"
      >
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-2">
            Buyer Due Diligence &amp; Common Mistakes
          </p>
          <h2
            id="buy-diligence-heading"
            className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900"
          >
            What Should You Check on Area, RERA, Title, and Stamp Duty?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
            Property purchases are high-value financial decisions. Verify
            official records and total costs independently rather than relying
            only on sales quotes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
              <h3 className="text-base font-bold text-stone-900">
                1. RERA Carpet Area vs. Built-Up &amp; Super Built-Up Area
              </h3>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                <strong>RERA carpet area</strong> measures the net usable
                floor area inside the apartment walls (excluding external walls,
                balconies/terraces, and shared common areas). Built-up and super
                built-up figures add wall thickness and common/loading
                spaces—always compare carpet area alongside room dimensions.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
              <h3 className="text-base font-bold text-stone-900">
                2. Gujarat RERA Registration
              </h3>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                Look up applicable projects on the official Gujarat RERA portal
                to review registration status, approved plans, and project
                disclosures before committing funds.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
              <h3 className="text-base font-bold text-stone-900">
                3. NA, TP Scheme, Title Chain &amp; BU / Occupancy Checks
              </h3>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                Have an independent property advocate check title deeds,
                encumbrances, Non-Agricultural (NA) status, Town Planning (TP)
                scheme details, and Building Use (BU) or completion records as
                applicable.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
              <h3 className="text-base font-bold text-stone-900">
                4. Stamp Duty, Registration &amp; Jantri Valuation
              </h3>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                In Gujarat, stamp duty and registration are assessed on the
                higher of agreement value or government Jantri value. Confirm
                current applicable stamp duty, registration rules, GST (where
                applicable), society/maintenance deposits, and TDS/tax rules
                with a qualified legal or tax advisor before execution.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-stone-900 text-stone-100 rounded-2xl p-6">
              <h3 className="font-serif-display text-2xl font-semibold text-amber-300">
                Common Buyer Mistakes
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-stone-300 leading-relaxed list-disc list-inside">
                <li>
                  Budgeting only for the base price and missing stamp duty,
                  registration, Jantri valuation differences, maintenance
                  deposits, or fit-out costs.
                </li>
                <li>
                  Treating super built-up square footage as usable living space
                  without checking carpet area.
                </li>
                <li>
                  Relying on verbal assurances instead of checking RERA,
                  NA/TP/title/BU records, and independent legal advice.
                </li>
                <li>
                  Paying booking or token amounts before confirming
                  refund/cancellation terms and key approvals in writing.
                </li>
              </ul>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <p className="font-semibold text-stone-900">Disclaimer</p>
              <p className="mt-1">
                This page provides general buyer guidance only and does not
                constitute formal legal, title, or tax advice. Always consult a
                qualified advocate and chartered accountant before signing
                property agreements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Mortgage & Gujarat Stamp Duty Calculator */}
      <GujaratCalculator
        compact
        onConsult={(summary) => onOpenModal('requirement', summary)}
      />

      {/* 4. HOW SAIVEN REALTY CAN HELP YOU BUY (Verbatim from saiven_realty_buy_page.html) */}
      <section aria-labelledby="how-we-help-buy-heading" className="pb-16">
        <div className="bg-white rounded-2xl border border-stone-200 p-7 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800">
              Advisory &amp; Visit Coordination
            </p>
            <h2
              id="how-we-help-buy-heading"
              className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900 mt-1.5"
            >
              How Saiven Realty Can Help You Buy
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              Established in 2012 and based at{' '}
              <strong className="text-stone-900">
                308-311, Siddhraj Z Square, Kudasan, Gandhinagar - 382419,
                Gujarat
              </strong>
              , Saiven Realty helps buyers shortlist residential, commercial,
              and plotted options across Gandhinagar, GIFT City, and the
              Ahmedabad corridor, coordinate site visits, and share available
              project or seller documentation for your review.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#FAF8F5] border border-stone-200 rounded-2xl p-6 text-center lg:text-left">
            <p className="text-sm font-bold text-stone-900">
              Want help comparing options or booking a visit?
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
              Share your budget, preferred locality, and property type with our
              team.
            </p>
            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="w-full px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer"
              >
                Contact Saiven Realty
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hello Saiven Realty, I am looking to buy a property in Gandhinagar / GIFT City and would like to schedule a site visit.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold tracking-[0.1em] uppercase transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
