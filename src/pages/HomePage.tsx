import { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  MessageCircle,
  Phone,
  Quote,
  Search,
} from 'lucide-react';
import type { ModalMode, PageRoute } from '../types';
import {
  BLOG_POSTS,
  BRAND_ASSETS,
  CLIENT_TESTIMONIALS,
  COMPANY_INFO,
  HOME_FAQS,
  LOCALITY_CLUSTERS,
  MICRO_MARKETS,
  TRACK_RECORD_STATS,
  buildWhatsAppUrl,
} from '../data/portalData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { GallerySection } from '../components/GallerySection';
import { FaqAccordion } from '../components/FaqAccordion';

interface HomePageProps {
  onNavigate: (
    route: PageRoute,
    localityFilter?: string,
    typeFilter?: string,
    query?: string
  ) => void;
  onOpenModal: (mode: ModalMode, prefill?: string) => void;
  onOpenBlog: (slug: string) => void;
}

type SearchIntent = 'buy' | 'rent' | 'commercial' | 'plots';

const TRENDING_LOCALITIES = [
  'Kudasan',
  'GIFT City',
  'Randesan',
  'Raysan',
  'Koba',
  'Sargasan',
];

export function HomePage({
  onNavigate,
  onOpenModal,
  onOpenBlog,
}: HomePageProps) {
  const [intent, setIntent] = useState<SearchIntent>('buy');
  const [selectedLocality, setSelectedLocality] = useState('');
  const [keyword, setKeyword] = useState('');
  const [clusterFilter, setClusterFilter] = useState<
    'all' | 'core' | 'gift' | 'corridor'
  >('all');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (intent === 'rent') {
      onNavigate('/rent', selectedLocality, undefined, keyword);
    } else if (intent === 'commercial') {
      onNavigate(
        '/portfolio',
        selectedLocality,
        'GIFT City Commercial',
        keyword
      );
    } else if (intent === 'plots') {
      onNavigate('/buy', selectedLocality, 'Residential Plots', keyword);
    } else {
      onNavigate('/buy', selectedLocality, 'All', keyword);
    }
  };

  const filteredLocalities =
    clusterFilter === 'all'
      ? MICRO_MARKETS
      : MICRO_MARKETS.filter((m) => m.cluster === clusterFilter);

  return (
    <div>
      {/* Housing.com Inspired Immersive Architectural Hero & Search Console */}
      <section className="relative w-full bg-stone-950 py-16 lg:py-24 px-6 overflow-hidden border-b border-stone-800">
        {/* Background Architectural Skyline with Luxury Gradient Scrim */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={BRAND_ASSETS.heroSkyline}
            alt="GIFT City and Gandhinagar Real Estate Skyline"
            className="w-full h-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/40" />
        </div>

        <div className="max-w-[1100px] mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-amber-300 mb-3">
              Established {COMPANY_INFO.founded} · Gandhinagar, GIFT City &amp; Ahmedabad Corridor
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[60px] font-semibold text-white leading-[1.1] tracking-tight mb-4">
              Find Your Dream Property in Gandhinagar &amp; GIFT City
            </h1>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Explore verified residential sky residences, private courtyard villas, corporate workspaces, and prime land parcels with transparent local advisory.
            </p>
          </div>

          {/* Housing.com Style Search Console Card */}
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white rounded-2xl p-4 sm:p-7 shadow-2xl border border-stone-200"
          >
            {/* Intent Tabs */}
            <div
              role="tablist"
              aria-label="Property search intent"
              className="flex flex-wrap gap-2 pb-4 mb-5 border-b border-stone-200"
            >
              {(
                [
                  { id: 'buy', label: 'Buy' },
                  { id: 'rent', label: 'Rent' },
                  { id: 'commercial', label: 'Commercial' },
                  { id: 'plots', label: 'Plots / Land' },
                ] as { id: SearchIntent; label: string }[]
              ).map((tab) => {
                const active = intent === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setIntent(tab.id)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-[0.1em] uppercase transition-all cursor-pointer ${
                      active
                        ? 'bg-amber-700 text-white shadow-sm'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-4">
                <label
                  htmlFor="home-locality"
                  className="block text-xs font-bold tracking-[0.1em] uppercase text-stone-500 mb-1.5"
                >
                  Micro-Market / Locality
                </label>
                <select
                  id="home-locality"
                  value={selectedLocality}
                  onChange={(e) => setSelectedLocality(e.target.value)}
                  className="w-full rounded-xl bg-stone-50 border border-stone-300 px-4 py-3 text-sm font-medium text-stone-900 focus:border-amber-700 focus:bg-white focus:outline-none"
                >
                  <option value="">All Gandhinagar &amp; GIFT City Areas</option>
                  {MICRO_MARKETS.map((loc) => (
                    <option key={loc.name} value={loc.name}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-5">
                <label
                  htmlFor="home-keyword"
                  className="block text-xs font-bold tracking-[0.1em] uppercase text-stone-500 mb-1.5"
                >
                  Project / Property Keyword
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="home-keyword"
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Search by project name, builder, or features…"
                    className="w-full rounded-xl bg-stone-50 border border-stone-300 pl-10 pr-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold tracking-[0.14em] uppercase shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  Search
                </button>
              </div>
            </div>

            {/* Trending Localities */}
            <div className="mt-4 pt-4 border-t border-stone-100 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-stone-500 font-medium mr-1">
                Trending localities:
              </span>
              {TRENDING_LOCALITIES.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    setSelectedLocality(loc);
                    onNavigate(intent === 'rent' ? '/rent' : '/buy', loc);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-stone-100 text-stone-700 hover:bg-amber-50 hover:text-amber-900 border border-stone-200/80 transition-colors cursor-pointer font-medium"
                >
                  {loc}
                </button>
              ))}
            </div>
          </form>

          {/* 4-Column Track Record Strip */}
          <div
            aria-label="Saiven Realty Track Record"
            className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {TRACK_RECORD_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-stone-900/80 backdrop-blur-sm border border-stone-800 rounded-xl px-5 py-4 text-center shadow-xs"
              >
                <p className="font-serif-display text-3xl sm:text-4xl font-semibold text-amber-300 tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] font-semibold tracking-[0.08em] uppercase text-stone-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6">
        {/* 2. VISUAL PORTFOLIO (GallerySection) */}
        <div className="pt-6">
          <GallerySection onOpenModal={onOpenModal} />
        </div>

        {/* 3. HIGHLIGHT PROPERTY SECTION */}
        <section aria-labelledby="highlight-prop-heading" className="py-16">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-2">
              Featured Marquee Development
            </p>
            <h2
              id="highlight-prop-heading"
              className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900"
            >
              Highlight Property: The Horizon Sky Residences
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-stone-600 leading-relaxed">
              Experience signature Gandhinagar luxury living with panoramic sky
              decks, intelligent architectural planning, and immediate proximity
              to GIFT City IFSC.
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[300px] lg:h-full bg-stone-100">
              <ImageWithFallback
                src={BRAND_ASSETS.skyResidences}
                alt="The Horizon Sky Residences Highlight Property"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-lg bg-stone-900/90 text-amber-200 text-xs font-bold tracking-[0.1em] uppercase">
                  GujRERA Registered
                </span>
                <span className="px-3 py-1 rounded-lg bg-amber-700 text-white text-xs font-bold tracking-[0.1em] uppercase">
                  Featured Listing
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-amber-800 mb-1.5">
                  GIFT City Road · Raysan · 4 BHK Ultra-Luxury
                </p>
                <h3 className="font-serif-display text-3xl font-semibold text-stone-900 mb-3">
                  The Horizon Sky Residences
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-6">
                  Ultra-luxury 4 BHK apartments featuring continuous wraparound
                  sky decks, VRV central climate control, automated high-speed
                  elevators, and direct transit access toward GIFT City.
                </p>

                <div className="grid grid-cols-2 gap-3 pb-6 border-b border-stone-100 text-xs">
                  <div className="p-3 rounded-xl bg-[#FAF8F5] border border-stone-200/80">
                    <span className="text-stone-500 uppercase tracking-[0.08em] font-semibold block">
                      RERA Carpet
                    </span>
                    <strong className="text-stone-900 text-sm mt-0.5 block tabular-nums">
                      2,450 sq.ft
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FAF8F5] border border-stone-200/80">
                    <span className="text-stone-500 uppercase tracking-[0.08em] font-semibold block">
                      Possession
                    </span>
                    <strong className="text-stone-900 text-sm mt-0.5 block tabular-nums">
                      Q4 2027
                    </strong>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-stone-500">
                    Indicative Investment
                  </p>
                  <p className="text-2xl font-bold text-stone-900 tabular-nums mt-0.5">
                    ₹2.45 Cr onwards
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-stone-100 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/portfolio')}
                  className="w-full py-3 px-5 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer"
                >
                  View Full Project Dossier
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal(
                        'visit',
                        'The Horizon Sky Residences, Raysan'
                      )
                    }
                    className="py-2.5 px-3 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer"
                  >
                    Schedule Visit
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Saiven Realty, I am interested in "The Horizon Sky Residences" highlight property. Please share current availability and official documentation details.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 4. LOCAL MARKET CONTEXT & 11-LOCALITY DIRECTORY (Exact from saiven_realty_homepage.html) */}
      <section
        aria-labelledby="micromarket-heading"
        className="py-16 bg-stone-100/80 border-y border-stone-200"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-2">
              Local Market Context
            </p>
            <h2
              id="micromarket-heading"
              className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900"
            >
              How Do Key Localities Compare Across Gandhinagar, GIFT City &amp;
              the Corridor?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              Compare cluster characteristics before selecting sites, then
              browse Buy and Rent links across all 11 micro-markets.
            </p>
          </div>

          {/* Three Cluster Comparison Cards (Exact verbatim content) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {LOCALITY_CLUSTERS.map((cluster) => (
              <div
                key={cluster.id}
                className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs"
              >
                <h3 className="text-lg font-bold text-stone-900">
                  {cluster.title}
                </h3>
                <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                  {cluster.description}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive 11-Locality Filter & Buy/Rent Directory */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-stone-200">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-stone-900">
                  Explore Buy &amp; Rent Across All 11 Localities
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                  Filter by corridor group or select any locality to view Buy
                  and Rent paths.
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter localities by corridor"
              >
                {(
                  [
                    { id: 'all', label: 'All (11)' },
                    { id: 'core', label: 'Kudasan · Randesan · Sargasan' },
                    { id: 'gift', label: 'GIFT City · Raysan · Koba' },
                    {
                      id: 'corridor',
                      label: 'PDPU · GNLU · Vavol · Pethapur · Randheja',
                    },
                  ] as const
                ).map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setClusterFilter(btn.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      clusterFilter === btn.id
                        ? 'bg-stone-900 text-amber-100'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-6">
              {filteredLocalities.map((loc) => (
                <div
                  key={loc.name}
                  className="rounded-xl border border-stone-200 bg-[#FAF8F5] p-4 flex flex-col justify-between hover:border-amber-700/40 transition-colors"
                >
                  <div>
                    <h4 className="text-base font-bold text-stone-900">
                      {loc.name}
                    </h4>
                    <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                      {loc.note}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-stone-200/80 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => onNavigate('/buy', loc.name)}
                      className="text-amber-800 hover:underline transition-colors cursor-pointer"
                    >
                      Buy in {loc.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/rent', loc.name)}
                      className="text-stone-700 hover:text-amber-800 hover:underline transition-colors cursor-pointer"
                    >
                      Rent in {loc.name}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 text-xs sm:text-sm text-stone-600">
              Need deeper area notes before visiting? Read{' '}
              <button
                type="button"
                onClick={() => onNavigate('/locality-insights')}
                className="font-semibold text-amber-800 underline hover:text-amber-950 cursor-pointer"
              >
                Locality Insights
              </button>{' '}
              or{' '}
              <button
                type="button"
                onClick={() => onNavigate('/buying-guide')}
                className="font-semibold text-amber-800 underline hover:text-amber-950 cursor-pointer"
              >
                Buying Guide
              </button>
              .
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6">
        {/* 5. CORE PORTFOLIOS (Matched to attached screenshot layout & content) */}
        <section aria-labelledby="core-portfolios-heading" className="py-16">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-amber-800">
              Core Portfolios
            </p>
            <h2
              id="core-portfolios-heading"
              className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-stone-900 mt-2 leading-tight text-balance"
            >
              Which Property Segment Fits Your Goal in Gandhinagar &amp; GIFT
              City?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              Explore residential homes, rentals, and project/plot options
              tailored to family living, workplace proximity, and
              medium-to-long-term holding horizons.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Buy */}
            <article className="bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-7 shadow-sm flex flex-col justify-between hover:border-amber-700/40 transition-colors">
              <div>
                <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 mb-4">
                  Residential &amp; Plots
                </span>
                <h3 className="text-xl font-bold text-stone-900">
                  Buy Homes, Villas &amp; Plots
                </h3>
                <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                  Compare 3 and 4 BHK apartments, residences, villas, and
                  residential plots across Kudasan, Randesan, Sargasan, Raysan,
                  and Koba based on usable carpet area, road access, and
                  neighborhood maturity.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/buy')}
                  className="text-sm font-semibold text-amber-800 hover:text-amber-950 inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  Explore Buy Options <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/buying-guide')}
                  className="text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                >
                  Buying Guide
                </button>
              </div>
            </article>

            {/* Card 2: Rent */}
            <article className="bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-7 shadow-sm flex flex-col justify-between hover:border-amber-700/40 transition-colors">
              <div>
                <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 mb-4">
                  Leasing &amp; Rentals
                </span>
                <h3 className="text-xl font-bold text-stone-900">
                  Rent Homes &amp; Workspaces
                </h3>
                <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                  Find apartments and rental options suited to professionals,
                  families, and students around GIFT City, PDPU, GNLU, Kudasan,
                  and Sargasan, with clear attention to lease terms, deposits,
                  and commute routes.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/rent')}
                  className="text-sm font-semibold text-amber-800 hover:text-amber-950 inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  Explore Rental Options <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('requirement')}
                  className="text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                >
                  Share Requirement
                </button>
              </div>
            </article>

            {/* Card 3: Portfolio & New Projects */}
            <article className="bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-7 shadow-sm flex flex-col justify-between hover:border-amber-700/40 transition-colors">
              <div>
                <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 mb-4">
                  Projects &amp; Track Record
                </span>
                <h3 className="text-xl font-bold text-stone-900">
                  New Projects &amp; Portfolio
                </h3>
                <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                  Review selected developments, listed inventory (
                  <strong className="font-semibold text-stone-900">
                    250+ active listings
                  </strong>
                  ), and completed project history (
                  <strong className="font-semibold text-stone-900">
                    18 completed projects
                  </strong>
                  ) across Gandhinagar and the corridor.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/portfolio')}
                  className="text-sm font-semibold text-amber-800 hover:text-amber-950 inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  View Portfolio <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('property')}
                  className="text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                >
                  List Property
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* 6. BUYER DUE DILIGENCE & COMMON MISTAKES (Exact from saiven_realty_homepage.html) */}
        <section aria-labelledby="diligence-heading" className="py-16">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-2">
              YMYL Financial &amp; Legal Care
            </p>
            <h2
              id="diligence-heading"
              className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900"
            >
              What Should You Verify Before Making a Property Decision?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              Property purchases and leases involve major financial commitments.
              Verify official records and total costs independently before
              paying booking amounts or signing agreements.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              {[
                {
                  num: '1.',
                  title: 'Gujarat RERA & Project Disclosures',
                  body: 'Check project registration status, sanctioned timelines, and promoter disclosures on the official Gujarat RERA portal where applicable rather than relying solely on promotional brochures.',
                },
                {
                  num: '2.',
                  title: 'NA, TP, Title Chain & BU / Occupancy Checks',
                  body: 'Confirm Non-Agricultural (NA) status, Town Planning (TP) scheme details, clear title deeds and encumbrance history, and Building Use (BU) permission or completion records for completed buildings.',
                },
                {
                  num: '3.',
                  title: 'RERA Carpet Area vs. Built-Up & Super Built-Up Area',
                  body: 'Compare homes using RERA carpet area (net usable internal floor space) alongside built-up or super built-up figures so you know the actual living area inside the walls versus shared or loading areas.',
                },
                {
                  num: '4.',
                  title:
                    'Gujarat Stamp Duty, Registration & Jantri Awareness',
                  body: 'Budget beyond base price for Gujarat stamp duty and registration charges—assessed on the higher of agreement value or government Jantri value—along with applicable GST, society/maintenance fees, loan charges, and tax/TDS rules.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs"
                >
                  <h3 className="text-[15px] font-bold text-stone-900">
                    <span className="text-amber-800 mr-2 font-serif-display text-xl">
                      {item.num}
                    </span>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="p-7 rounded-2xl bg-stone-900 text-stone-100 shadow-sm">
                <h3 className="font-serif-display text-2xl font-semibold text-amber-300 mb-4">
                  Common Buyer &amp; Tenant Mistakes
                </h3>
                <ul className="space-y-3.5 text-sm text-stone-300 leading-relaxed list-disc list-inside">
                  <li>
                    Treating base price as the final out-of-pocket cost while
                    overlooking stamp duty, registration, Jantri valuation
                    differences, maintenance deposits, or fit-out expenses.
                  </li>
                  <li>
                    Relying on verbal assurances regarding approvals, plot
                    boundaries, or BU/occupancy status instead of checking
                    official records.
                  </li>
                  <li>
                    Comparing properties by super built-up square footage alone
                    without checking usable carpet area and room proportions.
                  </li>
                  <li>
                    Skipping peak-hour commute checks toward GIFT City,
                    Gandhinagar, or Ahmedabad workplaces and schools.
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-stone-700 leading-relaxed">
                <p className="font-semibold text-stone-900 mb-1.5">
                  Independent Legal &amp; Tax Note
                </p>
                <p>
                  Information on this page is for general guidance only and does
                  not constitute formal legal, title, or tax advice. Have a
                  qualified property advocate verify title/land/RERA documents
                  and a chartered accountant confirm stamp duty, Jantri, GST, or
                  TDS implications before signing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6B. CLIENT TESTIMONIALS */}
        <section
          aria-labelledby="testimonials-heading"
          className="py-16 border-t border-stone-200"
        >
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-2">
              Client Experiences
            </p>
            <h2
              id="testimonials-heading"
              className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900 text-balance"
            >
              What Homebuyers, Tenants &amp; NRI Investors Say About Working
              With Saiven Realty
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              Practical due diligence, accompanied visits, and transparent
              documentation across Gandhinagar, GIFT City, and the Ahmedabad
              corridor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLIENT_TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-7 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="text-xs text-stone-500 flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-amber-800">
                        {item.serviceType}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.locality}</span>
                    </div>
                    <Quote
                      aria-hidden="true"
                      className="w-5 h-5 text-amber-700/40 shrink-0"
                    />
                  </div>

                  <blockquote className="text-sm sm:text-[15px] text-stone-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-stone-900">
                      {item.clientName}
                    </p>
                    <p className="text-xs text-stone-500">{item.role}</p>
                  </div>
                  <p className="text-xs font-medium text-stone-600 sm:text-right">
                    {item.outcome}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 6C. BLOG & ADVISORY BRIEFINGS PREVIEW */}
        <section
          aria-labelledby="home-blogs-heading"
          className="py-16 border-t border-stone-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-2">
                Knowledge Library
              </p>
              <h2
                id="home-blogs-heading"
                className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900"
              >
                Guides &amp; Insights for Gandhinagar &amp; GIFT City
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/blogs')}
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] uppercase text-amber-800 hover:text-amber-950 transition-colors cursor-pointer self-start sm:self-auto"
            >
              View All Blogs <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article
                key={post.id}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs flex flex-col hover:border-amber-700/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onOpenBlog(post.slug)}
                  className="h-44 overflow-hidden bg-stone-100 text-left cursor-pointer group"
                >
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-stone-500 mb-2">
                      <span className="font-semibold text-amber-800">
                        {post.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-serif-display text-2xl font-semibold text-stone-900 leading-snug mb-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenBlog(post.slug)}
                        className="text-left hover:text-amber-800 transition-colors cursor-pointer"
                      >
                        {post.title}
                      </button>
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => onOpenBlog(post.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] uppercase text-amber-800 hover:text-amber-950 transition-colors cursor-pointer"
                    >
                      Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* 7. HOW SAIVEN REALTY CAN HELP (Exact from saiven_realty_homepage.html + WhatsApp & Calculator) */}
      <section
        aria-labelledby="help-heading"
        className="py-16 bg-stone-900 text-stone-100"
      >
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              Practical Advisory &amp; Coordination
            </p>
            <h2
              id="help-heading"
              className="font-serif-display text-3xl sm:text-4xl font-semibold text-white mt-2"
            >
              How Saiven Realty Can Help With Your Search or Listing
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-300 leading-relaxed">
              Established in 2012 and operating from Kudasan, Gandhinagar,
              Saiven Realty assists buyers, sellers, tenants, landowners, and
              investors with requirement-based property shortlisting, site visit
              coordination, rental and resale support, and sharing available
              project or seller documents for your due diligence.
            </p>
            <p className="mt-3 text-xs sm:text-sm text-stone-400 leading-relaxed">
              Specific Gujarat RERA registration numbers, listing counts (250+),
              completed project counts (18), and exact transaction scopes should
              be confirmed directly with our office prior to commitment.
            </p>
          </div>

          <div className="lg:col-span-4 bg-stone-800/80 border border-stone-700 rounded-2xl p-6">
            <p className="text-sm font-semibold text-white">
              Discuss your requirement with our Kudasan desk
            </p>
            <p className="text-xs text-stone-300 mt-1.5 leading-relaxed">
              Share your preferred micro-market, budget, or property details for
              a straightforward discussion.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="w-full text-center px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer"
              >
                Contact Saiven Realty
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hello Saiven Realty, I would like to discuss my property requirement in Gandhinagar / GIFT City.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold tracking-[0.1em] uppercase transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Support
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-stone-600 hover:bg-stone-700/60 text-stone-200 text-xs font-medium transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Desk
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/buying-guide')}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-stone-600 hover:bg-stone-700/60 text-stone-200 text-xs font-medium transition-colors cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5 text-amber-400" />
                  EMI &amp; Duty
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION (Exact from saiven_realty_homepage.html) */}
      <div className="max-w-[1200px] mx-auto px-6">
        <FaqAccordion
          title="Frequently Asked Questions on Gandhinagar & GIFT City Real Estate"
          subtitle="Independent legal checks, RERA verification, and micro-market nuances to help buyers, investors, and tenants make informed choices."
          items={HOME_FAQS}
        />
        <div className="pb-14 text-center">
          <button
            type="button"
            onClick={() => onNavigate('/faq')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer"
          >
            Browse Complete FAQ Library <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
