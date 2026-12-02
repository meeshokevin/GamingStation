import { Resend } from "resend";

/**
 * Server-only email delivery for the owner password-reset flow.
 *
 * The API key never reaches the browser: this module is imported only by the
 * Better Auth server config, which runs exclusively on the server.
 */
const apiKey = process.env.RESEND_API_KEY?.trim();
const from = process.env.RESEND_FROM_EMAIL?.trim();

const resend = apiKey ? new Resend(apiKey) : null;

export function isEmailConfigured(): boolean {
  return Boolean(resend && from);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendPasswordResetEmail({
  to,
  resetUrl,
}: {
  to: string;
  resetUrl: string;
}): Promise<{ delivered: boolean }> {
  if (!resend || !from) {
    // Local/dev safety net: never send, but keep the flow testable.
    console.warn(
      "[email] Resend is not configured. Password reset link:",
      resetUrl,
    );
    return { delivered: false };
  }

  const safeUrl = escapeHtml(resetUrl);
  const safeEmail = escapeHtml(to);

  const { error } = await resend.emails.send({
    from,
    to,
    subject: "Reset your Gaming Station admin password",
    text: [
      "Someone asked to reset the password for the Gaming Station admin panel.",
      "",
      "Open this link to choose a new password. It expires in 30 minutes and can only be used once:",
      resetUrl,
      "",
      "If this wasn't you, ignore this email — your password will not change.",
    ].join("\n"),
    html: `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:#07070d;font-family:'Helvetica Neue',Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#07070d;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#11111b;border:1px solid rgba(255,255,255,0.08);border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 28px 8px 28px;">
                <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#a855f7;font-weight:700;">Gaming Station</p>
                <h1 style="margin:10px 0 0 0;font-size:22px;line-height:1.3;color:#ffffff;">Reset your admin password</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 28px 0 28px;">
                <p style="margin:0 0 14px 0;font-size:14px;line-height:1.6;color:#cbd5e1;">
                  We received a request to reset the password for <strong style="color:#ffffff;">${safeEmail}</strong>.
                </p>
                <p style="margin:0 0 22px 0;font-size:14px;line-height:1.6;color:#cbd5e1;">
                  Choose a new password using the button below. The link expires in 30&nbsp;minutes and can only be used once.
                </p>
                <table role="presentation" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="border-radius:12px;background:#7c3aed;">
                      <a href="${safeUrl}" style="display:inline-block;padding:13px 24px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:12px;">Set a new password</a>
                    </td>
                  </tr>
                </table>
                <p style="margin:22px 0 0 0;font-size:12px;line-height:1.6;color:#64748b;">
                  If the button doesn't work, copy this link into your browser:<br />
                  <a href="${safeUrl}" style="color:#00a8ff;word-break:break-all;">${safeUrl}</a>
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:22px 28px 28px 28px;">
                <p style="margin:0;font-size:12px;line-height:1.6;color:#64748b;">
                  Didn't request this? You can safely ignore this email — your password will not change.
                </p>
              </td>
            </tr>
          </table>
          <p style="margin:18px 0 0 0;font-size:11px;color:#475569;">Gaming Station · V.V. Nagar, Anand</p>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  });

  if (error) {
    // Never leave the owner locked out: if the provider rejects the message
    // (e.g. an unverified sending domain) the link still lands in the server
    // log, which only staff can read.
    console.error(
      `[email] Resend rejected the reset email (${error.name}: ${error.message}). ` +
        `Reset link (server log only): ${resetUrl}`,
    );
    return { delivered: false };
  }

  return { delivered: true };
}
