import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/ui/tracked-link";
import { brand } from "@/lib/brand";
import { photos } from "@/lib/photos";

const headline = (
  <>
    Transform and Scale <span className="text-ash-400">Your Sports Business.</span>
  </>
);

export const heroVariants = {
  A: {
    headline,
    sub: "Custom systems that plug the leaks in the tools you already use, not another platform to replace them. Built for facilities, club and travel teams, college athletics and high school athletics.",
  },
  B: {
    headline,
    sub: "Bookings, registration, payments, scheduling and parent communication, fixed inside the software you already pay for. Custom built for how you run, and your first month is free.",
  },
} as const;

const promises = ["Free report", "Custom build", "First month free", "No contract"];

export function Hero({ variant }: { variant: "A" | "B" }) {
  const v = heroVariants[variant];
  const photo = photos.fridayNight;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-ink pt-16 sm:pt-[4.5rem]">
      {/* Photo: right half on desktop, full-bleed band under the copy on mobile */}
      <div className="absolute inset-y-0 right-0 hidden w-[41%] lg:block">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          sizes="41vw"
          placeholder="blur"
          className="animate-fade-in object-cover"
          style={{ objectPosition: photo.position }}
        />
        <div aria-hidden className="absolute inset-y-0 left-0 w-px bg-bone/15" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex min-h-[min(calc(100svh-4.5rem),60rem)] flex-col justify-center py-14 sm:py-20 lg:w-[57%] lg:pr-10">
          <a
            href="#founding-100"
            className="animate-fade-up group inline-flex w-fit max-w-full items-center gap-2.5 border border-bone/25 py-1 pl-1 pr-3 text-[12px] text-ash-200 transition-colors hover:border-bone sm:gap-3 sm:pr-3.5 sm:text-[13px]"
          >
            <span className="label whitespace-nowrap bg-bone px-2 py-1.5 text-[10px] text-ink">{brand.programName}</span>
            <span className="whitespace-nowrap">Capped at {brand.foundingCap} organizations</span>
            <ArrowRight size={14} className="hidden transition-transform group-hover:translate-x-0.5 sm:block" aria-hidden />
          </a>

          <h1
            id="hero-title"
            className="font-display animate-fade-up mt-8 text-[3.05rem] leading-[0.9] text-bone [animation-delay:80ms] sm:text-[4.6rem] lg:text-[4.5rem] xl:text-[5.35rem]"
          >
            {v.headline}
          </h1>

          <div className="animate-fade-up mt-8 grid gap-8 [animation-delay:160ms] sm:mt-10">
            <p className="max-w-xl text-pretty text-[17px] leading-relaxed text-ash-300 sm:text-lg">{v.sub}</p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <CtaLink href="/apply?offer=free-month" location={`hero_${variant}_primary`} size="lg">
                Claim My Free Report <ArrowRight size={16} aria-hidden />
              </CtaLink>
              <CtaLink href="/sports#choose" location={`hero_${variant}_secondary`} variant="secondary" size="lg">
                Choose Your Business <ArrowDown size={15} aria-hidden />
              </CtaLink>
            </div>

            <ul className="grid max-w-2xl grid-cols-2 border-t border-bone/15 sm:grid-cols-4">
              {promises.map((p, i) => (
                <li
                  key={p}
                  className={`label whitespace-nowrap border-bone/15 py-4 text-[10px] text-ash-300 ${i % 2 ? "pl-4 sm:pl-4" : ""} ${i > 0 ? "sm:border-l sm:pl-4" : ""} ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""}`}
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative aspect-[4/3] w-full border-t border-bone/15 lg:hidden">
        <Image src={photo.src} alt="" fill sizes="100vw" placeholder="blur" className="object-cover" style={{ objectPosition: photo.position }} />
      </div>
    </section>
  );
}
