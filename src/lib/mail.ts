/**
 * Server-side email delivery for the contact form.
 *
 * Uses Resend's HTTP API so there's no extra dependency to install. Set these
 * in `.env` (or your host's environment) to turn on real delivery:
 *
 *   RESEND_API_KEY=re_...
 *   CONTACT_FROM="DVHS Cubing Club <club@yourdomain.com>"   # must be a domain
 *                                                            # verified in Resend
 *   CONTACT_TO=support@mseung.dev                            # optional override
 *
 * Without RESEND_API_KEY the message is logged to the server console instead of
 * being sent, so the form still works end to end in local development.
 */

export const CONTACT_TO = process.env.CONTACT_TO ?? "support@mseung.dev";

const FROM = process.env.CONTACT_FROM ?? "DVHS Cubing Club <onboarding@resend.dev>";

export type ContactMessage = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, char => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

function render({ name, email, topic, message }: ContactMessage) {
  const text = [
    `New message from the DVHS Cubing Club website`,
    ``,
    `Name:  ${name}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    ``,
    message,
  ].join("\n");

  const html = `
    <div style="font-family: system-ui, sans-serif; line-height: 1.6;">
      <h2 style="margin: 0 0 16px;">New message from the DVHS Cubing Club website</h2>
      <p style="margin: 0 0 4px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 0 0 4px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin: 0 0 16px;"><strong>Topic:</strong> ${escapeHtml(topic)}</p>
      <div style="white-space: pre-wrap; border-left: 3px solid #ddd; padding-left: 12px;">${escapeHtml(message)}</div>
    </div>
  `;

  return { text, html };
}

export async function sendContactEmail(msg: ContactMessage) {
  const { text, html } = render(msg);
  const subject = `[Cubing Club] ${msg.topic} — ${msg.name}`;
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.warn(
      `\n[contact] RESEND_API_KEY is not set — email was NOT sent. Would have delivered to ${CONTACT_TO}:\n` +
        `Subject: ${subject}\n${text}\n`,
    );
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM,
      to: [CONTACT_TO],
      reply_to: msg.email,
      subject,
      text,
      html,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Email provider returned ${res.status}: ${detail}`);
  }
}
