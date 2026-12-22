import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { photos } from "@/lib/photos";

/**
 * "What we build": the six kinds of systems, set as a numbered typographic index.
 * Replaces the old sample-data interface mockups.
 */
const builds = [
  { label: "Revenue Dashboard", blurb: "One view of revenue by program, location and season, updated automatically from your registration and payment systems." },
  { label: "Lead Management", blurb: "Every inquiry captured, routed and followed up automatically, with nothing left sitting in an inbox." },
  { label: "Facility Optimization", blurb: "See utilization by space and hour, then fill open slots with automated offers to waitlists and past customers." },
  { label: "Registration Management", blurb: "Track every registration from start to payment, recover abandoned checkouts and automate reminders." },
  { label: "Operations Portal", blurb: "A custom internal portal giving staff their schedule, tasks and approvals in one place." },
  { label: "Executive Reporting", blurb: "Board-ready reporting across locations, compared season over season." },
];

export function Examples() {
  const photo = photos.college;
  return (
    <Section id="examples" tone="dark" labelledBy="examples-title">
      <SectionHeading
        id="examples-title"
        n="05"
        eyebrow="What we build"
        title="Enterprise-grade tools, designed for sports operations."
      />

      <div className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-12 lg:gap-12">
        <div className="relative aspect-[4/3] overflow-hidden lg:col-span-5 lg:aspect-auto lg:min-h-[34rem]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 92vw"
            placeholder="blur"
            className="object-cover"
            style={{ objectPosition: photo.position }}
          />
        </div>
        <ol className="border-t border-bone/40 lg:col-span-7">
          {builds.map((b, i) => (
            <Reveal
              as="li"
              key={b.label}
              className="group grid grid-cols-[3rem_1fr] gap-x-4 border-b border-bone/15 py-6 sm:grid-cols-[4.5rem_1fr_1.25fr] sm:gap-x-6 sm:py-7"
            >
              <span className="label pt-1.5 tabular-nums text-ash-400">0{i + 1}</span>
              <h3 className="font-display text-[1.45rem] leading-[0.95] text-bone sm:text-[1.6rem]">{b.label}</h3>
              <p className="col-start-2 mt-2 text-[15px] leading-relaxed text-ash-300 sm:col-start-3 sm:mt-0">{b.blurb}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
