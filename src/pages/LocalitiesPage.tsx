import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import type { PageRoute } from '../types';
import { LOCALITY_CLUSTERS, MICRO_MARKETS } from '../data/portalData';

interface LocalitiesPageProps {
  onNavigate: (route: PageRoute, localityFilter?: string) => void;
}

export function LocalitiesPage({ onNavigate }: LocalitiesPageProps) {
  const [cluster, setCluster] = useState<'all' | 'core' | 'gift' | 'corridor'>(
    'all'
  );

  const visibleMarkets =
    cluster === 'all'
      ? MICRO_MARKETS
      : MICRO_MARKETS.filter((m) => m.cluster === cluster);

  return (
    <div className="max-w-[1200px] mx-auto px-6 pb-20">
      {/* Hero (Exact from saiven_realty_homepage.html Local Market Context) */}
      <section className="pt-14 pb-10 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-3">
          Local Market Context
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-stone-900 leading-[1.12] mb-5">
          How Do Key Localities Compare Across Gandhinagar, GIFT City &amp; the
          Corridor?
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Compare cluster characteristics before selecting sites, then browse
          Buy and Rent links across all 11 micro-markets.
        </p>
      </section>

      {/* Three Cluster Comparison Cards (Verbatim from saiven_realty_homepage.html) */}
      <section
        aria-label="Corridor Cluster Comparisons"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12"
      >
        {LOCALITY_CLUSTERS.map((group) => (
          <div
            key={group.id}
            className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-7 shadow-xs flex flex-col justify-between"
          >
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-amber-800 mb-2">
                Corridor Cluster
              </p>
              <h2 className="font-serif-display text-2xl font-semibold text-stone-900">
                {group.title}
              </h2>
              <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                {group.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCluster(group.id)}
              className="mt-5 pt-4 border-t border-stone-100 text-left text-xs font-bold uppercase tracking-[0.1em] text-amber-800 hover:text-amber-950 transition-colors cursor-pointer"
            >
              Filter Localities in This Cluster →
            </button>
          </div>
        ))}
      </section>

      {/* Cluster Filter */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-10">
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
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCluster(tab.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              cluster === tab.id
                ? 'bg-stone-900 text-amber-100'
                : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Responsive 11-Locality Directory Cards (Exact notes from saiven_realty_homepage.html) */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleMarkets.map((loc) => (
          <article
            key={loc.name}
            className="bg-white border border-stone-200 rounded-2xl p-7 shadow-xs flex flex-col justify-between hover:border-amber-700/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-amber-800 mb-2">
                <span>{loc.clusterLabel}</span>
                <MapPin className="w-3.5 h-3.5 shrink-0" />
              </div>

              <h3 className="font-serif-display text-3xl font-semibold text-stone-900 mb-3">
                {loc.name}
              </h3>

              <p className="text-sm text-stone-600 leading-relaxed">
                {loc.note}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/buy', loc.name)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-amber-800 hover:underline transition-colors cursor-pointer"
              >
                Buy in {loc.name} <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/rent', loc.name)}
                className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-600 hover:text-amber-800 hover:underline transition-colors cursor-pointer"
              >
                Rent in {loc.name}
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
