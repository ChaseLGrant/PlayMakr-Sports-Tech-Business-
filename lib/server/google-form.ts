import { coachDivisions, coachLabel, coachRoles } from "../coach-signup";
import type { CoachSignupSummary } from "./coach-signups";

/**
 * Free owner alert for /coaches signups: each saved signup is mirrored into the
 * Google Form "Coach OS Free Spot Signups" (owned by chase@getplaymakr.com).
 * That form has "Get email notifications for new responses" turned on and is
 * linked to a response sheet, so Google emails the owner on every signup.
 *
 * No form question is required, so a server POST never fails validation.
 * Level and Role are multiple-choice on the form; values that don't match an
 * option are sent through the form's "Other" option.
 *
 * Override the endpoint with COACH_GOOGLE_FORM_URL; set it to "off" to disable.
 */
export const COACH_GOOGLE_FORM = {
  url: "https://docs.google.com/forms/d/e/1FAIpQLSd6n3QEWK-WHLCqHGDDDx4AlvrZnsusUSpXWtO0Xg-vbUxuEg/formResponse",
  entries: {
    name: "entry.651284064",
    program: "entry.807930275",
    division: "entry.1077466499", // "Level" (radio + Other)
    role: "entry.1926727857", // "Your role" (radio + Other)
    email: "entry.65379859",
    phone: "entry.1453861749",
    timeSink: "entry.1076270955",
  },
  divisionOptions: ["NCAA D1", "NCAA D2", "NCAA D3", "NAIA", "JUCO", "High school"],
  roleOptions: ["Head coach", "Assistant coach", "Recruiting coordinator", "Director of operations"],
  timeoutMs: 5000,
} as const;

const roleFormLabel: Record<string, string> = { director_of_ops: "Director of operations" };

function setChoice(body: URLSearchParams, entry: string, label: string, options: readonly string[]) {
  if (!label) return;
  if (options.includes(label)) {
    body.set(entry, label);
  } else {
    body.set(entry, "__other_option__");
    body.set(`${entry}.other_option_response`, label);
  }
}

export function coachFormBody(s: CoachSignupSummary): URLSearchParams {
  const e = COACH_GOOGLE_FORM.entries;
  const body = new URLSearchParams();
  body.set(e.name, s.name);
  body.set(e.program, s.program);
  body.set(e.email, s.email);
  if (s.phone) body.set(e.phone, s.phone);
  if (s.timeSink) body.set(e.timeSink, s.timeSink);
  setChoice(body, e.role, roleFormLabel[s.role] ?? coachLabel(coachRoles, s.role), COACH_GOOGLE_FORM.roleOptions);
  if (s.division) setChoice(body, e.division, coachLabel(coachDivisions, s.division), COACH_GOOGLE_FORM.divisionOptions);
  return body;
}

/** Never throws: a failure here must not affect the coach's signup. */
export async function forwardCoachSignupToGoogleForm(s: CoachSignupSummary): Promise<boolean> {
  const override = process.env.COACH_GOOGLE_FORM_URL;
  if (override === "off") return false;
  const url = override || COACH_GOOGLE_FORM.url;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: coachFormBody(s).toString(),
      redirect: "manual",
      signal: AbortSignal.timeout(COACH_GOOGLE_FORM.timeoutMs),
    });
    if (res.status >= 400) {
      console.error(`[google-form] coach signup ${s.id} forward failed: HTTP ${res.status}`);
      return false;
    }
    console.info(`[google-form] coach signup ${s.id} forwarded`);
    return true;
  } catch (err) {
    console.error(`[google-form] coach signup ${s.id} forward failed`, err);
    return false;
  }
}
