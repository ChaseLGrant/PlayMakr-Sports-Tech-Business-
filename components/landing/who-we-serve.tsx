import { Trophy, Tent, Target, GraduationCap, Building2, Medal, Dumbbell, Briefcase, School } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const core = [
  {
    icon: Building2,
    href: "/for/facilities",
    title: "Facilities & complexes",
    body: "Book every court, field and cage hour, and offer open slots to waitlisted teams automatically.",
  },
  {
    icon: Medal,
    href: "/for/clubs",
    title: "Club & travel teams",
    body: "Win more tryout families, collect dues and travel fees on time, and keep players re-enrolling season after season.",
  },
  {
    icon: GraduationCap,
    href: "/for/universities",
    title: "College athletics",
    body: "Grow camp, ticketing, sponsorship and donor revenue with systems your staff actually has time to run.",
  },
  {
    icon: School,
    href: "/for/high-school",
    title: "High school athletics",
    body: "Cut clearance paperwork, collect fees and booster payments, and keep parents, schedules and gate sales in sync.",
  },
];

const secondary = [
  { icon: Trophy, href: "/for/leagues", title: "Leagues & associations" },
  { icon: Tent, href: "/for/camps", title: "Camps" },
  { icon: Target, href: "/for/clinics", title: "Clinics & private training" },
  { icon: Dumbbell, href: "/for/tournaments", title: "Tournaments & showcases" },
  { icon: Briefcase, href: "/apply", title: "Any sports business" },
];

export function WhoWeServe() {
  return (
    <Section id="who-we-serve" tone="deep" labelledBy="who-title">
      <SectionHeading
        id="who-title"
        eyebrow="Built only for sports"
        title="If Your Business Runs on Athletes, We Build Systems That Grow It."
        lede="PlayMakr works exclusively with sports organizations. Our core focus is facilities, club and travel teams, college athletics and high school athletics. We build custom fixes that plug the leaks in the systems you already use, not another platform to replace them."
      />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {core.map((a) => (
          <Reveal
            as="li"
            key={a.title}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-colors hover:border-electric-400/40 hover:bg-white/[0.04]"
          >
            <Link href={a.href} className="group flex h-full flex-col p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-electric-500/10 text-electric-300">
              <a.icon size={19} aria-hidden />
            </span>
            <h3 className="mt-5 text-base font-semibold text-white">{a.title}</h3>
            <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-slate-400">{a.body}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-electric-300 group-hover:text-electric-200">
              See your free offer <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
            </span>
            </Link>
          </Reveal>
        ))}
      </ul>
      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.015] px-6 py-5 sm:flex-row sm:items-center">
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
