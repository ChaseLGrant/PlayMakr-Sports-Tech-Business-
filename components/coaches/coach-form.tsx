"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Lock } from "lucide-react";
import { coachDivisions, coachFieldsSchema, coachRoles } from "@/lib/coach-signup";
import { fieldErrors as toFieldErrors } from "@/lib/validation";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Values = {
  name: string;
  email: string;
  program: string;
  role: string;
  division: string;
  phone: string;
  timeSink: string;
};

const empty: Values = { name: "", email: "", program: "", role: "", division: "", phone: "", timeSink: "" };

const inputBase =
  "mt-2 block w-full rounded-xl border bg-navy-950 px-4 py-3 text-base text-white placeholder:text-slate-600 outline-none transition-colors focus:border-electric-400 focus:ring-4 focus:ring-electric-500/15 sm:text-[15px]";

export function CoachForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef<number>(0);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (done) successRef.current?.focus();
  }, [done]);

  const set = (k: keyof Values, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);
    const parsed = coachFieldsSchema.safeParse(values);
    if (!parsed.success) {
      const fe = toFieldErrors(parsed.error);
      setErrors(fe);
      const first = Object.keys(fe)[0];
      if (first) document.getElementById(`coach-${first}`)?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const params = new URLSearchParams(window.location.search);
      const attribution: Record<string, string> = {};
      for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
        const v = params.get(k);
        if (v) attribution[k] = v.slice(0, 200);
      }
      if (document.referrer) attribution.referrer = document.referrer.slice(0, 500);
      const res = await fetch("/api/coach-signups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, attribution, website_url: honeypot, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setDone(true);
    } catch {
      setServerError("We couldn't reach the server. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-electric-400/30 bg-navy-900/80 px-6 py-12 text-center outline-none shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)] sm:px-10"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-electric-500/15 text-electric-300">
          <CheckCircle2 size={28} aria-hidden />
        </span>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white">You&rsquo;re in line.</h3>
        <p className="mx-auto mt-3 max-w-sm text-pretty text-[15px] leading-relaxed text-slate-300">
          We&rsquo;ll email you within 24 hours to get you set up.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-2xl border border-white/[0.08] bg-navy-900/70 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)]"
    >
      <div className="space-y-5 px-5 py-7 sm:px-8 sm:py-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Name" error={errors.name}>
            <input id="coach-name" name="name" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)}
              aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "coach-name-error" : undefined}
              className={cn(inputBase, errors.name ? "border-rose-400/60" : "border-white/10")} placeholder="Coach Smith" />
          </Field>
          <Field id="email" label="Email" error={errors.email}>
            <input id="coach-email" name="email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)}
              aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "coach-email-error" : undefined}
              className={cn(inputBase, errors.email ? "border-rose-400/60" : "border-white/10")} placeholder="you@school.edu" />
          </Field>
        </div>

        <Field id="program" label="School / program" error={errors.program}>
          <input id="coach-program" name="program" autoComplete="organization" value={values.program} onChange={(e) => set("program", e.target.value)}
            aria-invalid={Boolean(errors.program)} aria-describedby={errors.program ? "coach-program-error" : undefined}
            className={cn(inputBase, errors.program ? "border-rose-400/60" : "border-white/10")} placeholder="e.g. State University Baseball" />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="role" label="Role" error={errors.role}>
            <select id="coach-role" name="role" value={values.role} onChange={(e) => set("role", e.target.value)}
              aria-invalid={Boolean(errors.role)} aria-describedby={errors.role ? "coach-role-error" : undefined}
              className={cn(inputBase, "appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10", values.role ? "" : "text-slate-500", errors.role ? "border-rose-400/60" : "border-white/10")}
              style={{ backgroundImage: chevron }}>
              <option value="" disabled>Choose your role</option>
              {coachRoles.map((o) => <option key={o.value} value={o.value} className="text-white">{o.label}</option>)}
            </select>
          </Field>
          <Field id="division" label="Division" optional error={errors.division}>
            <select id="coach-division" name="division" value={values.division} onChange={(e) => set("division", e.target.value)}
              className={cn(inputBase, "appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10 border-white/10", values.division ? "" : "text-slate-500")}
              style={{ backgroundImage: chevron }}>
              <option value="">Choose a division</option>
              {coachDivisions.map((o) => <option key={o.value} value={o.value} className="text-white">{o.label}</option>)}
            </select>
          </Field>
        </div>

        <Field id="phone" label="Phone" optional error={errors.phone}>
          <input id="coach-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "coach-phone-error" : undefined}
            className={cn(inputBase, errors.phone ? "border-rose-400/60" : "border-white/10")} placeholder="(555) 555-0123" />
        </Field>

        <Field id="timeSink" label="What eats most of your time?" optional error={errors.timeSink}>
          <textarea id="coach-timeSink" name="timeSink" rows={3} value={values.timeSink} onChange={(e) => set("timeSink", e.target.value)}
            className={cn(inputBase, "resize-y border-white/10")} placeholder="Recruiting emails, travel, parent texts, eligibility…" />
        </Field>

        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor="website_url">Website</label>
          <input id="website_url" name="website_url" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </div>

        {serverError && (
          <p role="alert" className="rounded-lg border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
            {serverError}
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-4 border-t border-white/[0.06] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <Lock size={12} aria-hidden /> Private. We never share your information.
        </span>
        <button type="submit" disabled={submitting} className={buttonClass("primary", "lg", "w-full sm:w-auto sm:min-w-[12rem]")}>
          {submitting ? (
            <>
              <Loader2 size={17} className="animate-spin" aria-hidden /> Claiming…
            </>
          ) : (
            <>
              Claim my free spot <ArrowRight size={17} aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")";

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`coach-${id}`} className="flex items-baseline justify-between text-sm font-medium text-slate-200">
        <span>{label}</span>
        {optional && <span className="text-xs font-normal text-slate-500">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`coach-${id}-error`} className="mt-2 text-sm text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}
