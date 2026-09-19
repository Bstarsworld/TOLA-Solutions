import { PageRoute } from '../types';
import { Handshake, HeartHandshake, Sparkles, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface GetInvolvedPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenModal: (type: 'apply' | 'volunteer' | 'partner' | 'contact') => void;
}

export function GetInvolvedPage({ onNavigate, onOpenModal }: GetInvolvedPageProps) {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-[#49B7C9] text-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-xs sm:text-sm font-bold tracking-wider uppercase">
            Join Our Mission
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold font-serif leading-tight">
            Be Part of the Change
          </h1>
          <p className="text-lg sm:text-xl text-[#FAF8F4]/95 max-w-2xl mx-auto font-light leading-relaxed">
            Whether you are an educator ready to mentor youth, a compassionate community member looking to volunteer, or an organization eager to partner, there is a place for you at TOLA Solutions.
          </p>
        </div>
      </section>

      {/* Community Opportunities Section */}
      <section className="bg-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Card 1: Volunteer */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-4/3 shadow-md bg-stone-100">
                <img
                  src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=489,fit=crop/YZ9j5nj300t27Mgr/f0b17d41a9a84c22c2cf19fe3f0f9718-agauSxwIOxBEAnwU.jpg"
                  alt="Volunteering with special needs youth"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                  <HeartHandshake className="w-4 h-4" />
                  <span>Give Your Time</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0791AE]">
                  Volunteer With Us
                </h2>
                <p className="text-stone-700 text-lg leading-relaxed font-light">
                  Support youth through peer mentorship, life-skills workshops, or community programs.
                  Volunteers are the lifeblood of our mission, assisting during community gatherings like
                  Sneakers & Smiles and providing positive youth mentoring.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => onOpenModal('volunteer')}
                    className="px-8 py-3.5 rounded-2xl font-bold uppercase tracking-wider text-base text-[#FAF8F4] bg-[#D2A933] hover:bg-[#b89025] shadow-sm active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Submit Volunteer Interest</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Partner With Us */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5 lg:order-1 order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D2A933]/15 text-[#b89025] text-xs font-bold uppercase tracking-wider">
                  <Handshake className="w-4 h-4" />
                  <span>Community Alliances</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0791AE]">
                  Partner With Us
                </h2>
                <p className="text-stone-700 text-lg leading-relaxed font-light">
                  Collaborate with us to expand opportunities for youth and families. We partner with
                  community youth centers, faith-based organizations, civic groups, and local businesses
                  across Volusia, Lake, and Seminole counties.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => onOpenModal('partner')}
                    className="px-8 py-3.5 rounded-2xl font-bold uppercase tracking-wider text-base text-[#FAF8F4] bg-[#0791AE] hover:bg-[#067890] shadow-sm active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Submit Partner Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-4/3 shadow-md bg-stone-100 lg:order-2 order-1">
                <img
                  src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=543,fit=crop/YZ9j5nj300t27Mgr/istockphoto-178419627-612x612-mp8JZR3xbZCqnrG4.jpg"
                  alt="Community collaboration and partnership"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Donation teaser banner */}
      <section className="bg-[#49B7C9] py-14 px-4 sm:px-6 lg:px-8 text-[#FAF8F4]">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h3 className="text-3xl sm:text-4xl font-bold font-serif">
            Can’t volunteer in person? Support our Impact Fund!
          </h3>
          <p className="text-lg text-[#FAF8F4]/95 font-light">
            Every dollar goes directly toward youth activity supplies, mentorship resources, and inclusive community events for local youth.
          </p>
          <div className="pt-2">
            <a
              href={SITE_INFO.zeffyDonationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-base font-bold bg-[#D2A933] hover:bg-[#b89025] text-white shadow-md active:scale-95 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Donate to TOLA Community Impact Fund</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
