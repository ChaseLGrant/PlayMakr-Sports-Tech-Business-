import type { Queryable } from "../db/core";
import { coachSignupSchema } from "../coach-signup";
import { fieldErrors } from "../validation";
import { hashIp, rateLimit } from "./security";

export type CoachSignupSummary = {
  id: string;
  name: string;
  email: string;
  program: string;
  role: string;
  division: string | null;
  phone: string | null;
  timeSink: string | null;
};

export type CoachSubmitResult =
  | { ok: true; signup: CoachSignupSummary | null }
  | { ok: false; status: number; error: string; fieldErrors?: Record<string, string> };

export const COACH_RATE_LIMIT = { limit: 5, windowSeconds: 3600 };
export const COACH_MIN_FILL_SECONDS = 3;

/**
 * Validates and stores a /coaches signup. Returns `signup: null` when a
 * submission is silently discarded as spam (bots get a normal success).
 */
export async function submitCoachSignup(
  db: Queryable,
  body: unknown,
  ctx: { ip: string; userAgent?: string | null; now?: number },
): Promise<CoachSubmitResult> {
  const parsed = coachSignupSchema.safeParse(body);
  if (!parsed.success) {
    return { ok: false, status: 400, error: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error) };
  }
  const d = parsed.data;
  const ipHash = hashIp(ctx.ip);

  const allowed = await rateLimit(db, `coach:${ipHash}`, COACH_RATE_LIMIT.limit, COACH_RATE_LIMIT.windowSeconds);
  if (!allowed) {
    return { ok: false, status: 429, error: "Too many signups from this network. Please email team@getplaymakr.com instead." };
  }

  const now = ctx.now ?? Date.now();
  const tooFast = typeof d.startedAt === "number" && now - d.startedAt < COACH_MIN_FILL_SECONDS * 1000;
  if (d.website_url || tooFast) return { ok: true, signup: null };

  const { rows } = await db.query<{ id: string }>(
    `insert into coach_signups (name, email, program, role, division, phone, time_sink, attribution, ip_hash, user_agent)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) returning id`,
    [
      d.name, d.email, d.program, d.role, d.division ?? null, d.phone ?? null, d.timeSink ?? null,
      d.attribution ? JSON.stringify(d.attribution) : null,
      ipHash, ctx.userAgent?.slice(0, 300) ?? null,
    ],
  );
  return {
    ok: true,
    signup: {
      id: rows[0]!.id,
      name: d.name,
      email: d.email,
      program: d.program,
      role: d.role,
      division: d.division ?? null,
      phone: d.phone ?? null,
      timeSink: d.timeSink ?? null,
    },
  };
}

export type CoachSignupRow = {
  id: string;
  created_at: string | Date;
  status: string;
  name: string;
  email: string;
  program: string;
  role: string;
  division: string | null;
  phone: string | null;
  time_sink: string | null;
};

export async function listCoachSignups(db: Queryable, limit = 500): Promise<CoachSignupRow[]> {
  const { rows } = await db.query<CoachSignupRow>(
    `select id, created_at, status, name, email, program, role, division, phone, time_sink
     from coach_signups order by created_at desc limit $1`,
    [limit],
  );
  return rows;
}
