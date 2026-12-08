import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryItem, ModalMode } from '../types';
import { GALLERY_ITEMS } from '../data/portalData';
import { ImageWithFallback } from './ImageWithFallback';

interface GallerySectionProps {
  title?: string;
  subtitle?: string;
  onOpenModal: (mode: ModalMode, prefill?: string) => void;
}

const CATEGORIES: ('All' | GalleryItem['category'])[] = [
  'All',
  'Residences',
  'Villas',
  'Commercial',
  'Interiors',
  'Plotted Estates',
];

export function GallerySection({
  title = 'Architectural Showcase & Property Gallery',
  subtitle = 'Explore completed landmarks, sky residences, private courtyard villas, and GIFT City commercial towers across our Gandhinagar portfolio.',
  onOpenModal,
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const currentItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      aria-labelledby="gallery-heading"
      className="py-16 border-t border-stone-200"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-2">
            Visual Portfolio
          </p>
          <h2
            id="gallery-heading"
            className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900"
          >
            {title}
          </h2>
          <p className="mt-3 text-sm text-stone-600 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter gallery by architecture category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-stone-900 text-amber-100'
                    : 'bg-white text-stone-700 border border-stone-200 hover:border-amber-700/50 hover:text-amber-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Asymmetric Editorial Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, idx) => {
          const isLead = activeCategory === 'All' && idx === 0;
          return (
            <article
              key={item.id}
              className={`group relative rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md hover:border-amber-700/40 ${
                isLead ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-700"
                aria-label={`Inspect ${item.title} in full-screen gallery`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-stone-100 ${
                    isLead ? 'h-[300px] sm:h-[380px]' : 'h-[260px] sm:h-[300px]'
                  }`}
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Measured gradient scrim for WCAG AA text legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-stone-900 flex items-center justify-center shadow-sm group-hover:bg-amber-700 group-hover:text-white transition-colors">
                    <Expand className="w-4 h-4" />
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-amber-200 mb-1.5">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-white/85">{item.location}</span>
                    </div>
                    <h3 className="font-serif-display text-2xl font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-white/80 line-clamp-2 max-w-xl">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {currentItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          className="fixed inset-0 z-[100] bg-stone-950/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          {/* Top Bar */}
          <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4">
            <div className="text-xs tracking-[0.16em] uppercase text-stone-300 tabular-nums">
              <span className="text-amber-300 font-semibold">
                {String(lightboxIndex + 1).padStart(2, '0')}
              </span>{' '}
              / {String(filteredItems.length).padStart(2, '0')} ·{' '}
              {currentItem.category}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery lightbox"
              className="p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image + Nav Arrows */}
          <div className="max-w-6xl w-full mx-auto my-4 flex-1 min-h-0 flex items-center justify-center relative">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredItems.length) %
                    filteredItems.length
                )
              }
              aria-label="Previous image"
              className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-stone-900/80 border border-white/20 text-white hover:border-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="w-full max-h-[62vh] rounded-xl overflow-hidden border border-white/15 bg-stone-950 flex items-center justify-center">
              <ImageWithFallback
                src={currentItem.image}
                alt={currentItem.title}
                fallbackTitle={currentItem.title}
                className="max-h-[62vh] w-full object-contain bg-stone-950"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
              }
              aria-label="Next image"
              className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-stone-900/80 border border-white/20 text-white hover:border-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Caption & Filmstrip */}
          <div className="max-w-6xl w-full mx-auto space-y-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t border-white/15 pt-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-amber-300">
                  {currentItem.location}
                </p>
                <h3 className="font-serif-display text-2xl sm:text-3xl text-white mt-0.5">
                  {currentItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-2xl">
                  {currentItem.caption}
                </p>
                <p className="text-xs text-stone-400 mt-1">
                  {currentItem.specs}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const titleToInquire = `${currentItem.title} (${currentItem.location})`;
                  setLightboxIndex(null);
                  onOpenModal('visit', titleToInquire);
                }}
                className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Request Project Dossier
              </button>
            </div>

            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {filteredItems.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`relative h-14 w-22 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    idx === lightboxIndex
                      ? 'border-amber-400 opacity-100'
                      : 'border-transparent opacity-50 hover:opacity-85'
                  }`}
                  aria-label={`View ${thumb.title}`}
                >
                  <ImageWithFallback
                    src={thumb.image}
                    alt={thumb.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
