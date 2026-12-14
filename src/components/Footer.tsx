import { useState, type FormEvent } from 'react';
import { PageRoute, ModalType } from '../types';
import { pathOf } from '../routes';
import { SITE_INFO } from '../data/siteData';
import { trackEvent } from '../analytics';
import { Mail, Phone, MapPin, CheckCircle2, Heart, RefreshCw } from 'lucide-react';
import {
  sendFormSubmissionNotification,
  appendFormResponseToSheet,
  TARGET_NOTIFICATION_EMAIL,
} from '../services/googleWorkspace';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenModal?: (type: ModalType) => void;
}

export function Footer({ onNavigate, onOpenModal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      // 1. Dispatch email notification strictly to info@tolasolutions.org
      const dispatchResult = await sendFormSubmissionNotification({
        formTitle: 'Mailing List Subscription',
        visitorName: 'Mailing List Subscriber',
        visitorEmail: email,
        message: 'Visitor requested to join TOLA Solutions mailing list updates.',
      });

      if (!dispatchResult.sentViaGmail && !dispatchResult.sentViaRelay) {
        setError(
          dispatchResult.error ||
            `Could not submit automatically. Please email ${TARGET_NOTIFICATION_EMAIL} directly.`
        );
        return;
      }

      // 2. Append to connected Google Sheet if present
      const sheetId = localStorage.getItem('tola_google_sheet_id');
      if (sheetId) {
        await appendFormResponseToSheet(sheetId, [
          new Date().toLocaleString(),
          'Mailing List Signup',
          'Subscriber',
          email,
          'N/A',
          'Mailing List',
          'Newsletter subscription',
        ]).catch(() => {});
      }

      // 3. Save submission locally for audit / offline backup (sentTo info@tolasolutions.org only)
      try {
        const existing = JSON.parse(localStorage.getItem('tola_form_submissions') || '[]');
        existing.unshift({
          id: Date.now().toString(),
          type: 'mailing-list',
          data: { email },
          timestamp: new Date().toISOString(),
          sentTo: TARGET_NOTIFICATION_EMAIL,
        });
        localStorage.setItem('tola_form_submissions', JSON.stringify(existing.slice(0, 50)));
      } catch {}

      trackEvent('sign_up', { method: 'mailing_list' });
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || `Could not submit automatically. Please email ${TARGET_NOTIFICATION_EMAIL}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLinkClick = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="site-footer" className="bg-[#D2A933] text-[#FAF8F4] pt-14 pb-8 border-t border-[#b89025]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#FAF8F4]/20">
          
          {/* Mission Statement Column */}
          <div className="md:col-span-5 lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <h5 className="text-xl sm:text-2xl font-bold tracking-wide uppercase font-serif">
                Mission Statement
              </h5>
            </div>
            <p className="text-[#FAF8F4]/95 text-base sm:text-lg leading-relaxed font-light">
              TOLA Solutions connects youth and families with meaningful resources that support
              life-skills training, personal development, and community engagement. Through peer
              mentoring, after-school mentoring, homework assistance, and youth development
              opportunities, we help young people build confidence, develop important life skills,
              and pursue positive paths for the future.
            </p>
            <div className="pt-2 text-sm text-[#FAF8F4]/90 font-medium">
              <p>Florida Not For Profit Corporation • Registered 501(c)(3) Organization</p>
            </div>
          </div>

          {/* Contact & Navigation Column */}
          <div className="md:col-span-3 lg:col-span-3 space-y-4">
            <h5 className="text-xl font-bold tracking-wide uppercase font-serif">
              Contact:
            </h5>
            <ul className="space-y-3 text-base text-[#FAF8F4]/95">
              <li className="flex items-start gap-2.5">
                <Mail className="w-5 h-5 mt-0.5 shrink-0 text-[#FAF8F4]" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover:underline transition-colors break-all"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-5 h-5 mt-0.5 shrink-0 text-[#FAF8F4]" />
                <div className="space-y-0.5">
                  <div>
                    <a href={`tel:${SITE_INFO.phonePrimary.replace(/[^\d]/g, "")}`} className="hover:underline">
                      {SITE_INFO.phonePrimary}
                    </a>
                  </div>
                  <div>
                    <a href={`tel:${SITE_INFO.phoneSecondary.replace(/[^\d]/g, "")}`} className="hover:underline text-sm opacity-90">
                      {SITE_INFO.phoneSecondary}
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-[#FAF8F4]" />
                <span>{SITE_INFO.address}</span>
              </li>
            </ul>

            <div className="pt-2">
              <span className="block text-xs uppercase tracking-widest text-[#FAF8F4]/80 font-bold mb-2">
                Quick Links
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
                <a href={pathOf('about')} onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }} className="hover:underline">
                  About
                </a>
                <a href={pathOf('programs')} onClick={(e) => { e.preventDefault(); handleLinkClick('programs'); }} className="hover:underline">
                  Programs
                </a>
                <a href={pathOf('get-involved')} onClick={(e) => { e.preventDefault(); handleLinkClick('get-involved'); }} className="hover:underline">
                  Get Involved
                </a>
                <a href={pathOf('contact')} onClick={(e) => { e.preventDefault(); handleLinkClick('contact'); }} className="hover:underline">
                  Contact
                </a>
                <a href={pathOf('donation')} onClick={(e) => { e.preventDefault(); handleLinkClick('donation'); }} className="hover:underline">
                  Donation
                </a>
                <a href={pathOf('blogs')} onClick={(e) => { e.preventDefault(); handleLinkClick('blogs'); }} className="hover:underline">
                  Blog
                </a>
                <a href={pathOf('privacy')} onClick={(e) => { e.preventDefault(); handleLinkClick('privacy'); }} className="hover:underline">
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>

          {/* Join Mailing List Column */}
          <div className="md:col-span-4 lg:col-span-4 space-y-4">
            <h5 className="text-xl font-bold tracking-wide uppercase font-serif">
              Join Our Mailing List:
            </h5>
            <p className="text-sm text-[#FAF8F4]/90 leading-normal">
              Stay up to date with new youth programs, community events like Sneakers & Smiles, and volunteering opportunities.
            </p>

            {submitted ? (
              <div
                id="mailing-list-success"
                className="bg-[#0791AE] p-4 rounded-xl text-[#FAF8F4] flex items-center gap-3 shadow-md border border-white/20 animate-in fade-in"
              >
                <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-300" />
                <div>
                  <p className="font-bold text-sm">Thank you for subscribing!</p>
                  <p className="text-xs text-[#FAF8F4]/90">We've added your email for updates.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3" id="footer-mailing-form">
                <div>
                  <label htmlFor="footer-email-input" className="sr-only">
                    Enter your email address here
                  </label>
                  <input
                    id="footer-email-input"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    placeholder="Enter your email address here"
                    className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] text-[#0791AE] placeholder-[#0791AE]/60 border border-[#0791AE] focus:outline-none focus:ring-2 focus:ring-[#0791AE] font-medium text-sm transition-all"
                  />
                  {error && <p className="text-xs text-red-100 mt-1 font-semibold">{error}</p>}
                </div>

                <button
                  type="submit"
                  id="footer-email-submit-btn"
                  disabled={isSubmitting}
                  className="w-full px-5 py-3 rounded-full text-sm font-bold tracking-wide uppercase bg-[#0791AE] hover:bg-[#06778f] text-[#FAF8F4] active:scale-95 transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Submit your information now</span>
                  )}
                </button>
              </form>
            )}

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenModal ? onOpenModal('donate') : onNavigate('donation')}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FAF8F4] bg-[#0791AE]/40 hover:bg-[#0791AE]/60 px-3.5 py-2 rounded-full transition-colors border border-white/20 cursor-pointer shadow-2xs"
              >
                <Heart className="w-3.5 h-3.5 fill-white" />
                <span>Support via On-Site Donation</span>
              </button>
            </div>
          </div>

        </div>

        {/* Footer Bottom copyright & Mandatory Non-Profit Verification Notice */}
        <div id="footer-compliance-notice" className="pt-8 text-center text-sm text-[#FAF8F4]/95 space-y-1.5 border-t border-[#FAF8F4]/15 mt-2">
          <p className="font-semibold">
            © 2026 Tola Solutions, Inc. All rights reserved. ·{' '}
            <a href={pathOf('privacy')} onClick={(e) => { e.preventDefault(); handleLinkClick('privacy'); }} className="underline hover:no-underline">
              Privacy Policy
            </a>
          </p>
          <p>
            Tola Solutions, Inc. is a registered 501(c)(3) tax-exempt nonprofit organization empowering Central Florida youth.
          </p>
          <p className="font-medium text-[#FAF8F4]">
            EIN: 93-4080304
          </p>
          <p className="text-xs sm:text-sm text-[#FAF8F4]/90 pt-0.5">
            1376 Polk Avenue, Deltona, FL 32738 | (386) 259-5542 | info@tolasolutions.org
          </p>
          {onOpenModal && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenModal('workspace')}
                className="text-[11px] text-[#FAF8F4]/60 hover:text-[#FAF8F4] transition-colors underline cursor-pointer"
                title="Administrator Portal"
              >
                Administrator Portal
              </button>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
