import { after, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { submitCoachSignup } from "@/lib/server/coach-signups";
import { notifyCoachSignup } from "@/lib/server/notify";
import { forwardCoachSignupToGoogleForm } from "@/lib/server/google-form";
import { clientIp } from "@/lib/server/security";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  try {
    const db = await getDb();
    const result = await submitCoachSignup(db, body, {
      ip: clientIp(request.headers),
      userAgent: request.headers.get("user-agent"),
    });
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.error, fieldErrors: result.fieldErrors },
        { status: result.status },
      );
    }
    const signup = result.signup;
    if (signup) {
      // Runs after the response is sent; neither can fail the signup.
      after(() => forwardCoachSignupToGoogleForm(signup));
      after(() => notifyCoachSignup(signup));
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[coach-signups] failed to save signup", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong on our side. Please try again, or email team@getplaymakr.com." },
      { status: 500 },
    );
  }
}
