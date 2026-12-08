import { useEffect, useState } from 'react';
import {
  Bookmark,
  Calculator,
  Check,
  GitCompareArrows,
  MapPin,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ModalMode, PageRoute, PropertyDossier, ShortlistItem } from '../types';
import {
  LOCALITY_CLUSTERS,
  MICRO_MARKETS,
  buildWhatsAppUrl,
} from '../data/portalData';
import { ImageWithFallback } from './ImageWithFallback';

interface PropertyDetailModalProps {
  dossier: PropertyDossier | null;
  isSaved: boolean;
  isComparing: boolean;
  onClose: () => void;
  onToggleShortlist: (item: ShortlistItem) => void;
  onToggleCompare: (dossier: PropertyDossier) => void;
  onOpenModal: (mode: ModalMode, prefill?: string) => void;
  onNavigate: (route: PageRoute) => void;
}

function estimateMonthlyEmi(priceLakhs: number): string {
  const principal = priceLakhs * 100000 * 0.8; // 80% LTV
  const r = 8.5 / 12 / 100;
  const n = 20 * 12;
  const factor = Math.pow(1 + r, n);
  const emi = (principal * r * factor) / (factor - 1);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(emi));
}

export function PropertyDetailModal({
  dossier,
  isSaved,
  isComparing,
  onClose,
  onToggleShortlist,
  onToggleCompare,
  onOpenModal,
  onNavigate,
}: PropertyDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [dossier?.id]);

  useEffect(() => {
    if (!dossier) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dossier, onClose]);

  if (!dossier) return null;

  const images = dossier.images.length > 0 ? dossier.images : [''];
  const currentImage = images[activeImageIdx] || images[0];
  const localityMeta = MICRO_MARKETS.find(
    (m) => m.name.toLowerCase() === dossier.microMarket.toLowerCase()
  );
  const clusterMeta = localityMeta
    ? LOCALITY_CLUSTERS.find((c) => c.id === localityMeta.cluster)
    : undefined;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-modal-title"
      className="fixed inset-0 z-[120] bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FAF8F5] border border-stone-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-800">
            <span>{dossier.category}</span>
            <span aria-hidden="true" className="text-stone-400">
              ·
            </span>
            <span className="text-stone-600">{dossier.status}</span>
            <span aria-hidden="true" className="text-stone-400">
              ·
            </span>
            <span className="text-stone-600">{dossier.approval}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close property dossier"
            className="p-2 rounded-xl border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* Gallery & Header Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* Multi-photo switcher */}
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-stone-200 bg-stone-100">
                <ImageWithFallback
                  src={currentImage}
                  alt={dossier.title}
                  fallbackTitle={dossier.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-3 gap-3 mt-3">
                  {images.map((img, idx) => {
                    const active = idx === activeImageIdx;
                    return (
                      <button
                        key={`${img}-${idx}`}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        aria-label={`View photo ${idx + 1} of ${dossier.title}`}
                        className={`aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          active
                            ? 'border-amber-700 ring-2 ring-amber-700/20'
                            : 'border-stone-200 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <ImageWithFallback
                          src={img}
                          alt={`${dossier.title} view ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Primary Info & Price Column */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                  <span>{dossier.location}</span>
                </p>

                <h2
                  id="dossier-modal-title"
                  className="font-serif-display text-3xl sm:text-[34px] font-semibold text-stone-900 leading-tight"
                >
                  {dossier.title}
                </h2>

                <div className="mt-4 pt-4 border-t border-stone-200">
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-stone-500">
                    {dossier.kind === 'rent' ? 'Monthly Rental' : 'Indicative Price'}
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-stone-900 tabular-nums mt-0.5">
                    {dossier.price}
                  </p>

                  {dossier.numericEstimateLakhs && dossier.kind !== 'rent' && (
                    <div className="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold text-amber-900 uppercase tracking-[0.08em]">
                          Est. EMI (80% Loan · 8.5% · 20 Yrs)
                        </p>
                        <p className="text-base font-bold text-stone-900 tabular-nums">
                          {estimateMonthlyEmi(dossier.numericEstimateLakhs)} / month
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigate('/buying-guide');
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:text-amber-950 cursor-pointer shrink-0"
                      >
                        <Calculator className="w-3.5 h-3.5" />
                        Stamp Duty
                      </button>
                    </div>
                  )}
                </div>

                <p className="mt-4 text-sm text-stone-600 leading-relaxed">
                  {dossier.summary}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-5 border-t border-stone-200 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModal('visit', `${dossier.title} (${dossier.location})`);
                  }}
                  className="w-full py-3 px-5 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer"
                >
                  Schedule Private Site Visit
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hello Saiven Realty, I am interested in "${dossier.title}" in ${dossier.location} (${dossier.price}). Please share current availability and official documentation details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold tracking-[0.1em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Inquiry
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onToggleShortlist({
                        id: dossier.id,
                        title: dossier.title,
                        location: dossier.location,
                        category: dossier.category,
                        price: dossier.price,
                        image: images[0],
                      })
                    }
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-amber-50 border-amber-700 text-amber-900'
                        : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Saved
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" /> Save
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleCompare(dossier)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isComparing
                        ? 'bg-stone-900 border-stone-900 text-amber-100'
                        : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <GitCompareArrows className="w-3.5 h-3.5" />
                    {isComparing ? 'In Compare' : 'Compare'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Specifications Grid */}
          <div className="mt-8 pt-6 border-t border-stone-200">
            <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-amber-800 mb-4">
              Key Specifications &amp; Compliance
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {dossier.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="p-4 rounded-xl bg-white border border-stone-200 shadow-xs"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-stone-500">
                    {spec.label}
                  </p>
                  <p className="text-sm font-bold text-stone-900 mt-1 tabular-nums">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Micro-Market Context (Exact data from saiven_realty_homepage.html) */}
          {localityMeta && (
            <div className="mt-6 p-5 rounded-2xl bg-white border border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-amber-800">
                  {localityMeta.name} Micro-Market
                </p>
                <p className="text-xs text-stone-700 mt-1.5 leading-relaxed">
                  {localityMeta.note}
                </p>
              </div>
              {clusterMeta && (
                <div>
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-stone-500">
                    Corridor Cluster: {clusterMeta.title}
                  </p>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                    {clusterMeta.description}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Advisory Note */}
          <div className="mt-5 flex items-start gap-2.5 text-xs text-stone-500">
            <ShieldCheck className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Sanctioned layout drawings, GujRERA disclosures, NA/TP extracts, and latest floor-wise availability are collated by our Kudasan advisory desk during your private consultation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
