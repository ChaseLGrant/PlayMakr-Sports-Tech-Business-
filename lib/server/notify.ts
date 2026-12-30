import { brand, calendarUrl, siteUrl } from "../brand";
import { labelFor, organizationTypes, revenueOptions } from "../options";
import { formatCurrency } from "../calculator";
import { coachDivisions, coachLabel, coachRoles } from "../coach-signup";
import type { CoachSignupSummary } from "./coach-signups";

/**
 * Notification channels. Each is OFF until its environment variables are set,
 * and a failure in one never blocks saving the lead.
 *
 * Email: Resend (https://resend.com) — RESEND_API_KEY + EMAIL_FROM.
 *   Swap sendEmail() for another provider (Postmark, SES, SendGrid) if preferred.
 * Owner alerts: LEAD_NOTIFICATION_EMAIL and/or SLACK_WEBHOOK_URL.
 */

export type LeadSummary = {
  id: string;
  organizationName: string;
  organizationType: string;
  annualRevenue: string;
  contactName: string;
  email: string;
  jobTitle: string;
  score: number;
  tier: string;
  totalOpportunity?: number | null;
};

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

export async function sendEmail(msg: { to: string; subject: string; text: string; html: string; replyTo?: string }) {
  if (!emailConfigured()) return { sent: false as const, reason: "not_configured" };
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM,
      to: [msg.to],
      subject: msg.subject,
      text: msg.text,
      html: msg.html,
      reply_to: msg.replyTo,
    }),
  });
  if (!res.ok) throw new Error(`Email provider responded ${res.status}: ${await res.text()}`);
  return { sent: true as const };
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function notifyNewLead(lead: LeadSummary): Promise<void> {
  const adminUrl = `${siteUrl}/admin/leads/${lead.id}`;
  const partner = lead.organizationType === "agency_partner";
  const inquiry = partner ? "partner inquiry" : "audit application";
  const bookingUrl = partner ? (process.env.NEXT_PUBLIC_PARTNER_CALENDAR_URL || "") : calendarUrl;
  const call = partner ? "partner conversation" : "audit call";
  const lines = [
    `${lead.organizationName} (${labelFor(organizationTypes, lead.organizationType)})`,
    `Revenue: ${labelFor(revenueOptions, lead.annualRevenue)}`,
    `Score: ${lead.score}/100 (${lead.tier})`,
    lead.totalOpportunity ? `Calculator estimate: ${formatCurrency(lead.totalOpportunity)}/yr` : null,
    `Contact: ${lead.contactName}, ${lead.jobTitle}`,
  ].filter(Boolean) as string[];

  const tasks: Promise<unknown>[] = [];

  const ownerEmail = process.env.LEAD_NOTIFICATION_EMAIL;
  if (ownerEmail && emailConfigured()) {
    tasks.push(
      sendEmail({
        to: ownerEmail,
        subject: partner ? `New PlayMakr partner inquiry: ${lead.organizationName}` : `New audit application: ${lead.organizationName} (score ${lead.score})`,
        replyTo: lead.email,
        text: `${lines.join("\n")}\nEmail: ${lead.email}\n\nReview: ${adminUrl}`,
        html: `<p>${lines.map(esc).join("<br>")}<br>Email: ${esc(lead.email)}</p><p><a href="${adminUrl}">Open in admin</a></p>`,
      }),
    );
  }

  const slack = process.env.SLACK_WEBHOOK_URL;
  if (slack) {
    // Keep Slack free of contact details; the link requires an admin login.
    tasks.push(
      fetch(slack, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `New ${inquiry} — ${lead.organizationName}${partner ? " · manual qualification required" : ` · score ${lead.score} (${lead.tier})`}\n${adminUrl}`,
        }),
      }).then((r) => {
        if (!r.ok) throw new Error(`Slack webhook responded ${r.status}`);
      }),
    );
  }

  if (emailConfigured()) {
    const first = lead.contactName.split(" ")[0] || lead.contactName;
    const schedule = bookingUrl
      ? `You can pick a time for your ${call} here: ${bookingUrl}`
      : `We'll reach out to coordinate your ${call}.`;
    const thanks = partner ? `Thanks for submitting a PlayMakr partner inquiry for ${lead.organizationName}.` : `Thanks for applying for a free PlayMakr automation audit for ${lead.organizationName}.`;
    tasks.push(
      sendEmail({
        to: lead.email,
        subject: `We received your PlayMakr ${inquiry}`,
        replyTo: brand.contactEmail,
        text: `Hi ${first},\n\n${thanks} Our team reviews every application personally.\n\n${schedule}\n\n— The ${brand.name} team`,
        html: `<p>Hi ${esc(first)},</p><p>${esc(thanks)} Our team reviews every application personally.</p><p>${
          bookingUrl
            ? `You can <a href="${esc(bookingUrl)}">pick a time for your ${call}</a>.`
            : esc(schedule)
        }</p><p>— The ${esc(brand.name)} team</p>`,
      }),
    );
  }

  const results = await Promise.allSettled(tasks);
  for (const r of results) {
    if (r.status === "rejected") console.error("[notify] delivery failed", r.reason);
  }
  if (tasks.length === 0) {
    console.info(`[notify] New lead ${lead.id} saved. No notification channels configured.`);
  }
}

/**
 * Owner alert for a new /coaches signup. Uses the same email channel as lead
 * alerts (off until RESEND_API_KEY + EMAIL_FROM are set). Recipient:
 * COACH_NOTIFICATION_EMAIL, falling back to LEAD_NOTIFICATION_EMAIL.
 */
export async function notifyCoachSignup(s: CoachSignupSummary): Promise<void> {
  const to = process.env.COACH_NOTIFICATION_EMAIL || process.env.LEAD_NOTIFICATION_EMAIL;
  if (!to || !emailConfigured()) {
    console.info(`[notify] New coach signup ${s.id} saved. No notification channel configured.`);
    return;
  }
  const lines = [
    `${s.name} (${coachLabel(coachRoles, s.role)})`,
    `Program: ${s.program}${s.division ? ` · ${coachLabel(coachDivisions, s.division)}` : ""}`,
    `Email: ${s.email}`,
    s.phone ? `Phone: ${s.phone}` : null,
    s.timeSink ? `Biggest time sink: ${s.timeSink}` : null,
  ].filter(Boolean) as string[];
  const adminUrl = `${siteUrl}/admin/coaches`;
  try {
    await sendEmail({
      to,
      subject: `New coach signup: ${s.name}, ${s.program}`,
      replyTo: s.email,
      text: `${lines.join("\n")}\n\nAll signups: ${adminUrl}`,
      html: `<p>${lines.map(esc).join("<br>")}</p><p><a href="${adminUrl}">All coach signups</a></p>`,
    });
  } catch (err) {
    console.error("[notify] coach signup alert failed", err);
  }
}
