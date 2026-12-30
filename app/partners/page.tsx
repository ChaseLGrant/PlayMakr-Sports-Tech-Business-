import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Handshake, Network, Trophy, Workflow } from "lucide-react";
import { EnterpriseHeader } from "@/components/site/enterprise-header";
import { Footer } from "@/components/site/footer";
import { brand, siteUrl } from "@/lib/brand";
import { buttonClass } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sports Business Partnerships",
  description: "Partner with PlayMakr to help sports facilities, clubs, camps and athletic programs automate operations and grow. Referral and co-selling opportunities for trusted sports industry businesses.",
  alternates: { canonical: `${siteUrl}/partners` },
};
const partners = [
  { icon: Handshake, name: "Sports consultants & agencies", detail: "Already advise or market sports organizations? Add a scoped operations workflow alongside the services you provide." },
  { icon: Trophy, name: "Leagues, clubs & facility networks", detail: "Know operators facing the same scheduling, registration or payment problems? Introduce an organization for a practical demonstration." },
  { icon: Network, name: "Sports software & vendor partners", detail: "Complement your existing tools with approved integrations or workflows matched to a customer&apos;s needs." },
];
const steps = [
  ["Tell us who you serve", "Share your focus, what organizations you work with and which problems you are seeing."],
  ["Find one useful opportunity", "Identify a specific sports business workflow and obtain permission before sharing customer details."],
  ["Show a scoped demonstration", "PlayMakr maps or builds a limited demo of the proposed solution, so you can evaluate fit."],
  ["Agree on the relationship", "Define delivery responsibilities and commercial terms in writing before introducing or selling additional business."],
];
const mailto=`mailto:${brand.contactEmail}?subject=${encodeURIComponent("PlayMakr sports partnership inquiry")}&body=${encodeURIComponent("Hi PlayMakr,\n\nCompany / organization:\nSports businesses we serve:\nWhat we offer today:\nA workflow opportunity:\n\nI'd like to discuss working together.")}`;
export default function Partners() {
  return <><EnterpriseHeader /><main id="main">
    <section className="border-b border-[#dce2de] bg-[#faf9f6] text-[#192422] py-20 sm:py-28"><div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.85fr] lg:items-center"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#55736a]">PlayMakr / sports partner network</p><h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.06em] text-[#192422] sm:text-7xl">Your relationships.<br/><span className="text-[#55736a]">Our custom systems.</span></h1><p className="mt-6 max-w-xl text-lg leading-relaxed text-[#66756f]">Bring practical automation to the sports businesses that already trust you. We handle the scoped technology and implementation, so your team does not have to hire developers.</p><a href={mailto} className={buttonClass("primary","lg","mt-8 rounded-lg border-[#192422] bg-[#192422] text-white hover:bg-[#35615b] hover:text-white")}>Start a conversation <ArrowRight size={16} aria-hidden /></a><p className="mt-4 text-sm text-[#66756f]">Free scoped demonstration. Commercial terms agreed in writing, no earnings guarantees.</p></div>
      <div className="rounded-xl border border-[#dce2de] bg-white p-6 sm:p-9"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66756f]">How the relationship works</p><div className="mt-7 grid gap-3">
        {[[Handshake,"Your customer relationships","Trusted introductions and a clear operational problem."],[Workflow,"Our technical work","Design, implementation and agreed support."],[CheckCircle2,"A stronger sports organization","A custom workflow with a measurable operating objective."]].map(([Icon,title,detail])=>{const I=Icon as typeof Handshake;return <div key={String(title)} className="flex items-start gap-4 rounded-xl border border-[#dce2de] bg-[#f4f7f3] p-5"><I size={24} className="shrink-0 text-[#55736a]" aria-hidden/><div><h2 className="font-semibold text-[#192422]">{String(title)}</h2><p className="mt-2 text-sm text-[#66756f]">{String(detail)}</p></div></div>})}
      </div></div></div></section>
    <section className="bg-[#f4f7f3] py-20 text-ink sm:py-24"><div className="mx-auto max-w-7xl px-5 sm:px-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-ash-600">Who we partner with</p><h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">The sports ecosystem already exists.</h2><div className="mt-10 grid gap-4 md:grid-cols-3">{partners.map(p=><article key={p.name} className="rounded-xl border border-ink/15 bg-white/50 p-7"><p.icon size={29} aria-hidden /><h3 className="mt-7 text-xl font-bold">{p.name}</h3><p className="mt-3 text-sm leading-relaxed text-ash-600">{p.detail.replace("&apos;","'")}</p></article>)}</div></div></section>
    <section className="bg-white text-[#192422] py-20 sm:py-24"><div className="mx-auto max-w-7xl px-5 sm:px-8"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#55736a]">Start with one organization</p><h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#192422] sm:text-5xl">A practical four-step process.</h2><ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{steps.map(([title,detail],i)=><li key={title} className="rounded-xl border border-[#dce2de] p-6"><p className="text-4xl font-semibold tracking-tight text-[#55736a]">0{i+1}</p><h3 className="mt-6 text-lg font-bold text-[#192422]">{title}</h3><p className="mt-3 text-sm leading-relaxed text-[#66756f]">{detail}</p></li>)}</ol><p className="mt-6 text-sm text-[#66756f]">We can explore referral and co-selling arrangements. Eligibility, commissions and payment conditions depend on the final written agreement.</p></div></section>
    <section className="border-y border-ink/15 bg-[#e3ebe4] py-20 text-ink"><div className="mx-auto max-w-5xl px-5 text-center sm:px-8"><h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Know a sports business we should help?</h2><p className="mx-auto mt-5 max-w-lg leading-relaxed">Tell us who you serve and the operational problems they see. We&apos;ll discuss the right first opportunity before any commitment.</p><a href={mailto} className={buttonClass("ink","lg","mt-8 rounded-lg")}>Contact PlayMakr <ArrowRight size={16} aria-hidden /></a><p className="mt-5 text-sm"><Link href="/" className="underline underline-offset-4">See the sports solutions</Link></p></div></section>
  </main><Footer /></>;
}
