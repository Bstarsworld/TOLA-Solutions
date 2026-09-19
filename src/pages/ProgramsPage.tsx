import { PROGRAMS } from '../data/siteData';
import { PageRoute } from '../types';
import { CheckCircle2, TrendingUp, Users, BookOpen, Sparkles, ArrowRight } from 'lucide-react';

interface ProgramsPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenModal: (type: 'apply' | 'volunteer' | 'partner' | 'contact') => void;
}

export function ProgramsPage({ onNavigate, onOpenModal }: ProgramsPageProps) {
  return (
    <div className="w-full">
      {/* Hero Header */}
      <section className="bg-[#49B7C9] text-[#FAF8F4] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-xs sm:text-sm font-bold tracking-wider uppercase">
            Transformative Opportunities
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif leading-tight">
            Programs & Impact
          </h1>
          <p className="text-lg sm:text-xl text-[#FAF8F4]/95 max-w-3xl mx-auto font-light leading-relaxed">
            Delivering holistic peer mentorship, after-school mentoring, homework assistance, and uplifting community
            spaces for Central Florida's at-risk youth and neurodivergent individuals.
          </p>
        </div>
      </section>

      {/* Main Programs Deep Dive */}
      <section className="bg-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          {PROGRAMS.map((prog, index) => {
            const isReversed = index % 2 !== 0;
            return (
              <div
                key={prog.id}
                id={`program-${prog.id}`}
                className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm border border-stone-200"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    isReversed ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="rounded-2xl overflow-hidden shadow-md border-4 border-[#FAF8F4] aspect-4/3">
                      <img
                        src={prog.image}
                        alt={prog.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-6 space-y-4 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div>
                      <span className="text-xs uppercase font-bold tracking-widest text-[#D2A933]">
                        {prog.subtitle}
                      </span>
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-[#0791AE] mt-1">
                        {prog.title}
                      </h3>
                    </div>

                    <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-light">
                      {prog.description}
                    </p>

                    {prog.highlights && (
                      <div className="pt-2">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 mb-3">
                          Key Program Elements:
                        </h4>
                        <ul className="space-y-2">
                          {prog.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-stone-700 text-sm sm:text-base">
                              <CheckCircle2 className="w-5 h-5 text-[#0791AE] shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => onOpenModal('volunteer')}
                        className="px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider bg-[#0791AE] hover:bg-[#06778f] text-white transition-all shadow-xs cursor-pointer"
                      >
                        Volunteer With Us
                      </button>
                      <button
                        onClick={() => onNavigate('donation')}
                        className="px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider bg-[#D2A933] hover:bg-[#b89025] text-white transition-all shadow-xs cursor-pointer"
                      >
                        Donate
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Creating Real Impact Section */}
      <section className="bg-stone-100 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-y border-stone-200">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0791AE]">
              Creating Real Impact in Our Community
            </h3>
            <p className="text-stone-700 text-lg sm:text-xl leading-relaxed font-light">
              TOLA Solutions is dedicated to creating meaningful and measurable impact for youth and
              families across Central Florida. Through mentorship, life-skills training, and community support,
              we aim to provide opportunities that encourage growth, confidence, and long-term success.
            </p>
          </div>

          {/* Impact Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-xs text-center space-y-2">
              <span className="block text-4xl sm:text-5xl font-black font-serif text-[#D2A933]">
                100+
              </span>
              <h4 className="text-lg font-bold text-stone-900">Youth Served</h4>
              <p className="text-sm text-stone-600">
                Directly impacted through mentoring, respite care, and youth development programs.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-xs text-center space-y-2">
              <span className="block text-4xl sm:text-5xl font-black font-serif text-[#0791AE]">
                21+
              </span>
              <h4 className="text-lg font-bold text-stone-900">Years Experience</h4>
              <p className="text-sm text-stone-600">
                Caregiving and special needs youth advocacy expertise.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-xs text-center space-y-2">
              <span className="block text-4xl sm:text-5xl font-black font-serif text-[#D2A933]">
                100%
              </span>
              <h4 className="text-lg font-bold text-stone-900">Inclusive Spaces</h4>
              <p className="text-sm text-stone-600">
                Safe, supportive environments for individuals of all abilities.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-xs text-center space-y-2">
              <span className="block text-4xl sm:text-5xl font-black font-serif text-[#0791AE]">
                Growing
              </span>
              <h4 className="text-lg font-bold text-stone-900">Mentor Network</h4>
              <p className="text-sm text-stone-600">
                Dedicated professionals fostering life skills and leadership.
              </p>
            </div>
          </div>

          {/* Impact Narrative Card with side image */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h4 className="text-2xl sm:text-3xl font-bold font-serif text-[#0791AE]">
                  Our Community Footprint
                </h4>
                <div className="space-y-3 text-stone-700 text-base leading-relaxed">
                  <p className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-[#D2A933]" />
                    Support youth and families across Central Florida
                  </p>
                  <p className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-[#D2A933]" />
                    Provide mentorship and guidance
                  </p>
                  <p className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-[#D2A933]" />
                    Build confidence and leadership skills
                  </p>
                  <p className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-[#D2A933]" />
                    Expand access to life-skills training & youth development resources
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-inner aspect-4/3">
                <img
                  src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=943,fit=crop/YZ9j5nj300t27Mgr/1b5d9c61f66dce30a0e0fa5f0e619020-uUATpRLaqT3F1FxG.jpg"
                  alt="TOLA community impact celebration"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Goals Section */}
      <section className="bg-[#FAF8F4] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#49B7C9] text-[#FAF8F4] rounded-3xl p-8 sm:p-12 shadow-lg overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs uppercase font-bold tracking-widest text-[#FAF8F4]/80">
                  Looking Ahead
                </span>
                <h3 className="text-3xl sm:text-4xl font-bold font-serif">Future Goals</h3>
                <p className="text-lg sm:text-xl text-[#FAF8F4]/95 font-light leading-relaxed">
                  We are committed to expanding our programs to reach more youth and families across
                  Central Florida. By creating safe and supportive environments, we help youth
                  develop the tools they need to succeed and grow.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => onNavigate('donation')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D2A933] text-white font-bold hover:bg-[#b89025] transition-colors shadow-md"
                  >
                    <span>Support Our Future Expansion</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-md aspect-4/3 border-2 border-white/20">
                <img
                  src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=487,fit=crop/YZ9j5nj300t27Mgr/022625_disability2-1536x922-AoPJM94pN7C2EenG.jpg"
                  alt="Future goals and inclusion"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
