import { useEffect, useState } from 'react';
import { Bookmark, Check, GitCompareArrows, RotateCcw } from 'lucide-react';
import type { ModalMode, PropertyDossier, ShortlistItem } from '../types';
import {
  RENT_FAQS,
  RENTAL_PROPERTIES,
  rentalPropertyToDossier,
} from '../data/portalData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FaqAccordion } from '../components/FaqAccordion';

interface RentPageProps {
  initialLocality?: string;
  shortlist: ShortlistItem[];
  compareIds: string[];
  onToggleShortlist: (item: ShortlistItem) => void;
  onToggleCompare: (dossier: PropertyDossier) => void;
  onOpenDossier: (dossier: PropertyDossier) => void;
  onOpenModal: (mode: ModalMode, prefill?: string) => void;
}

const LOCALITY_OPTIONS = [
  { value: 'all', label: 'All Micro-Markets' },
  { value: 'gift-city', label: 'GIFT City' },
  { value: 'kudasan', label: 'Kudasan' },
  { value: 'randesan', label: 'Randesan' },
  { value: 'sargasan', label: 'Sargasan' },
  { value: 'raysan', label: 'Raysan' },
  { value: 'koba', label: 'Koba' },
  { value: 'pdpu', label: 'PDPU / Knowledge Corridor' },
];

const QUICK_FILTERS = [
  'All Rentals',
  'GIFT City Corporate Suites',
  'Kudasan Family Homes',
  'Randesan 3 BHK',
  'Furnished Executive Apartments',
  'Commercial Office Spaces',
];

function mapLocalityNameToKey(name?: string): string {
  if (!name) return 'all';
  const lower = name.toLowerCase();
  if (lower.includes('gift')) return 'gift-city';
  if (lower.includes('kudasan')) return 'kudasan';
  if (lower.includes('randesan')) return 'randesan';
  if (lower.includes('sargasan')) return 'sargasan';
  if (lower.includes('raysan')) return 'raysan';
  if (lower.includes('koba')) return 'koba';
  if (lower.includes('pdpu') || lower.includes('gnlu')) return 'pdpu';
  return 'all';
}

