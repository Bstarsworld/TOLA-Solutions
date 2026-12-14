import { useState, type FormEvent } from 'react';
import { SITE_INFO } from '../data/siteData';
import { Mail, Phone, MapPin, CheckCircle2, Send, Clock, Share2, Sparkles, RefreshCw } from 'lucide-react';
import { SecurityCaptcha } from '../components/SecurityCaptcha';
import {
  sendFormSubmissionNotification,
  appendFormResponseToSheet,
  TARGET_NOTIFICATION_EMAIL,
} from '../services/googleWorkspace';
import { PageRoute, ModalType } from '../types';

interface ContactPageProps {
  onNavigate?: (page: PageRoute, queryParams?: string) => void;
  onOpenModal?: (type: ModalType) => void;
}

export function ContactPage({ onNavigate, onOpenModal }: ContactPageProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('I am a youth interested in joining a program');
  const [message, setMessage] = useState('');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!firstName || !email || !message) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    if (!isCaptchaVerified) {
      setError('Please complete the security check to confirm you are not a robot.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      const fullName = `${firstName} ${lastName}`.trim();

      // 1. Dispatch email notification strictly and exclusively to info@tolasolutions.org
      const dispatchResult = await sendFormSubmissionNotification({
        formTitle: 'Contact Page Inquiry',
        visitorName: fullName,
        visitorEmail: email,
        visitorPhone: phone,
        roleOrInterest: interest,
        message,
      });

      if (!dispatchResult.sentViaGmail && !dispatchResult.sentViaRelay) {
        setError(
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
          'Contact Page Inquiry',
          fullName,
          email,
          phone || 'N/A',
          interest,
          message,
        ]).catch(() => {});
      }

      // 3. Save submission locally for audit / offline backup (sentTo info@tolasolutions.org only)
      try {
        const existing = JSON.parse(localStorage.getItem('tola_form_submissions') || '[]');
        existing.unshift({
          id: Date.now().toString(),
          type: 'contact',
          data: { fullName, email, phone, interest, message },
          timestamp: new Date().toISOString(),
          sentTo: TARGET_NOTIFICATION_EMAIL,
        });
        localStorage.setItem('tola_form_submissions', JSON.stringify(existing.slice(0, 50)));
      } catch {}

      // Active Google Ad Grants conversion navigation
      if (onNavigate) {
        onNavigate('thank-you', 'type=contact');
        return;
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || 'Error submitting message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      {/* Hero Banner */}
      <section className="bg-[#49B7C9] text-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-xs sm:text-sm font-bold tracking-wider uppercase">
            We Are Here For You
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold font-serif leading-tight">
            Get in touch
          </h1>
          <p className="text-lg sm:text-xl text-[#FAF8F4]/95 max-w-2xl mx-auto font-light leading-relaxed">
            Share with visitors how they can contact you and encourage them to ask any questions
            they may have.
          </p>
        </div>
      </section>

      {/* Main Contact Content */}
      <section className="bg-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Contact Details Card */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-stone-200 space-y-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#0791AE] mb-2">
                    Contact Details
                  </h3>
                  <p className="text-stone-600 text-sm">
                    Have a question or want to get involved? Reach out directly by phone, email, or visit our community office.
                  </p>
                </div>

                <div className="space-y-6 pt-2">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-[#0791AE]/10 text-[#0791AE] shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold tracking-wider text-stone-500 mb-1">
                        Phone
                      </h4>
                      <p className="text-lg font-bold text-stone-900">
                        <a href={`tel:${SITE_INFO.phoneSecondary.replace(/[^\d]/g, "")}`} className="hover:text-[#0791AE]">
                          {SITE_INFO.phoneSecondary}
                        </a>
                      </p>
                      <p className="text-sm font-medium text-stone-600">
                        Alt: <a href={`tel:${SITE_INFO.phonePrimary.replace(/[^\d]/g, "")}`} className="hover:text-[#0791AE]">{SITE_INFO.phonePrimary}</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-[#D2A933]/15 text-[#b89025] shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold tracking-wider text-stone-500 mb-1">
                        Email
                      </h4>
                      <p className="text-lg font-bold text-stone-900">
                        <a href={`mailto:${SITE_INFO.email}`} className="hover:text-[#0791AE]">
                          {SITE_INFO.email}
                        </a>
                      </p>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Inquiries typically answered within 24-48 hours
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold tracking-wider text-stone-500 mb-1">
                        Headquarters & Service Area
                      </h4>
                      <p className="text-base font-semibold text-stone-900">
                        {SITE_INFO.address}
                      </p>
                      <p className="text-sm text-stone-600">
                        Serving Volusia, Lake, Seminole, and greater Central Florida
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-blue-100 text-blue-700 shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold tracking-wider text-stone-500 mb-1">
                        Operating Hours
                      </h4>
                      <p className="text-sm font-medium text-stone-800">
                        Monday – Friday: 9:00 AM – 5:00 PM EST
                      </p>
                      <p className="text-xs text-stone-500">
                        Weekend community events & youth mentoring by appointment
                      </p>
                    </div>
                  </div>
                </div>

                {/* Community Network & Handles (Keeps user on-site) */}
                <div className="pt-6 border-t border-stone-200">
                  <div className="flex items-center gap-2 text-stone-800 font-bold mb-3">
                    <Share2 className="w-4 h-4 text-[#0791AE]" />
                    <h4 className="text-sm uppercase tracking-wider">Connect With Us</h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1.5 rounded-xl bg-stone-100 text-stone-700 text-xs font-semibold">
                      Facebook: @TolaSolutions
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-stone-100 text-stone-700 text-xs font-semibold">
                      Instagram: @TolaSolutionsFL
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-stone-100 text-stone-700 text-xs font-semibold">
                      LinkedIn: Tola Solutions Inc
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-stone-200">
              <div className="mb-6">
                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#0791AE] mb-1">
                  Send Us a Direct Message
                </h3>
                <p className="text-stone-600 text-sm">
                  Submissions route only to {TARGET_NOTIFICATION_EMAIL}
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-stone-900">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-stone-600 max-w-md mx-auto text-base">
                    Thank you for contacting TOLA Solutions. Your message has been sent only to{' '}
                    <span className="font-semibold text-stone-900">{TARGET_NOTIFICATION_EMAIL}</span>. We will
                    respond to <span className="font-semibold text-stone-900">{email}</span> within 1-2 business days.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFirstName('');
                      setLastName('');
                      setEmail('');
                      setPhone('');
                      setInterest('I am a youth interested in joining a program');
                      setMessage('');
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#0791AE] text-white font-bold hover:bg-[#067890] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl font-medium">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-first-name"
                        className="block text-xs uppercase font-bold tracking-wider text-[#0791AE] mb-1.5"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-first-name"
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-[#FAF8F4] text-stone-900 text-sm font-medium"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-last-name"
                        className="block text-xs uppercase font-bold tracking-wider text-[#0791AE] mb-1.5"
                      >
                        Last Name
                      </label>
                      <input
                        id="contact-last-name"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Your last name"
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-[#FAF8F4] text-stone-900 text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs uppercase font-bold tracking-wider text-[#0791AE] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email address"
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-[#FAF8F4] text-stone-900 text-sm font-medium"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs uppercase font-bold tracking-wider text-[#0791AE] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(386) 000-0000"
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-[#FAF8F4] text-stone-900 text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-xs uppercase font-bold tracking-wider text-[#0791AE] mb-1.5"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-[#FAF8F4] text-stone-900 text-sm font-medium"
                    >
                      <option value="I am a youth interested in joining a program">
                        I am a youth interested in joining a program
                      </option>
                      <option value="I’m a parent or caregiver looking for youth mentoring">
                        I’m a parent or caregiver looking for youth mentoring
                      </option>
                      <option value="I want to volunteer or mentor">
                        I want to volunteer or mentor
                      </option>
                      <option value="I want to partner or collaborate">
                        I want to partner or collaborate
                      </option>
                      <option value="I want to donate or sponsor">
                        I want to donate or sponsor
                      </option>
                      <option value="General question">General question</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs uppercase font-bold tracking-wider text-[#0791AE] mb-1.5"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Enter your message"
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-[#FAF8F4] text-stone-900 text-sm font-medium resize-none"
                    />
                  </div>

                  {/* Anti-Spam Security CAPTCHA Check */}
                  <SecurityCaptcha
                    idPrefix="contact-page"
                    isVerified={isCaptchaVerified}
                    onVerify={setIsCaptchaVerified}
                    error={!isCaptchaVerified && error ? error : undefined}
                  />

                  <button
                    type="submit"
                    id="contact-page-submit-btn"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-base font-bold uppercase tracking-wider bg-[#D2A933] hover:bg-[#b89025] text-white shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <RefreshCw className="w-5 h-5 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    <span>{isSubmitting ? 'Sending Message...' : 'Submit'}</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
