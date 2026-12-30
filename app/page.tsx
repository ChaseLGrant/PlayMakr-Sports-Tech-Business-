import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowDown, PhoneCall, MessagesSquare, CalendarDays, Workflow, LineChart, Layers3, Wrench, Store, Building2, Trophy, Users, CheckCircle2, ChevronRight } from "lucide-react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { PageTracker } from "@/components/site/page-tracker";
import { CtaLink } from "@/components/ui/tracked-link";
import { StickyMobileCta } from "@/components/site/sticky-cta";
import { RevenueCalculator } from "@/components/landing/calculator";
import { brand, siteUrl } from "@/lib/brand";

const applyHref = "/apply?offer=business-audit";

export const metadata: Metadata = {
  title: { absolute: "PlayMakr | AI Automation & Growth Systems for Businesses" },
  description: brand.description,
  alternates: { canonical: "/" },
  openGraph: { title: "PlayMakr | AI Automation & Growth Systems", description: brand.description, url: "/" },
};

const systems = [
  { icon: PhoneCall, name: "AI receptionist", body: "Capture missed calls, answer common questions and route qualified inquiries to the right person." },
  { icon: MessagesSquare, name: "Lead follow-up", body: "Connect inbound inquiries to your CRM and build permission-based text or email follow-up sequences." },
  { icon: CalendarDays, name: "Appointment booking", body: "Connect scheduling, confirmations and reminders so your team spends less time arranging appointments." },
  { icon: Workflow, name: "Office automation", body: "Automate repetitive handoffs, document preparation and routine tasks with human review where needed." },
  { icon: LineChart, name: "Revenue reporting", body: "Bring your existing sources together so you can see leads, bookings and conversion gaps in one place." },
  { icon: Layers3, name: "Custom integrations", body: "Connect the systems you already use. Build a targeted tool when an off-the-shelf solution falls short." },
];

const industries = [
  { icon: Wrench, name: "Home services & contractors", detail: "Roofing, HVAC, plumbing, electrical and other trades", pain: "Missed calls, estimates and follow-up", href: "/apply?type=home_services&offer=business-audit" },
  { icon: Store, name: "Local service businesses", detail: "Appointment-based and multi-location operators", pain: "Scheduling, reminders and repeat customers", href: "/apply?type=local_services&offer=business-audit" },
  { icon: Building2, name: "Professional services", detail: "Consultants and other service firms", pain: "Intake, handoffs, pipeline and reporting", href: "/apply?type=professional_services&offer=business-audit" },
  { icon: Trophy, name: "Sports & athletics", detail: "Facilities, clubs, colleges and high schools", pain: "Registrations, memberships and communication", href: "/sports" },
];

const steps = [
  ["Find the bottleneck", "Tell us how your business runs and what is costing time or losing customers. We review your current process."],
  ["Design the fix", "We outline the most useful first automation, check integrations and agree on a realistic scope."],
  ["Build and support", "If you choose to proceed, we implement the agreed system, test the workflow with your team and define ongoing support in writing."],
];

const faqs = [
  ["What does PlayMakr build?", "Custom AI-enabled workflows, integrations and business tools, scoped to your needs. We start with operational problems rather than sell a one-size-fits-all software subscription."],
  ["Do I have to replace my software?", "Usually not. We look at your current CRM, scheduling and communication tools first and verify what each system supports."],
  ["What does it cost?", "The preliminary automation audit is free and has no obligation. Custom implementation and ongoing support are separately scoped and priced in writing."],
  ["Can agencies and consultants partner with PlayMakr?", "Yes. We are building a partner network for agencies, consultants and B2B sales partners. Apply to discuss your customer base, the first scoped demonstration and written partner terms."],
  ["Will every automation increase revenue or reduce costs?", "Results depend on your operations, implementation and market. We use realistic estimates and agree on how to measure results before starting. No revenue result is guaranteed."],
  ["What about my customer data?", "We request only the access needed for the agreed scope and document data handling, permission and security requirements before implementation."],
];

