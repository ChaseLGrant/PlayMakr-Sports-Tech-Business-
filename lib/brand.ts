/**
 * Placeholder branding. Change these values to rebrand the whole site.
 * Anything secret or environment-specific lives in .env, not here.
 */
export const brand = {
  name: "PlayMakr",
  legalName: "PlayMakr Technologies (placeholder legal entity)",
  tagline: "Transform and Scale Your Sports Business.",
  headline: "Transform and Scale Your Sports Business",
  description:
    "Transform and scale your sports business. PlayMakr builds custom systems that plug the leaks in the tools you already use, not another platform to replace them, for facilities, club and travel teams, college athletics and high school athletics. Free report, first month free, no contract.",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.com",
  programName: "The Founding 100",
  foundingCap: 100,
};

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

/** Optional scheduling link (Calendly, Cal.com, HubSpot, etc.). */
export const calendarUrl = process.env.NEXT_PUBLIC_CALENDAR_URL || "";
