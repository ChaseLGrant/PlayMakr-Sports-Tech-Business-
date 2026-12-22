import { ArrowRight } from "lucide-react";
import { Eyebrow, Section } from "@/components/ui/section";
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
    <Section id="founding-100" tone="light" labelledBy="founding-title" className="overflow-hidden">
      <Eyebrow tone="light" n="02">{brand.programName} · capped at {cap} organizations</Eyebrow>

      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="founding-title" className="font-display text-balance text-[2.5rem] leading-[0.93] text-ink sm:text-[3.6rem] lg:text-[4.4rem]">
            Founding Terms Go to the First {cap}. <span className="text-ash-500">Then They Close.</span>
          </h2>
          <p className="mt-7 max-w-xl text-pretty text-[17px] leading-relaxed text-ash-600">
            We are taking on {cap} founding sports organizations. Founding partners get their custom system built first and use it free for the first month. When the {cap} spots are filled, the founding terms are gone.
          </p>
          {enrolled !== null && (
            <div className="mt-8 max-w-sm">
              <div className="flex justify-between text-sm">
                <span className="text-ash-600">Founding partners enrolled</span>
                <span className="font-semibold tabular-nums text-ink">
                  {enrolled} / {cap}
                </span>
              </div>
              <div
                className="mt-2 h-[3px] bg-ink/10"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={cap}
                aria-valuenow={enrolled}
                aria-label="Founding partners enrolled"
              >
                <div className="h-full bg-ink" style={{ width: `${Math.min(100, (enrolled / cap) * 100)}%` }} />
              </div>
            </div>
          )}
        </div>
        <p
          aria-hidden
          className="font-display hidden select-none text-right text-[15rem] leading-[0.78] tracking-[-0.04em] text-ink lg:col-span-5 lg:block xl:text-[18rem]"
        >
          {cap}
        </p>
      </div>

      <ul className="mt-16 grid border-t border-ink sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
        {founderOnly.map((b, i) => (
          <li
            key={b.t}
            className={`border-b border-ink/15 py-7 sm:px-6 lg:border-b-0 lg:py-9 ${i % 2 ? "sm:border-l" : "sm:pl-0"} ${i > 0 ? "lg:border-l lg:pl-6" : "lg:pl-0"}`}
          >
            <p className="label text-ash-600">Founding partners only</p>
            <p className="font-display mt-4 text-[1.55rem] leading-none text-ink">{b.t}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ash-600">{b.d}</p>
          </li>
        ))}
      </ul>

      <div className="mt-10 grid border border-ink lg:mt-16 lg:grid-cols-12">
        <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
          <p className="label text-ash-600">The no-risk offer</p>
          <h3 className="font-display mt-4 text-[2rem] leading-[0.95] text-ink sm:text-[2.5rem]">How the Founding Offer Works</h3>
          <ol className="mt-9 grid border-t border-ink/15 sm:grid-cols-2 sm:gap-x-8">
            {auditIncludes.map((a, i) => (
              <li key={a} className="flex gap-4 border-b border-ink/15 py-4 text-[15px] leading-snug text-ink">
                <span className="label pt-0.5 tabular-nums text-ash-500">0{i + 1}</span>
                {a}
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col bg-ink p-7 text-ash-200 sm:p-10 lg:col-span-5 lg:p-12">
          <h3 className="label text-ash-300">Who qualifies</h3>
          <ul className="mt-6 space-y-4">
            {criteria.map((c) => (
              <li key={c} className="flex items-start gap-4 text-[15px] leading-snug text-ash-100">
                <span className="mt-[7px] h-[7px] w-[7px] shrink-0 -skew-x-[17deg] bg-bone" aria-hidden /> {c}
              </li>
            ))}
          </ul>

          <div className="mt-9 border-t border-bone/20 pt-6">
            <p className="label text-bone">Clear terms</p>
            <p className="mt-3 text-sm leading-relaxed text-ash-300">
              Your first month is free. Your monthly rate after the trial is agreed in writing before we build, with no
              contract, and you can cancel anytime.
            </p>
          </div>

          <div className="mt-auto pt-9">
            <CtaLink href="/apply?offer=free-month" location="founding_100" size="lg" className="w-full">
              Claim My Founding Spot <ArrowRight size={16} aria-hidden />
            </CtaLink>
            <p className="mt-3 text-center text-xs text-ash-400">Takes about 3 minutes. Every application is reviewed personally.</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
