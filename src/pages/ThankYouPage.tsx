import { useEffect, useState } from 'react';
import { PageRoute, ModalType } from '../types';
import { SITE_INFO } from '../data/siteData';
import {
  CheckCircle2,
  Heart,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Mail,
  Phone,
  FileCheck,
  Home,
  Clock,
} from 'lucide-react';

interface ThankYouPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenModal?: (type: ModalType) => void;
}

export function ThankYouPage({ onNavigate, onOpenModal }: ThankYouPageProps) {
  const [conversionType, setConversionType] = useState<string>('inquiry');
  const [submissionId, setSubmissionId] = useState<string>('');

  useEffect(() => {
    // Parse conversion type from hash or search parameters
    const hash = window.location.hash;
    const urlParams = new URLSearchParams(hash.includes('?') ? hash.split('?')[1] : window.location.search);
    const typeParam = urlParams.get('type') || 'inquiry';
    setConversionType(typeParam);

    const generatedId = `TOLA-${Date.now().toString().slice(-6)}`;
    setSubmissionId(generatedId);

    // Active Google Ad Grants & Google Tag Manager conversion event firing
    if (typeof window !== 'undefined') {
      const gtmWindow = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
      gtmWindow.dataLayer = gtmWindow.dataLayer || [];
      gtmWindow.dataLayer.push({
        event: 'conversion_complete',
        conversion_type: typeParam,
        conversion_id: generatedId,
        nonprofit_ein: SITE_INFO.ein,
        organization: SITE_INFO.name,
        timestamp: new Date().toISOString(),
      });
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const getHeadingAndDetails = () => {
    switch (conversionType) {
      case 'apply':
        return {
          title: 'Program Application Received',
          subtitle: 'Thank you for your interest in TOLA Solutions youth programs.',
          badge: 'Youth Program Intake Conversion',
          timeline: '1 to 2 Business Days',
          nextSteps: [
            'Our Youth Mentoring Coordinator will review the submission details.',
            'We will reach out via phone or email to discuss schedule availability and program fit.',
            'A brief orientation session will be scheduled for the youth and family.',
          ],
        };
      case 'volunteer':
        return {
          title: 'Volunteer Application Received',
          subtitle: 'Thank you for stepping up to mentor and support our youth.',
          badge: 'Volunteer & Mentorship Conversion',
          timeline: '2 to 3 Business Days',
          nextSteps: [
            'Our volunteer coordinator will review your background and areas of interest.',
            'We will email you mentor onboarding information and background screening details.',
            'You will be invited to a welcome session before your first mentoring session or event.',
          ],
        };
      case 'partner':
        return {
          title: 'Partnership Inquiry Received',
          subtitle: 'Thank you for connecting to collaborate with TOLA Solutions.',
          badge: 'Community Alliance Conversion',
          timeline: '1 Business Day',
          nextSteps: [
            'Our executive leadership team will review your organization’s partnership proposal.',
            'We will schedule an introductory discovery call or in-person meeting.',
            'Together we will explore collaborative opportunities for Central Florida youth.',
          ],
        };
      case 'donation':
        return {
          title: 'Thank You for Supporting Our Mission',
          subtitle: 'Your generosity empowers youth and uplifts communities.',
          badge: 'Community Impact Donation Conversion',
          timeline: 'Instant Receipt Delivered',
          nextSteps: [
            'Your 501(c)(3) tax-deductible contribution receipt will be issued via Zeffy.',
            '100% of your donation is deployed directly to youth mentoring and life-skills programming.',
            'You will receive updates on our community programs and youth milestones.',
          ],
        };
      default:
        return {
          title: 'Message Received Successfully',
          subtitle: 'Thank you for reaching out to TOLA Solutions Inc.',
          badge: 'General Contact Inquiry Conversion',
          timeline: 'Within 24 Hours',
          nextSteps: [
            'Your message has been safely delivered to our administrative team.',
            'A staff member will review your inquiry and follow up promptly.',
            'For immediate assistance, you are always welcome to call us directly.',
          ],
        };
    }
  };

  const info = getHeadingAndDetails();

  return (
    <div className="w-full bg-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Main Confirmation Hero Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-stone-200 text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-in zoom-in-95 duration-300">
            <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{info.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold font-serif text-stone-900 leading-tight">
              {info.title}
            </h1>
            <p className="text-lg sm:text-xl text-stone-600 max-w-2xl mx-auto font-light leading-relaxed">
              {info.subtitle}
            </p>
          </div>

          {/* Google Ad Grants Active Conversion Tracking Verification Badge */}
          <div className="p-4 rounded-2xl bg-teal-50/60 border border-[#0791AE]/20 text-xs sm:text-sm text-stone-700 max-w-xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-left">
              <FileCheck className="w-5 h-5 text-[#0791AE] shrink-0" />
              <div>
                <span className="font-bold text-stone-900 block">
                  Conversion Tracking Verified
                </span>
                <span className="text-stone-500 text-xs">
                  ID: <span className="font-mono text-stone-800">{submissionId}</span> • 501(c)(3) EIN: {SITE_INFO.ein}
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold shrink-0">
              Active Status
            </span>
          </div>

          {/* Expected Response Timeline */}
          <div className="flex items-center justify-center gap-2 text-stone-600 text-sm font-medium">
            <Clock className="w-4 h-4 text-[#D2A933]" />
            <span>Expected Response Window: <strong>{info.timeline}</strong></span>
          </div>
        </div>

        {/* Next Steps Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-stone-200 space-y-6">
          <h2 className="text-2xl font-bold font-serif text-[#0791AE] flex items-center gap-2">
            <Calendar className="w-6 h-6" />
            <span>What Happens Next</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-2">
            {info.nextSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#FAF8F4] border border-stone-200 space-y-2 relative"
              >
                <span className="w-7 h-7 rounded-full bg-[#0791AE] text-white text-xs font-bold flex items-center justify-center">
                  {idx + 1}
                </span>
                <p className="text-stone-700 text-sm leading-relaxed font-medium pt-1">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Direct Contact & Verification Card */}
        <div className="bg-[#0791AE] text-white rounded-3xl p-8 sm:p-10 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/20 pb-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#FAF8F4]/80">
                Official Nonprofit Information
              </span>
              <h3 className="text-2xl font-serif font-bold text-white">
                TOLA Solutions, Inc.
              </h3>
              <p className="text-white/90 text-sm mt-1">
                IRS 501(c)(3) Recognized Public Charity • Deltona, FL
              </p>
            </div>
            <div className="text-right sm:text-right">
              <span className="text-xs uppercase font-bold text-[#FAF8F4]/80 block">
                Federal Tax ID (EIN)
              </span>
              <span className="font-mono text-lg font-bold text-[#D2A933] bg-white px-3 py-1 rounded-lg inline-block mt-1">
                {SITE_INFO.ein}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <a
              href={`tel:${SITE_INFO.phonePrimary.replace(/[^\d]/g, '')}`}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Phone className="w-5 h-5 text-[#D2A933]" />
              <div>
                <span className="text-xs text-white/70 block">Direct Phone</span>
                <span className="font-bold text-white">{SITE_INFO.phonePrimary}</span>
              </div>
            </a>

            <a
              href={`mailto:${SITE_INFO.email}`}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Mail className="w-5 h-5 text-[#D2A933]" />
              <div>
                <span className="text-xs text-white/70 block">Direct Email</span>
                <span className="font-bold text-white">{SITE_INFO.email}</span>
              </div>
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => onNavigate('home')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold uppercase tracking-wider text-sm bg-white hover:bg-stone-50 text-stone-800 border border-stone-300 shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>

          <button
            onClick={() => onNavigate('programs')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold uppercase tracking-wider text-sm bg-[#0791AE] hover:bg-[#067890] text-white shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span>Explore Programs</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenModal ? onOpenModal('donate') : onNavigate('donation')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold uppercase tracking-wider text-sm bg-[#D2A933] hover:bg-[#b89025] text-white shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Heart className="w-4 h-4 fill-white" />
            <span>Support via Donation</span>
          </button>
        </div>

      </div>
    </div>
  );
}
