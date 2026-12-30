/**
 * Public branding and contact information.
 * Anything secret or environment-specific lives in .env, not here.
 */
export const brand = {
  name: "PlayMakr",
  legalName: "PlayMakr",
  tagline: "AI systems that grow your business.",
  headline: "AI Automation & Growth Systems",
  description:
    "PlayMakr builds custom AI and automation systems for businesses. Capture leads, automate follow-up, book work, reduce manual tasks and connect your existing tools. Free preliminary audit; implementation scoped in writing.",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL && process.env.NEXT_PUBLIC_CONTACT_EMAIL !== "hello@example.com"
      ? process.env.NEXT_PUBLIC_CONTACT_EMAIL
      : "chase@getplaymakr.com",
  programName: "The Founding 100",
  foundingCap: 100,
};

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

/** Optional scheduling link (Calendly, Cal.com, HubSpot, etc.). */
export const calendarUrl = process.env.NEXT_PUBLIC_CALENDAR_URL || "";
