import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { initAuth, googleSignIn, logout, getAccessToken } from '../services/googleAuth';
import {
  sendGmailNotification,
  createResponsesSpreadsheet,
  appendFormResponseToSheet,
  TARGET_NOTIFICATION_EMAIL,
} from '../services/googleWorkspace';
import { SITE_INFO } from '../data/siteData';
import {
  CheckCircle2,
  Mail,
  FileSpreadsheet,
  LogOut,
  Sparkles,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';

interface GoogleWorkspacePanelProps {
  onClose?: () => void;
}

export function GoogleWorkspacePanel({ onClose }: GoogleWorkspacePanelProps) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [statusType, setStatusType] = useState<'success' | 'error' | ''>('');
  const [isSendingTest, setIsSendingTest] = useState(false);
  const [isCreatingSheet, setIsCreatingSheet] = useState(false);
  const [sheetId, setSheetId] = useState<string>(() => {
    return localStorage.getItem('tola_google_sheet_id') || '';
  });

  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, currentToken) => {
        setUser(currentUser);
        setToken(currentToken);
      },
      () => {
        setUser(null);
        setToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setStatusMessage('');
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        setStatusType('success');
        setStatusMessage(`Successfully signed in as ${result.user.email}! Administrator dispatch tools enabled.`);
      }
    } catch (err: any) {
      setStatusType('error');
      setStatusMessage(err?.message || 'Failed to sign in');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setToken(null);
    setStatusType('success');
    setStatusMessage('Signed out.');
  };

  const handleSendTestEmail = async () => {
    if (!user?.email) return;
    const confirmed = window.confirm(
      `Send a test confirmation email to ${TARGET_NOTIFICATION_EMAIL} using your authorized administrator credentials?`
    );
    if (!confirmed) return;

    setIsSendingTest(true);
    setStatusMessage('');
    try {
      await sendGmailNotification({
        to: TARGET_NOTIFICATION_EMAIL,
        subject: 'TOLA Solutions - Notification Test',
        body: `Hello TOLA Solutions Team,\n\nThis test email confirms that your website notification system is active!\n\nAll future website form submissions (Volunteer, Partner, Contact, and Mentoring Inquiries) will be delivered strictly and exclusively to this email: ${TARGET_NOTIFICATION_EMAIL}.\n\nAuthorized Dispatcher: ${user.email} (${user.displayName || 'Authorized Admin'})\nRecipient: ${TARGET_NOTIFICATION_EMAIL}\nTimestamp: ${new Date().toLocaleString()}\nOrganization: TOLA Solutions, Inc. (501(c)(3))`,
      });
      setStatusType('success');
      setStatusMessage(`Test email successfully delivered to ${TARGET_NOTIFICATION_EMAIL}! Check the inbox.`);
    } catch (err: any) {
      setStatusType('error');
      setStatusMessage(err?.message || 'Error sending test email via Gmail API');
    } finally {
      setIsSendingTest(false);
    }
  };

  const handleCreateSheet = async () => {
    const confirmed = window.confirm(
      'Create a new Google Sheet named "TOLA Solutions - Website Inquiries & Submissions" in your Google Drive to log website form entries?'
    );
    if (!confirmed) return;

    setIsCreatingSheet(true);
    setStatusMessage('');
    try {
      const newSheetId = await createResponsesSpreadsheet();
      setSheetId(newSheetId);
      setStatusType('success');
      setStatusMessage('Google Sheet created and linked! All new submissions will append as rows in this sheet.');
    } catch (err: any) {
      setStatusType('error');
      setStatusMessage(err?.message || 'Error creating Google Sheet');
    } finally {
      setIsCreatingSheet(false);
    }
  };

  const handleLogTestRow = async () => {
    if (!sheetId) return;
    const confirmed = window.confirm(
      'Append a test submission row to your connected Google Sheet?'
    );
    if (!confirmed) return;

    try {
      await appendFormResponseToSheet(sheetId, [
        new Date().toLocaleString(),
        'Test Volunteer Submission',
        user?.displayName || 'Test Visitor',
        user?.email || 'visitor@example.com',
        '(386) 555-0199',
        'Peer Mentorship & Homework Assistance',
        'Excited to support TOLA Solutions youth programs!',
      ]);
      setStatusType('success');
      setStatusMessage('Test row successfully logged into your Google Sheet!');
    } catch (err: any) {
      setStatusType('error');
      setStatusMessage(err?.message || 'Error writing to Google Sheet');
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro Description */}
      <div className="space-y-2">
        <h4 className="text-xl font-bold font-serif text-[#0791AE]">
          Administrator Dispatch & Automation Settings
        </h4>
        <p className="text-stone-600 text-sm leading-relaxed">
          Manage administrator email routing and data logging. Form submissions are configured to dispatch exclusively to {TARGET_NOTIFICATION_EMAIL}.
        </p>
      </div>

      {statusMessage && (
        <div
          className={`p-3.5 rounded-2xl text-xs sm:text-sm font-medium flex items-start gap-2.5 ${
            statusType === 'success'
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border border-rose-200 text-rose-800'
          }`}
        >
          {statusType === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          )}
          <span className="leading-snug">{statusMessage}</span>
        </div>
      )}

      {/* Auth Card */}
      {!user ? (
        <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs text-center space-y-5">
          <div className="w-14 h-14 bg-teal-50 text-[#0791AE] rounded-full flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h5 className="font-bold text-stone-900 text-lg">
              Sign In to Authorize Administrator Dispatch
            </h5>
            <p className="text-stone-600 text-xs sm:text-sm max-w-md mx-auto mt-1">
              Sign in with your administrator account (e.g. <strong>bstarmathis4@gmail.com</strong>) to grant permission for automated notifications and logging.
            </p>
          </div>

          {/* Official Google Sign-In Button */}
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white text-stone-800 border border-stone-300 hover:bg-stone-50 active:scale-95 shadow-sm font-medium text-sm transition-all cursor-pointer disabled:opacity-50"
            >
              <svg className="w-5 h-5" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              <span>{isLoggingIn ? 'Connecting to Google...' : 'Sign in with Google'}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Connected State */
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white border border-stone-200 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Google User'}
                  className="w-10 h-10 rounded-full border border-stone-200"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#0791AE] text-white flex items-center justify-center font-bold">
                  {user.email?.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-stone-900 text-sm">
                    {user.displayName || 'Authorized Administrator'}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
                    Connected
                  </span>
                </div>
                <p className="text-xs text-stone-500">{user.email}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="px-3.5 py-1.5 rounded-xl border border-stone-200 hover:bg-stone-100 text-stone-600 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Disconnect</span>
            </button>
          </div>

          {/* Active Services Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Service 1: Gmail Direct Notifications */}
            <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  Active
                </span>
              </div>
              <div>
                <h5 className="font-bold text-sm text-stone-900">Gmail Notifications</h5>
                <p className="text-xs text-stone-500 mt-0.5">
                  Sends visitor form submissions exclusively to <strong>{TARGET_NOTIFICATION_EMAIL}</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={handleSendTestEmail}
                disabled={isSendingTest}
                className="w-full py-2 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isSendingTest ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-[#0791AE]" />}
                <span>Send Test Email to {TARGET_NOTIFICATION_EMAIL}</span>
              </button>
            </div>

            {/* Service 2: Google Sheets Storage */}
            <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {sheetId ? 'Linked' : 'Ready'}
                </span>
              </div>
              <div>
                <h5 className="font-bold text-sm text-stone-900">Google Sheets Logging</h5>
                <p className="text-xs text-stone-500 mt-0.5">
                  {sheetId
                    ? 'Submissions append into your connected Google Sheet in real-time.'
                    : 'Create or link a Google Sheet to automatically log all submissions.'}
                </p>
              </div>

              {sheetId ? (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleLogTestRow}
                    className="flex-1 py-2 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Log Test Row</span>
                  </button>
                  <a
                    href={`https://docs.google.com/spreadsheets/d/${sheetId}/edit`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors flex items-center justify-center"
                    title="Open Google Sheet in new tab"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleCreateSheet}
                  disabled={isCreatingSheet}
                  className="w-full py-2 px-3 rounded-xl bg-[#0791AE] hover:bg-[#067890] text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isCreatingSheet ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <FileSpreadsheet className="w-3.5 h-3.5" />}
                  <span>Create TOLA Google Sheet</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
