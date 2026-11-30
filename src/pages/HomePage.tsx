import { useState, type FormEvent } from 'react';
import { PageRoute, ModalType } from '../types';
import {
  SITE_INFO,
  COMMUNITY_TESTIMONIALS,
  FINANCIAL_ALLOCATION,
  ORGANIZATION_FAQS,
} from '../data/siteData';
import {
  Heart,
  CheckCircle2,
  ArrowRight,
  Users,
  Sparkles,
  Award,
  Target,
  ShieldCheck,
  Quote,
  ChevronDown,
  ChevronUp,
  PieChart,
  HelpCircle,
  Lock,
  Mail,
  RefreshCw,
} from 'lucide-react';
import { SecurityCaptcha } from '../components/SecurityCaptcha';
import {
  sendFormSubmissionNotification,
  appendFormResponseToSheet,
  TARGET_NOTIFICATION_EMAIL,
} from '../services/googleWorkspace';

interface HomePageProps {
  onNavigate: (page: PageRoute, queryParams?: string) => void;
  onOpenModal: (type: ModalType) => void;
}

export function HomePage({ onNavigate, onOpenModal }: HomePageProps) {
  // Home Contact Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedReasons, setSelectedReasons] = useState<string[]>([
    'I am a youth interested in joining a program',
  ]);
  const [message, setMessage] = useState('');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const reasonOptions = [
    'I am a youth interested in joining a program',
    'I’m a parent or caregiver looking for youth mentoring',
    'I want to partner or collaborate',
    'I want to volunteer or mentor',
    'I want to donate or sponsor',
    'I have a general question',
  ];

  const handleCheckboxToggle = (reason: string) => {
    setSelectedReasons((prev) =>
      prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]
    );
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !message) {
      setFormError('Please provide an email address and a message.');
      return;
    }
    if (!isCaptchaVerified) {
      setFormError('Please complete the security check to confirm you are not a robot.');
      return;
    }
    setFormError('');
    setIsSubmitting(true);

    try {
      const reasonsSummary = selectedReasons.length > 0 ? selectedReasons.join('; ') : 'General Inquiry';
      const visitorName = fullName.trim() || 'Website Visitor';

      // 1. Dispatch email notification strictly and exclusively to info@tolasolutions.org
      const dispatchResult = await sendFormSubmissionNotification({
        formTitle: 'Homepage Contact Inquiry',
        visitorName,
        visitorEmail: email,
        roleOrInterest: reasonsSummary,
        message,
      });

      if (!dispatchResult.sentViaGmail && !dispatchResult.sentViaRelay) {
        setFormError(
          dispatchResult.error ||
            `We could not deliver your message automatically. Please email us directly at ${TARGET_NOTIFICATION_EMAIL}.`
        );
        return;
      }

      // 2. If Google Sheet is connected, log submission row automatically
      const sheetId = localStorage.getItem('tola_google_sheet_id');
      if (sheetId) {
        await appendFormResponseToSheet(sheetId, [
          new Date().toLocaleString(),
          'Homepage Contact Inquiry',
          visitorName,
          email,
          'N/A',
          reasonsSummary,
          message,
        ]).catch(() => {});
      }

      // 3. Save submission locally for audit / offline backup (sentTo info@tolasolutions.org only)
      try {
        const existing = JSON.parse(localStorage.getItem('tola_form_submissions') || '[]');
        existing.unshift({
          id: Date.now().toString(),
          type: 'home-contact',
          data: { fullName: visitorName, email, selectedReasons, message },
          timestamp: new Date().toISOString(),
          sentTo: TARGET_NOTIFICATION_EMAIL,
        });
        localStorage.setItem('tola_form_submissions', JSON.stringify(existing.slice(0, 50)));
      } catch {}

      // Active Google Ad Grants conversion navigation to dedicated confirmation page
      onNavigate('thank-you', 'type=contact');
    } catch (err: any) {
      setFormError(err?.message || 'Error submitting your inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      {/* SECTION 1: HERO */}
      <section
        id="hero-section"
        className="relative bg-[#49B7C9] text-[#FAF8F4] py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        {/* Subtle decorative background shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white/5 pointer-events-none blur-2xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-black/5 pointer-events-none blur-xl" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h1
            id="hero-heading"
            className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FAF8F4] leading-tight font-serif drop-shadow-xs"
          >
            Empowering Youth. Uplifting Communities.
          </h1>

          <p
            id="hero-description"
            className="mt-6 sm:mt-8 text-lg sm:text-xl lg:text-2xl text-[#FAF8F4]/95 max-w-4xl mx-auto leading-relaxed font-light"
          >
            TOLA Solutions is a nonprofit organization dedicated to empowering youth in Central
            Florida, especially those facing mental health or developmental challenges. Through
            peer mentorship, after-school mentoring, homework assistance, and community-based youth
            programs, we help young people build confidence, strengthen life skills, and reach their
            full potential in a supportive and inclusive environment.
          </p>

          {/* Main Action Buttons: Volunteer and Donate */}
          <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              id="hero-btn-volunteer"
              onClick={() => onNavigate('get-involved')}
              className="px-8 py-3.5 rounded-2xl text-base sm:text-lg font-bold tracking-wide uppercase bg-[#49B7C9] hover:bg-[#0791AE] text-[#FAF8F4] border-2 border-[#D2A933] shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Volunteer
            </button>

            <button
              id="hero-btn-donate"
              type="button"
              onClick={() => onOpenModal('donate')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-base sm:text-lg font-bold tracking-wide uppercase bg-[#D2A933] hover:bg-[#b89025] text-[#FAF8F4] border-2 border-[#D2A933] shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Heart className="w-5 h-5 fill-white" />
              <span>Donate</span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION: PROMINENT HOMEPAGE MISSION STATEMENT (Google Ad Grants & Nonprofit Standard) */}
      <section
        id="homepage-mission-statement"
        className="bg-white border-y border-stone-200 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative shadow-xs"
      >
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#FAF8F4] rounded-3xl p-6 sm:p-10 lg:p-12 border-2 border-[#0791AE]/20 shadow-sm relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-stone-200">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0791AE]/10 text-[#0791AE] text-xs sm:text-sm font-bold tracking-wider uppercase">
                <Target className="w-4 h-4" />
                <span>Primary Organization Mission</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-600 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>501(c)(3) Nonprofit Public Charity • EIN: <strong className="text-stone-900">{SITE_INFO.ein}</strong></span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-8 space-y-4">
                <h2 className="text-2xl sm:text-4xl font-bold font-serif text-[#0791AE] leading-tight">
                  Our Mission: Connecting Youth with Growth, Mentorship, and Opportunity
                </h2>
                <p className="text-base sm:text-lg lg:text-xl text-stone-800 leading-relaxed font-light">
                  {SITE_INFO.mission}
                </p>
                <div className="p-4 rounded-xl bg-amber-50/90 border border-[#D2A933]/50 text-stone-800 text-xs sm:text-sm leading-relaxed">
                  <strong className="text-stone-900">Nonprofit Structure Disclosure:</strong> TOLA Solutions Inc. is a community-based 501(c)(3) youth mentoring organization. We are not a school, university, or accredited educational institution.
                </div>
              </div>

              <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <div className="p-4 rounded-2xl bg-white border border-stone-200 flex items-start gap-3.5 shadow-2xs">
                  <div className="p-2.5 rounded-xl bg-teal-50 text-[#0791AE] shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-stone-900">Peer Mentorship</h3>
                    <p className="text-xs text-stone-600 mt-0.5">One-on-one positive guidance and supportive role models</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-stone-200 flex items-start gap-3.5 shadow-2xs">
                  <div className="p-2.5 rounded-xl bg-teal-50 text-[#0791AE] shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-stone-900">Life-Skills Training</h3>
                    <p className="text-xs text-stone-600 mt-0.5">Everyday problem solving, self-advocacy, and emotional resilience</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-stone-200 flex items-start gap-3.5 shadow-2xs">
                  <div className="p-2.5 rounded-xl bg-teal-50 text-[#0791AE] shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-stone-900">Smart Skills Building</h3>
                    <p className="text-xs text-stone-600 mt-0.5">Study skills workshops, homework assistance, and goal planning</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: VALUES & OUR IMPACT */}
      <section id="values-impact-section" className="bg-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Core Belief Statement */}
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xl sm:text-2xl text-stone-700 leading-relaxed font-light">
              We believe that every young person deserves access to guidance, encouragement, and
              opportunities to grow. Through our programs and community partnerships, we work to create
              safe and supportive environments where youth can build confidence, develop life skills,
              and discover their potential.
            </p>
          </div>

          {/* Photo Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="group overflow-hidden rounded-2xl shadow-md border border-stone-200 bg-white">
              <img
                src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1173,fit=crop/YZ9j5nj300t27Mgr/7718076173425265420-AGBb8wrNrQfzWawo.jpeg"
                alt="Youth learning and creative engagement"
                className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="p-4 bg-white text-stone-700 text-sm font-medium">
                Compassionate guidance & inclusive learning spaces
              </div>
            </div>

            <div className="group overflow-hidden rounded-2xl shadow-md border border-stone-200 bg-white">
              <img
                src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=922,fit=crop/YZ9j5nj300t27Mgr/807331319172908570-mnlJjVyvM1s9We2K.jpeg"
                alt="Community connection and smiles"
                className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="p-4 bg-white text-stone-700 text-sm font-medium">
                Building confidence through supportive mentorship
              </div>
            </div>

            <div className="group overflow-hidden rounded-2xl shadow-md border border-stone-200 bg-white">
              <img
                src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,h=1153,fit=crop/YZ9j5nj300t27Mgr/022625_disability2-1536x922-AoPJM94pN7C2EenG.jpg"
                alt="Empowering special needs youth"
                className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="p-4 bg-white text-stone-700 text-sm font-medium">
                Inclusion & empowerment for all developmental abilities
              </div>
            </div>
          </div>

          {/* Our Impact Narrative */}
          <div className="bg-stone-50/80 rounded-3xl p-8 sm:p-12 border border-stone-200">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h3 className="text-3xl sm:text-4xl font-bold font-serif text-[#0791AE]">
                Our Impact
              </h3>
              <p className="text-stone-700 text-lg sm:text-xl leading-relaxed">
                TOLA Solutions focuses on strengthening communities by helping young people connect
                with positive role models, life-skills training, and meaningful opportunities for
                personal development. By providing access to peer mentorship and youth development
                resources, we aim to help youth build strong foundations for long-term success.
              </p>
              <div className="p-5 rounded-2xl bg-[#0791AE]/10 border border-[#0791AE]/20 text-[#0791AE] font-serif italic text-lg">
                “Our work is guided by a simple goal: to empower young people and families with the
                support, knowledge, and encouragement they need to move forward with confidence.”
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: EMPOWERING CENTRAL FLORIDA YOUTH */}
      <section id="programs-overview-section" className="bg-[#FAF8F4] pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 sm:mb-16">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0791AE]">
              Empowering Central Florida Youth
            </h3>
            <p className="mt-3 text-lg text-stone-600 max-w-2xl mx-auto">
              Focused programs designed to cultivate leadership, knowledge, and social connection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {/* Development Programs Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-stone-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-6">
                <div className="rounded-2xl overflow-hidden shadow-inner h-64 sm:h-72">
                  <img
                    src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=543,fit=crop/YZ9j5nj300t27Mgr/istockphoto-178419627-612x612-mp8JZR3xbZCqnrG4.jpg"
                    alt="Youth development mentorship"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h5 className="text-2xl font-bold font-serif text-[#0791AE] mb-3">
                    Development Programs
                  </h5>
                  <p className="text-stone-700 leading-relaxed text-base sm:text-lg">
                    Our youth development programs focus on building life skills, leadership, and
                    confidence through peer mentorship, enriching activities, and community
                    engagement. Participants gain valuable experiences that encourage personal
                    growth, responsibility, and a strong foundation for lifelong success.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                <button
                  onClick={() => onNavigate('programs')}
                  className="inline-flex items-center gap-2 text-[#0791AE] font-bold hover:underline text-sm uppercase tracking-wider"
                >
                  <span>Learn more about programs</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Smart Skills Building & Life Skills Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-stone-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-6">
                <div className="rounded-2xl overflow-hidden shadow-inner h-64 sm:h-72">
                  <img
                    src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1058,fit=crop/YZ9j5nj300t27Mgr/screenshot-2025-08-12-at-3.29.54a-pm-AR03xo6q1PSkaoa9.png"
                    alt="Youth smart skills building and peer mentoring"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h5 className="text-2xl font-bold font-serif text-[#0791AE] mb-3">
                    Smart Skills Building & Life Skills
                  </h5>
                  <p className="text-stone-700 leading-relaxed text-base sm:text-lg">
                    TOLA Solutions is expanding its programs to include peer mentoring, homework
                    assistance, life-skills training, and community smart skills building activities designed to
                    support youth and families across Central Florida. These programs provide safe
                    spaces for personal growth, study skills workshops, and positive encouragement,
                    helping young people develop the skills and confidence they need to thrive.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                <button
                  onClick={() => onNavigate('programs')}
                  className="inline-flex items-center gap-2 text-[#0791AE] font-bold hover:underline text-sm uppercase tracking-wider"
                >
                  <span>Explore smart skills building programs</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: TRANSPARENCY & COMMUNITY TRUST (Google Ad Grants & Reviewer Compliance) */}
      <section id="trust-testimonials-section" className="bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D2A933]/15 text-[#8f701a] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#D2A933]" />
              <span>Transparency, Impact & Community Voices</span>
            </div>
            <h3 className="text-3xl sm:text-5xl font-bold font-serif text-[#0791AE]">
              Built on Trust and Proven Community Impact
            </h3>
            <p className="text-stone-600 text-base sm:text-lg font-light leading-relaxed">
              We hold ourselves to the highest standards of fiscal stewardship, program integrity, and transparency for our participants, donors, and community partners.
            </p>
          </div>

          {/* Financial Stewardship / Fund Utilization Breakdown */}
          <div className="bg-[#FAF8F4] rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0791AE] flex items-center gap-1.5">
                  <PieChart className="w-4 h-4" />
                  <span>Stewardship Guarantee</span>
                </span>
                <h4 className="text-2xl font-bold font-serif text-stone-900 mt-1">
                  How Every Donation Dollar Is Utilized
                </h4>
              </div>
              <div className="text-sm text-stone-600 bg-white px-4 py-2 rounded-xl border border-stone-200 shrink-0">
                <span className="font-bold text-stone-900">0% Platform Fee</span> via Zeffy • 100% to Mission
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FINANCIAL_ALLOCATION.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white border border-stone-200 space-y-3 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold font-serif text-[#0791AE]">
                      {item.percentage}%
                    </span>
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  </div>
                  <h5 className="font-bold text-base text-stone-900 leading-snug">
                    {item.category}
                  </h5>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Community Testimonials (Social Proof) */}
          <div className="space-y-6">
            <div className="text-center">
              <h4 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                Voices From Our Community
              </h4>
              <p className="text-stone-600 text-sm mt-1">
                Real feedback from participants, mentors, and local partners.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COMMUNITY_TESTIMONIALS.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF8F4] p-6 sm:p-7 rounded-2xl border border-stone-200 flex flex-col justify-between space-y-4 hover:border-[#0791AE]/40 transition-colors shadow-2xs"
                >
                  <div className="space-y-3">
                    <Quote className="w-7 h-7 text-[#D2A933]" />
                    <p className="text-stone-700 text-sm leading-relaxed italic">
                      "{t.quote}"
                    </p>
                  </div>
                  <div className="border-t border-stone-200/80 pt-3">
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

          {/* Quick FAQ Section */}
          <div className="bg-[#FAF8F4] rounded-3xl p-6 sm:p-10 border border-stone-200 space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs uppercase font-bold text-[#0791AE]">
                <HelpCircle className="w-4 h-4" />
                <span>Frequently Asked Questions</span>
              </div>
              <h4 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900">
                Everything You Need to Know About TOLA Solutions
              </h4>
            </div>

            <div className="max-w-3xl mx-auto space-y-3 pt-2">
              {ORGANIZATION_FAQS.slice(0, 4).map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-2xs transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-stone-900 hover:text-[#0791AE] text-sm sm:text-base cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {openFaq === idx ? (
                      <ChevronUp className="w-5 h-5 text-[#0791AE] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />
                    )}
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-5 text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 4: CONTACT & INQUIRY FORM */}
      <section
        id="home-contact-section"
        className="bg-[#49B7C9] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-[#FAF8F4]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#FAF8F4] drop-shadow-xs">
              We’d love to hear from you.
            </h3>
            <p className="mt-3 text-lg text-[#FAF8F4]/90 max-w-2xl mx-auto">
              Reach out today to inquire about youth program participation, volunteer opportunities, or partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Form Column */}
            <div className="lg:col-span-7 bg-[#0791AE] rounded-3xl p-6 sm:p-10 shadow-xl border border-[#FAF8F4]/20">
              {formSubmitted ? (
                <div
                  id="home-form-success"
                  className="py-12 text-center space-y-4 animate-in fade-in"
                >
                  <div className="w-16 h-16 bg-emerald-400/20 text-emerald-300 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-serif font-bold text-[#FAF8F4]">
                    Thank You for Connecting!
                  </h4>
                  <p className="text-[#FAF8F4]/90 max-w-md mx-auto text-base">
                    We have received your message. Our team will review your inquiry and get back to
                    you promptly.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setSelectedReasons([]);
                      setMessage('');
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#D2A933] text-[#FAF8F4] font-bold hover:bg-[#b89025] transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  {formError && (
                    <div className="p-3 bg-rose-500/20 border border-rose-300 text-rose-100 text-sm rounded-xl font-medium">
                      {formError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="home-fullname"
                      className="block text-xs uppercase font-bold tracking-wider text-[#FAF8F4] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="home-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your Full Name"
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] text-[#0791AE] placeholder-[#0791AE]/60 border border-[#D2A933] focus:outline-none focus:ring-2 focus:ring-[#D2A933] font-medium"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="home-email"
                      className="block text-xs uppercase font-bold tracking-wider text-[#FAF8F4] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="home-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] text-[#0791AE] placeholder-[#0791AE]/60 border border-[#D2A933] focus:outline-none focus:ring-2 focus:ring-[#D2A933] font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-[#FAF8F4] mb-2">
                      Reason for Contact *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {reasonOptions.map((opt, idx) => (
                        <label
                          key={idx}
                          className="flex items-start gap-2.5 p-2.5 rounded-lg bg-black/10 hover:bg-black/15 cursor-pointer text-sm font-medium transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={selectedReasons.includes(opt)}
                            onChange={() => handleCheckboxToggle(opt)}
                            className="mt-0.5 w-4 h-4 rounded text-[#D2A933] focus:ring-[#D2A933] cursor-pointer"
                          />
                          <span className="leading-snug">{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="home-message"
                      className="block text-xs uppercase font-bold tracking-wider text-[#FAF8F4] mb-1.5"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="home-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type your message here"
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] text-[#0791AE] placeholder-[#0791AE]/60 border border-[#D2A933] focus:outline-none focus:ring-2 focus:ring-[#D2A933] font-medium resize-none"
                    />
                  </div>

                  {/* Anti-Spam Security CAPTCHA Check */}
                  <SecurityCaptcha
                    idPrefix="homepage-contact"
                    isVerified={isCaptchaVerified}
                    onVerify={setIsCaptchaVerified}
                    error={!isCaptchaVerified && formError ? formError : undefined}
                  />

                  <button
                    type="submit"
                    id="home-contact-submit-btn"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-base font-bold uppercase tracking-wider bg-[#D2A933] hover:bg-[#b89025] text-[#FAF8F4] shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Your Information</span>
                        <Sparkles className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-[#FAF8F4]/85 text-center flex items-center justify-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span>Submissions route directly to {TARGET_NOTIFICATION_EMAIL}</span>
                  </p>
                </form>
              )}
            </div>

            {/* Visual Callout Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-[#FAF8F4]/30">
                <img
                  src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=610,fit=crop/YZ9j5nj300t27Mgr/img_2849-dOqD5P5nG7SDQVk1.jpeg"
                  alt="TOLA Solutions team and community"
                  className="w-full h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="bg-[#FAF8F4] text-stone-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-4">
                <div className="flex items-center gap-2 text-[#0791AE]">
                  <Users className="w-6 h-6" />
                  <span className="font-bold uppercase tracking-wider text-xs">Community First</span>
                </div>
                <p className="text-lg text-stone-700 leading-relaxed font-light">
                  Whether you're a parent looking for resources, a partner ready to give back, or a
                  community member with questions we’re here and ready to connect.
                </p>
                <div className="pt-2 flex flex-col gap-2 text-sm text-stone-600 border-t border-stone-200">
                  <p>
                    <strong className="text-stone-900">Direct Phone:</strong> {SITE_INFO.phonePrimary}
                  </p>
                  <p>
                    <strong className="text-stone-900">Email:</strong> {SITE_INFO.email}
                  </p>
                  <p>
                    <strong className="text-stone-900">Service Area:</strong> Central Florida (Volusia & Lake Counties)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
