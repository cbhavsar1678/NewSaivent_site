import { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import {
  COMPANY_INFO,
  CONTACT_FAQS,
  buildWhatsAppUrl,
} from '../data/portalData';
import { FaqAccordion } from '../components/FaqAccordion';

const TRANSIT_LINKS = [
  {
    title: 'GIFT City Corridor',
    detail: 'Approx. 8–10 minutes via GIFT City Access Highway.',
  },
  {
    title: 'SG Highway (Ahmedabad)',
    detail: 'Approx. 12–15 minutes via Koba Circle.',
  },
  {
    title: 'Ahmedabad Airport (AMD)',
    detail: 'Approx. 18–20 minutes direct arterial commute.',
  },
  {
    title: 'Gandhinagar Secretariat',
    detail: 'Approx. 10 minutes via Sector roads.',
  },
];

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [reqType, setReqType] = useState('buy');
  const [locality, setLocality] = useState('any');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setError('Please complete your name, phone number, and email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setReqType('buy');
    setLocality('any');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6">
      {/* Hero */}
      <section className="pt-14 pb-10 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-3">
          Connect With Our Advisors
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-stone-900 leading-[1.12] mb-5">
          Contact Saiven Realty in Kudasan, Gandhinagar
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Whether you are seeking a luxury home, leasing commercial space in GIFT City, or require due diligence on a residential land parcel, our advisory team is ready to assist you.
        </p>
      </section>

      {/* Main Contact Grid (Info Cards + Form) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
        {/* Left: Direct Info Cards */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-stone-200 rounded-2xl p-7 shadow-xs">
            <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-amber-800 mb-2.5">
              Corporate Advisory Office
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              <strong className="text-stone-900">Saiven Realty</strong>
              <br />
              308-311, Siddhraj Z Square, Kudasan,
              <br />
              Gandhinagar - 382419, Gujarat, India
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-7 shadow-xs">
            <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-amber-800 mb-2.5">
              Direct Telephony &amp; WhatsApp
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed mb-4">
              General Inquiries &amp; Site Visits:
              <br />
              <a
                href={COMPANY_INFO.phoneHref}
                className="text-stone-900 font-semibold hover:text-amber-800 transition-colors tabular-nums"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hello Saiven Realty, I would like to connect with your Kudasan advisory desk.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold tracking-[0.08em] uppercase transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-7 shadow-xs">
            <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-amber-800 mb-2.5">
              Official Electronic Mail
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Client &amp; Investor Advisory:
              <br />
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-stone-900 font-semibold hover:text-amber-800 transition-colors"
              >
                {COMPANY_INFO.email}
              </a>
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-7 shadow-xs">
            <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-amber-800 mb-2.5">
              Consultation Hours
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              <strong className="text-stone-900">Monday – Saturday:</strong> 10:00 AM – 7:00 PM
              <br />
              <strong className="text-stone-900">Sunday:</strong> Pre-scheduled Appointments Only
              <br />
              <span className="italic text-stone-500 text-xs">
                On-site walkthroughs scheduled across Gandhinagar &amp; GIFT City
              </span>
            </p>
          </div>
        </div>

        {/* Right: Inquiry Form */}
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-8 sm:p-9 shadow-sm">
          <h2 className="font-serif-display text-3xl font-semibold text-stone-900 mb-2">
            Send Us an Inquiry
          </h2>
          <p className="text-sm text-stone-600 mb-7">
            Share your property requirements or consultation request. We respond promptly.
          </p>

          {submitted ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-3">
              <CheckCircle2 className="w-11 h-11 text-emerald-700 mx-auto" />
              <h3 className="font-serif-display text-3xl font-semibold text-stone-900">
                Advisory Request Received
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed max-w-md mx-auto">
                Thank you, <strong className="text-stone-900">{fullName}</strong>. Our Kudasan advisory desk will contact you on{' '}
                <span className="text-amber-900 font-semibold tabular-nums">{phone}</span> or{' '}
                <span className="text-amber-900 font-semibold">{email}</span> shortly.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Saiven Realty, my name is ${fullName}. I am looking to ${reqType} in ${locality}.${message ? ` Details: ${message}` : ''}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold tracking-[0.08em] uppercase text-stone-600 mb-1.5"
                  >
                    Full Legal Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rajesh Shah"
                    className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold tracking-[0.08em] uppercase text-stone-600 mb-1.5"
                  >
                    Contact Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold tracking-[0.08em] uppercase text-stone-600 mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-xs font-bold tracking-[0.08em] uppercase text-stone-600 mb-1.5"
                  >
                    I Am Looking To *
                  </label>
                  <select
                    id="contact-type"
                    value={reqType}
                    onChange={(e) => setReqType(e.target.value)}
                    className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 px-4 py-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                  >
                    <option value="buy">Buy Property (3/4 BHK, Villa, Plot)</option>
                    <option value="rent">Rent / Corporate Lease</option>
                    <option value="invest">Invest in GIFT City Commercial</option>
                    <option value="sell">List / Sell a Property</option>
                    <option value="advisory">Legal / Title Due Diligence</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-locality"
                    className="block text-xs font-bold tracking-[0.08em] uppercase text-stone-600 mb-1.5"
                  >
                    Preferred Locality
                  </label>
                  <select
                    id="contact-locality"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 px-4 py-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                  >
                    <option value="any">Any / Multiple Localities</option>
                    <option value="kudasan">Kudasan</option>
                    <option value="gift-city">GIFT City</option>
                    <option value="randesan">Randesan</option>
                    <option value="sargasan">Sargasan</option>
                    <option value="raysan">Raysan</option>
                    <option value="koba">Koba</option>
                    <option value="other">Other Corridor Pockets</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold tracking-[0.08em] uppercase text-stone-600 mb-1.5"
                >
                  Message / Specific Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Specify your budget range, preferred configuration, timeline, or specific project query..."
                  className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none resize-y"
                />
              </div>

              {error && (
                <p className="text-xs text-red-800 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-7 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold tracking-[0.14em] uppercase shadow-sm transition-colors cursor-pointer"
              >
                Submit Advisory Request
              </button>

              <p className="text-xs text-stone-500 text-center pt-1">
                Your contact information is kept strictly confidential and used solely for direct property advisory communications.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Office Location & Regional Connectivity */}
      <section className="bg-white border border-stone-200 rounded-2xl p-8 sm:p-9 shadow-xs mb-16">
        <h2 className="font-serif-display text-3xl font-semibold text-stone-900 mb-3">
          Office Location &amp; Regional Connectivity
        </h2>
        <p className="text-sm text-stone-600 mb-6 max-w-3xl leading-relaxed">
          Located in the heart of Kudasan at Siddhraj Z Square, our corporate office offers direct, hassle-free vehicular connectivity to major commercial hubs and transit arteries across Gujarat.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRANSIT_LINKS.map((link) => (
            <div
              key={link.title}
              className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-5"
            >
              <h4 className="text-xs font-bold tracking-[0.1em] uppercase text-amber-800 mb-1.5">
                {link.title}
              </h4>
              <p className="text-sm text-stone-600">{link.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact FAQs */}
      <FaqAccordion
        title="Frequently Asked Questions on Contact & Visits"
        subtitle="Clear details regarding appointments, physical site inspections, and remote client onboarding."
        items={CONTACT_FAQS}
      />
    </div>
  );
}
