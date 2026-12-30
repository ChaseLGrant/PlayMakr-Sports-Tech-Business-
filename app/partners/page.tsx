import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Handshake, Users, BriefcaseBusiness, Workflow, Code2, ShieldCheck } from "lucide-react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { PageTracker } from "@/components/site/page-tracker";
import { CtaLink } from "@/components/ui/tracked-link";
import { brand } from "@/lib/brand";

const applyHref = "/apply?type=agency_partner&offer=partner";

export const metadata: Metadata = {
  title: "Partner with PlayMakr | AI Automation Referral & Reseller Program",
  description: "Explore a PlayMakr partnership for agencies, consultants and independent sales partners. Introduce or sell custom AI automation to your customers, with technical delivery handled by PlayMakr.",
  alternates: { canonical: "/partners" },
  openGraph: { title: "Partner with PlayMakr", description: "Help your customers modernize their operations while building a complementary revenue stream.", url: "/partners" },
};

const tracks = [
  { icon: Handshake, title: "Referral partner", summary: "Introduce qualified businesses that need automation. We handle discovery, scope and fulfillment.", note: "Best for independent consultants and business advisors." },
  { icon: Users, title: "Sales partner", summary: "Take a more active role in the sales process, with PlayMakr leading technical scoping and fulfillment.", note: "Best for experienced B2B sales representatives." },
  { icon: BriefcaseBusiness, title: "Agency partner", summary: "Expand your agency's service portfolio with custom automation. Define account ownership and ongoing responsibilities together.", note: "Best for agencies with an established client base." },
];

const process = [
  ["Meet & qualify", "We discuss your current clients, services, sales experience and the opportunity to complement your work."],
  ["Prove the concept", "With the client's permission, we agree on one narrowly scoped demonstration for an existing customer. No obligation before you see the fit."],
  ["Agree on the details", "We document delivery responsibilities, commercial terms, customer relationship, data handling and commission eligibility."],
  ["Start serving clients", "Bring the right opportunities. We scope and deliver approved projects, provide support and track eligible collected revenue."],
];

export default function PartnersPage() {
  return (
    <>
      <Header />
      <PageTracker />
      <main id="main">
        <section className="relative overflow-hidden bg-ink pt-28 sm:pt-36">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div><p className="label text-ash-300">The PlayMakr partner network</p><h1 className="font-display mt-6 text-balance text-[3.1rem] leading-[0.92] sm:text-[4.8rem]">Offer AI. <span className="text-ash-400">Without building an AI team.</span></h1><p className="mt-7 max-w-xl text-[17px] leading-relaxed text-ash-200 sm:text-lg">Already have customers who need more leads, better follow-up or less manual work? Add custom automation to what you offer. PlayMakr handles the technology, implementation and support for approved projects.</p><CtaLink href={applyHref} location="partner_hero" className="mt-8">Apply to partner <ArrowRight size={16} aria-hidden /></CtaLink><p className="mt-4 text-sm text-ash-400">No joining fee. Start with a free, scoped client demonstration.</p></div>
            <div className="rounded-xl border border-bone/15 bg-ash-900 p-6 sm:p-9"><p className="label text-ash-300">The partnership</p><div className="mt-6 space-y-3">{[{ icon: Users, title: "Your customer relationships", desc: "Introduce or sell qualified opportunities." }, { icon: Code2, title: "Our technical expertise", desc: "Discovery, integration and custom implementation." }, { icon: Workflow, title: "Recurring service", desc: "Ongoing support based on the agreed scope." }, { icon: ShieldCheck, title: "Written terms", desc: "Eligible commissions, roles and support defined clearly." }].map(s => <div key={s.title} className="flex gap-4 rounded-lg border border-bone/10 bg-ink p-4"><s.icon size={23} className="mt-1 shrink-0 text-ash-300" aria-hidden /><div><p className="font-semibold text-bone">{s.title}</p><p className="mt-1 text-sm leading-relaxed text-ash-400">{s.desc}</p></div></div>)}</div></div>
          </div>
        </section>
        <section className="bg-bone text-ink">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28"><p className="label text-ash-600">01 / Who it&apos;s for</p><h2 className="font-display mt-5 text-balance text-[2.45rem] leading-[0.95] sm:text-[3.8rem]">Choose your partnership path.</h2><p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ash-600">We&apos;re looking for U.S. partners with established business relationships: marketing agencies, web studios, CRM consultants, sales representatives, growth advisors and sports consultants.</p>
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink/15 bg-ink/15 lg:grid-cols-3">{tracks.map(t => <article key={t.title} className="bg-bone p-7 sm:p-9"><t.icon size={30} aria-hidden /><h3 className="mt-6 text-xl font-bold">{t.title}</h3><p className="mt-3 text-[15px] leading-relaxed text-ash-600">{t.summary}</p><p className="mt-6 border-t border-ink/15 pt-4 text-sm font-medium">{t.note}</p></article>)}</div>
          <p className="mt-6 text-sm leading-relaxed text-ash-600">Recurring commissions apply only to eligible subscription revenue actually collected, under the final written partner agreement. Rates, qualification, responsibilities and payment terms are agreed individually; earnings are not guaranteed.</p></div>
        </section>
        <section className="bg-ink">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="label text-ash-400">02 / Try it with one client</p><h2 className="font-display mt-5 text-[2.45rem] leading-[0.95] sm:text-[3.4rem]">Start small. Build trust.</h2><p className="mt-5 text-[17px] leading-relaxed text-ash-300">Choose an existing customer where a targeted AI demonstration can address an actual bottleneck: missed calls, follow-up, appointments or repetitive office work.</p></div><ol className="divide-y divide-bone/15 border-y border-bone/15">{process.map(([title, desc], i) => <li className="flex gap-6 py-6" key={title}><span className="font-mono text-lg text-ash-400">0{i+1}</span><div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-ash-300">{desc}</p></div></li>)}</ol></div>
        </section>
        <section className="border-y border-bone/10 bg-ash-900">
          <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8"><p className="label text-ash-400">03 / Let&apos;s talk</p><h2 className="font-display mx-auto mt-5 max-w-3xl text-balance text-[2.45rem] leading-[0.95] sm:text-[3.8rem]">Bring one meaningful customer opportunity.</h2><p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-ash-300">Tell us which businesses you serve, what you&apos;re selling today and where they need help. We&apos;ll review your application and discuss the best next step.</p><div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"><CtaLink href={applyHref} location="partner_final">Apply to partner <ArrowRight size={16} aria-hidden /></CtaLink><a className="text-sm text-ash-200 underline underline-offset-4" href={`mailto:${brand.contactEmail}?subject=PlayMakr%20partner%20inquiry`}>Email the team</a></div><p className="mt-5 text-xs text-ash-400">Please do not include customer-identifying or confidential information in your application.</p></div>
        </section>
        <section className="bg-bone text-ink"><div className="mx-auto max-w-7xl px-5 py-10 sm:px-8"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="flex items-center gap-2 text-sm text-ash-600"><CheckCircle2 size={17} aria-hidden /> Free demo scope agreed in advance. No joining fee or earnings promise.</p><Link className="text-sm font-medium underline underline-offset-4" href="/">See business automation systems</Link></div></div></section>
      </main>
      <Footer />
    </>
  );
}
