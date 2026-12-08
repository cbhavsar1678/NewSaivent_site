import { useMemo, useState } from 'react';
import {
  Calculator,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  IndianRupee,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/portalData';

interface GujaratCalculatorProps {
  initialPropertyLakhs?: number;
  compact?: boolean;
  onConsult?: (summary: string) => void;
}

type CalculatorTab = 'mortgage' | 'stamp-duty';
type GstStage = 'ready' | 'uc-standard' | 'uc-affordable';

interface AmortizationRow {
  year: number;
  openingBalance: number;
  principalPaid: number;
  interestPaid: number;
  closingBalance: number;
}

function formatINR(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

function formatShortINR(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return '₹0';
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return formatINR(amount);
}

export function GujaratCalculator({
  initialPropertyLakhs = 125,
  compact = false,
  onConsult,
}: GujaratCalculatorProps) {
  const [activeTab, setActiveTab] = useState<CalculatorTab>('mortgage');
  const [agreementLakhs, setAgreementLakhs] = useState(initialPropertyLakhs);
  const [jantriLakhs, setJantriLakhs] = useState(
    Math.round(initialPropertyLakhs * 0.85)
  );
  const [soleFemaleBuyer, setSoleFemaleBuyer] = useState(false);
  const [stage, setStage] = useState<GstStage>('ready');
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);
  const [annualPrepaymentLakhs, setAnnualPrepaymentLakhs] = useState(0);
  const [showSchedule, setShowSchedule] = useState(false);

  const calc = useMemo(() => {
    const safeAgreementLakhs = Math.max(10, Math.min(2500, agreementLakhs || 10));
    const safeJantriLakhs = Math.max(10, Math.min(2500, jantriLakhs || 10));
    const agreementValue = safeAgreementLakhs * 100000;
    const jantriValue = safeJantriLakhs * 100000;
    const assessableValue = Math.max(agreementValue, jantriValue);

    // Gujarat Stamp Duty: 4.9% (3.5% basic + 1.4% surcharge) on higher of Agreement or Jantri
    const stampDuty = assessableValue * 0.049;
    // Registration Fee: 1.0% (0% exempt for sole female purchaser in Gujarat)
    const registrationFee = soleFemaleBuyer ? 0 : assessableValue * 0.01;
    // GST per Buying Guide: 0% Ready with BU, 5% Under-Construction Standard, 1% Under-Construction Affordable
    const gstRate =
      stage === 'uc-standard' ? 0.05 : stage === 'uc-affordable' ? 0.01 : 0;
    const gst = agreementValue * gstRate;
    // Income Tax Section 194-IA: 1% TDS if property value >= ₹50 Lakhs (remitted from consideration)
    const tdsNote = agreementValue >= 5000000 ? agreementValue * 0.01 : 0;

    const totalStatutory = stampDuty + registrationFee + gst;
    const allInCost = agreementValue + totalStatutory;

    // Standard Indian Bank Reducing-Balance Home Loan Amortization
    const downPayment = agreementValue * (downPaymentPct / 100);
    const loanPrincipal = Math.max(0, agreementValue - downPayment);
    const monthlyRate = interestRate / 12 / 100;
    const baseMonths = tenureYears * 12;

    const emi =
      loanPrincipal > 0 && monthlyRate > 0
        ? (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, baseMonths)) /
          (Math.pow(1 + monthlyRate, baseMonths) - 1)
        : loanPrincipal / Math.max(1, baseMonths);

    const baseTotalRepayment = emi * baseMonths;
    const baseTotalInterest = Math.max(0, baseTotalRepayment - loanPrincipal);

    // Month-by-month amortization with optional annual prepayment
    const schedule: AmortizationRow[] = [];
    let balance = loanPrincipal;
    let totalInterestPaid = 0;
    let totalMonthsActual = 0;
    const annualPrepayAmount = Math.max(0, annualPrepaymentLakhs) * 100000;

    for (let yr = 1; yr <= tenureYears && balance > 1; yr++) {
      const openingBalance = balance;
      let yrPrincipal = 0;
      let yrInterest = 0;

      for (let m = 1; m <= 12 && balance > 1; m++) {
        const interestForMonth = balance * monthlyRate;
        let principalForMonth = emi - interestForMonth;
        if (principalForMonth > balance) {
          principalForMonth = balance;
        }
        balance = Math.max(0, balance - principalForMonth);
        yrPrincipal += principalForMonth;
        yrInterest += interestForMonth;
        totalInterestPaid += interestForMonth;
        totalMonthsActual += 1;

        // Apply optional annual lump-sum prepayment at month 12
        if (m === 12 && annualPrepayAmount > 0 && balance > 0) {
          const extra = Math.min(balance, annualPrepayAmount);
          balance = Math.max(0, balance - extra);
          yrPrincipal += extra;
        }
      }

      schedule.push({
        year: yr,
        openingBalance,
        principalPaid: yrPrincipal,
        interestPaid: yrInterest,
        closingBalance: balance,
      });
    }

    const totalAmountPayable = loanPrincipal + totalInterestPaid;
    const interestSaved = Math.max(0, baseTotalInterest - totalInterestPaid);
    const monthsSaved = Math.max(0, baseMonths - totalMonthsActual);
    const upfrontCashNeeded = downPayment + totalStatutory;
    const principalSharePct =
      totalAmountPayable > 0 ? (loanPrincipal / totalAmountPayable) * 100 : 100;
    const interestSharePct = 100 - principalSharePct;

    return {
      agreementValue,
      jantriValue,
      assessableValue,
      stampDuty,
      registrationFee,
      gst,
      gstRate,
      tdsNote,
      totalStatutory,
      allInCost,
      downPayment,
      loanPrincipal,
      emi,
      totalInterestPaid,
      totalAmountPayable,
      interestSaved,
      monthsSaved,
      totalMonthsActual,
      upfrontCashNeeded,
      principalSharePct,
      interestSharePct,
      schedule,
    };
  }, [
    agreementLakhs,
    jantriLakhs,
    soleFemaleBuyer,
    stage,
    downPaymentPct,
    interestRate,
    tenureYears,
    annualPrepaymentLakhs,
  ]);

  const gstStageLabel =
    stage === 'ready'
      ? 'Ready with BU (0% GST)'
      : stage === 'uc-standard'
        ? 'Under-Construction Standard (5% GST)'
        : 'Under-Construction Affordable (1% GST)';

  const whatsappSummary = `Hello Saiven Realty, I used your Mortgage & Gujarat Stamp Duty Calculator for a ${formatShortINR(calc.agreementValue)} property (${gstStageLabel}). Est. EMI: ${formatINR(calc.emi)}/mo (${interestRate}% for ${tenureYears} yrs), Est. All-In Cost: ${formatShortINR(calc.allInCost)}. Please suggest matching properties in Gandhinagar / GIFT City.`;

  return (
    <section
      id="gujarat-calculator"
      aria-labelledby="gujarat-calc-heading"
      className={`${compact ? 'py-10' : 'py-16'} border-t border-stone-200`}
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-2">
            Mortgage &amp; Gujarat Acquisition Planner
          </p>
          <h2
            id="gujarat-calc-heading"
            className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900"
          >
            Mortgage EMI, Stamp Duty &amp; Jantri Calculator
          </h2>
          <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
            Plan your home loan amortization and Gujarat statutory costs—applying standard reducing-balance bank EMI formulas alongside Gujarat&apos;s 4.9% stamp duty on the higher of agreement or Jantri value, female registration exemption, GST, and Section 194-IA TDS rules.
          </p>
        </div>

        {/* Mode Switch Tabs */}
        <div
          role="tablist"
          aria-label="Calculator mode"
          className="inline-flex p-1 rounded-xl bg-stone-200/80 border border-stone-300/80 shrink-0 self-start md:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'mortgage'}
            onClick={() => setActiveTab('mortgage')}
            className={`px-4 py-2 rounded-lg text-xs font-bold tracking-[0.06em] uppercase transition-colors cursor-pointer ${
              activeTab === 'mortgage'
                ? 'bg-stone-900 text-amber-100 shadow-xs'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            Mortgage &amp; EMI
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'stamp-duty'}
            onClick={() => setActiveTab('stamp-duty')}
            className={`px-4 py-2 rounded-lg text-xs font-bold tracking-[0.06em] uppercase transition-colors cursor-pointer ${
              activeTab === 'stamp-duty'
                ? 'bg-stone-900 text-amber-100 shadow-xs'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            Gujarat Stamp Duty &amp; Jantri
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Inputs Panel */}
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 sm:p-7 shadow-xs space-y-6">
          {/* Shared Agreement Value Input + Slider */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label
                htmlFor="calc-agreement-num"
                className="text-xs font-bold uppercase tracking-[0.08em] text-stone-700"
              >
                Property / Agreement Value (₹ Lakhs)
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="calc-agreement-num"
                  type="number"
                  min={10}
                  max={2500}
                  step={5}
                  value={agreementLakhs}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (Number.isFinite(val)) setAgreementLakhs(val);
                  }}
                  className="w-24 px-2.5 py-1 rounded-lg border border-stone-300 bg-[#FAF8F5] text-right text-sm font-bold text-stone-900 tabular-nums focus:border-amber-700 focus:outline-none"
                />
                <span className="text-xs font-semibold text-amber-800 tabular-nums min-w-[74px] text-right">
                  {formatShortINR(calc.agreementValue)}
                </span>
              </div>
            </div>
            <input
              aria-label="Property value slider in lakhs"
              type="range"
              min={40}
              max={600}
              step={5}
              value={Math.min(600, Math.max(40, agreementLakhs))}
              onChange={(e) => setAgreementLakhs(Number(e.target.value))}
              className="w-full accent-amber-700 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-stone-400 mt-1 tabular-nums">
              <span>₹40 L</span>
              <span>₹1.5 Cr</span>
              <span>₹3.0 Cr</span>
              <span>₹6.0 Cr</span>
            </div>
          </div>

          {activeTab === 'mortgage' ? (
            <>
              {/* Down Payment */}
              <div className="pt-4 border-t border-stone-100">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="calc-dp"
                    className="text-xs font-bold uppercase tracking-[0.08em] text-stone-700"
                  >
                    Down Payment ({downPaymentPct}%)
                  </label>
                  <span className="text-sm font-bold text-stone-900 tabular-nums">
                    {formatShortINR(calc.downPayment)} · Loan:{' '}
                    {formatShortINR(calc.loanPrincipal)}
                  </span>
                </div>
                <input
                  id="calc-dp"
                  type="range"
                  min={10}
                  max={80}
                  step={5}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="w-full accent-amber-700 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-stone-400 mt-1 tabular-nums">
                  <span>10%</span>
                  <span>20% (Std)</span>
                  <span>50%</span>
                  <span>80%</span>
                </div>
              </div>

              {/* Interest Rate & Tenure */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-stone-100">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="calc-rate-num"
                      className="text-xs font-bold uppercase tracking-[0.08em] text-stone-700"
                    >
                      Interest Rate (% p.a.)
                    </label>
                    <input
                      id="calc-rate-num"
                      type="number"
                      min={6.5}
                      max={14}
                      step={0.05}
                      value={interestRate}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (Number.isFinite(val)) setInterestRate(val);
                      }}
                      className="w-20 px-2 py-1 rounded-lg border border-stone-300 bg-[#FAF8F5] text-right text-xs font-bold text-stone-900 tabular-nums focus:border-amber-700 focus:outline-none"
                    />
                  </div>
                  <input
                    aria-label="Annual interest rate slider"
                    type="range"
                    min={6.5}
                    max={12.5}
                    step={0.05}
                    value={Math.min(12.5, Math.max(6.5, interestRate))}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full accent-amber-700 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-stone-400 mt-1 tabular-nums">
                    <span>6.5%</span>
                    <span>8.5%</span>
                    <span>10.5%</span>
                    <span>12.5%</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="calc-tenure"
                      className="text-xs font-bold uppercase tracking-[0.08em] text-stone-700"
                    >
                      Loan Tenure
                    </label>
                    <span className="text-sm font-bold text-stone-900 tabular-nums">
                      {tenureYears} Years ({tenureYears * 12} mo)
                    </span>
                  </div>
                  <input
                    id="calc-tenure"
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="w-full accent-amber-700 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-stone-400 mt-1 tabular-nums">
                    <span>5 yrs</span>
                    <span>15 yrs</span>
                    <span>20 yrs</span>
                    <span>30 yrs</span>
                  </div>
                </div>
              </div>

              {/* Optional Annual Prepayment */}
              <div className="pt-4 border-t border-stone-100">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="calc-prepay"
                    className="text-xs font-bold uppercase tracking-[0.08em] text-stone-700"
                  >
                    Optional Annual Extra Prepayment
                  </label>
                  <span className="text-sm font-bold text-stone-900 tabular-nums">
                    {annualPrepaymentLakhs === 0
                      ? 'None (₹0 / yr)'
                      : `${formatShortINR(annualPrepaymentLakhs * 100000)} / yr`}
                  </span>
                </div>
                <input
                  id="calc-prepay"
                  type="range"
                  min={0}
                  max={25}
                  step={1}
                  value={annualPrepaymentLakhs}
                  onChange={(e) =>
                    setAnnualPrepaymentLakhs(Number(e.target.value))
                  }
                  className="w-full accent-stone-700 cursor-pointer"
                />
                {annualPrepaymentLakhs > 0 && calc.interestSaved > 0 && (
                  <p className="mt-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2 tabular-nums">
                    Annual prepayment saves approx.{' '}
                    <strong>{formatShortINR(calc.interestSaved)}</strong> in
                    interest and finishes the loan{' '}
                    <strong>
                      {Math.floor(calc.monthsSaved / 12)} yrs{' '}
                      {calc.monthsSaved % 12} mos
                    </strong>{' '}
                    earlier.
                  </p>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Government Jantri Value Input + Slider */}
              <div className="pt-4 border-t border-stone-100">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="calc-jantri-num"
                    className="text-xs font-bold uppercase tracking-[0.08em] text-stone-700"
                  >
                    Government Jantri Valuation (₹ Lakhs)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="calc-jantri-num"
                      type="number"
                      min={10}
                      max={2500}
                      step={5}
                      value={jantriLakhs}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (Number.isFinite(val)) setJantriLakhs(val);
                      }}
                      className="w-24 px-2.5 py-1 rounded-lg border border-stone-300 bg-[#FAF8F5] text-right text-sm font-bold text-stone-900 tabular-nums focus:border-amber-700 focus:outline-none"
                    />
                    <span className="text-xs font-semibold text-stone-600 tabular-nums min-w-[74px] text-right">
                      {formatShortINR(calc.jantriValue)}
                    </span>
                  </div>
                </div>
                <input
                  aria-label="Government Jantri value slider in lakhs"
                  type="range"
                  min={30}
                  max={600}
                  step={5}
                  value={Math.min(600, Math.max(30, jantriLakhs))}
                  onChange={(e) => setJantriLakhs(Number(e.target.value))}
                  className="w-full accent-stone-700 cursor-pointer"
                />
                <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
                  Per Gujarat Stamp Act rules, stamp duty and registration are
                  calculated on whichever is higher: Agreement Value or
                  Government Jantri Value (verify exact survey Jantri on{' '}
                  <a
                    href="https://garvi.gujarat.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-800 underline font-medium"
                  >
                    garvi.gujarat.gov.in
                  </a>
                  ).
                </p>
              </div>

              {/* Construction Status & GST */}
              <div className="pt-4 border-t border-stone-100">
                <span className="block text-xs font-bold uppercase tracking-[0.08em] text-stone-600 mb-2.5">
                  Construction Stage &amp; Applicable GST
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'ready', label: 'Ready w/ BU (0% GST)' },
                      { id: 'uc-standard', label: 'Under-Const. (5% GST)' },
                      { id: 'uc-affordable', label: 'Affordable UC (1% GST)' },
                    ] as { id: GstStage; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStage(opt.id)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        stage === opt.id
                          ? 'bg-stone-900 text-amber-100'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Registration Ownership */}
              <div className="pt-4 border-t border-stone-100">
                <span className="block text-xs font-bold uppercase tracking-[0.08em] text-stone-600 mb-2.5">
                  Registration Ownership (Gujarat Exemption)
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSoleFemaleBuyer(false)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      !soleFemaleBuyer
                        ? 'bg-stone-900 text-amber-100'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    Standard / Joint (1.0% Fee)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSoleFemaleBuyer(true)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      soleFemaleBuyer
                        ? 'bg-amber-700 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    Sole Female Owner (0% Exempt)
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Collapsible Year-by-Year Amortization Table (Mortgage Tab) */}
          {activeTab === 'mortgage' && (
            <div className="pt-4 border-t border-stone-200">
              <button
                type="button"
                onClick={() => setShowSchedule((prev) => !prev)}
                className="w-full flex items-center justify-between text-left text-xs font-bold uppercase tracking-[0.1em] text-amber-800 hover:text-amber-950 cursor-pointer"
              >
                <span>
                  Year-by-Year Amortization Schedule ({calc.schedule.length}{' '}
                  Years)
                </span>
                {showSchedule ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {showSchedule && (
                <div className="mt-4 overflow-x-auto max-h-72 overflow-y-auto rounded-xl border border-stone-200">
                  <table className="w-full text-left border-collapse text-xs tabular-nums">
                    <thead className="sticky top-0 bg-stone-100 text-stone-600 uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="py-2.5 px-3 font-bold">Yr</th>
                        <th className="py-2.5 px-3 font-bold">Opening</th>
                        <th className="py-2.5 px-3 font-bold">Principal</th>
                        <th className="py-2.5 px-3 font-bold">Interest</th>
                        <th className="py-2.5 px-3 font-bold">Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 bg-white">
                      {calc.schedule.map((row) => (
                        <tr key={row.year} className="hover:bg-amber-50/40">
                          <td className="py-2 px-3 font-bold text-stone-900">
                            {row.year}
                          </td>
                          <td className="py-2 px-3 text-stone-600">
                            {formatShortINR(row.openingBalance)}
                          </td>
                          <td className="py-2 px-3 text-emerald-800 font-semibold">
                            {formatShortINR(row.principalPaid)}
                          </td>
                          <td className="py-2 px-3 text-amber-800">
                            {formatShortINR(row.interestPaid)}
                          </td>
                          <td className="py-2 px-3 font-semibold text-stone-900">
                            {formatShortINR(row.closingBalance)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Live Output Breakdown */}
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 sm:p-7 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-stone-100 pb-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-amber-800">
                {activeTab === 'mortgage'
                  ? 'Estimated Monthly EMI'
                  : 'All-Inclusive Acquisition Cost'}
              </p>
              <p className="font-serif-display text-4xl font-semibold text-stone-900 tabular-nums mt-0.5">
                {activeTab === 'mortgage' ? (
                  <>
                    {formatINR(calc.emi)}
                    <span className="text-sm font-sans font-normal text-stone-500">
                      {' '}
                      / mo
                    </span>
                  </>
                ) : (
                  formatShortINR(calc.allInCost)
                )}
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800">
              <Calculator className="w-5 h-5" />
            </div>
          </div>

          {activeTab === 'mortgage' ? (
            <>
              {/* Principal vs Interest Visual Split Bar */}
              <div>
                <div className="flex justify-between text-[11px] font-semibold text-stone-600 mb-1.5 tabular-nums">
                  <span>
                    Principal ({calc.principalSharePct.toFixed(1)}%)
                  </span>
                  <span>
                    Total Interest ({calc.interestSharePct.toFixed(1)}%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full overflow-hidden bg-stone-100 flex">
                  <div
                    className="bg-stone-900 h-full transition-all duration-300"
                    style={{ width: `${calc.principalSharePct}%` }}
                  />
                  <div
                    className="bg-amber-600 h-full transition-all duration-300"
                    style={{ width: `${calc.interestSharePct}%` }}
                  />
                </div>
              </div>

              <dl className="space-y-2.5 text-xs sm:text-sm tabular-nums">
                <div className="flex justify-between text-stone-600">
                  <dt>Home Loan Principal ({100 - downPaymentPct}%)</dt>
                  <dd className="font-semibold text-stone-900">
                    {formatShortINR(calc.loanPrincipal)}
                  </dd>
                </div>
                <div className="flex justify-between text-stone-600">
                  <dt>Total Interest Payable</dt>
                  <dd className="font-semibold text-amber-800">
                    {formatShortINR(calc.totalInterestPaid)}
                  </dd>
                </div>
                <div className="pt-2.5 border-t border-stone-200 flex justify-between text-stone-900 font-bold">
                  <dt>Total Loan Repayment</dt>
                  <dd>{formatShortINR(calc.totalAmountPayable)}</dd>
                </div>
                <div className="pt-2.5 border-t border-stone-100 flex justify-between text-stone-600 text-xs">
                  <dt>Est. Gujarat Statutory Costs (Duty + Reg + GST)</dt>
                  <dd className="font-semibold text-stone-900">
                    {formatINR(calc.totalStatutory)}
                  </dd>
                </div>
                <div className="flex justify-between text-stone-600 text-xs">
                  <dt>Est. Upfront Cash (Down Payment + Statutory)</dt>
                  <dd className="font-semibold text-stone-900">
                    {formatShortINR(calc.upfrontCashNeeded)}
                  </dd>
                </div>
              </dl>
            </>
          ) : (
            <dl className="space-y-2.5 text-xs sm:text-sm tabular-nums">
              <div className="flex justify-between text-stone-600">
                <dt>Assessable Base (Higher of Agreement/Jantri)</dt>
                <dd className="font-semibold text-stone-900">
                  {formatShortINR(calc.assessableValue)}
                </dd>
              </div>
              <div className="flex justify-between text-stone-600">
                <dt>Gujarat Stamp Duty (4.9% = 3.5% + 1.4%)</dt>
                <dd className="font-semibold text-stone-900">
                  {formatINR(calc.stampDuty)}
                </dd>
              </div>
              <div className="flex justify-between text-stone-600">
                <dt>
                  Registration Fee ({soleFemaleBuyer ? '0% Exempt' : '1.0%'})
                </dt>
                <dd
                  className={`font-semibold ${
                    soleFemaleBuyer ? 'text-emerald-700' : 'text-stone-900'
                  }`}
                >
                  {soleFemaleBuyer
                    ? '₹0 (Female Exemption)'
                    : formatINR(calc.registrationFee)}
                </dd>
              </div>
              <div className="flex justify-between text-stone-600">
                <dt>
                  GST ({Math.round(calc.gstRate * 100)}% —{' '}
                  {stage === 'ready'
                    ? 'Ready BU'
                    : stage === 'uc-standard'
                      ? 'Standard UC'
                      : 'Affordable UC'}
                  )
                </dt>
                <dd className="font-semibold text-stone-900">
                  {formatINR(calc.gst)}
                </dd>
              </div>

              <div className="pt-3 mt-3 border-t border-stone-200 flex justify-between text-stone-900 font-bold text-sm">
                <dt>Total Statutory Costs</dt>
                <dd className="text-amber-800">
                  {formatINR(calc.totalStatutory)}
                </dd>
              </div>

              <div className="flex justify-between text-stone-600 text-xs">
                <dt>Est. Upfront Cash (Down Payment + Statutory)</dt>
                <dd className="font-semibold text-stone-900">
                  {formatShortINR(calc.upfrontCashNeeded)}
                </dd>
              </div>

              <div className="flex justify-between text-stone-600 text-xs">
                <dt>Est. Monthly EMI ({interestRate}% · {tenureYears} yrs)</dt>
                <dd className="font-semibold text-stone-900">
                  {formatINR(calc.emi)} / mo
                </dd>
              </div>

              {calc.tdsNote > 0 && (
                <div className="mt-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-stone-700 leading-relaxed">
                  <span className="font-semibold text-stone-900 inline-flex items-center gap-1">
                    <IndianRupee className="w-3 h-3" /> Section 194-IA TDS (1%):
                  </span>{' '}
                  For properties ₹50 Lakhs and above, 1% TDS (
                  {formatINR(calc.tdsNote)}) is deducted from the seller&apos;s
                  consideration and remitted to the Government via Form 26QB
                  (not an extra cost above the agreement price).
                </div>
              )}
            </dl>
          )}

          {/* Action Buttons */}
          <div className="pt-2 space-y-2.5">
            {onConsult && (
              <button
                type="button"
                onClick={() =>
                  onConsult(
                    `Budget Plan: ${formatShortINR(calc.agreementValue)} (${gstStageLabel}), Est. EMI ${formatINR(calc.emi)}/mo, All-in ${formatShortINR(calc.allInCost)}`
                  )
                }
                className="w-full py-3 px-5 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer"
              >
                Get Matching Properties for This Budget
              </button>
            )}
            <a
              href={buildWhatsAppUrl(whatsappSummary)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Discuss This Estimate on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Data Sources & Formula Accuracy Transparency Panel */}
      <div className="mt-7 rounded-2xl bg-amber-50/75 border border-amber-200 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
          <div className="space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
            <h3 className="font-bold text-stone-900">
              Data Sources &amp; Calculation Accuracy
            </h3>
            <p>
              <strong>Mortgage EMI Formula:</strong> Uses the standard
              reducing-balance amortization equation applied by Indian banks{' '}
              <code className="px-1.5 py-0.5 rounded bg-white border border-amber-200/80 text-[11px] font-semibold text-stone-900">
                EMI = [P × r × (1+r)^n] / [(1+r)^n − 1]
              </code>
              , where all loan parameters (principal, interest rate, tenure, and
              optional annual prepayment) are directly controlled by you.
            </p>
            <p>
              <strong>Gujarat Statutory Rates:</strong> Sourced from Saiven
              Realty&apos;s Gujarat Home Buying Guide—<strong>4.9%</strong>{' '}
              Gujarat Stamp Duty (3.5% basic duty + 1.4% surcharge),{' '}
              <strong>1.0%</strong> Registration Fee (<strong>0% exempt</strong>{' '}
              for sole female owners), higher-of Agreement vs. Jantri valuation
              basis, GST (<strong>0%</strong> ready with BU, <strong>5%</strong>{' '}
              standard under-construction, <strong>1%</strong> affordable
              under-construction), and <strong>1% TDS</strong> under Income Tax
              Section 194-IA for transactions of ₹50 Lakhs and above.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs">
              <a
                href="https://garvi.gujarat.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-amber-900 underline hover:text-amber-700"
              >
                Verify Live Jantri on GARVI Gujarat
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://gujrera.gujarat.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-amber-900 underline hover:text-amber-700"
              >
                Verify Project RERA on GujRERA
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-stone-600">
                Always confirm final figures with your bank, advocate, and CA
                before execution.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
