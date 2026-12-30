import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { PageTracker } from "@/components/site/page-tracker";
import { CtaLink } from "@/components/ui/tracked-link";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/section";
import { RevenueCalculator } from "@/components/landing/calculator";
import { CtaBand } from "@/components/landing/cta-band";
import { StickyMobileCta } from "@/components/site/sticky-cta";
import { audiences, coreAudiences, getAudience } from "@/lib/audiences";
import { audiencePhoto, photos } from "@/lib/photos";
import { brand, siteUrl } from "@/lib/brand";

export const dynamicParams = false;

export function generateStaticParams() {
  return audiences.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getAudience((await params).slug);
  if (!a) return {};
  return {
    title: a.builds ? `${a.nav}: Transform and Scale Your Business` : `${a.offerName} · ${a.nav}`,
    description: a.metaDescription,
    alternates: { canonical: `/for/${a.slug}` },
    keywords: [a.nav.toLowerCase(), `${a.nav.toLowerCase()} software`, `${a.nav.toLowerCase()} revenue`, `${a.nav.toLowerCase()} automation`, "sports business technology"],
    openGraph: { title: `${a.hook} ${a.hookAccent}`, description: a.offerLine, url: `/for/${a.slug}`, type: "website" },
    twitter: { card: "summary_large_image", title: `${a.hook} ${a.hookAccent}`, description: a.offerLine },
  };
}

