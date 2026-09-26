import { useState } from 'react';
import {
  SITE_INFO,
  DONATION_FAQS,
  FINANCIAL_ALLOCATION,
  COMMUNITY_TESTIMONIALS,
} from '../data/siteData';
import {
  Heart,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Gift,
  DollarSign,
  Lock,
  PieChart,
  Quote,
  CheckCircle2,
  Maximize2,
} from 'lucide-react';
import { PageRoute, ModalType } from '../types';

interface DonationPageProps {
  onNavigate?: (page: PageRoute, queryParams?: string) => void;
  onOpenModal?: (type: ModalType) => void;
}

export function DonationPage({ onNavigate, onOpenModal }: DonationPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedTier, setSelectedTier] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');

  const tiers = [
    { amount: 25, label: '$25', impact: 'Helps support youth activity supplies and study materials' },
    { amount: 50, label: '$50', impact: 'Helps fund mentorship hours and life skills programming' },
    { amount: 100, label: '$100', impact: 'Helps expand community-based support & family workshops' },
    { amount: 250, label: '$250', impact: 'Sponsors youth participation in inclusive events like Sneakers & Smiles' },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-[#49B7C9] text-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-xs sm:text-sm font-bold tracking-wider uppercase">
            Community Impact Fund
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold font-serif leading-tight">
            Support TOLA Solutions
          </h1>
          <p className="text-lg sm:text-xl text-[#FAF8F4]/95 max-w-3xl mx-auto font-light leading-relaxed">
            Your donation helps provide peer mentorship, life-skills training, and community support for
            youth and families across Central Florida.
          </p>
        </div>
      </section>

      {/* Support Our Cause & Goal Section */}
      <section className="bg-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Image Column */}
            <div className="lg:col-span-5 rounded-3xl overflow-hidden shadow-lg border-4 border-white bg-stone-100 aspect-4/3 sm:aspect-square">
              <img
                src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1430,fit=crop/YZ9j5nj300t27Mgr/8819710515c248b166bf0e46cba82efe-0YSbZPfhwDTq6Ib8.jpg"
                alt="Support TOLA Solutions youth cause"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Narrative & Goal Box */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0791AE] mb-4">
                  Support Our Cause
                </h2>
                <p className="text-stone-700 text-lg sm:text-xl leading-relaxed font-light">
                  At TOLA Solutions, we believe every young person deserves guidance, encouragement,
                  and access to opportunities that help them grow. Your support helps us create safe,
                  supportive spaces where youth can build confidence, develop life skills, and thrive.
                </p>
              </div>

              {/* Goal Progress Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-stone-200 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-widest text-[#D2A933]">
                      Current Campaign
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900">
                      Our Goal: $5,000
                    </h3>
                  </div>
                  <div className="hidden sm:block p-3 rounded-2xl bg-amber-50 text-[#D2A933]">
                    <Sparkles className="w-8 h-8" />
                  </div>
                </div>

                <p className="text-stone-600 text-base">
                  Help us expand peer mentorship, homework assistance, and community programming for youth
                  and families in Central Florida.
                </p>

                {/* Progress bar visual */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-semibold text-stone-700">
                    <span>Raised: $2,850</span>
                    <span className="text-[#0791AE]">57% of $5,000</span>
                  </div>
                  <div className="w-full h-3.5 bg-stone-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-[#0791AE] to-[#D2A933] rounded-full transition-all duration-500"
                      style={{ width: '57%' }}
                    />
                  </div>
                </div>

                {/* Tier Selection */}
                <div className="pt-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2.5">
                    Select a Contribution Tier:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {tiers.map((t) => (
                      <button
                        key={t.amount}
                        type="button"
                        onClick={() => {
                          setSelectedTier(t.amount);
                          setCustomAmount('');
                        }}
                        className={`py-3 px-2 rounded-xl text-center font-bold text-lg border-2 transition-all active:scale-95 ${
                          selectedTier === t.amount && !customAmount
                            ? 'bg-[#0791AE] text-white border-[#0791AE] shadow-sm'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-[#0791AE]/50'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <div className="mt-3">
                    <input
                      type="number"
                      placeholder="Or enter custom amount ($)"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedTier(0);
                      }}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0791AE]"
                    />
                  </div>

                  <p className="text-xs text-stone-500 mt-2 italic">
                    {customAmount
                      ? `Custom gift: $${customAmount} will directly benefit youth programs.`
                      : tiers.find((t) => t.amount === selectedTier)?.impact}
                  </p>
                </div>

                {/* Direct On-Site Embedded Donation Area */}
                <div className="pt-3 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    {onOpenModal && (
                      <button
                        type="button"
                        id="donation-zeffy-modal-btn"
                        onClick={() => onOpenModal('donate')}
                        className="flex-1 py-3.5 px-6 rounded-2xl font-bold uppercase tracking-wider text-sm text-center text-[#FAF8F4] bg-[#D2A933] hover:bg-[#b89025] shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Heart className="w-4 h-4 fill-white" />
                        <span>Open In Pop-Up Window</span>
                        <Maximize2 className="w-3.5 h-3.5 opacity-75" />
                      </button>
                    )}

                    {onNavigate && (
                      <button
                        type="button"
                        id="donation-complete-confirm-btn"
                        onClick={() => onNavigate('thank-you', 'type=donation')}
                        className="py-3.5 px-6 rounded-2xl font-bold uppercase tracking-wider text-sm text-center text-[#0791AE] bg-teal-50 hover:bg-teal-100 border border-[#0791AE]/30 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0791AE]" />
                        <span>I've Donated (View Confirmation)</span>
                      </button>
                    )}
                  </div>

                  {/* Embedded Zeffy Iframe right on the page */}
                  <div className="rounded-2xl border border-stone-200 overflow-hidden bg-white shadow-xs">
                    <div className="bg-stone-50 px-4 py-2 border-b border-stone-200 flex items-center justify-between text-xs text-stone-600">
                      <span className="font-bold text-stone-800 flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Live On-Site Checkout Powered by Zeffy</span>
                      </span>
                      <span className="text-[11px] font-semibold text-[#0791AE]">
                        Zero Platform Fees
                      </span>
                    </div>
                    <iframe
                      title="TOLA Solutions Zeffy Donation"
                      src={SITE_INFO.zeffyEmbedUrl}
                      className="w-full h-[620px] sm:h-[680px] border-0"
                      allow="payment"
                    />
                  </div>
                </div>

                {/* Security and Trust Badges */}
                <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-stone-200 text-xs text-stone-600 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-stone-900">
                    <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Bank-Grade 256-Bit SSL Encryption • PCI-DSS Compliant</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    100% of your donation processed through Zeffy goes directly to TOLA Solutions with zero platform processing fees. All gifts are tax-deductible under IRS 501(c)(3) regulations (EIN: {SITE_INFO.ein}).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION: FUND ALLOCATION & STEWARDSHIP TRANSPARENCY */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-stone-200 shadow-sm space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-6">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#0791AE] flex items-center gap-1.5">
                  <PieChart className="w-4 h-4" />
                  <span>Fiscal Transparency & Governance</span>
                </span>
                <h3 className="text-2xl sm:text-4xl font-bold font-serif text-stone-900 mt-1">
                  How Your Donation Is Allocated
                </h3>
              </div>
              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-stone-800 shrink-0">
                IRS 501(c)(3) Registered Charity • EIN: <strong>{SITE_INFO.ein}</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FINANCIAL_ALLOCATION.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#FAF8F4] border border-stone-200 space-y-3 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold font-serif text-[#0791AE]">
                      {item.percentage}%
                    </span>
                    <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: item.color }} />
                  </div>
                  <h4 className="font-bold text-base text-stone-900 leading-snug">
                    {item.category}
                  </h4>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Ways donations help */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-stone-200 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 text-[#0791AE] font-bold text-xs uppercase tracking-widest">
                  <Gift className="w-4 h-4" />
                  <span>Direct Impact Breakdown</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold font-serif text-[#0791AE]">
                  Ways donations help
                </h3>
                
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-stone-200 flex items-start gap-4">
                    <span className="px-3 py-1 rounded-lg bg-[#0791AE] text-white font-bold text-sm shrink-0">
                      $25
                    </span>
                    <p className="text-stone-700 font-medium pt-0.5">
                      helps support activity supplies and study materials for homework assistance
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-stone-200 flex items-start gap-4">
                    <span className="px-3 py-1 rounded-lg bg-[#0791AE] text-white font-bold text-sm shrink-0">
                      $50
                    </span>
                    <p className="text-stone-700 font-medium pt-0.5">
                      helps fund mentorship and youth programming sessions
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-stone-200 flex items-start gap-4">
                    <span className="px-3 py-1 rounded-lg bg-[#0791AE] text-white font-bold text-sm shrink-0">
                      $100
                    </span>
                    <p className="text-stone-700 font-medium pt-0.5">
                      helps expand community-based support services and workshops
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-stone-200 flex items-start gap-4">
                    <span className="px-3 py-1 rounded-lg bg-[#D2A933] text-white font-bold text-sm shrink-0">
                      Every Gift
                    </span>
                    <p className="text-stone-700 font-medium pt-0.5">
                      Every gift helps us reach more youth and families across Central Florida
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAF8F4] border-l-4 border-[#D2A933] text-stone-800 text-base italic leading-relaxed">
                  Thank you for believing in our mission. Every donation, share, and act of support
                  helps us build stronger futures for the youth and families we serve.
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-inner aspect-4/5 bg-stone-100">
                <img
                  src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=879,fit=crop/YZ9j5nj300t27Mgr/92ffc4bf2e54cf6779f0c4afa4917e39-WMhkcphh1ggYu2IG.jpg"
                  alt="Ways donations help TOLA Solutions"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* SECTION: COMMUNITY VOICES & IMPACT TESTIMONIALS */}
          <div className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D2A933]/15 text-[#8f701a] text-xs font-bold uppercase tracking-wider">
                <Quote className="w-4 h-4 text-[#D2A933]" />
                <span>Real Community Proof</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold font-serif text-[#0791AE]">
                The Human Difference Your Gift Creates
              </h3>
              <p className="text-stone-600 text-sm sm:text-base">
                Hear directly from participants, family members, and community partners about the tangible impact of our programs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COMMUNITY_TESTIMONIALS.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 flex flex-col justify-between space-y-4 shadow-2xs"
                >
                  <div className="space-y-3">
                    <Quote className="w-6 h-6 text-[#D2A933]" />
                    <p className="text-stone-700 text-sm leading-relaxed italic">
                      "{t.quote}"
                    </p>
                  </div>
                  <div className="border-t border-stone-100 pt-3">
                    <span className="font-bold text-stone-900 text-sm block">
                      {t.author}
                    </span>
                    <span className="text-xs text-[#0791AE] font-medium block">
                      {t.role}
                    </span>
                    {t.affiliation && (
                      <span className="text-[11px] text-stone-500 block">
                        {t.affiliation}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs Accordion */}
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-3xl sm:text-4xl font-bold font-serif text-[#0791AE]">
                Frequently Asked Questions
              </h3>
              <p className="text-stone-600">Common questions about donating to TOLA Solutions</p>
            </div>

            <div className="space-y-3 pt-4">
              {DONATION_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-stone-200 overflow-hidden transition-all shadow-2xs"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-5 text-left flex items-center justify-between font-bold text-stone-900 text-lg hover:bg-stone-50 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#0791AE] shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-stone-600 text-base leading-relaxed border-t border-stone-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
