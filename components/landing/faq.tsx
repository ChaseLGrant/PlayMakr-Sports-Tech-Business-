import { Plus } from "lucide-react";
import { Eyebrow, Section } from "@/components/ui/section";

export const faqs = [
  {
    q: "Do we need to replace our existing software?",
    a: "Usually not. We start by finding where your current platforms can be connected, automated or extended. When replacing a tool would clearly save money or remove real friction, we'll show you the reasoning and let you decide.",
  },
  {
    q: "What types of sports organizations do you work with?",
    a: "Only sports. We focus on four core groups: facilities and multi-sport complexes, club and travel teams, college athletic departments, and high school athletic programs. We also work with leagues and associations, camps, clinics and private training companies, tournament and showcase operators, and other sports businesses that serve athletes and families. If it is sports and it has revenue to grow, it is a fit.",
  },
  {
    q: "What does it cost?",
    a: "Your first month is free. We build your custom system, you use it for 30 days, and only then decide. After that it's a simple monthly rate, agreed in writing before we build, with no contract. Cancel anytime.",
  },
  {
    q: "How long does implementation take?",
    a: "Timelines depend on the scope, the number of systems involved and how quickly we can get access and feedback. Smaller automations can move quickly; larger platforms are delivered in phases. Every proposal includes an estimated timeline.",
  },
  {
    q: "Can you integrate with our current systems?",
    a: "Often, yes. Most modern registration, payment, scheduling, CRM and communication platforms offer APIs or export options we can work with. Some vendors restrict access, so we confirm what's possible for your specific platforms during the audit, before any commitment.",
  },
  {
    q: "Who owns the software?",
    a: "Ownership of custom code, data and intellectual property is defined in the written agreement for each project. We'll explain the ownership and licensing terms clearly in your proposal so there are no surprises.",
  },
  {
    q: "How do you handle customer data and security?",
    a: "We request only the access we need, use secure credential handling, and follow the least-privilege principle. Data handling, confidentiality and any compliance requirements are documented in the agreement. If you serve minors, we take extra care with athlete and family information.",
  },
  {
    q: "What happens after implementation?",
    a: "We measure results against the goals set at the start, then tune workflows as your team uses the system. Contracted founding partner projects include 30 days of complimentary post-launch optimization. Ongoing support and improvement plans are available and defined in writing.",
  },
  {
    q: "What's the catch?",
    a: "There isn't one. We'd rather prove it works than sell you on a promise. If it doesn't make your life easier in 30 days, you walk away and owe nothing.",
  },
];

export function Faq() {
  return (
    <Section id="faq" tone="light" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Eyebrow tone="light" n="06">FAQ</Eyebrow>
          <h2 id="faq-title" className="font-display text-balance text-[2.35rem] leading-[0.95] text-ink sm:text-[3.4rem]">
            Questions executives ask us.
          </h2>
          <p className="mt-6 max-w-md text-pretty text-[17px] leading-relaxed text-ash-600">
            Pricing, ownership, timelines and integrations are always defined in a written agreement. These are the general answers.
          </p>
        </div>
        <div className="border-t border-ink lg:col-span-7">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b border-ink/15">
              <summary className="flex cursor-pointer items-baseline gap-5 py-6 text-left text-[17px] font-semibold leading-snug text-ink">
                <span className="label w-6 shrink-0 tabular-nums text-ash-500">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">{f.q}</span>
                <Plus size={18} className="shrink-0 self-center text-ink transition-transform duration-300 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="-mt-1 pb-7 pl-11 pr-10 text-[15.5px] leading-relaxed text-ash-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
