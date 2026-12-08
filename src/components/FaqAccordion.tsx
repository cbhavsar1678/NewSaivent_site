import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { FaqItem } from '../types';

interface FaqAccordionProps {
  title: string;
  subtitle: string;
  items: FaqItem[];
}

export function FaqAccordion({ title, subtitle, items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 border-t border-stone-200">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900 mb-3">
          {title}
        </h2>
        <p className="text-sm text-stone-600">{subtitle}</p>
      </div>

      <div className="max-w-[900px] mx-auto space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className={`rounded-2xl border transition-colors duration-200 overflow-hidden bg-white shadow-sm ${
                isOpen
                  ? 'border-amber-600/50'
                  : 'border-stone-200 hover:border-stone-300'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 text-[15px] font-semibold text-stone-900 hover:text-amber-800 transition-colors cursor-pointer"
              >
                <span>{item.question}</span>
                <span className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center shrink-0">
                  <Plus
                    className={`w-4 h-4 text-amber-800 transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  />
                </span>
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-[14px] text-stone-600 leading-relaxed border-t border-stone-100 pt-4">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
