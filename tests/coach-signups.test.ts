import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createDb, type Db } from "@/lib/db/core";
import { COACH_RATE_LIMIT, listCoachSignups, submitCoachSignup } from "@/lib/server/coach-signups";
import type { CoachSignupInput } from "@/lib/coach-signup";

let db: Db;
let ip = 0;
const ctx = () => ({ ip: `10.1.0.${++ip}`, userAgent: "vitest" });
const valid = (over: Partial<CoachSignupInput> = {}): CoachSignupInput => ({
  name: "Pat Rivera",
  email: "PRivera@Example.edu ",
  program: "Example State Baseball",
  role: "head_coach",
  division: "ncaa_d2",
  phone: "",
  timeSink: "Recruiting emails at night",
  website_url: "",
  startedAt: Date.now() - 30_000,
  ...over,
});

beforeAll(async () => {
  db = await createDb({ memory: true });
});
afterAll(async () => db.close());

describe("submitCoachSignup", () => {
  it("stores a valid signup with normalized fields", async () => {
    const r = await submitCoachSignup(db, valid(), ctx());
    expect(r.ok).toBe(true);
    if (!r.ok || !r.signup) throw new Error("expected signup");
    const rows = await listCoachSignups(db);
    const row = rows.find((x) => x.id === r.signup!.id)!;
    expect(row.email).toBe("privera@example.edu");
    expect(row.division).toBe("ncaa_d2");
    expect(row.phone).toBeNull();
    expect(row.status).toBe("new");
  });

  it("accepts a signup without the optional fields", async () => {
    const r = await submitCoachSignup(db, valid({ division: "", timeSink: undefined, phone: undefined }), ctx());
    expect(r.ok).toBe(true);
  });

  it("rejects missing required fields and a bad role", async () => {
    const r = await submitCoachSignup(db, valid({ name: "", email: "nope", program: "", role: "boss" as never }), ctx());
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.status).toBe(400);
    expect(Object.keys(r.fieldErrors ?? {})).toEqual(expect.arrayContaining(["name", "email", "program", "role"]));
  });

  it("silently discards honeypot and too-fast submissions", async () => {
    const before = (await listCoachSignups(db)).length;
    expect(await submitCoachSignup(db, valid({ website_url: "http://spam" }), ctx())).toEqual({ ok: true, signup: null });
    expect(await submitCoachSignup(db, valid({ startedAt: Date.now() }), ctx())).toEqual({ ok: true, signup: null });
    expect((await listCoachSignups(db)).length).toBe(before);
  });

  it("rate limits one network", async () => {
    const c = ctx();
    for (let i = 0; i < COACH_RATE_LIMIT.limit; i++) expect((await submitCoachSignup(db, valid(), c)).ok).toBe(true);
    const r = await submitCoachSignup(db, valid(), c);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.status).toBe(429);
  });
});
