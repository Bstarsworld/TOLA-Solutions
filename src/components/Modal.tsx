import { useState, type FormEvent } from 'react';
import { X, CheckCircle2, Heart, Sparkles } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { SecurityCaptcha } from './SecurityCaptcha';
import { PageRoute } from '../types';

interface ModalProps {
  isOpen: boolean;
  type: 'apply' | 'volunteer' | 'partner' | 'contact';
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
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const titles = {
    apply: 'Apply for TOLA Youth Programs',
    volunteer: 'Volunteer With TOLA Solutions',
    partner: 'Partner With TOLA Solutions',
    contact: 'Contact TOLA Solutions',
  };

  const descriptions = {
    apply: 'Empower your youth through peer mentoring, homework assistance, and life-skills training.',
    volunteer: 'Lend your time, passion, and skills to mentor youth and support community events.',
    partner: 'Collaborate with community centers, faith-based groups, or local organizations across Central Florida.',
    contact: 'We are here to answer any questions and connect you with resources.',
  };

  const handleSubmit = (e: FormEvent) => {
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
    
    // If onNavigate is available, direct user straight to the dedicated confirmation page for Google Ad Grants conversion tracking!
    if (onNavigate) {
      onClose();
      onNavigate('thank-you', `type=${type}`);
      return;
    }

    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setIsCaptchaVerified(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      roleInterest: '',
      childAge: '',
      message: '',
    });
    onClose();
  };

  return (
    <div
      id="action-modal-backdrop"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        id="action-modal-panel"
        className="relative bg-[#FAF8F4] w-full max-w-xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Modal Header */}
        <div className="bg-[#49B7C9] px-6 py-5 text-[#FAF8F4] flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#FAF8F4]/80">
              TOLA Solutions, Inc.
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-serif">{titles[type]}</h3>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-1.5 rounded-full hover:bg-black/10 text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-[#0791AE]">Thank You!</h4>
              <p className="text-stone-600 max-w-md mx-auto">
                Your information has been received. A member of the TOLA Solutions team will reach
                out to you at <span className="font-semibold text-stone-800">{formData.email}</span> shortly.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleResetAndClose}
                  className="px-6 py-2.5 rounded-full bg-[#0791AE] text-white font-bold hover:bg-[#067890] transition-colors"
                >
                  Close
                </button>
                <a
                  href={SITE_INFO.zeffyDonationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-[#D2A933] text-white font-bold hover:bg-[#b89025] flex items-center gap-1.5 transition-colors"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  Support Our Mission
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-stone-600 mb-2">{descriptions[type]}</p>

              {error && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg font-medium">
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
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900"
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
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900"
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
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900"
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
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900"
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
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900"
                  >
                    <option value="">Select volunteer interest...</option>
                    <option value="mentorship">One-on-One Peer Mentorship</option>
                    <option value="homework-assistance">Homework Assistance & Study Skills</option>
                    <option value="events">Events & Activities (e.g. Sneakers & Smiles)</option>
                    <option value="administrative">Administrative & Community Outreach</option>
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
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0791AE] bg-white text-stone-900 resize-none"
                />
              </div>

              {/* Spam Protection / CAPTCHA */}
              <SecurityCaptcha
                idPrefix="modal-form"
                isVerified={isCaptchaVerified}
                onVerify={setIsCaptchaVerified}
                error={!isCaptchaVerified && error ? error : undefined}
              />

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-5 py-2.5 rounded-full text-stone-600 font-medium hover:bg-stone-200/60 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full font-bold text-white bg-[#D2A933] hover:bg-[#b89025] shadow-sm active:scale-95 transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Submit Information</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
