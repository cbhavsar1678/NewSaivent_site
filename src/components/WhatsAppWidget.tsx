import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { COMPANY_INFO, buildWhatsAppUrl } from '../data/portalData';

interface WhatsAppWidgetProps {
  hasCompareBar?: boolean;
}

const QUICK_TOPICS = [
  {
    label: 'Buy 3/4 BHK Flat, Villa or Plot',
    message:
      'Hello Saiven Realty, I am looking to buy a property in Gandhinagar / GIFT City. Please share available verified options.',
  },
  {
    label: 'Rent / GIFT City Corporate Lease',
    message:
      'Hello Saiven Realty, I am looking for a rental home or workspace near GIFT City / Gandhinagar.',
  },
  {
    label: 'Schedule Private Site Visit',
    message:
      'Hello Saiven Realty, I would like to schedule a site visit with your Kudasan advisory desk.',
  },
  {
    label: 'List / Sell My Property',
    message:
      'Hello Saiven Realty, I would like to list my property in Gandhinagar / GIFT City with your team.',
  },
];

export function WhatsAppWidget({ hasCompareBar = false }: WhatsAppWidgetProps) {
  const [open, setOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');

  const bottomOffsetClass = hasCompareBar ? 'bottom-20' : 'bottom-5';

  return (
    <div
      className={`fixed right-5 ${bottomOffsetClass} z-[75] flex flex-col items-end gap-3 transition-all duration-200`}
    >
      {open && (
        <div
          role="dialog"
          aria-label="WhatsApp Support with Saiven Realty"
          className="w-[320px] sm:w-[350px] rounded-2xl bg-white border border-stone-200 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-emerald-800 text-white px-5 py-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-emerald-200">
                WhatsApp Advisory Desk
              </p>
              <h3 className="font-serif-display text-xl font-semibold leading-tight mt-0.5">
                Saiven Realty · Kudasan
              </h3>
              <p className="text-[11px] text-emerald-100 mt-1 tabular-nums">
                {COMPANY_INFO.phoneDisplay} · {COMPANY_INFO.hours}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp support panel"
              className="p-1.5 rounded-lg text-emerald-100 hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Topic Options */}
          <div className="p-4 bg-[#FAF8F5] space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-stone-500">
              Start a Direct Chat
            </p>
            {QUICK_TOPICS.map((topic) => (
              <a
                key={topic.label}
                href={buildWhatsAppUrl(topic.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 hover:border-emerald-600 text-xs font-semibold text-stone-800 hover:text-emerald-900 transition-colors"
              >
                {topic.label} →
              </a>
            ))}
          </div>

          {/* Custom Message Input */}
          <div className="p-4 bg-white border-t border-stone-200">
            <label
              htmlFor="wa-custom-msg"
              className="block text-[11px] font-semibold text-stone-600 mb-1.5"
            >
              Or type your question
            </label>
            <div className="flex gap-2">
              <input
                id="wa-custom-msg"
                type="text"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="e.g., 3 BHK in Kudasan..."
                className="flex-1 min-w-0 rounded-xl border border-stone-300 bg-[#FAF8F5] px-3 py-2 text-xs text-stone-900 placeholder:text-stone-400 focus:border-emerald-700 focus:outline-none"
              />
              <a
                href={buildWhatsAppUrl(
                  customMessage.trim() ||
                    'Hello Saiven Realty, I have a real estate inquiry for Gandhinagar / GIFT City.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Send message on WhatsApp"
                className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white inline-flex items-center justify-center transition-colors shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open WhatsApp support"
        className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-xl border border-emerald-600/40 transition-all cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-xs font-bold tracking-[0.06em] uppercase hidden sm:inline">
          WhatsApp Support
        </span>
      </button>
    </div>
  );
}
