import { ABOUT_FAQS, COMPANY_INFO } from '../data/portalData';
import { FaqAccordion } from '../components/FaqAccordion';

const CORE_PILLARS = [
  {
    title: 'RERA & Title Diligence',
    desc: 'Every presented project undergoes scrutiny against GujRERA filings, sanctioned floor layouts, Non-Agricultural (NA) orders, and 30-year revenue records.',
  },
  {
    title: 'Net Carpet Transparency',
    desc: 'We eliminate confusing super built-up loading estimates. We ensure our buyers understand the exact RERA Carpet Area they are purchasing down to the square foot.',
  },
  {
    title: 'Micro-Market Realism',
    desc: 'We advise with uncompromising honesty on commuting times, municipal water infrastructure, society maintenance liabilities, and resale liquidity.',
  },
  {
    title: 'Fiduciary Confidentiality',
    desc: 'Discretion, professional negotiation, and secure handling of documentation for private high-net-worth investors, family offices, and corporate occupiers.',
  },
];

export function AboutPage() {
  return (
    <div className="max-w-[1100px] mx-auto px-6">
      {/* Hero */}
      <section className="pt-14 pb-12 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-3">
          Established {COMPANY_INFO.founded} · Gandhinagar
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-stone-900 leading-[1.12] mb-5">
          Boutique Real Estate Advisory &amp; Property Consultancy
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Operating from Kudasan, Saiven Realty advises home seekers, multinational corporate tenants, and institutional investors across Gandhinagar, GIFT City, and the high-growth Ahmedabad corridor.
        </p>
      </section>

      {/* Narrative Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <article className="bg-white border border-stone-200 rounded-2xl p-8 shadow-xs">
          <h2 className="font-serif-display text-[28px] font-semibold text-stone-900 mb-4">
            Our Journey &amp; Legacy
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            Founded in 2012, Saiven Realty was built on a singular conviction: high-stakes real estate decisions demand complete legal transparency, accurate statutory compliance, and deep local market literacy.
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            Over the past decade and a half, as Gandhinagar transformed from an administrative capital into a premier tech and financial hub anchored by GIFT City, we have guided clients through complex title searches, RERA transitions, and strategic acquisitions.
          </p>
        </article>

        <article className="bg-white border border-stone-200 rounded-2xl p-8 shadow-xs">
          <h2 className="font-serif-display text-[28px] font-semibold text-stone-900 mb-4">
            The Gandhinagar &amp; GIFT Corridor
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            Gujarat&apos;s knowledge and financial corridor represents one of western India&apos;s most dynamic urban growth stories. From the International Financial Services Centre (IFSC) in GIFT City to established family neighborhoods in Kudasan, Randesan, and Sargasan, micro-market dynamics vary drastically.
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            We help clients cut through promotional noise, evaluating true transit accessibility, municipal infrastructure, and realistic future livability.
          </p>
        </article>
      </section>

      {/* 4 Core Pillars */}
      <section className="mb-16">
        <div className="text-center mb-10">
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900 mb-2">
            Our Core Advisory Pillars
          </h2>
          <p className="text-sm text-stone-600">
            The principles that govern every transaction and consultation at Saiven Realty.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CORE_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white border border-stone-200 border-t-2 border-t-amber-700 rounded-2xl p-6 shadow-xs"
            >
              <h3 className="text-base font-bold text-stone-900 mb-2.5">
                {pillar.title}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust & Verification Standards */}
      <section className="bg-amber-50/70 border border-amber-200 rounded-2xl p-8 sm:p-10 mb-16">
        <h2 className="font-serif-display text-3xl font-semibold text-stone-900 mb-4">
          Our Commitment to E-E-A-T &amp; Consumer Protection
        </h2>
        <p className="text-sm text-stone-700 leading-relaxed mb-4">
          Property transactions are among the largest financial decisions an individual or company will make. At Saiven Realty, we hold ourselves to rigorous standards of accuracy, honesty, and consumer-first diligence:
        </p>
        <ul className="space-y-3 text-sm text-stone-700 leading-relaxed list-disc list-inside">
          <li>
            <strong className="text-stone-900">No Inflated Projections:</strong> We do not offer speculative or guaranteed investment return claims. All market trends are contextualized against historical Jantri valuations and registered transactions.
          </li>
          <li>
            <strong className="text-stone-900">Sanctioned Approvals First:</strong> We prioritize projects possessing clear Building Use (BU) permissions for ready units and valid GujRERA credentials for ongoing works.
          </li>
          <li>
            <strong className="text-stone-900">Independent Legal Counsel:</strong> While we assist with collecting and reviewing title deeds and revenue abstracts, we always advocate that our buyers engage an independent legal advocate for final title clearance.
          </li>
        </ul>
      </section>

      {/* Corporate NAP Block */}
      <section className="bg-white border border-stone-200 rounded-2xl p-8 sm:p-9 shadow-xs mb-16 grid grid-cols-1 md:grid-cols-3 gap-7">
        <div>
          <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-amber-800 mb-2.5">
            Registered Advisory Office
          </h3>
          <p className="text-sm text-stone-600 leading-relaxed">
            <strong className="text-stone-900">Saiven Realty</strong>
            <br />
            308-311, Siddhraj Z Square, Kudasan,
            <br />
            Gandhinagar - 382419, Gujarat, India
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-amber-800 mb-2.5">
            Direct Communications
          </h3>
          <p className="text-sm text-stone-600 leading-relaxed space-y-1">
            <span className="block">
              <strong className="text-stone-900">Phone:</strong>{' '}
              <a
                href={COMPANY_INFO.phoneHref}
                className="text-stone-900 font-semibold hover:text-amber-800 transition-colors tabular-nums"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </span>
            <span className="block">
              <strong className="text-stone-900">Email:</strong>{' '}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-stone-900 font-semibold hover:text-amber-800 transition-colors"
              >
                {COMPANY_INFO.email}
              </a>
            </span>
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-amber-800 mb-2.5">
            Consultation Hours
          </h3>
          <p className="text-sm text-stone-600 leading-relaxed">
            <strong className="text-stone-900">Monday – Saturday:</strong> 10:00 AM – 7:00 PM
            <br />
            <strong className="text-stone-900">Sunday:</strong> By Prior Appointment Only
            <br />
            <span className="italic text-stone-500 text-xs">
              Site visits arranged across Gandhinagar &amp; GIFT City
            </span>
          </p>
        </div>
      </section>

      {/* About FAQ */}
      <FaqAccordion
        title="Frequently Asked Questions About Us"
        subtitle="Clear answers regarding our background, business model, and advisory process."
        items={ABOUT_FAQS}
      />
    </div>
  );
}
