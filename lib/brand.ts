/**
 * Public branding and contact information.
 * Anything secret or environment-specific lives in .env, not here.
 */
export const brand = {
  name: "PlayMakr",
  legalName: "PlayMakr",
  tagline: "Transform and Scale Your Sports Business.",
  headline: "Transform and Scale Your Sports Business",
  description:
    "PlayMakr designs and builds custom sports business systems for facilities, clubs, camps and athletic programs. Connect customer intake, bookings, registrations, payments and reporting. Request a sports system assessment. Founding offer terms apply.",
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
