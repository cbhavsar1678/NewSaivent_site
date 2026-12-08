import type { ModalMode, PageRoute } from '../types';
import {
  BUYING_GUIDE_FAQS,
  BUYING_GUIDE_STEPS,
  STATUTORY_COSTS,
} from '../data/portalData';
import { FaqAccordion } from '../components/FaqAccordion';
import { GujaratCalculator } from '../components/GujaratCalculator';

interface BuyingGuidePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (mode: ModalMode, prefill?: string) => void;
}

export function BuyingGuidePage({
  onNavigate,
  onOpenModal,
}: BuyingGuidePageProps) {
  return (
    <div className="max-w-[1100px] mx-auto px-6">
      {/* Hero */}
      <section className="pt-14 pb-12 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-3">
          Due Diligence &amp; Acquisition Blueprint
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-stone-900 leading-[1.12] mb-5">
          Home Buying Guide for Gandhinagar, GIFT City &amp; Corridor
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Acquiring real estate in Gujarat involves critical statutory, legal, and financial checks. This authoritative guide outlines the step-by-step framework to navigate Gujarat RERA, title chains, carpet area calculations, and stamp duty.
        </p>
      </section>

      {/* 6-Step Acquisition Framework */}
      <section className="space-y-5 mb-16">
        {BUYING_GUIDE_STEPS.map((step) => (
          <article
            key={step.num}
            className="bg-white border border-stone-200 hover:border-amber-700/40 transition-colors rounded-2xl p-7 sm:p-8 shadow-xs grid grid-cols-1 md:grid-cols-[80px_1fr] gap-4 md:gap-6 items-start"
          >
            <div className="font-serif-display text-4xl font-bold text-amber-800 leading-none tabular-nums">
              {step.num}
            </div>
            <div>
              <h2 className="font-serif-display text-2xl sm:text-[28px] font-semibold text-stone-900 mb-3">
                {step.title}
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed mb-4">
                {step.description}
              </p>
              <ul className="pt-4 border-t border-stone-100 space-y-2">
                {step.checklist.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-stone-700 flex items-start gap-2.5"
                  >
                    <span className="text-amber-700 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      {/* Area Definitions Comparison */}
      <section className="bg-amber-50/70 border border-amber-200 rounded-2xl p-8 sm:p-9 mb-16">
        <h2 className="font-serif-display text-3xl font-semibold text-stone-900 mb-2">
          Area Definitions: Decoding Carpet vs Built-Up Area
        </h2>
        <p className="text-sm text-stone-600 mb-6">
          Understanding statutory definitions prevents paying inflated rates for non-usable common areas.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: 'RERA Carpet Area',
              desc: 'The net usable floor area of an apartment, excluding the area covered by external walls, service shafts, and open balconies. This is the only legally binding measure for sale.',
            },
            {
              title: 'Built-Up Area',
              desc: 'Comprises the RERA Carpet Area plus the thickness of internal and external perimeter walls, utility ducts, and private balconies directly attached to the residential unit.',
            },
            {
              title: 'Super Built-Up Area',
              desc: 'Adds a proportionate share of all common shared facilities (entrance lobby, elevator shafts, staircases, generator rooms, and security posts) to the built-up area.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white border border-stone-200 rounded-xl p-6 shadow-xs"
            >
              <h3 className="text-base font-bold text-stone-900 mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Statutory & Transactional Cost Table */}
      <section className="mb-16">
        <h2 className="font-serif-display text-3xl font-semibold text-stone-900 mb-5">
          Statutory &amp; Transactional Cost Breakdown in Gujarat
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-xs">
          <table className="w-full text-left border-collapse text-sm tabular-nums">
            <thead>
              <tr className="bg-stone-100 text-amber-900 text-xs uppercase tracking-[0.08em]">
                <th className="py-4 px-5 font-bold">Cost Component</th>
                <th className="py-4 px-5 font-bold">
                  Applicable Rate in Gujarat
                </th>
                <th className="py-4 px-5 font-bold">
                  Notes &amp; Concessions
                </th>
              </tr>
            </thead>
            <tbody>
              {STATUTORY_COSTS.map((row) => (
                <tr key={row.component} className="border-t border-stone-200">
                  <td className="py-4 px-5 font-bold text-stone-900">
                    {row.component}
                  </td>
                  <td className="py-4 px-5 text-stone-800">{row.rate}</td>
                  <td className="py-4 px-5 text-stone-600">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Gujarat Stamp Duty, Jantri & Home Loan EMI Calculator */}
      <section id="gujarat-calculator" className="mb-16">
        <GujaratCalculator
          onConsult={(summary) => onOpenModal('requirement', summary)}
        />
      </section>

      {/* Buying Guide FAQs */}
      <FaqAccordion
        title="Frequently Asked Questions on Home Buying"
        subtitle="Clear, factual answers regarding property acquisitions and legal diligence in Gujarat."
        items={BUYING_GUIDE_FAQS}
      />

      {/* Callout CTA Box */}
      <section className="my-12 rounded-2xl border border-stone-200 bg-white shadow-sm p-10 text-center">
        <h3 className="font-serif-display text-3xl font-semibold text-stone-900 mb-3">
          Require Dedicated Due Diligence Assistance?
        </h3>
        <p className="text-sm text-stone-600 max-w-2xl mx-auto mb-6">
          Our advisors in Kudasan, Gandhinagar assist with project shortlisting, title record collation, physical walkthroughs, and transaction coordination.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/contact')}
          className="px-8 py-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer"
        >
          Consult an Advisor Today
        </button>
      </section>
    </div>
  );
}
