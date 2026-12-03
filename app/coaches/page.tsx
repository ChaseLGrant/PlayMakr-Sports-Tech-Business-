import type { Metadata } from "next";
import {
  ArrowRight,
  BellRing,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Inbox,
  Link2,
  Mail,
  MessageSquareText,
  Mic,
  Moon,
  ShieldCheck,
  ShieldAlert,
  Sunrise,
  ThumbsUp,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/components/site/logo";
import { PageTracker } from "@/components/site/page-tracker";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { CoachForm } from "@/components/coaches/coach-form";
import { PhoneConcept } from "@/components/coaches/phone-concept";

const title = "PlayMakr for Baseball Coaches · Claim a Free Spot";
const description =
  "PlayMakr is an AI assistant built for baseball staffs. It does your program's office work. You approve it in one tap. Free for good for the first 10 coaches.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/coaches" },
  robots: { index: false, follow: false },
  openGraph: { title: "Your next assistant coach doesn't need a salary.", description, url: "/coaches", type: "website" },
  twitter: { card: "summary_large_image", title: "Your next assistant coach doesn't need a salary.", description },
};

const CONTACT = "team@getplaymakr.com";

const daily = [
  {
    icon: Sunrise,
    name: "Morning briefing",
    body: "At 6:30 am you get today’s must-dos, with every email already drafted.",
  },
  {
    icon: Mic,
    name: "Recruit follow-ups",
    body: "Say a player’s name and your notes by voice. It logs him and drafts the follow-up.",
  },
  {
    icon: ShieldAlert,
    name: "Rules check",
    body: "It warns you before you contact a recruit during a dead period or shutdown.",
  },
  {
    icon: MessageSquareText,
    name: "Team and parent messages",
    body: "Rainout or bus change? One tap tells every parent, in a message you approve.",
  },
];

const asks = [
  { q: "What do we need in the ’27 class?", a: "Open spots by position, pulled from your roster." },
  { q: "What did I tell the Jones family?", a: "The answer, plus the email it came from." },
  { q: "Who in the portal fits us?", a: "A daily board of entries that match your needs." },
  { q: "Who is at academic risk?", a: "Names flagged before it costs you a game." },
];

const steps = [
  { icon: Link2, name: "Connect", body: "Link your email, calendar and roster. It takes a few minutes." },
  { icon: Moon, name: "It works overnight", body: "PlayMakr drafts the emails, messages and plans your day needs." },
  { icon: ThumbsUp, name: "You approve", body: "Review everything in one place and approve it in one tap." },
  { icon: ShieldCheck, name: "Nothing sends without you", body: "No message reaches a recruit, parent or school without your OK." },
];

const compare = [
  { task: "Recruiting emails", before: "Written one by one at night", after: "Drafted and ready by morning" },
  { task: "Follow-ups", before: "Slip through the cracks", after: "Never missed" },
  { task: "Road trips", before: "A Sunday on travel sheets", after: "Booked and sent for your approval" },
  { task: "Eligibility", before: "Found out too late", after: "Flagged early" },
  { task: "Parent texts", before: "All day, every day", after: "Answered for your sign-off" },
];

const builtBy = [
  { icon: Trophy, title: "Former D1 player", body: "Built by someone who has lived the game from the dugout." },
  { icon: ClipboardList, title: "Six years running college recruiting", body: "Shaped by six years running a college recruiting operation: the emails, the calls, the travel and the paperwork." },
  { icon: ShieldCheck, title: "Privacy first", body: "Built to protect student records and minors’ data. Your program’s information stays yours." },
];

const connects = [
  { icon: Mail, label: "Email" },
  { icon: CalendarDays, label: "Calendar" },
  { icon: Users, label: "Roster" },
];

