import { getAccessToken } from './googleAuth';

/**
 * Strict destination email for all visitor form submissions
 */
export const TARGET_NOTIFICATION_EMAIL = 'info@tolasolutions.org';

interface SendEmailParams {
  to: string;
  subject: string;
  body: string;
  replyTo?: string;
}

// Convert UTF-8 string to standard Base64 (for RFC 2047 headers)
function base64EncodeUtf8(str: string): string {
  const utf8Bytes = encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) =>
    String.fromCharCode(parseInt(p1, 16))
  );
  return btoa(utf8Bytes);
}

// Convert string to base64url encoding for Gmail API RFC 2822
function base64UrlEncode(str: string): string {
  return base64EncodeUtf8(str)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

// Prevent CRLF header injection
function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

/**
 * Send an email using the Gmail API
 */
export async function sendGmailNotification({ to, subject, body, replyTo }: SendEmailParams): Promise<{ success: boolean; id?: string }> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Not authenticated with administrator Gmail dispatch. Please sign in first.');
  }

  // Strictly enforce info@tolasolutions.org as the recipient
  const normalizedTo = sanitizeHeaderValue(to || TARGET_NOTIFICATION_EMAIL).toLowerCase();
  const safeSubject = sanitizeHeaderValue(subject);

  const emailLines = [
    `To: ${normalizedTo}`,
    ...(replyTo ? [`Reply-To: ${sanitizeHeaderValue(replyTo)}`] : []),
    `Subject: =?UTF-8?B?${base64EncodeUtf8(safeSubject)}?=`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    '',
    body,
  ];
  const rawEmail = emailLines.join('\r\n');
  const encodedEmail = base64UrlEncode(rawEmail);

  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ raw: encodedEmail }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Failed to send email (${response.status})`);
  }

  const data = await response.json();
  return { success: true, id: data.id };
}

export interface FormSubmissionPayload {
  formTitle: string;
  visitorName: string;
  visitorEmail: string;
  visitorPhone?: string;
  roleOrInterest?: string;
  childAgeOrGrade?: string;
  message?: string;
}

/**
 * Direct public email relay via FormSubmit AJAX directly to info@tolasolutions.org
 * Ensures public visitors (without admin OAuth sessions) deliver emails to info@tolasolutions.org.
 */
async function sendViaPublicFormRelay(
  payload: FormSubmissionPayload,
  subject: string
): Promise<{ success: boolean; needsActivation?: boolean; error?: string }> {
  // IMPORTANT: FormSubmit requires the literal '@' symbol in the URL path (not %40)
  const endpoint = `https://formsubmit.co/ajax/${TARGET_NOTIFICATION_EMAIL}`;

  const fields: Record<string, string> = {
    name: payload.visitorName?.trim() || 'Website Visitor',
    email: payload.visitorEmail.trim(),
    phone: payload.visitorPhone?.trim() || 'Not provided',
    form_type: payload.formTitle,
    _subject: subject,
    _replyto: payload.visitorEmail.trim(),
    _template: 'table',
    _captcha: 'false',
    _url: typeof window !== 'undefined' ? window.location.href : 'https://tolasolutions.org',
  };

  if (payload.roleOrInterest) {
    fields.interest = payload.roleOrInterest;
  }
  if (payload.childAgeOrGrade) {
    fields.age_or_grade = payload.childAgeOrGrade;
  }
  if (payload.message) {
    fields.message = payload.message;
  }
  fields.submitted_at = new Date().toLocaleString();

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(fields),
    });

    const result = await response.json().catch(() => ({}));
    const messageText = typeof result?.message === 'string' ? result.message : '';
    const isActivationPrompt = /activat/i.test(messageText);

    if (response.ok && (result?.success === true || result?.success === 'true')) {
      return { success: true, needsActivation: false };
    }

    if (isActivationPrompt) {
      return {
        success: true,
        needsActivation: true,
        error: messageText,
      };
    }

    return {
      success: false,
      error: messageText || `Email delivery failed (HTTP ${response.status}). Please email ${TARGET_NOTIFICATION_EMAIL} directly.`,
    };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || `Unable to reach email service. Please email ${TARGET_NOTIFICATION_EMAIL} directly.`,
    };
  }
}

/**
 * Dispatches form submission notifications ONLY to info@tolasolutions.org.
 * Uses authorized Gmail API if signed in; otherwise dispatches directly via
 * FormSubmit AJAX relay to info@tolasolutions.org so public visitor submissions arrive reliably.
 */