function WorkflowDemo() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-bone/15 bg-ash-900 p-5 sm:p-8 shadow-[0_20px_80px_-40px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-between gap-3 border-b border-bone/10 pb-5">
        <p className="label text-ash-300">Example workflow</p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-bone/15 px-2.5 py-1 text-[10px] uppercase tracking-wider text-ash-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Concept</span>
      </div>
      <p className="mt-6 text-sm text-ash-300">A customer calls while your team is out on a job.</p>
      <ol className="mt-5 space-y-3">
        {[{ t: "Incoming call", d: "Capture the request", i: PhoneCall }, { t: "AI-assisted intake", d: "Identify need and contact details", i: MessagesSquare }, { t: "Send to CRM", d: "Create lead for the team", i: Layers3 }, { t: "Book a next step", d: "Confirm time or hand off to staff", i: CalendarDays }].map((s, i) => (
          <li key={s.t} className="flex items-center gap-4 rounded-lg border border-bone/10 bg-ink/75 p-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-bone/15 text-bone"><s.i size={19} aria-hidden /></span>
            <span className="min-w-0 flex-1"><span className="block font-semibold text-bone">{s.t}</span><span className="block text-xs leading-relaxed text-ash-400">{s.d}</span></span>
            <span className="font-mono text-[11px] text-ash-400">0{i+1}</span>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-[12px] leading-relaxed text-ash-400">Illustrative system design, not a live product or client outcome. Integrations and behavior are confirmed during your audit.</p>
    </div>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "Organization", "@id": `${siteUrl}/#org`, name: brand.name, url: siteUrl, logo: `${siteUrl}/brand/icon.png`, description: brand.description, email: brand.contactEmail, areaServed: "US" },
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: brand.name, publisher: { "@id": `${siteUrl}/#org` } },
      { "@type": "Service", name: "Custom AI Automation & Growth Systems", url: siteUrl, provider: { "@id": `${siteUrl}/#org` }, areaServed: "US", serviceType: "Custom business automation and software integrations" },
      { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  return (
    <>
      <Header />
      <PageTracker />
      <main id="main">
        <section className="relative overflow-hidden bg-ink pt-28 sm:pt-36">
          <div className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-bone/[0.035] blur-[120px]" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-14">
            <div>
              <p className="label inline-flex items-center gap-2 border border-bone/20 px-3 py-2 text-ash-200"><span className="h-1.5 w-1.5 bg-bone" /> AI systems for growing businesses</p>
              <h1 className="font-display mt-8 text-balance text-[3.2rem] leading-[0.92] text-bone sm:text-[4.5rem] xl:text-[5.2rem]">Get more customers. <span className="text-ash-400">Get your time back.</span></h1>
              <p className="mt-7 max-w-xl text-pretty text-[17px] leading-relaxed text-ash-200 sm:text-lg">PlayMakr builds custom AI and automation systems that help businesses capture missed opportunities, follow up with leads, book more work and remove repetitive tasks.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CtaLink href={applyHref} location="home_business_audit">Get a free automation plan <ArrowRight size={16} aria-hidden /></CtaLink>
                <CtaLink href="/partners" location="home_partner_path" variant="secondary">Become a partner <ArrowRight size={16} aria-hidden /></CtaLink>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-3 border-t border-bone/15 pt-6 text-xs text-ash-300">
                {["Free preliminary audit", "Custom implementation", "Works with existing tools"].map((point) => <li key={point} className="inline-flex items-center gap-2"><CheckCircle2 size={15} aria-hidden /> {point}</li>)}
              </ul>
            </div>
            <WorkflowDemo />
          </div>
        </section>
        <section id="solutions" className="border-y border-bone/10 bg-bone text-ink">
          <span id="features" aria-hidden />
          <span id="examples" aria-hidden />
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <p className="label text-ash-600">01 / Systems we can build</p>
            <h2 className="font-display mt-5 max-w-3xl text-balance text-[2.45rem] leading-[0.95] sm:text-[3.8rem]">The work your team shouldn&apos;t have to do twice.</h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ash-600">Start with one high-value problem. Every workflow below is a potential custom build, scoped around your existing process and software.</p>
            <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
              {systems.map((s, i) => <article key={s.name} className="bg-bone p-7 sm:p-9"><div className="flex items-center justify-between"><s.icon size={27} aria-hidden /><span className="label text-ash-500">0{i+1}</span></div><h3 className="mt-7 text-xl font-bold">{s.name}</h3><p className="mt-3 text-[15px] leading-relaxed text-ash-600">{s.body}</p></article>)}
            </div>
          </div>
        </section>
        <section id="choose" className="bg-ink">
          <span id="who-we-serve" aria-hidden />
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <p className="label text-ash-400">02 / Industries</p>
            <h2 className="font-display mt-5 text-balance text-[2.45rem] leading-[0.95] sm:text-[3.8rem]">Different businesses. <span className="text-ash-400">Same opportunity.</span></h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ash-300">We start with the places your operation already loses leads, time or money. Pick the closest fit and tell us what you need.</p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {industries.map((s) => <Link key={s.name} href={s.href} className="group flex min-w-0 items-start gap-5 rounded-lg border border-bone/15 bg-bone/[0.025] p-6 transition-colors hover:border-bone/50 hover:bg-bone/[0.055]"><s.icon size={29} className="mt-1 shrink-0 text-ash-300" aria-hidden /><div className="min-w-0 flex-1"><h3 className="text-lg font-semibold">{s.name}</h3><p className="mt-1 text-sm text-ash-400">{s.detail}</p><p className="mt-4 text-sm text-ash-200">{s.pain}</p></div><ChevronRight size={20} className="mt-1 shrink-0 text-ash-300 transition-transform group-hover:translate-x-1" aria-hidden /></Link>)}
            </div>
            <p className="mt-6 text-sm text-ash-300">Another industry? <Link href={applyHref} className="underline underline-offset-4 text-bone">Tell us about your business.</Link></p>
          </div>
        </section>
        <section id="how-it-works" className="border-y border-bone/10 bg-bone text-ink">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <p className="label text-ash-600">03 / How it works</p>
            <h2 className="font-display mt-5 text-balance text-[2.45rem] leading-[0.95] sm:text-[3.8rem]">From idea to implementation.</h2>
            <ol className="mt-14 grid gap-px rounded-lg border border-ink/15 bg-ink/15 md:grid-cols-3">
              {steps.map(([name, desc], i) => <li key={name} className="bg-bone p-7 sm:p-9"><span className="font-display text-5xl text-ash-300 sm:text-6xl">0{i+1}</span><h3 className="mt-6 text-xl font-bold">{name}</h3><p className="mt-3 text-[15px] leading-relaxed text-ash-600">{desc}</p></li>)}
            </ol>
            <CtaLink href={applyHref} location="business_process" variant="ink" className="mt-9">Get your free plan <ArrowRight size={16} aria-hidden /></CtaLink>
          </div>
        </section>
        <RevenueCalculator n="04" />
        <section id="founding-100" className="border-y border-bone/10 bg-ash-900">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div><p className="label text-ash-400">Sports businesses</p><h2 className="mt-3 text-xl font-semibold">Our sports-specific systems and Founding 100 offer remain available.</h2><p className="mt-2 text-sm text-ash-300">For facilities, clubs, college and high school athletics. Program terms and eligibility apply.</p></div>
            <CtaLink href="/sports#founding-100" location="sports_founding_link" variant="secondary">Explore sports offer <ArrowRight size={16} aria-hidden /></CtaLink>
          </div>
        </section>
        <section id="partners" className="bg-bone text-ink">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:items-center">
            <div><p className="label text-ash-600">05 / PlayMakr partner network</p><h2 className="font-display mt-5 text-balance text-[2.45rem] leading-[0.95] sm:text-[3.8rem]">Bring the customers. We&apos;ll handle the build.</h2><p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ash-600">Agencies, consultants and independent sales partners can introduce or sell AI automation services while PlayMakr handles the scoped technology, implementation and support. Start with a demonstration for one client.</p><CtaLink href="/partners" location="home_partner_feature" variant="ink" className="mt-8">Explore the partner program <ArrowRight size={16} aria-hidden /></CtaLink></div>
            <div className="rounded-lg border border-ink/15 p-7 sm:p-10"><Users size={38} aria-hidden /><h3 className="mt-6 text-xl font-bold">A complementary revenue stream</h3><ul className="mt-4 space-y-4 text-[15px] leading-relaxed text-ash-600">{["No upfront joining fee", "Free scoped demo before commitment", "Referral, sales and agency partnership paths", "Recurring commissions on eligible collected subscription revenue, under a written agreement"].map((x) => <li key={x} className="flex gap-3"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-ink" aria-hidden />{x}</li>)}</ul></div>
          </div>
        </section>
        <section id="faq" className="bg-ink">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.7fr_1.3fr]"><div><p className="label text-ash-400">06 / FAQ</p><h2 className="font-display mt-5 text-[2.45rem] leading-[0.95] sm:text-[3.4rem]">Good questions.</h2></div><div className="divide-y divide-bone/15 border-y border-bone/15">{faqs.map(([q, a]) => <details key={q} className="group py-5"><summary className="flex cursor-pointer items-center justify-between gap-5 font-semibold text-bone">{q}<ArrowDown size={16} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden /></summary><p className="mt-3 max-w-2xl text-sm leading-relaxed text-ash-300">{a}</p></details>)}</div></div>
        </section>
        <section className="border-t border-bone/15 bg-ash-900">
          <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8">
            <p className="label text-ash-400">Start here</p>
            <h2 className="font-display mx-auto mt-5 max-w-3xl text-balance text-[2.45rem] leading-[0.95] sm:text-[3.8rem]">Tell us what&apos;s slowing your business down.</h2>
            <p className="mx-auto mt-5 max-w-xl text-ash-300">We&apos;ll map a first project around your goals, tools and real opportunities. No obligation to proceed.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><CtaLink href={applyHref} location="business_final">Get a free automation plan <ArrowRight size={16} aria-hidden /></CtaLink><CtaLink href="/partners" location="partners_final" variant="secondary">Become a partner</CtaLink></div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyMobileCta href={applyHref} location="business_mobile_bar" label="Get my free automation plan" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }} />
    </>
  );
}
