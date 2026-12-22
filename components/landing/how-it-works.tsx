import { FileSearch, Hammer, CalendarCheck } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  { icon: FileSearch, name: "Get your free report", body: "Apply in about 3 minutes. We find where your current tools leak money and hours." },
  { icon: Hammer, name: "We build it custom", body: "We build the fix around how you run, connected to the software you already use." },
  { icon: CalendarCheck, name: "Use it free for a month", body: "Your first month is free. After that it is month to month, no contract." },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="light" labelledBy="how-title">
      <SectionHeading id="how-title" tone="light" eyebrow="How it works" title="Three Steps. No Risk." align="center" />
      <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
        <div aria-hidden className="absolute left-[16.6%] right-[16.6%] top-7 hidden h-px bg-gradient-to-r from-electric-500/0 via-electric-500/40 to-electric-500/0 md:block" />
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
  );
}
