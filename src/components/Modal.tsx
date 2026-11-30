import { useState, useEffect, type FormEvent } from 'react';
import { X, CheckCircle2, Sparkles, Send, Lock, Mail, RefreshCw } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { SecurityCaptcha } from './SecurityCaptcha';
import { GoogleWorkspacePanel } from './GoogleWorkspacePanel';
import {
  appendFormResponseToSheet,
  sendFormSubmissionNotification,
  TARGET_NOTIFICATION_EMAIL,
} from '../services/googleWorkspace';
import { PageRoute, ModalType } from '../types';

interface ModalProps {
  isOpen: boolean;
  type: ModalType;
  onClose: () => void;
  onNavigate?: (page: PageRoute, queryParams?: string) => void;
}

export function ActionModal({ isOpen, type, onClose, onNavigate }: ModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    roleInterest: '',
    childAge: '',
    message: '',
  });
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [iframeLoading, setIframeLoading] = useState(true);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleResetAndClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    setIframeLoading(true);
  }, [type, isOpen]);

  if (!isOpen) return null;

  const titles: Record<ModalType, string> = {
    volunteer: 'Volunteer With TOLA Solutions',
    partner: 'Partner With TOLA Solutions',
    contact: 'Get in Touch with TOLA Solutions',
    donate: 'Support TOLA Community Impact Fund',
    'google-form': 'Contact TOLA Solutions',
    apply: 'After-School Mentoring & Smart Skills Building',
    workspace: 'Administrator Portal',
  };

  const descriptions: Record<ModalType, string> = {
    volunteer: 'Lend your time, passion, and skills to mentor youth and support community events across Central Florida.',
    partner: 'Collaborate with community youth centers, faith-based groups, or civic organizations across Central Florida.',
    contact: 'Have questions or need assistance? Reach out directly and we will respond promptly.',
    donate: '100% of your tax-deductible gift directly funds youth mentoring, supplies, and community programs.',
    'google-form': 'Reach out to our team directly. Inquiries route exclusively to info@tolasolutions.org.',
    apply: 'Learn more and get involved with our peer mentoring and smart skills development programs.',
    workspace: 'Administrator controls and email dispatch settings for authorized personnel.',
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) {
      setError('Please fill in your name and email.');
      return;
    }
    if (!isCaptchaVerified) {
      setError('Please complete the security check below to verify you are human.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      // 1. Dispatch email notification strictly and exclusively to info@tolasolutions.org
      const dispatchResult = await sendFormSubmissionNotification({
        formTitle: titles[type] || type,
        visitorName: formData.fullName,
        visitorEmail: formData.email,
        visitorPhone: formData.phone,
        roleOrInterest: formData.roleInterest,
        childAgeOrGrade: formData.childAge,
        message: formData.message,
      });

      if (!dispatchResult.sentViaGmail && !dispatchResult.sentViaRelay) {
        setError(
          dispatchResult.error ||
            `We could not deliver your submission automatically. Please email us directly at ${TARGET_NOTIFICATION_EMAIL}.`
        );
        return;
      }

      // 2. If Google Sheet is connected, log submission row automatically
      const sheetId = localStorage.getItem('tola_google_sheet_id');
      if (sheetId) {
        await appendFormResponseToSheet(sheetId, [
          new Date().toLocaleString(),
          titles[type] || type,
          formData.fullName,
          formData.email,
          formData.phone || 'N/A',
          formData.roleInterest || formData.childAge || 'General',
          formData.message || 'N/A',
        ]).catch(() => {});
      }

      // 3. Save submission locally for audit / offline backup (sentTo info@tolasolutions.org only)
      try {
        const existing = JSON.parse(localStorage.getItem('tola_form_submissions') || '[]');
        existing.unshift({
          id: Date.now().toString(),
          type,
          data: formData,
          timestamp: new Date().toISOString(),
          sentTo: TARGET_NOTIFICATION_EMAIL,
        });
        localStorage.setItem('tola_form_submissions', JSON.stringify(existing.slice(0, 50)));
      } catch {}

      // Direct user to thank-you confirmation if conversion tracking is desired
      if (onNavigate) {
        onClose();
        onNavigate('thank-you', `type=${type}`);
        return;
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || 'Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setIsCaptchaVerified(false);
    setIsSubmitting(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      roleInterest: '',
      childAge: '',
      message: '',
    });
    setError('');
    onClose();
  };

  // Pre-formatted mailto link for direct transmission if visitor wants instant desktop email dispatch
  const mailtoSubject = encodeURIComponent(`[Website Submission] ${titles[type]} - ${formData.fullName}`);
  const mailtoBody = encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\nInterest: ${
      formData.roleInterest || type
    }\nDetails: ${formData.message || 'N/A'}\n\nSubmitted via TOLA Solutions Website Modal`
  );
  const mailtoUrl = `mailto:${TARGET_NOTIFICATION_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <div
      id="action-modal-backdrop"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div
        id="action-modal-panel"
        className={`relative bg-[#FAF8F4] w-full ${
          type === 'donate' ? 'max-w-3xl' : 'max-w-2xl'
        } rounded-3xl shadow-2xl border border-stone-200 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]`}
      >
        {/* Modal Header */}
        <div className="bg-[#49B7C9] px-6 py-4 sm:py-5 text-[#FAF8F4] flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-xs uppercase font-bold tracking-widest text-[#FAF8F4]/80">
                TOLA Solutions, Inc. • 501(c)(3)
              </span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold font-serif leading-snug">
              {titles[type]}
            </h3>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-2 rounded-full hover:bg-black/15 text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto grow p-5 sm:p-7">
          {/* CASE 0: ADMINISTRATOR PANEL */}
          {type === 'workspace' ? (
            <GoogleWorkspacePanel onClose={handleResetAndClose} />
          ) : type === 'donate' ? (
            <div className="space-y-4">
              {/* Security and 100% Impact Ribbon */}
              <div className="p-3 sm:p-4 rounded-2xl bg-white border border-stone-200 text-xs text-stone-700 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
                <div className="flex items-center gap-2 font-medium">
                  <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>256-Bit SSL Encrypted • Powered by Zeffy</span>
                </div>
                <div className="flex items-center gap-2 font-bold text-[#0791AE]">
                  <Sparkles className="w-4 h-4 text-[#D2A933]" />
                  <span>100% Goes to TOLA (Zero Platform Fees)</span>
                </div>
              </div>

              {/* Embedded Zeffy Iframe */}
              <div className="relative w-full rounded-2xl overflow-hidden bg-white border border-stone-200 min-h-[580px] shadow-inner">
                {iframeLoading && (
                  <div className="absolute inset-0 bg-stone-50 flex flex-col items-center justify-center p-6 text-center space-y-3 z-10">
                    <RefreshCw className="w-8 h-8 text-[#0791AE] animate-spin" />
                    <p className="text-sm font-semibold text-stone-700">
                      Loading secure donation form...
                    </p>
                    <p className="text-xs text-stone-500 max-w-sm">
                      Zeffy keeps you securely on our website with zero transaction fees.
                    </p>
                  </div>
                )}
                <iframe
                  title="TOLA Solutions Zeffy Donation"
                  src={SITE_INFO.zeffyEmbedUrl}
                  onLoad={() => setIframeLoading(false)}
                  className="w-full h-[580px] sm:h-[640px] border-0"
                  allow="payment"
                />
              </div>

              <div className="text-center text-xs text-stone-500 pt-1">
                TOLA Solutions, Inc. is a recognized 501(c)(3) nonprofit organization (EIN: {SITE_INFO.ein}). All donations are tax-deductible to the full extent of the law.
              </div>
            </div>
          ) : submitted ? (
            /* CASE 3: SUBMITTED SUCCESS STATE */
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-[#0791AE]">
                Information Received!
              </h4>
              <p className="text-stone-600 max-w-md mx-auto text-sm leading-relaxed">
                Thank you, <strong>{formData.fullName}</strong>. Your submission has been securely recorded and routed only to <span className="font-semibold text-stone-800">{TARGET_NOTIFICATION_EMAIL}</span>. A team member will follow up shortly at <span className="font-semibold text-stone-800">{formData.email}</span>.
              </p>

              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-left max-w-md mx-auto text-xs space-y-1.5">
                <div className="font-bold text-stone-800 uppercase tracking-wider text-[11px] flex items-center justify-between">
                  <span>Submission Summary</span>
                  <span className="text-[#0791AE]">Routed only to {TARGET_NOTIFICATION_EMAIL}</span>
                </div>
                <div className="text-stone-600">
                  <strong>Name:</strong> {formData.fullName}
                </div>
                <div className="text-stone-600">
                  <strong>Email:</strong> {formData.email}
                </div>
                {formData.phone && (
                  <div className="text-stone-600">
                    <strong>Phone:</strong> {formData.phone}
                  </div>
                )}
                {formData.roleInterest && (
                  <div className="text-stone-600">
                    <strong>Interest:</strong> {formData.roleInterest}
                  </div>
                )}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleResetAndClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#0791AE] text-white font-bold hover:bg-[#067890] transition-colors text-sm"
                >
                  Close Window
                </button>
                <a
                  href={mailtoUrl}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-stone-100 text-stone-800 font-bold hover:bg-stone-200 flex items-center justify-center gap-1.5 transition-colors text-sm border border-stone-300"
                >
                  <Send className="w-4 h-4 text-[#0791AE]" />
                  <span>Send Direct Email Copy</span>
                </a>
              </div>
            </div>
          ) : (
            /* CASE 4: STANDARD IN-SITE INTERACTIVE FORM */
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-stone-600 mb-2">{descriptions[type]}</p>

              {error && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl font-medium">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0791AE] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0791AE] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0791AE] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(386) 000-0000"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900 text-sm"
                  />
                </div>
              </div>

              {type === 'apply' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0791AE] mb-1">
                    Youth's Age / Grade Level
                  </label>
                  <input
                    type="text"
                    value={formData.childAge}
                    onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                    placeholder="e.g. 14 years old / 9th Grade"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900 text-sm"
                  />
                </div>
              )}

              {type === 'volunteer' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0791AE] mb-1">
                    Area of Interest
                  </label>
                  <select
                    value={formData.roleInterest}
                    onChange={(e) => setFormData({ ...formData, roleInterest: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900 text-sm"
                  >
                    <option value="">Select volunteer interest...</option>
                    <option value="mentorship">One-on-One Peer Mentorship</option>
                    <option value="homework-assistance">Homework Assistance & Smart Skills</option>
                    <option value="events">Events & Activities (e.g. Sneakers & Smiles)</option>
                    <option value="administrative">Administrative & Community Outreach</option>
                  </select>
                </div>
              )}

              {type === 'partner' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0791AE] mb-1">
                    Organization / Partnership Type
                  </label>
                  <select
                    value={formData.roleInterest}
                    onChange={(e) => setFormData({ ...formData, roleInterest: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900 text-sm"
                  >
                    <option value="">Select organization type...</option>
                    <option value="community-center">Community Youth Center</option>
                    <option value="faith-based">Faith-Based Group / Church</option>
                    <option value="business">Local Business / Corporate Sponsor</option>
                    <option value="civic-group">Civic / Nonprofit Organization</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0791AE] mb-1">
                  Message / Details
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we assist you or how would you like to collaborate?"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900 resize-none text-sm"
                />
              </div>

              {/* Spam Protection / CAPTCHA */}
              <SecurityCaptcha
                idPrefix="modal-form"
                isVerified={isCaptchaVerified}
                onVerify={setIsCaptchaVerified}
                error={!isCaptchaVerified && error ? error : undefined}
              />

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] text-stone-500 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-[#0791AE]" />
                  <span>Submissions route only to {TARGET_NOTIFICATION_EMAIL}</span>
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="px-4 py-2 rounded-full text-stone-600 font-medium hover:bg-stone-200/60 transition-colors text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-full font-bold text-white bg-[#D2A933] hover:bg-[#b89025] shadow-sm active:scale-95 transition-all flex items-center gap-2 text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    <span>{isSubmitting ? 'Sending...' : 'Submit'}</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