export async function sendFormSubmissionNotification(payload: FormSubmissionPayload): Promise<{
  sentViaGmail: boolean;
  sentViaRelay: boolean;
  needsActivation?: boolean;
  targetEmail: string;
  error?: string;
}> {
  const targetEmail = TARGET_NOTIFICATION_EMAIL;
  const displayName = payload.visitorName?.trim() || payload.visitorEmail;

  const subject = `[TOLA Solutions] New ${payload.formTitle} - ${displayName}`;
  const lines = [
    `NEW TOLA SOLUTIONS FORM SUBMISSION`,
    `========================================`,
    `Delivered to: ${targetEmail}`,
    `Submission Type: ${payload.formTitle}`,
    `Date & Time: ${new Date().toLocaleString()}`,
    `----------------------------------------`,
    `VISITOR INFORMATION:`,
    `Name: ${payload.visitorName || 'Not provided'}`,
    `Email: ${payload.visitorEmail}`,
    `Phone: ${payload.visitorPhone || 'Not provided'}`,
  ];

  if (payload.roleOrInterest) {
    lines.push(`Area of Interest / Organization: ${payload.roleOrInterest}`);
  }
  if (payload.childAgeOrGrade) {
    lines.push(`Age / Grade Level: ${payload.childAgeOrGrade}`);
  }
  if (payload.message) {
    lines.push(`Message / Notes:\n${payload.message}`);
  }

  lines.push(
    `----------------------------------------`,
    `TOLA Solutions, Inc. • 501(c)(3) Nonprofit`,
    `1376 Polk Avenue, Deltona, FL 32738`,
    `https://tolasolutions.org`
  );

  const body = lines.join('\n');

  // 1. Try authorized Gmail API if an admin session is active
  try {
    const token = await getAccessToken();
    if (token) {
      await sendGmailNotification({
        to: targetEmail,
        subject,
        body,
        replyTo: payload.visitorEmail,
      });
      return { sentViaGmail: true, sentViaRelay: false, targetEmail };
    }
  } catch (err: any) {
    console.warn('Gmail API dispatch attempt failed, falling back to direct email relay:', err?.message || err);
  }

  // 2. Dispatch directly to info@tolasolutions.org via public email relay
  const relayResult = await sendViaPublicFormRelay(payload, subject);
  return {
    sentViaGmail: false,
    sentViaRelay: relayResult.success,
    needsActivation: relayResult.needsActivation,
    targetEmail,
    error: relayResult.error,
  };
}

/**
 * Create a new Google Sheet for storing website responses
 */
export async function createResponsesSpreadsheet(title = 'TOLA Solutions - Website Inquiries & Submissions'): Promise<string> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Not authenticated with Google Workspace. Please sign in with Google first.');
  }

  const response = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: { title },
      sheets: [
        {
          properties: { title: 'Form Submissions' },
          data: [
            {
              startRow: 0,
              startColumn: 0,
              rowData: [
                {
                  values: [
                    { userEnteredValue: { stringValue: 'Timestamp' } },
                    { userEnteredValue: { stringValue: 'Form Type' } },
                    { userEnteredValue: { stringValue: 'Full Name' } },
                    { userEnteredValue: { stringValue: 'Email' } },
                    { userEnteredValue: { stringValue: 'Phone' } },
                    { userEnteredValue: { stringValue: 'Interest / Grade' } },
                    { userEnteredValue: { stringValue: 'Message / Notes' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Failed to create spreadsheet (${response.status})`);
  }

  const data = await response.json();
  const spreadsheetId = data.spreadsheetId;
  localStorage.setItem('tola_google_sheet_id', spreadsheetId);
  return spreadsheetId;
}

/**
 * Append a form submission row into Google Sheets
 */
export async function appendFormResponseToSheet(
  spreadsheetId: string,
  rowData: (string | number)[]
): Promise<boolean> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Not authenticated with Google Workspace. Please sign in with Google first.');
  }

  // Get sheet tab name safely (avoid assuming Sheet1)
  const metaRes = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  let sheetName = 'Form Submissions';
  if (metaRes.ok) {
    const meta = await metaRes.json();
    if (meta.sheets && meta.sheets.length > 0) {
      sheetName = meta.sheets[0].properties.title;
    }
  }

  const range = `${encodeURIComponent(sheetName)}!A:G`;
  const appendRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [rowData],
      }),
    }
  );

  if (!appendRes.ok) {
    const errorData = await appendRes.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Failed to append row to spreadsheet (${appendRes.status})`);
  }

  return true;
}
