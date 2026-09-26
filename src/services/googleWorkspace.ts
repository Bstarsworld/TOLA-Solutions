import { getAccessToken } from './googleAuth';

/**
 * Strict destination email for all visitor form submissions
 */
export const TARGET_NOTIFICATION_EMAIL = 'info@tolasolutions.org';

interface SendEmailParams {
  to: string;
  subject: string;
  body: string;
}

// Convert string to base64url encoding for Gmail API RFC 2822
function base64UrlEncode(str: string): string {
  const utf8Bytes = encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) =>
    String.fromCharCode(parseInt(p1, 16))
  );
  return btoa(utf8Bytes)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

/**
 * Send an email using the Gmail API
 */
export async function sendGmailNotification({ to, subject, body }: SendEmailParams): Promise<{ success: boolean; id?: string }> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Not authenticated with Google Workspace. Please sign in with Google first.');
  }

  // Normalize recipient email address to lowercase
  const normalizedTo = to.trim().toLowerCase();

  const emailLines = [
    `To: ${normalizedTo}`,
    `Subject: =?utf-8?B?${btoa(encodeURIComponent(subject))}?=`,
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
 * Dispatches form submission notifications ONLY to info@tolasolutions.org.
 * Guarantees no other recipient or personal email receives visitor submissions.
 */
export async function sendFormSubmissionNotification(payload: FormSubmissionPayload): Promise<{
  sentViaGmail: boolean;
  targetEmail: string;
  error?: string;
}> {
  const targetEmail = TARGET_NOTIFICATION_EMAIL;

  const subject = `[TOLA Solutions] New ${payload.formTitle} - ${payload.visitorName}`;
  const lines = [
    `NEW TOLA SOLUTIONS FORM SUBMISSION`,
    `========================================`,
    `Delivered to: ${targetEmail}`,
    `Submission Type: ${payload.formTitle}`,
    `Date & Time: ${new Date().toLocaleString()}`,
    `----------------------------------------`,
    `VISITOR INFORMATION:`,
    `Name: ${payload.visitorName}`,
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

  try {
    const token = await getAccessToken();
    if (token) {
      await sendGmailNotification({
        to: targetEmail,
        subject,
        body,
      });
      return { sentViaGmail: true, targetEmail };
    }
    return { sentViaGmail: false, targetEmail, error: 'Gmail token not active' };
  } catch (err: any) {
    console.warn('Gmail API dispatch attempt:', err?.message || err);
    return { sentViaGmail: false, targetEmail, error: err?.message };
  }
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
