import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  { name: "Get your free report", body: "Apply in about 3 minutes. We find where your current tools leak money and hours." },
  { name: "We build it custom", body: "We build the fix around how you run, connected to the software you already use." },
  { name: "Use it free for a month", body: "Your first month is free. After that it is month to month, no contract." },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="light" labelledBy="how-title">
      <SectionHeading id="how-title" tone="light" n="04" eyebrow="How it works" title="Three Steps. No Risk." />
      <ol className="mt-14 grid border-t border-ink sm:mt-20 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal
            as="li"
            key={s.name}
            className={`border-b border-ink/15 py-9 md:border-b-0 md:py-10 ${i > 0 ? "md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
          >
            <span className="font-display block text-[5.5rem] leading-[0.8] text-ink tabular-nums sm:text-[7rem]">0{i + 1}</span>
            <h3 className="font-display mt-8 text-[1.6rem] leading-none text-ink">{s.name}</h3>
            <p className="mt-3 max-w-sm text-[15.5px] leading-relaxed text-ash-600">{s.body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
