import Link from "next/link";
import { ArrowRight, Building2, Medal, GraduationCap, School, Trophy, Tent, Target, Dumbbell, Briefcase, Check } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { coreAudiences } from "@/lib/audiences";

const icons: Record<string, typeof Building2> = {
  facilities: Building2,
  clubs: Medal,
  universities: GraduationCap,
  "high-school": School,
};

const secondary = [
  { icon: Trophy, href: "/for/leagues", title: "Leagues & associations" },
  { icon: Tent, href: "/for/camps", title: "Camps" },
  { icon: Target, href: "/for/clinics", title: "Clinics & private training" },
  { icon: Dumbbell, href: "/for/tournaments", title: "Tournaments & showcases" },
  { icon: Briefcase, href: "/apply", title: "Any sports business" },
];

/** "Choose your business": the homepage picker. Keeps the old #who-we-serve, #solutions and #features anchors working. */
export function WhoWeServe() {
  return (
    <Section id="choose" tone="deep" labelledBy="choose-title">
      <span id="who-we-serve" className="absolute -top-16" aria-hidden />
      <span id="solutions" className="absolute -top-16" aria-hidden />
      <span id="features" className="absolute -top-16" aria-hidden />
      <SectionHeading
        id="choose-title"
        eyebrow="Choose your business"
        title="Built Only for Sports. Pick Yours."
        lede="Every system is custom built around how you run and connected to the tools you already use. Here is a taste of what we build for each."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {coreAudiences.map((a) => {
          const Icon = icons[a.slug] ?? Building2;
          return (
            <li
              key={a.slug}
              className="rounded-3xl border border-white/[0.09] bg-gradient-to-b from-white/[0.05] to-white/[0.01] transition-all hover:-translate-y-0.5 hover:border-electric-400/50 hover:shadow-[0_24px_60px_-30px_rgb(47_124_246/0.6)]"
            >
              <Link href={`/for/${a.slug}`} className="group flex h-full flex-col p-6 sm:p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-electric-500/15 text-electric-300 ring-1 ring-electric-400/25">
                  <Icon size={22} aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">{a.nav}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-400">{a.tagline}</p>
                <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-500">What we build</p>
                <ul className="mt-2.5 flex-1 space-y-2">
                  {(a.highlights ?? []).map((h) => (
                    <li key={h} className="flex items-start gap-2 text-[14px] text-slate-200">
                      <Check size={15} className="mt-0.5 shrink-0 text-electric-300" aria-hidden /> {h}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 group-hover:text-electric-200">
                  See everything we build <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.015] px-6 py-5 sm:flex-row sm:items-center">
        <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">Also serving</p>
        <ul className="flex flex-wrap gap-2">
          {secondary.map((a) => (
            <li key={a.title}>
              <Link href={a.href} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-electric-400/40 hover:text-white">
                <a.icon size={14} aria-hidden className="text-electric-300" /> {a.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
