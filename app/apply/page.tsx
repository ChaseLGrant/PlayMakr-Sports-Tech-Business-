import type { Metadata } from "next";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { PageTracker } from "@/components/site/page-tracker";
import { ApplicationForm } from "@/components/apply/application-form";
import { Eyebrow } from "@/components/ui/section";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Apply for a Free Automation Audit",
  description: "Apply for a free business automation audit, sports technology audit or partnership inquiry.",
  alternates: { canonical: "/apply" },
};

const next = [
  { t: "We review your application", d: "A member of our team reads every application personally." },
  { t: "We schedule your audit call", d: "A focused conversation about your systems, workflows and goals." },
  { t: "You receive your roadmap", d: "Prioritized recommendations, with no obligation to proceed." },
];

export default async function ApplyPage({ searchParams }: PageProps<"/apply">) {
  const q = await searchParams;
  const partner = q.offer === "partner" && q.type === "agency_partner";
  const sports = !partner && (q.offer === "free-month" || typeof q.type === "string" && !["home_services", "local_services", "professional_services", "service_business"].includes(q.type));
  const nextSteps = partner ? [
    { t: "We review your partner application", d: "Tell us what you sell, the businesses you serve and how you want to work together." },
    { t: "We discuss fit", d: "If there is a fit, we coordinate a partnership conversation." },
    { t: "We scope one demo", d: "Agree on a relevant demonstration, with the customer's permission, before any commitment." },
  ] : next;
  return (
    <>
      <Header />
      <PageTracker />
      <main id="main" className="relative overflow-hidden bg-ink pb-24 pt-28 sm:pt-36">
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.45fr_1fr]">
          <div>
            <Eyebrow>{partner ? "PlayMakr partner network" : sports ? brand.programName : "Your free automation audit"}</Eyebrow>
            <h1 className="font-display text-balance text-[2.4rem] leading-[0.95] text-bone sm:text-[3.2rem]">
              {partner ? "Apply to partner with PlayMakr" : sports ? "Apply for Your Free Sports Technology & Revenue Audit" : "Get Your Free Business Automation Audit"}
            </h1>
            <p className="mt-5 max-w-xl text-ash-300">
              {partner ? "Four short steps to tell us about your business and partnership goals. Please do not include customer names or confidential information." : "Four short steps. Your answers help us prepare an audit that focuses on what matters most to your organization."}
            </p>
            <div className="mt-8">
              <ApplicationForm key={partner ? "partner" : "audit"} partner={partner} />
            </div>
          </div>

          <aside className="space-y-6 lg:pt-[9.5rem]">
            <div className="border border-bone/15 p-6">
              <h2 className="label text-ash-300">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((n, i) => (
                  <li key={n.t} className="flex gap-4">
                    <span className="label w-6 shrink-0 pt-1 tabular-nums text-ash-400">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-bone">{n.t}</p>
                      <p className="mt-0.5 text-sm text-ash-300">{n.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border border-bone/15 p-6">
              <h2 className="label text-ash-300">{partner ? "Partner conversation" : "Your audit includes"}</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ash-200">
                {(partner ? ["Customer and industry fit", "Sales and referral model", "A scoped demonstration", "Written terms and fulfillment responsibilities"] : [
                  "Software & workflow review",
                  "Redundant subscription check",
                  "Admin efficiency assessment",
                  "Missed revenue opportunities",
                  "Automation opportunities",
                  "Prioritized recommendations",
                ]).map((x) => (
                  <li key={x} className="flex items-center gap-2.5">
                    <span aria-hidden className="h-[6px] w-[6px] shrink-0 -skew-x-[17deg] bg-bone" /> {x}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-bone/15 pt-4 text-xs leading-relaxed text-ash-400">
                {partner ? "There is no upfront joining fee and no obligation. Any commissions, project and support terms are agreed in writing." : "The audit is free. Custom implementation is a separate paid service, scoped and priced in a written proposal."}
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
