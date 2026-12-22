import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui/section";
import { CtaLink } from "@/components/ui/tracked-link";
import { brand } from "@/lib/brand";

const auditIncludes = [
  "A walkthrough of the software you use today",
  "We find the gaps, holes and manual workarounds",
  "We build the custom fix around how you run",
  "It connects to the tools you already pay for",
  "You use it free for 30 days",
  "Keep it month to month, or walk away",
];

const founderOnly = [
  { t: "First month free", d: "Use your custom system fully for 30 days before paying anything." },
  { t: "A custom build", d: "Built around how you actually run, connected to the tools you already use." },
  { t: "Founding rate locked in", d: "Keep your monthly rate for as long as you stay." },
  { t: "Built first", d: "Founding partners go to the front of the build line." },
];

const criteria = [
  "A sports organization: facility, club or travel team, college or high school athletic program, league, camp or similar",
  "Existing customers, members or athletes",
  "Real operational or technology inefficiencies",
  "Frustrated with clunky or outdated software",
  "A decision-maker involved in the process",
];

/**
 * `enrolled` is passed only when SHOW_FOUNDING_AVAILABILITY=true and comes from
 * the live database count. No count is shown otherwise.
 */
export function Founding100({ enrolled }: { enrolled: number | null }) {
  const cap = brand.foundingCap;
  return (
    <Section id="founding-100" tone="deep" labelledBy="founding-title" className="overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgb(47_124_246/0.22),transparent)]" />
      <div className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-amber-200">
            {brand.programName} · capped at {cap} organizations
          </p>
          <h2 id="founding-title" className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-[3.1rem] sm:leading-[1.06]">
            Founding Terms Go to the First {cap}. <span className="text-gradient">Then They Close.</span>
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-slate-400">
            We are taking on {cap} founding sports organizations. Founding partners get their custom system built first and use it free for the first month. When the {cap} spots are filled, the founding terms are gone.
          </p>
          {enrolled !== null && (
            <div className="mx-auto mt-8 max-w-sm">
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Founding partners enrolled</span>
                <span className="font-semibold tabular-nums text-white">
                  {enrolled} / {cap}
                </span>
              </div>
              <div
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={cap}
                aria-valuenow={enrolled}
                aria-label="Founding partners enrolled"
              >
                <div className="h-full rounded-full bg-electric-500" style={{ width: `${Math.min(100, (enrolled / cap) * 100)}%` }} />
              </div>
            </div>
          )}
        </div>

        <ul className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {founderOnly.map((b) => (
            <li key={b.t} className="rounded-2xl border border-amber-300/20 bg-gradient-to-b from-amber-300/[0.08] to-transparent p-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-amber-200/80">Founding partners only</p>
              <p className="mt-2 text-lg font-semibold text-white">{b.t}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{b.d}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-3xl bg-gradient-to-b from-electric-400/50 via-white/10 to-white/5 p-px">
          <div className="grid gap-px overflow-hidden rounded-[23px] bg-white/[0.06] lg:grid-cols-[1.15fr_1fr]">
            <div className="bg-navy-900 p-7 sm:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric-300">The no-risk offer</p>
              <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">How the Founding Offer Works</h3>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {auditIncludes.map((a) => (
                  <li key={a} className="flex items-start gap-2.5 text-[15px] text-slate-300">
                    <Check size={16} className="mt-1 shrink-0 text-electric-400" aria-hidden /> {a}
                  </li>
                ))}
              </ul>

            </div>

            <div className="flex flex-col bg-navy-850 p-7 sm:p-10">
              <h3 className="text-lg font-semibold text-white">Who qualifies</h3>
              <ul className="mt-5 space-y-3">
                {criteria.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-[15px] text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-400" aria-hidden /> {c}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-white">
                  <ShieldCheck size={16} className="text-electric-300" aria-hidden /> Clear terms
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Your first month is free. Your monthly rate after the trial is agreed in writing before we build, with no
                  contract, and you can cancel anytime.
                </p>
              </div>

              <div className="mt-auto pt-8">
                <CtaLink href="/apply?offer=free-month" location="founding_100" className="w-full">
                  Claim My Founding Spot <ArrowRight size={17} aria-hidden />
                </CtaLink>
                <p className="mt-3 text-center text-xs text-slate-500">Takes about 3 minutes. Every application is reviewed personally.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
