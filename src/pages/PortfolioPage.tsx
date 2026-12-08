import { useEffect, useState } from 'react';
import { Bookmark, Check, GitCompareArrows } from 'lucide-react';
import type {
  ModalMode,
  PortfolioProject,
  PropertyDossier,
  ShortlistItem,
} from '../types';
import {
  PORTFOLIO_FAQS,
  PORTFOLIO_PROJECTS,
  TRACK_RECORD_STATS,
  portfolioProjectToDossier,
} from '../data/portalData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { GallerySection } from '../components/GallerySection';
import { FaqAccordion } from '../components/FaqAccordion';

interface PortfolioPageProps {
  initialCategory?: string;
  shortlist: ShortlistItem[];
  compareIds: string[];
  onToggleShortlist: (item: ShortlistItem) => void;
  onToggleCompare: (dossier: PropertyDossier) => void;
  onOpenDossier: (dossier: PropertyDossier) => void;
  onOpenModal: (mode: ModalMode, prefill?: string) => void;
}

const PORTFOLIO_CATEGORIES: ('All Projects' | PortfolioProject['category'])[] = [
  'All Projects',
  'Luxury Residences',
  'GIFT City Commercial',
  'Villas & Penthouses',
  'Residential NA Plots',
];

export function PortfolioPage({
  initialCategory,
  shortlist,
  compareIds,
  onToggleShortlist,
  onToggleCompare,
  onOpenDossier,
  onOpenModal,
}: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<
    'All Projects' | PortfolioProject['category']
  >(
    PORTFOLIO_CATEGORIES.includes(
      initialCategory as PortfolioProject['category']
    )
      ? (initialCategory as PortfolioProject['category'])
      : 'All Projects'
  );

  useEffect(() => {
    if (
      initialCategory &&
      PORTFOLIO_CATEGORIES.includes(
        initialCategory as PortfolioProject['category']
      )
    ) {
      setActiveCategory(initialCategory as PortfolioProject['category']);
    }
  }, [initialCategory]);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="max-w-[1200px] mx-auto px-6">
      {/* Hero */}
      <section className="pt-14 pb-10 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-3">
          Curated Developments &amp; Estates
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-stone-900 leading-[1.12] mb-5">
          Real Estate Portfolio &amp; Landmark Projects
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Explore our track record of architectural excellence, signature residential communities, Grade-A commercial workspaces, and prime residential land parcels across Gandhinagar and GIFT City.
        </p>
      </section>

      {/* Stats Ribbon */}
      <section
        aria-label="Saiven Realty Track Record"
        className="grid grid-cols-2 lg:grid-cols-4 gap-5 p-6 bg-white border border-stone-200 rounded-2xl shadow-xs mb-12 text-center"
      >
        {TRACK_RECORD_STATS.map((stat) => (
          <div key={stat.label}>
            <h3 className="font-serif-display text-3xl sm:text-4xl font-semibold text-amber-800 tabular-nums">
              {stat.value}
            </h3>
            <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-stone-500 mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* Category Filter Tabs */}
      <nav
        aria-label="Portfolio Categories"
        className="flex flex-wrap justify-center gap-2.5 mb-11"
      >
        {PORTFOLIO_CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-stone-900 text-amber-100'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              {category}
            </button>
          );
        })}
      </nav>

      {/* Projects Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
        {filteredProjects.map((project) => {
          const isSaved = shortlist.some((s) => s.id === project.id);
          const isComparing = compareIds.includes(project.id);
          const dossier = portfolioProjectToDossier(project);
          return (
            <article
              key={project.id}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-amber-700/40"
            >
              <button
                type="button"
                onClick={() => onOpenDossier(dossier)}
                className="h-[225px] relative overflow-hidden bg-stone-100 text-left cursor-pointer group"
              >
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-amber-200 uppercase tracking-[0.1em]">
                    {project.status}
                  </span>
                  <span className="text-white/90">{project.approval}</span>
                </div>
              </button>

              <div className="p-6 flex flex-col flex-1">
                <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-amber-800 mb-1.5">
                  {project.location}
                </span>
                <h3 className="text-xl font-bold text-stone-900 leading-snug mb-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenDossier(dossier)}
                    className="text-left hover:text-amber-800 transition-colors cursor-pointer"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                <div className="grid grid-cols-2 gap-2.5 text-xs py-3.5 border-y border-stone-100 mb-5 text-stone-600 tabular-nums">
                  {project.specs.map((spec) => (
                    <span key={spec.label}>
                      <strong className="text-stone-900">{spec.label}:</strong>{' '}
                      {spec.value}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="text-base sm:text-lg font-bold text-stone-900 tabular-nums">
                    {project.price}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onToggleCompare(dossier)}
                      aria-pressed={isComparing}
                      aria-label={
                        isComparing
                          ? `Remove ${project.title} from comparison`
                          : `Add ${project.title} to comparison`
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
                          id: project.id,
                          title: project.title,
                          location: project.location,
                          category: project.category,
                          price: project.price,
                          image: project.image,
                        })
                      }
                      aria-label={
                        isSaved
                          ? `Remove ${project.title} from shortlist`
                          : `Save ${project.title} to shortlist`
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
                      onClick={() => onOpenDossier(dossier)}
                      className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {project.ctaLabel}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Architectural Image Gallery */}
      <GallerySection
        title="Curated Project Photography Gallery"
        subtitle="Inspect architectural elevations, interiors, and master-planned communities in full resolution."
        onOpenModal={onOpenModal}
      />

      {/* Institutional Due Diligence Advisory Box */}
      <section className="bg-white border border-stone-200 rounded-2xl p-8 sm:p-10 shadow-xs my-14">
        <h2 className="font-serif-display text-3xl font-semibold text-stone-900 mb-4">
          Institutional Due Diligence on Every Project
        </h2>
        <p className="text-sm text-stone-600 leading-relaxed mb-4">
          At Saiven Realty, every residential development, commercial floor plate, and land parcel in our portfolio is evaluated through a strict legal and statutory diligence framework before presentation to clients. We independently verify the chain of title, Non-Agricultural (NA) permissions, approved Town Planning (TP) layout schemes, and Gujarat RERA filings.
        </p>
        <p className="text-sm text-stone-600 leading-relaxed">
          Whether acquiring an investment asset in GIFT City&apos;s rapidly expanding international zone or a peaceful permanent family residence in Kudasan or Randesan, our advisors provide comprehensive documentation dossiers—including sanctioned plans, payment milestones, and statutory cost forecasts—ensuring your capital is deployed with clarity and security.
        </p>
      </section>

      {/* Portfolio FAQ */}
      <FaqAccordion
        title="Frequently Asked Questions on Our Portfolio"
        subtitle="Clear answers regarding project verification, developer credentials, and acquisition advisory."
        items={PORTFOLIO_FAQS}
      />
    </div>
  );
}
