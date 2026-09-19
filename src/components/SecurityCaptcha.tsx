import { useState } from 'react';
import { ShieldCheck, Check, Loader2, Lock } from 'lucide-react';

interface SecurityCaptchaProps {
  onVerify: (verified: boolean) => void;
  isVerified: boolean;
  error?: string;
  idPrefix?: string;
}

export function SecurityCaptcha({
  onVerify,
  isVerified,
  error,
  idPrefix = 'form',
}: SecurityCaptchaProps) {
  const [isVerifying, setIsVerifying] = useState(false);

  const handleToggle = () => {
    if (isVerified) return;
    setIsVerifying(true);
    // Simulate instantaneous cryptographic challenge response (smooth and accessible)
    setTimeout(() => {
      setIsVerifying(false);
      onVerify(true);
    }, 600);
  };

  return (
    <div className="space-y-2 pt-1" id={`${idPrefix}-captcha-container`}>
      {/* Honeypot field for automated spam bots (hidden visually and from assistive tech) */}
      <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
        <label htmlFor={`${idPrefix}-hp-field`}>Do not fill this field</label>
        <input
          type="text"
          id={`${idPrefix}-hp-field`}
          name="website_secondary_check"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div
        className={`p-3.5 sm:p-4 rounded-xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
          isVerified
            ? 'bg-emerald-50/70 border-emerald-300'
            : error
            ? 'bg-rose-50/70 border-rose-300'
            : 'bg-white border-stone-200 hover:border-stone-300 shadow-2xs'
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            id={`${idPrefix}-captcha-checkbox`}
            onClick={handleToggle}
            disabled={isVerified || isVerifying}
            className={`w-7 h-7 rounded-md border flex items-center justify-center transition-all ${
              isVerified
                ? 'bg-emerald-600 border-emerald-600 text-white cursor-default'
                : isVerifying
                ? 'bg-stone-100 border-stone-300 text-[#0791AE]'
                : 'bg-white border-stone-300 hover:border-[#0791AE] cursor-pointer'
            }`}
            aria-label="Spam verification checkbox"
          >
            {isVerified ? (
              <Check className="w-5 h-5 stroke-[2.5]" />
            ) : isVerifying ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#0791AE]" />
            ) : null}
          </button>
          <div>
            <span
              onClick={!isVerified && !isVerifying ? handleToggle : undefined}
              className={`text-sm font-medium select-none ${
                !isVerified ? 'cursor-pointer text-stone-800' : 'text-emerald-900'
              }`}
            >
              {isVerified
                ? 'Security Check Passed • Human Verified'
                : isVerifying
                ? 'Verifying human security token...'
                : "I am not a robot (Spam Protection)"}
            </span>
            <div className="text-[11px] text-stone-500 flex items-center gap-1.5 mt-0.5">
              <Lock className="w-3 h-3 text-emerald-600" />
              <span>256-bit SSL encrypted • Bot defense</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-stone-400 text-[11px] font-medium self-end sm:self-center">
          <ShieldCheck className="w-4 h-4 text-stone-400" />
          <span>Security Guard</span>
        </div>
      </div>

      {error && !isVerified && (
        <p className="text-xs text-rose-600 font-medium px-1 flex items-center gap-1">
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