export function RentPage({
  initialLocality,
  shortlist,
  compareIds,
  onToggleShortlist,
  onToggleCompare,
  onOpenDossier,
  onOpenModal,
}: RentPageProps) {
  const [locality, setLocality] = useState(
    mapLocalityNameToKey(initialLocality)
  );
  const [format, setFormat] = useState('all');
  const [furnishing, setFurnishing] = useState('all');
  const [budget, setBudget] = useState('all');
  const [quickFilter, setQuickFilter] = useState('All Rentals');

  useEffect(() => {
    if (initialLocality) {
      setLocality(mapLocalityNameToKey(initialLocality));
      setQuickFilter('All Rentals');
    }
  }, [initialLocality]);

  const filteredRentals = RENTAL_PROPERTIES.filter((item) => {
    const matchLoc = locality === 'all' || item.localityKey === locality;
    const matchFormat = format === 'all' || item.formatKey === format;
    const matchFurn =
      furnishing === 'all' || item.furnishingKey === furnishing;
    const matchBudget = budget === 'all' || item.budgetKey === budget;
    const matchQuick =
      quickFilter === 'All Rentals' ||
      (quickFilter === 'Randesan 3 BHK'
        ? item.localityKey === 'randesan' && item.formatKey === '3bhk'
        : item.categoryTag === quickFilter);
    return matchLoc && matchFormat && matchFurn && matchBudget && matchQuick;
  });

  const handleReset = () => {
    setLocality('all');
    setFormat('all');
    setFurnishing('all');
    setBudget('all');
    setQuickFilter('All Rentals');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6">
      {/* Hero */}
      <section className="pt-14 pb-10 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-3">
          Leasing &amp; Tenant Advisory
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-stone-900 leading-[1.12] mb-5">
          Rental Homes &amp; Commercial Spaces in Gandhinagar &amp; GIFT City
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Explore verified residential apartments, executive corporate rentals, and prime commercial workspaces across Kudasan, GIFT City, Randesan, Sargasan, PDPU, and the Gandhinagar–Ahmedabad corridor.
        </p>
      </section>

      {/* Filter Bar */}
      <section
        aria-label="Property Rental Filters"
        className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm mb-14"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          <div>
            <label
              htmlFor="rent-locality"
              className="block text-xs font-bold tracking-[0.1em] uppercase text-stone-500 mb-1.5"
            >
              Locality
            </label>
            <select
              id="rent-locality"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 px-3.5 py-2.5 text-sm font-medium text-stone-900 focus:border-amber-700 focus:outline-none"
            >
              {LOCALITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="rent-format"
              className="block text-xs font-bold tracking-[0.1em] uppercase text-stone-500 mb-1.5"
            >
              Property Type
            </label>
            <select
              id="rent-format"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 px-3.5 py-2.5 text-sm font-medium text-stone-900 focus:border-amber-700 focus:outline-none"
            >
              <option value="all">All Formats</option>
              <option value="2bhk">2 BHK Flat</option>
              <option value="3bhk">3 BHK Luxury Apartment</option>
              <option value="4bhk">4 BHK Penthouse / Villa</option>
              <option value="commercial">Commercial / Office Space</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="rent-furnishing"
              className="block text-xs font-bold tracking-[0.1em] uppercase text-stone-500 mb-1.5"
            >
              Furnishing Status
            </label>
            <select
              id="rent-furnishing"
              value={furnishing}
              onChange={(e) => setFurnishing(e.target.value)}
              className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 px-3.5 py-2.5 text-sm font-medium text-stone-900 focus:border-amber-700 focus:outline-none"
            >
              <option value="all">Any Furnishing</option>
              <option value="fully">Fully Furnished</option>
              <option value="semi">Semi-Furnished</option>
              <option value="unfurnished">Unfurnished</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="rent-budget"
              className="block text-xs font-bold tracking-[0.1em] uppercase text-stone-500 mb-1.5"
            >
              Monthly Rent Range
            </label>
            <select
              id="rent-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 px-3.5 py-2.5 text-sm font-medium text-stone-900 focus:border-amber-700 focus:outline-none"
            >
              <option value="all">Any Budget</option>
              <option value="20-35k">₹20,000 – ₹35,000 / mo</option>
              <option value="35-60k">₹35,000 – ₹60,000 / mo</option>
              <option value="60k+">₹60,000+ / mo (Executive/Luxury)</option>
            </select>
          </div>
        </div>

        {/* Quick Filter Buttons */}
        <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {QUICK_FILTERS.map((label) => {
              const active = quickFilter === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setQuickFilter(label)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-stone-900 text-amber-100'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-800 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </section>

      {/* Featured Rental Listings */}
      <section className="mb-16">
        <div className="mb-8">
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900 mb-2">
            Curated Rental Opportunities
          </h2>
          <p className="text-sm text-stone-600 tabular-nums">
            Showing <strong className="text-stone-900">{filteredRentals.length}</strong>{' '}
            verified {filteredRentals.length === 1 ? 'listing' : 'listings'}{' '}
            available for immediate and upcoming occupancy.
          </p>
        </div>

        {filteredRentals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRentals.map((item) => {
              const isSaved = shortlist.some((s) => s.id === item.id);
              const isComparing = compareIds.includes(item.id);
              const dossier = rentalPropertyToDossier(item);
              return (
                <article
                  key={item.id}
                  className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-amber-700/40"
                >
                  <button
                    type="button"
                    onClick={() => onOpenDossier(dossier)}
                    className="h-[210px] relative overflow-hidden bg-stone-100 text-left cursor-pointer group"
                  >
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-semibold">
                      <span className="text-amber-200 uppercase tracking-[0.1em]">
                        {item.tagType}
                      </span>
                      <span className="text-emerald-300">{item.status}</span>
                    </div>
                  </button>

                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-amber-800 mb-1.5">
                      {item.locationLabel}
                    </span>
                    <h3 className="text-lg font-bold text-stone-900 leading-snug mb-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenDossier(dossier)}
                        className="text-left hover:text-amber-800 transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed mb-4 flex-1">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs py-3 border-y border-stone-100 mb-5 text-stone-600 tabular-nums">
                      {item.specs.map((spec) => (
                        <span key={spec.label}>
                          <strong className="text-stone-900">
                            {spec.label}:
                          </strong>{' '}
                          {spec.value}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-xl font-bold text-stone-900 tabular-nums">
                          {item.priceFormatted}
                        </span>
                        <span className="text-xs text-stone-500"> / mo</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onToggleCompare(dossier)}
                          aria-pressed={isComparing}
                          aria-label={
                            isComparing
                              ? `Remove ${item.title} from comparison`
                              : `Add ${item.title} to comparison`
                          }
                          title={isComparing ? 'Remove from compare' : 'Compare'}
                          className={`p-2 rounded-xl border transition-colors cursor-pointer ${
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
                              id: item.id,
                              title: item.title,
                              location: item.locationLabel,
                              category: item.tagType,
                              price: `${item.priceFormatted} / mo`,
                              image: item.image,
                            })
                          }
                          aria-label={
                            isSaved
                              ? `Remove ${item.title} from shortlist`
                              : `Save ${item.title} to shortlist`
                          }
                          className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                            isSaved
                              ? 'bg-amber-50 border-amber-700 text-amber-900'
                              : 'border-stone-300 bg-white text-stone-600 hover:bg-stone-100'
                          }`}
                        >
                          {isSaved ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenModal(
                              'visit',
                              `${item.title} (${item.priceFormatted}/month)`
                            )
                          }
                          className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer"
                        >
                          Inquire
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="p-12 rounded-2xl bg-white border border-stone-200 text-center shadow-sm">
            <h3 className="font-serif-display text-2xl font-semibold text-stone-900">
              No rental listings match these criteria
            </h3>
            <p className="text-sm text-stone-600 mt-2">
              Reset your filters or share your lease requirement directly with our team.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 px-6 py-2.5 rounded-xl bg-stone-900 text-amber-100 text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer"
            >
              Show All Rentals
            </button>
          </div>
        )}
      </section>

      {/* Advisory & Checklist Section */}
      <section className="py-16 border-t border-stone-200">
        <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900 mb-2">
          Rental Due Diligence &amp; Lease Best Practices
        </h2>
        <p className="text-sm text-stone-600 mb-8">
          Ensure transparency, legal compliance, and peaceful occupancy throughout your lease term.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-stone-200 rounded-2xl p-7 shadow-xs">
            <h4 className="text-[17px] font-bold text-amber-800 mb-3">
              For Prospective Tenants
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-600 leading-relaxed list-disc list-inside">
              <li>
                <strong className="text-stone-900">Rent vs Maintenance:</strong>{' '}
                Verify whether society maintenance is included or billed separately.
              </li>
              <li>
                <strong className="text-stone-900">Security Deposit:</strong>{' '}
                Confirm refundable deposit amount and clear refund timelines.
              </li>
              <li>
                <strong className="text-stone-900">Agreement &amp; Police KYC:</strong>{' '}
                Execute an 11-month registered leave &amp; license agreement.
              </li>
              <li>
                <strong className="text-stone-900">Condition Inventory:</strong>{' '}
                Document meter readings, appliances, and fixtures prior to handover.
              </li>
            </ul>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-7 shadow-xs">
            <h4 className="text-[17px] font-bold text-amber-800 mb-3">
              For Property Owners / Landlords
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-600 leading-relaxed list-disc list-inside">
              <li>
                <strong className="text-stone-900">Tenant Profiling:</strong>{' '}
                Screen prospective tenants with employment and KYC credentials.
              </li>
              <li>
                <strong className="text-stone-900">Formal Agreements:</strong>{' '}
                Include structured lock-in periods, notice terms, and escalations.
              </li>
              <li>
                <strong className="text-stone-900">Routine Inspections:</strong>{' '}
                Schedule periodic property checkups by mutual agreement.
              </li>
              <li>
                <strong className="text-stone-900">Direct Transfers:</strong>{' '}
                Establish banking transfers for timely monthly rental reconciliation.
              </li>
            </ul>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-7 shadow-xs">
            <h4 className="text-[17px] font-bold text-amber-800 mb-3">
              How Saiven Realty Helps
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-600 leading-relaxed list-disc list-inside">
              <li>
                <strong className="text-stone-900">Curated Shortlisting:</strong>{' '}
                Matching commute, budget, and layout preferences in Gandhinagar.
              </li>
              <li>
                <strong className="text-stone-900">Accompanied Visits:</strong>{' '}
                Site visits coordinated from our office at Siddhraj Z Square, Kudasan.
              </li>
              <li>
                <strong className="text-stone-900">Lease Facilitation:</strong>{' '}
                Coordinating formal documentation and tenant verification steps.
              </li>
              <li>
                <strong className="text-stone-900">Corporate Relocation:</strong>{' '}
                End-to-end leasing support for multinational firms in GIFT City.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Rental FAQs */}
      <FaqAccordion
        title="Frequently Asked Questions on Rentals"
        subtitle="Practical answers for tenants, corporate seekers, and landlords in Gandhinagar & GIFT City."
        items={RENT_FAQS}
      />
    </div>
  );
}
