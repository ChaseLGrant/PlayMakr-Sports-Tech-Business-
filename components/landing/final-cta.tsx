import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/ui/tracked-link";
import { photos } from "@/lib/photos";

export function FinalCta() {
  const photo = photos.facility;
  return (
    <section aria-labelledby="final-title" className="relative overflow-hidden bg-ink py-28 sm:py-40">
      <Image
        src={photo.src}
        alt=""
        fill
        sizes="100vw"
        placeholder="blur"
        className="object-cover opacity-45"
        style={{ objectPosition: photo.position }}
      />
      <div aria-hidden className="absolute inset-0 bg-ink/45" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-4xl">
          <h2 id="final-title" className="font-display text-balance text-[2.6rem] leading-[0.92] text-bone sm:text-[4.2rem] lg:text-[5.2rem]">
            Every Month You Wait Costs You. The Founding 100 Won&apos;t Stay Open.
          </h2>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ash-200">
            Get your free report, we build your custom system, and you use it free for the first month. No contract.
            Founding terms are capped at 100 organizations.
          </p>
          <div className="mt-11 flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/apply?offer=free-month" location="final_cta" size="lg">
              Claim My Free Report <ArrowRight size={16} aria-hidden />
            </CtaLink>
            <CtaLink href="/sports#calculator" location="final_cta_secondary" variant="secondary" size="lg" className="bg-ink/40">
              See What Waiting Costs You
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