export default async function AudiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getAudience((await params).slug);
  if (!a) notFound();
  const applyHref = `/apply?type=${a.orgType}&offer=${a.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${a.offerName} for ${a.nav}`,
        description: a.offerLine,
        url: `${siteUrl}/for/${a.slug}`,
        provider: { "@type": "Organization", name: brand.name, url: siteUrl },
        audience: { "@type": "BusinessAudience", name: a.nav },
        areaServed: "US",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", url: `${siteUrl}${applyHref}` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: brand.name, item: siteUrl },
          { "@type": "ListItem", position: 2, name: a.nav, item: `${siteUrl}/for/${a.slug}` },
        ],
      },
    ],
  };

  const photo = audiencePhoto[a.slug] ?? photos.facility;
  const promises = ["100% free, no obligation", "Takes 3 minutes to apply", "Founding 100: capped at 100 organizations"];

  return (
    <>
      <Header />
      <PageTracker />
      <main id="main">
        {/* Hero */}
        <section className="relative overflow-hidden bg-ink pt-16 sm:pt-[4.5rem]">
          <div className="absolute inset-y-0 right-0 hidden w-[41%] lg:block">
            <Image src={photo.src} alt={photo.alt} fill priority sizes="41vw" placeholder="blur" className="animate-fade-in object-cover" style={{ objectPosition: photo.position }} />
            <div aria-hidden className="absolute inset-y-0 left-0 w-px bg-bone/15" />
          </div>
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex min-h-[min(calc(100svh-4.5rem),56rem)] flex-col justify-center py-14 sm:py-20 lg:w-[57%] lg:pr-10">
              <div className="animate-fade-up">
                <Eyebrow rule={false}>{a.eyebrow}</Eyebrow>
              </div>
              <h1 className="font-display animate-fade-up text-balance text-[2.75rem] leading-[0.9] text-bone [animation-delay:80ms] sm:text-[4.2rem] lg:text-[3.8rem] xl:text-[4.4rem]">
                {a.hook} <span className="text-ash-400">{a.hookAccent}</span>
              </h1>
              <div className="animate-fade-up mt-9 grid gap-9 [animation-delay:160ms] sm:mt-11">
                <p className="max-w-xl text-pretty text-[17px] leading-relaxed text-ash-300 sm:text-lg">{a.sub}</p>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
                  <CtaLink href={applyHref} location={`lp_${a.slug}_hero`} size="lg">
                    Claim My Free Report <ArrowRight size={16} aria-hidden />
                  </CtaLink>
                  {a.builds && (
                    <a href="#what-we-build" className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-bone">
                      <span className="link-draw">See what we build</span> <ArrowDown size={14} aria-hidden />
                    </a>
                  )}
                </div>
                <ul className="max-w-xl border-t border-bone/15">
                  {promises.map((p) => (
                    <li key={p} className="label flex items-center gap-3 border-b border-bone/15 py-3.5 text-[10.5px] text-ash-300">
                      <span aria-hidden className="h-[6px] w-[6px] shrink-0 -skew-x-[17deg] bg-bone" /> {p}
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

        {/* The offer */}
        <Section tone="light" labelledBy="offer-title">
          <Eyebrow tone="light" n="01">The offer</Eyebrow>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <h2 id="offer-title" className="font-display text-balance text-[2.35rem] leading-[0.95] text-ink sm:text-[3.4rem]">{a.offerName}</h2>
              <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ash-600">{a.offerLine}</p>
              <CtaLink href={applyHref} location={`lp_${a.slug}_offer_card`} variant="ink" size="lg" className="mt-9 w-full sm:w-auto">
                Claim My Free Report <ArrowRight size={16} aria-hidden />
              </CtaLink>
              <p className="mt-3 text-xs text-ash-600">{brand.programName} enrollment is capped at 100 organizations.</p>
            </div>
            <div className="lg:col-span-6">
              <ol className="border-t border-ink">
                {a.stack.map((s, i) => (
                  <li key={s} className="flex gap-5 border-b border-ink/15 py-4 text-[15.5px] leading-snug text-ink">
                    <span className="label pt-1 tabular-nums text-ash-500">0{i + 1}</span> {s}
                  </li>
                ))}
              </ol>
              <div className="mt-8 bg-ink p-6 text-[15px] leading-relaxed text-ash-200 sm:p-7">
                <p className="label text-bone">Founding bonus</p>
                <p className="mt-3">{a.bonus}</p>
              </div>
            </div>
          </div>
        </Section>

        {/* What we build */}
        {a.builds && (
          <Section id="what-we-build" tone="dark" labelledBy="build-title">
            <SectionHeading
              id="build-title"
              n="02"
              eyebrow={`What we build for ${a.nav.toLowerCase()}`}
              title="What We Build for You."
              lede="Custom systems that plug the leaks in the tools you already use. Pick one fix or all of them."
            />
            <ol className="mt-14 grid border-t border-bone/40 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
              {a.builds.map((b, i) => (
                <li
                  key={b.title}
                  className={`flex flex-col border-b border-bone/15 py-8 sm:px-7 lg:py-10 ${i % 2 === 1 ? "sm:border-l" : "sm:pl-0"} ${i % 3 === 0 ? "lg:border-l-0 lg:pl-0" : "lg:border-l lg:pl-7"}`}
                >
                  <span className="label tabular-nums text-ash-400">0{i + 1}</span>
                  <h3 className="font-display mt-5 text-[1.45rem] leading-[0.98] text-bone">{b.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ash-300">{b.body}</p>
                </li>
              ))}
            </ol>
          </Section>
        )}

        <CtaBand href={applyHref} location={`lp_${a.slug}_band_build`} line="Want these built around how you run? Start with a free report." />

        {/* Leaks */}
        <Section tone="light" labelledBy="leaks-title">
          <SectionHeading
            id="leaks-title"
            tone="light"
            n={a.builds ? "03" : "02"}
            eyebrow="Where the money goes"
            title="Three Leaks That Quietly Cost You."
            lede="None of these show up on a P&L, which is exactly why they keep costing you."
          />
          <ol className="mt-14 grid border-t border-ink sm:mt-20 md:grid-cols-3">
            {a.leaks.map((l, i) => (
              <li key={l.title} className={`border-b border-ink/15 py-9 md:border-b-0 ${i > 0 ? "md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}>
                <span className="font-display block text-[4.5rem] leading-[0.8] text-ink">0{i + 1}</span>
                <h3 className="font-display mt-7 text-[1.5rem] leading-none text-ink">{l.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-ash-600">{l.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* Founding 100 */}
        <section className="border-b border-bone/15 bg-ink py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Eyebrow n={a.builds ? "04" : "03"}>{brand.programName} · capped at {brand.foundingCap} organizations</Eyebrow>
            <h2 className="font-display max-w-4xl text-balance text-[2.35rem] leading-[0.95] text-bone sm:text-[3.4rem]">
              Founding Terms Go to the First {brand.foundingCap}. <span className="text-ash-400">Then They Close.</span>
            </h2>
            <ul className="mt-12 grid border-t border-bone/40 sm:grid-cols-3">
              {[
                { t: "First month free", d: "Use your custom system fully for 30 days before paying anything." },
                { t: "A custom build", d: "Built around how you run, connected to the tools you already use." },
                { t: "No contract", d: "Month to month after the first month. Cancel anytime." },
              ].map((b, i) => (
                <li key={b.t} className={`border-b border-bone/15 py-7 sm:border-b-0 ${i > 0 ? "sm:border-l sm:pl-7" : ""} ${i < 2 ? "sm:pr-7" : ""}`}>
                  <p className="font-display text-[1.5rem] leading-none text-bone">{b.t}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ash-300">{b.d}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <CtaLink href={applyHref} location={`lp_${a.slug}_founding`} size="lg">
                Claim My Founding Spot <ArrowRight size={16} aria-hidden />
              </CtaLink>
            </div>
          </div>
        </section>

        <RevenueCalculator n={a.builds ? "05" : "04"} />

        <CtaBand href={applyHref} location={`lp_${a.slug}_band_calc`} />

        {/* Switch business type */}
        <section className="bg-bone py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="label text-ash-600">Different kind of business?</p>
            <ul className="mt-6 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
              {coreAudiences.filter((x) => x.slug !== a.slug).map((x) => (
                <li key={x.slug} className="border-b border-ink/15">
                  <Link href={`/for/${x.slug}`} className="group flex items-center justify-between gap-3 py-4 pr-4 text-[16px] font-semibold text-ink">
                    <span className="link-draw">{x.nav}</span> <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
              <li className="border-b border-ink/15">
                <Link href="/sports#choose" className="group flex items-center justify-between gap-3 py-4 pr-4 text-[16px] text-ash-600 hover:text-ink">
                  <span className="link-draw">All business types</span> <ArrowUpRight size={15} aria-hidden />
                </Link>
              </li>
            </ul>
          </div>
        </section>

        {/* Close */}
        <section className="relative overflow-hidden bg-ink py-28 sm:py-36">
          <Image src={photo.src} alt="" fill sizes="100vw" placeholder="blur" className="object-cover opacity-30" style={{ objectPosition: photo.position }} />
          <div aria-hidden className="absolute inset-0 bg-ink/50" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="font-display max-w-4xl text-balance text-[2.5rem] leading-[0.92] text-bone sm:text-[4rem] lg:text-[4.8rem]">
              Every Month You Wait Costs You. Find Out How Much, Free.
            </h2>
            <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ash-200">
              Apply in three minutes. If we can&apos;t find real money for you, we&apos;ll tell you straight, and the report is still yours to keep.
            </p>
            <div className="mt-11">
              <CtaLink href={applyHref} location={`lp_${a.slug}_final`} size="lg">
                Claim My Free Report <ArrowRight size={16} aria-hidden />
              </CtaLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyMobileCta href={applyHref} location={`lp_${a.slug}_mobile_bar`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
