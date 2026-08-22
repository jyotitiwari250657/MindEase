/**
 * MindEase — Resend Email Alerts Client
 * Sends high-severity crisis notifications and 72-hour account deletion alerts to founder
 */

const RESEND_API_KEY =
  import.meta.env.VITE_RESEND_API_KEY ||
  import.meta.env.RESEND_API_KEY ||
  '';

const ADMIN_EMAILS =
  import.meta.env.VITE_ADMIN_EMAILS ||
  import.meta.env.ADMIN_EMAILS ||
  '';

export interface SendAlertParams {
  subject: string;
  bodyHtml: string;
  eventType: 'crisis_detected' | 'account_deletion_requested';
}

/**
 * Send alert email to founder using Resend API
 */
export async function sendAdminAlert({
  subject,
  bodyHtml,
  eventType,
}: SendAlertParams): Promise<boolean> {
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'MindEase Alerts <onboarding@resend.dev>',
        to: ADMIN_EMAILS.split(',').map((e) => e.trim()),
        subject: `[MindEase Alert] ${subject}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 12px;">
            <div style="background-color: #064e3b; color: #ffffff; padding: 12px 16px; border-radius: 8px; font-weight: bold;">
              MindEase Notification • ${eventType}
            </div>
            <div style="padding: 20px 0; font-size: 14px; line-height: 1.6; color: #1f2937;">
              ${bodyHtml}
            </div>
            <div style="font-size: 11px; color: #6b7280; border-top: 1px solid #e5e7eb; padding-top: 12px;">
              Timestamp: ${new Date().toISOString()} | Admin Target: ${ADMIN_EMAILS}
            </div>
          </div>
        `,
      }),
    });

    return response.ok;
  } catch (err) {
    console.warn('Resend email alert error:', err);
    return false;
  }
}
