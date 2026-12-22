import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { coreAudiences } from "@/lib/audiences";
import { audiencePhoto, photos } from "@/lib/photos";

const secondary = [
  { href: "/for/leagues", title: "Leagues & associations" },
  { href: "/for/camps", title: "Camps" },
  { href: "/for/clinics", title: "Clinics & private training" },
  { href: "/for/tournaments", title: "Tournaments & showcases" },
  { href: "/apply", title: "Any sports business" },
];

/** "Choose your business": the homepage picker. Keeps the old #who-we-serve, #solutions and #features anchors working. */
export function WhoWeServe() {
  return (
    <Section id="choose" tone="light" labelledBy="choose-title">
      <span id="who-we-serve" className="absolute -top-16" aria-hidden />
      <span id="solutions" className="absolute -top-16" aria-hidden />
      <span id="features" className="absolute -top-16" aria-hidden />
      <SectionHeading
        id="choose-title"
        tone="light"
        n="01"
        eyebrow="Choose your business"
        title="Built Only for Sports. Pick Yours."
        lede="Every system is custom built around how you run and connected to the tools you already use. Here is a taste of what we build for each."
      />
      <ul className="mt-14 grid gap-x-8 gap-y-16 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-7">
        {coreAudiences.map((a, i) => {
          const photo = audiencePhoto[a.slug] ?? photos.facility;
          return (
            <li key={a.slug}>
              <Link href={`/for/${a.slug}`} className="group flex h-full flex-col">
                <div className="relative aspect-[4/5] overflow-hidden bg-ash-800">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"
                    placeholder="blur"
                    className="photo-zoom object-cover"
                    style={{ objectPosition: photo.position }}
                  />
                  <span className="label absolute left-0 top-0 bg-bone px-2.5 py-2 text-ink tabular-nums">0{i + 1}</span>
                </div>
                <h3 className="font-display mt-6 text-[1.65rem] leading-[0.95] text-ink lg:min-h-[1.9em]">{a.nav}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ash-600 lg:min-h-[4.9em]">{a.tagline}</p>
                <p className="label mt-7 text-ash-600">What we build</p>
                <ul className="mt-3 flex-1 border-t border-ink/15">
                  {(a.highlights ?? []).map((h) => (
                    <li key={h} className="border-b border-ink/15 py-2.5 text-[14px] leading-snug text-ink">
                      {h}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink">
                  <span className="link-draw">See everything we build</span>
                  <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-16 flex flex-col gap-4 border-t border-ink pt-6 sm:mt-20 lg:flex-row lg:items-baseline lg:gap-10">
        <p className="label shrink-0 text-ash-600">Also serving</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-3">
          {secondary.map((a) => (
            <li key={a.title}>
              <Link href={a.href} className="group inline-flex items-center gap-1 text-[15px] font-medium text-ink">
                <span className="link-draw">{a.title}</span>
                <ArrowUpRight size={14} aria-hidden className="text-ash-500 transition-colors group-hover:text-ink" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
