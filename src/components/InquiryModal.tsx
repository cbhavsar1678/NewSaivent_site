import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Trash2, X } from 'lucide-react';
import type { ModalMode, ShortlistItem } from '../types';
import {
  COMPANY_INFO,
  MICRO_MARKETS,
  buildWhatsAppUrl,
} from '../data/portalData';

interface InquiryModalProps {
  isOpen: boolean;
  mode: ModalMode;
  prefillSubject: string;
  shortlist: ShortlistItem[];
  onClose: () => void;
  onModeChange: (mode: ModalMode) => void;
  onRemoveShortlist: (id: string) => void;
  onClearShortlist: () => void;
}

export function InquiryModal({
  isOpen,
  mode,
  prefillSubject,
  shortlist,
  onClose,
  onModeChange,
  onRemoveShortlist,
  onClearShortlist,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefillSubject);
  const [locality, setLocality] = useState('Kudasan');
  const [budget, setBudget] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSubject(
        prefillSubject ||
          (shortlist.length > 0
            ? shortlist.map((s) => s.title).join(', ')
            : '')
      );
      setSubmitted(false);
      setError('');
    }
  }, [isOpen, prefillSubject, shortlist]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your full name and phone or WhatsApp number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const titleByMode: Record<ModalMode, string> = {
    visit: 'Schedule Site Visit & Shortlist Desk',
    requirement: 'Post Your Property Requirement',
    property: 'List Your Property with Saiven Realty',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      className="fixed inset-0 z-[90] bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FAF8F5] text-stone-900 border border-stone-200 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl my-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-amber-800">
              Saiven Realty Advisory Desk
            </p>
            <h2
              id="modal-heading"
              className="font-serif-display text-2xl sm:text-3xl font-semibold text-stone-900 mt-1"
            >
              {titleByMode[mode]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl text-stone-500 hover:text-stone-900 hover:bg-stone-200/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap gap-2 mt-4">
          {(
            [
              { id: 'visit', label: `Visit & Shortlist (${shortlist.length})` },
              { id: 'requirement', label: 'Post Requirement' },
              { id: 'property', label: 'Post Property' },
            ] as { id: ModalMode; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                onModeChange(tab.id);
                setSubmitted(false);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                mode === tab.id
                  ? 'bg-stone-900 text-amber-100'
                  : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Shortlist Preview inside Visit mode */}
        {mode === 'visit' && shortlist.length > 0 && (
          <div className="mt-5 p-4 rounded-xl bg-white border border-stone-200">
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="font-bold text-amber-800 uppercase tracking-[0.1em]">
                Shortlisted Properties ({shortlist.length})
              </span>
              <button
                type="button"
                onClick={onClearShortlist}
                className="text-stone-500 hover:text-amber-800 font-medium transition-colors cursor-pointer"
              >
                Clear All
              </button>
            </div>
            <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
              {shortlist.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-2 px-3 rounded-lg bg-[#FAF8F5] border border-stone-200/80 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-stone-900 truncate">
                      {item.title}
                    </p>
                    <p className="text-stone-500 truncate">
                      {item.location} · {item.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveShortlist(item.id)}
                    aria-label={`Remove ${item.title} from shortlist`}
                    className="p-1.5 text-stone-400 hover:text-red-700 transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Confirmation State or Form */}
        {submitted ? (
          <div className="mt-6 p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
            <h3 className="font-serif-display text-2xl font-semibold text-stone-900">
              Request Logged with Kudasan Desk
            </h3>
            <p className="text-sm text-stone-700 leading-relaxed">
              Thank you, <strong className="text-stone-900">{name}</strong>. Our
              advisory team at Siddhraj Z Square will reach out on{' '}
              <span className="text-amber-900 font-semibold tabular-nums">
                {phone}
              </span>{' '}
              shortly regarding{' '}
              {subject ? (
                <strong className="text-stone-900">{subject}</strong>
              ) : (
                `your ${locality} inquiry`
              )}
              .
            </p>
            <p className="text-xs text-stone-600">
              Need immediate assistance? Call{' '}
              <a
                href={COMPANY_INFO.phoneHref}
                className="text-amber-800 font-semibold underline tabular-nums"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  `Hello Saiven Realty, my name is ${name || 'a client'}. I just submitted an inquiry regarding ${subject || locality}${budget ? ` (Budget: ${budget})` : ''}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold tracking-[0.08em] uppercase transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Send via WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-stone-900 text-amber-100 text-xs font-semibold tracking-[0.12em] uppercase hover:bg-stone-800 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === 'visit' && (
              <div>
                <label
                  htmlFor="modal-subject"
                  className="block text-xs font-semibold text-stone-700 mb-1.5"
                >
                  Property or Project of Interest
                </label>
                <input
                  id="modal-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., The Horizon Sky Residences, GIFT City"
                  className="w-full rounded-xl bg-white border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-xs font-semibold text-stone-700 mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Rajesh Shah"
                  className="w-full rounded-xl bg-white border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-xs font-semibold text-stone-700 mb-1.5"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl bg-white border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="modal-locality"
                  className="block text-xs font-semibold text-stone-700 mb-1.5"
                >
                  Micro-Market
                </label>
                <select
                  id="modal-locality"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full rounded-xl bg-white border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                >
                  {MICRO_MARKETS.map((loc) => (
                    <option key={loc.name} value={loc.name}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="modal-budget"
                  className="block text-xs font-semibold text-stone-700 mb-1.5"
                >
                  {mode === 'property' ? 'Expected Price / Rent' : 'Budget / Email'}
                </label>
                {mode === 'visit' ? (
                  <input
                    id="modal-budget"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full rounded-xl bg-white border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
                  />
                ) : (
                  <input
                    id="modal-budget"
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="e.g., ₹1.2 Cr – ₹2.5 Cr"
                    className="w-full rounded-xl bg-white border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
                  />
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-notes"
                className="block text-xs font-semibold text-stone-700 mb-1.5"
              >
                Preferred Visit Window / Specifications
              </label>
              <textarea
                id="modal-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share preferred configuration, carpet area, timeline, or RERA documentation requests..."
                className="w-full rounded-xl bg-white border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none resize-none"
              />
            </div>

            {error && (
              <p className="text-xs text-red-800 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="submit"
                className="flex-1 py-3.5 px-6 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer"
              >
                Submit to Advisory Desk
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hello Saiven Realty, I have a ${mode} inquiry for ${subject || locality}${notes ? `: ${notes}` : '.'}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold tracking-[0.1em] uppercase inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
