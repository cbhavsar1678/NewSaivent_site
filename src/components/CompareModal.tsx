import { useEffect } from 'react';
import { GitCompareArrows, Trash2, X } from 'lucide-react';
import type { ModalMode, PropertyDossier } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface CompareModalProps {
  items: PropertyDossier[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onOpenModal: (mode: ModalMode, prefill?: string) => void;
}

export function CompareModal({
  items,
  isOpen,
  onOpen,
  onClose,
  onRemove,
  onClear,
  onOpenModal,
}: CompareModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (items.length === 0) return null;

  const combinedTitles = items.map((i) => `${i.title} (${i.microMarket})`).join(', ');

  return (
    <>
      {/* Compact Sticky Compare Tray (slim height, unobtrusive on mobile & desktop) */}
      {!isOpen && (
        <div
          role="region"
          aria-label="Property comparison tray"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[90] w-[calc(100%-24px)] max-w-3xl rounded-2xl bg-stone-900 text-stone-100 border border-stone-700 shadow-2xl px-4 py-3 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-700/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-300">
              <GitCompareArrows className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-[0.08em] uppercase text-amber-200 tabular-nums">
                Compare Properties ({items.length}/3)
              </p>
              <p className="text-xs text-stone-300 truncate">
                {items.map((item) => item.title).join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClear}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-400 hover:text-white transition-colors cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={onOpen}
              className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-bold tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap"
            >
              Compare Now
            </button>
          </div>
        </div>
      )}

      {/* Full Side-by-Side Comparison Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
          className="fixed inset-0 z-[125] bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <div
            className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FAF8F5] border border-stone-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200">
              <div>
                <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-amber-800">
                  Side-by-Side Evaluation
                </p>
                <h2
                  id="compare-modal-title"
                  className="font-serif-display text-2xl sm:text-3xl font-semibold text-stone-900"
                >
                  Property Comparison Matrix
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClear();
                    onClose();
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-xs font-semibold text-stone-700 transition-colors cursor-pointer"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close comparison matrix"
                  className="p-2 rounded-xl border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-xs">
                <table className="w-full text-left border-collapse text-sm min-w-[640px]">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-50/70 align-top">
                      <th className="py-5 px-5 w-40 text-xs font-bold uppercase tracking-[0.1em] text-stone-500">
                        Parameter
                      </th>
                      {items.map((item) => (
                        <th key={item.id} className="py-5 px-5 min-w-[210px]">
                          <div className="aspect-[16/10] rounded-xl overflow-hidden border border-stone-200 bg-stone-100 mb-3">
                            <ImageWithFallback
                              src={item.images[0]}
                              alt={item.title}
                              fallbackTitle={item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-amber-800">
                            {item.microMarket}
                          </p>
                          <p className="font-serif-display text-xl font-semibold text-stone-900 leading-snug mt-0.5">
                            {item.title}
                          </p>
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-stone-500 hover:text-red-700 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" /> Remove
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-stone-200 tabular-nums">
                    <tr>
                      <td className="py-4 px-5 font-semibold text-stone-600 bg-stone-50/40">
                        Indicative Price
                      </td>
                      {items.map((item) => (
                        <td
                          key={item.id}
                          className="py-4 px-5 font-bold text-stone-900 text-base"
                        >
                          {item.price}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-4 px-5 font-semibold text-stone-600 bg-stone-50/40">
                        Category
                      </td>
                      {items.map((item) => (
                        <td key={item.id} className="py-4 px-5 text-stone-800">
                          {item.category}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-4 px-5 font-semibold text-stone-600 bg-stone-50/40">
                        Location
                      </td>
                      {items.map((item) => (
                        <td key={item.id} className="py-4 px-5 text-stone-800">
                          {item.location}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-4 px-5 font-semibold text-stone-600 bg-stone-50/40">
                        Stage / Status
                      </td>
                      {items.map((item) => (
                        <td key={item.id} className="py-4 px-5 text-stone-800">
                          {item.status}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-4 px-5 font-semibold text-stone-600 bg-stone-50/40">
                        RERA / Compliance
                      </td>
                      {items.map((item) => (
                        <td
                          key={item.id}
                          className="py-4 px-5 text-amber-900 font-medium"
                        >
                          {item.approval}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-4 px-5 font-semibold text-stone-600 bg-stone-50/40 align-top">
                        Key Specifications
                      </td>
                      {items.map((item) => (
                        <td key={item.id} className="py-4 px-5 align-top">
                          <ul className="space-y-1.5 text-xs text-stone-700">
                            {item.specs.map((spec) => (
                              <li key={spec.label}>
                                <strong className="text-stone-900">
                                  {spec.label}:
                                </strong>{' '}
                                {spec.value}
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-stone-600">
                  Tip: You can add up to 3 listings across Buy, Rent, and Portfolio to compare side by side.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModal('visit', `Combined Site Visit: ${combinedTitles}`);
                  }}
                  className="px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                >
                  Schedule Combined Site Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
