import { BOARD_MEMBERS, SITE_INFO } from '../data/siteData';
import { PageRoute, ModalType } from '../types';
import { Heart, ShieldCheck, Target, Award, Users } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenModal: (type: ModalType) => void;
}

export function AboutPage({ onNavigate, onOpenModal }: AboutPageProps) {
  return (
    <div className="w-full">
      {/* Hero Banner */}
      <section className="bg-[#49B7C9] text-[#FAF8F4] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-xs sm:text-sm font-bold tracking-wider uppercase">
            Who We Are
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif leading-tight">
            Supporting Youth & Families Across Central Florida
          </h1>
          <p className="text-lg sm:text-xl text-[#FAF8F4]/95 max-w-3xl mx-auto font-light leading-relaxed">
            {SITE_INFO.aboutIntro}
          </p>
        </div>
      </section>

      {/* Mission & Purpose Section */}
      <section className="bg-[#FAF8F4] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-stone-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[#0791AE] font-bold text-sm uppercase tracking-wider">
                <Target className="w-5 h-5" />
                <span>Our Core Purpose</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0791AE]">
                Our Mission
              </h2>
              <p className="text-xl text-stone-800 leading-relaxed font-light">
                We believe every young person deserves access to guidance, encouragement, and
                opportunities to succeed.
              </p>
              
              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-4">
                <h3 className="text-xl font-bold font-serif text-[#D2A933]">
                  What Makes Us Different
                </h3>
                <p className="text-stone-700">We focus intentionally on three core pillars:</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-100 flex flex-col items-center text-center">
                    <ShieldCheck className="w-8 h-8 text-[#0791AE] mb-2" />
                    <span className="font-bold text-sm text-[#0791AE]">Real Mentorship Connections</span>
                  </div>
                  <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-100 flex flex-col items-center text-center">
                    <Heart className="w-8 h-8 text-[#0791AE] mb-2" />
                    <span className="font-bold text-sm text-[#0791AE]">Safe & Supportive Environments</span>
                  </div>
                  <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-100 flex flex-col items-center text-center">
                    <Award className="w-8 h-8 text-[#0791AE] mb-2" />
                    <span className="font-bold text-sm text-[#0791AE]">Long-Term Youth Development</span>
                  </div>
                </div>
              </div>

              {/* Mandatory Non-Profit Structure Disclaimer */}
              <div
                id="about-structure-disclaimer"
                className="p-6 rounded-2xl bg-amber-50/80 border-2 border-[#D2A933]/60 shadow-xs text-stone-900"
              >
                <p className="text-base sm:text-lg leading-relaxed">
                  <strong className="font-bold text-stone-900">Our Structure:</strong> TOLA Solutions Inc. is a community-based 501(c)(3) youth mentoring organization. We are not a school, university, or accredited educational institution.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0791AE] text-[#FAF8F4] space-y-2 shadow-sm">
                <span className="text-xs uppercase tracking-widest font-bold text-[#FAF8F4]/80">
                  Mission Statement
                </span>
                <p className="text-lg font-light leading-relaxed">
                  To connect youth and families with meaningful resources that support life-skills training,
                  personal development, and community engagement through peer mentoring and homework assistance.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl overflow-hidden shadow-lg border border-stone-200">
                <img
                  src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1173,fit=crop/YZ9j5nj300t27Mgr/7718076173425265420-AGBb8wrNrQfzWawo.jpeg"
                  alt="Inclusive learning and support"
                  className="w-full h-80 sm:h-96 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4 bg-white rounded-2xl border border-stone-200 text-stone-600 text-sm italic text-center">
                Empowering youth with developmental and mental health challenges since 2018.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MEET OUR BOARD MEMBERS */}
      <section id="board-members-section" className="bg-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 text-[#0791AE] font-bold text-xs uppercase tracking-widest">
              <Users className="w-4 h-4" />
              <span>Leadership & Governance</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0791AE]">
              MEET OUR BOARD MEMBERS
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto text-base sm:text-lg font-light">
              Our dedicated leadership team brings together decades of experience in education,
              healthcare, business, behavioral therapy, and community advocacy.
            </p>
          </div>

          <div className="space-y-12">
            {BOARD_MEMBERS.map((member, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={member.name}
                  className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                      isEven ? '' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* Portrait Image Column */}
                    <div className="lg:col-span-4 flex justify-center">
                      <div className="relative w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden shadow-md border-4 border-[#FAF8F4] aspect-4/5 bg-stone-100">
                        {member.image ? (
                          <img
                            src={member.image}
                            alt={member.name}
                            className={`w-full h-full object-cover ${member.imagePosition || 'object-top'}`}
                            loading="lazy"
                          />
                        ) : (
                          <div
                            role="img"
                            aria-label={member.name}
                            className="w-full h-full flex items-center justify-center bg-[#0791AE]/10 text-[#0791AE] font-serif font-bold text-6xl sm:text-7xl"
                          >
                            {member.name
                              .split(' ')
                              .filter((w) => /^[A-Z]/.test(w) && !w.endsWith('.'))
                              .slice(0, 2)
                              .map((w) => w[0])
                              .join('')}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bio & Details Column */}
                    <div className="lg:col-span-8 space-y-4">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0791AE]/10 text-[#0791AE] mb-2">
                          {member.role}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900">
                          {member.name}
                        </h3>
                      </div>

                      <div className="space-y-3 text-stone-700 text-base sm:text-lg leading-relaxed font-light">
                        {member.bio.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="bg-[#49B7C9] py-14 px-4 sm:px-6 lg:px-8 text-[#FAF8F4]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h3 className="text-2xl sm:text-4xl font-bold font-serif">
            Want to collaborate or join our leadership network?
          </h3>
          <p className="text-lg text-[#FAF8F4]/90">
            We welcome community leaders, educators, and volunteers who share our vision of upliftment.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onOpenModal('partner')}
              className="px-8 py-3 rounded-full text-base font-bold bg-[#D2A933] hover:bg-[#b89025] text-white shadow-md active:scale-95 transition-all"
            >
              Partner With Us
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-3 rounded-full text-base font-bold bg-white text-[#0791AE] hover:bg-stone-100 shadow-md active:scale-95 transition-all"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