export default function CoachesPage() {
  return (
    <>
      <PageTracker />
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo href="/coaches" />
          <a href="#claim" className={buttonClass("secondary", "md", "h-10 px-4")}>
            Claim a free spot
          </a>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="relative overflow-hidden bg-navy-950 pb-20 pt-28 sm:pt-36 lg:pb-28">
          <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div aria-hidden className="absolute left-1/2 top-[-280px] h-[560px] w-[1100px] -translate-x-1/2 rounded-full bg-electric-600/25 blur-[120px]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:px-8">
            <div className="animate-fade-up">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-electric-400/30 bg-electric-500/10 py-1.5 pl-1.5 pr-3.5 text-[13px] text-electric-200">
                <span className="whitespace-nowrap rounded-full bg-electric-500 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                  For baseball staffs
                </span>
                <span className="whitespace-nowrap">Now in development</span>
              </p>
              <h1
                id="hero-title"
                className="mt-7 text-balance text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-[3.4rem] lg:text-[4rem]"
              >
                Your next assistant coach <span className="text-gradient">doesn&rsquo;t need a salary.</span>
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-300 sm:text-xl">
                PlayMakr is an AI assistant built for baseball staffs. It does your program&rsquo;s office work. You
                approve it in one tap.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#claim" className={buttonClass("primary", "lg")}>
                  Claim a free spot <ArrowRight size={17} aria-hidden />
                </a>
                <a href="#what-it-does" className={buttonClass("secondary", "lg")}>
                  See what it does
                </a>
              </div>
              <p className="mt-5 flex items-start gap-2 text-[14px] text-slate-400">
                <BellRing size={16} className="mt-0.5 shrink-0 text-electric-300" aria-hidden />
                <span>
                  <span className="font-semibold text-white">Free for good for the first 10 coaches.</span>{" "}Once
                  they&rsquo;re gone, they&rsquo;re gone.
                </span>
              </p>
            </div>
            <div className="animate-fade-up [animation-delay:120ms]">
              <PhoneConcept />
            </div>
          </div>
        </section>

        {/* What it is */}
        <Section tone="light" labelledBy="what-title">
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
            <SectionHeading
              id="what-title"
              tone="light"
              eyebrow="What it is"
              title="An assistant that knows your program."
              lede="PlayMakr connects to your email, calendar and roster. It remembers every recruit and every parent, and it does the admin for you, so you can get back to coaching."
            />
            <Reveal>
              <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {connects.map((c) => (
                  <li key={c.label} className="flex items-center gap-4 rounded-2xl border border-navy-900/10 bg-white p-4 shadow-[0_1px_2px_rgb(15_23_42/0.04)]">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-electric-300">
                      <c.icon size={20} aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[15px] font-semibold text-navy-900">{c.label}</span>
                      <span className="block text-[13px] text-slate-500">Connected in minutes</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        {/* What it does every day */}
        <Section id="what-it-does" tone="dark" labelledBy="daily-title">
          <SectionHeading
            id="daily-title"
            eyebrow="What it does every day"
            title="The office work, handled before first pitch."
            align="center"
          />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {daily.map((d) => (
              <Reveal as="li" key={d.name} className="rounded-2xl border border-white/[0.08] bg-navy-900/60 p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric-500/15 text-electric-300">
                  <d.icon size={20} aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{d.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{d.body}</p>
              </Reveal>
            ))}
          </ul>
        </Section>

        {/* Ask it anything */}
        <Section tone="deep" labelledBy="ask-title">
          <SectionHeading
            id="ask-title"
            eyebrow="Ask it anything"
            title="Ask like you would ask your best assistant."
            lede="Type it or say it. PlayMakr answers from your own email, calendar and roster."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {asks.map((x) => (
              <Reveal as="li" key={x.q} className="rounded-2xl border border-white/[0.08] bg-navy-900/50 p-5 sm:p-6">
                <p className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-7 shrink-0 items-center rounded-md bg-white/[0.06] px-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    You
                  </span>
                  <span className="text-[17px] font-semibold leading-snug text-white">&ldquo;{x.q}&rdquo;</span>
                </p>
                <p className="mt-4 flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-7 shrink-0 items-center rounded-md bg-electric-500/15 px-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-electric-300">
                    PlayMakr
                  </span>
                  <span className="text-[15px] leading-relaxed text-slate-300">{x.a}</span>
                </p>
              </Reveal>
            ))}
          </ul>
        </Section>

        {/* How it works */}
        <Section tone="light" labelledBy="how-title">
          <SectionHeading id="how-title" tone="light" eyebrow="How it works" title="You stay in control of every message." align="center" />
          <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-electric-500/0 via-electric-500/40 to-electric-500/0 lg:block" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.name} className="relative text-center">
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-electric-300 shadow-lg shadow-navy-900/20">
                  <s.icon size={22} aria-hidden />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-electric-500 font-mono text-[11px] font-semibold text-white ring-4 ring-paper">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 text-xl font-semibold text-navy-900">{s.name}</h3>
                <p className="mx-auto mt-2.5 max-w-xs text-[15px] leading-relaxed text-slate-600">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </Section>

        {/* Before / after */}
        <Section tone="dark" labelledBy="compare-title">
          <SectionHeading id="compare-title" eyebrow="Before and after" title="Your week, without the paperwork." align="center" />
          <Reveal className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-white/[0.08] bg-navy-900/60">
            <table className="w-full text-left">
              <caption className="sr-only">How common staff tasks change with PlayMakr</caption>
              <thead className="hidden sm:table-header-group">
                <tr className="border-b border-white/[0.08] font-mono text-[11px] uppercase tracking-[0.16em]">
                  <th scope="col" className="px-6 py-4 font-medium text-slate-500">Task</th>
                  <th scope="col" className="px-6 py-4 font-medium text-slate-500">Today</th>
                  <th scope="col" className="px-6 py-4 font-medium text-electric-300">With PlayMakr</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((r) => (
                  <tr key={r.task} className="block border-b border-white/[0.06] px-5 py-5 last:border-0 sm:table-row sm:p-0">
                    <th scope="row" className="block text-[15px] font-semibold text-white sm:table-cell sm:px-6 sm:py-5">
                      {r.task}
                    </th>
                    <td className="mt-2 flex items-start gap-2 text-[15px] text-slate-400 sm:table-cell sm:px-6 sm:py-5">
                      <X size={16} className="mt-0.5 shrink-0 text-slate-600 sm:hidden" aria-hidden />
                      <span>
                        <span className="sr-only">Today: </span>
                        {r.before}
                      </span>
                    </td>
                    <td className="mt-1.5 flex items-start gap-2 text-[15px] text-slate-100 sm:table-cell sm:px-6 sm:py-5">
                      <span className="flex items-start gap-2">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-electric-400" aria-hidden />
                        <span>
                          <span className="sr-only">With PlayMakr: </span>
                          {r.after}
                        </span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Section>

        {/* Built by a coach */}
        <Section tone="deep" labelledBy="built-title">
          <SectionHeading
            id="built-title"
            eyebrow="Built by a coach"
            title="Made by someone who has done the job."
            lede="PlayMakr wasn’t built by a software company guessing at what staffs need. It was built from inside a college recruiting office."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {builtBy.map((b) => (
              <Reveal as="li" key={b.title} className="rounded-2xl border border-white/[0.08] bg-navy-900/50 p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric-500/15 text-electric-300">
                  <b.icon size={20} aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{b.body}</p>
              </Reveal>
            ))}
          </ul>
        </Section>

        {/* Claim form */}
        <section id="claim" aria-labelledby="claim-title" className="relative overflow-hidden bg-navy-950 py-20 sm:py-28">
          <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom,black_25%,transparent_70%)]" />
          <div aria-hidden className="absolute bottom-[-300px] left-1/2 h-[560px] w-[1000px] -translate-x-1/2 rounded-full bg-electric-600/20 blur-[120px]" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.25fr] lg:gap-16 lg:px-8">
            <div>
              <Eyebrow>10 free spots</Eyebrow>
              <h2 id="claim-title" className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-[2.6rem] sm:leading-[1.1]">
                Claim your free spot
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-slate-400">
                The first 10 coaches get PlayMakr free for good. Tell us about your program and we&rsquo;ll reach out
                to get you set up.
              </p>
              <ul className="mt-8 space-y-3.5 text-[15px] text-slate-300">
                {[
                  "Free for good. No card needed.",
                  "We email you within 24 hours.",
                  "Nothing sends without your OK.",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-electric-400" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-8 flex items-center gap-2 text-sm text-slate-500">
                <Inbox size={15} aria-hidden /> Questions?{" "}
                <a href={`mailto:${CONTACT}`} className="text-electric-300 hover:text-electric-200">
                  {CONTACT}
                </a>
              </p>
            </div>
            <CoachForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] bg-ink-950 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <Logo href="/coaches" />
          <address className="flex flex-col gap-1.5 text-sm not-italic md:items-end">
            <span className="text-slate-300">The PlayMakr Team</span>
            <a href={`mailto:${CONTACT}`} className="hover:text-white">
              {CONTACT}
            </a>
            <span>381 Tamarack Ave, Carlsbad, CA 92008</span>
          </address>
        </div>
        <div className="border-t border-white/[0.05]">
          <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
            © {new Date().getFullYear()} PlayMakr. PlayMakr is in development; the phone screen shown is a concept
            design with sample data.
          </p>
        </div>
      </footer>
    </>
  );
}
