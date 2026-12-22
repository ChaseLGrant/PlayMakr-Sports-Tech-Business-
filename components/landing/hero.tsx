import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { CtaLink } from "@/components/ui/tracked-link";
import { brand } from "@/lib/brand";
import { HeroDashboard } from "./hero-dashboard";

const headline = (
  <>
    Transform and Scale <span className="text-gradient">Your Sports Business.</span>
  </>
);

export const heroVariants = {
  A: {
    headline,
    sub: "Custom systems that plug the leaks in the tools you already use, not another platform to replace them. Built for facilities, club and travel teams, college athletics and high school athletics.",
  },
  B: {
    headline,
    sub: "Bookings, registration, payments, scheduling and parent communication, fixed inside the software you already pay for. Custom built for how you run, and your first month is free.",
  },
} as const;

const promises = ["Free report", "Custom build", "First month free", "No contract"];

export function Hero({ variant }: { variant: "A" | "B" }) {
  const v = heroVariants[variant];
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-navy-950 pb-16 pt-28 sm:pb-24 sm:pt-40">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div aria-hidden className="absolute left-1/2 top-[-280px] h-[560px] w-[1100px] -translate-x-1/2 rounded-full bg-electric-600/25 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:px-8">
        <div className="animate-fade-up">
          <a
            href="#founding-100"
            className="group inline-flex items-center gap-2.5 rounded-full border border-amber-300/30 bg-amber-300/10 py-1.5 pl-1.5 pr-3.5 text-[13px] text-amber-100 transition-colors hover:border-amber-300/60"
          >
            <span className="whitespace-nowrap rounded-full bg-amber-300 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-navy-950">
              {brand.programName}
            </span>
            <span className="whitespace-nowrap">Capped at {brand.foundingCap} organizations</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>

          <h1
            id="hero-title"
            className="mt-7 text-balance text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-[4rem] lg:text-[4.75rem]"
          >
            {v.headline}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-300 sm:text-xl">{v.sub}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/apply?offer=free-month" location={`hero_${variant}_primary`}>
              Claim My Free Report <ArrowRight size={17} aria-hidden />
            </CtaLink>
            <CtaLink href="/#choose" location={`hero_${variant}_secondary`} variant="secondary">
              Choose Your Business <ArrowDown size={16} aria-hidden />
            </CtaLink>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-slate-400">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <Check size={14} className="text-electric-300" aria-hidden /> {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden animate-fade-up [animation-delay:150ms] lg:block">
          <HeroDashboard />
        </div>
      </div>
    </section>
  );
}
