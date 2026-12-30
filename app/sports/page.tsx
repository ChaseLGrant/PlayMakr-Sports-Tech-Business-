import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { PageTracker } from "@/components/site/page-tracker";
import { Hero } from "@/components/landing/hero";
import { WhoWeServe } from "@/components/landing/who-we-serve";
import { CtaBand } from "@/components/landing/cta-band";
import { StickyMobileCta } from "@/components/site/sticky-cta";
import { RevenueCalculator } from "@/components/landing/calculator";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Founding100 } from "@/components/landing/founding-100";
import { Examples } from "@/components/landing/examples";
import { Faq, faqs } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { audiences } from "@/lib/audiences";
import { brand, siteUrl } from "@/lib/brand";
import { getDb } from "@/lib/db";
import { foundingCount } from "@/lib/server/leads";

export const metadata: Metadata = {
  title: "AI automation for sports businesses",
  description: "Custom automation, bookings, registration and revenue systems for sports organizations. Apply for a free sports business audit.",
  alternates: { canonical: "/sports" },
  openGraph: { title: "Transform and Scale Your Sports Business", description: "Custom systems for sports facilities, teams and athletics.", url: "/sports" },
};

type Variant = "A" | "B";

async function resolveVariant(searchParams: Promise<Record<string, string | string[] | undefined>>): Promise<Variant> {
  const q = (await searchParams).variant;
  if (q === "A" || q === "B") return q; // preview override: /?variant=B
  if (process.env.HERO_SPLIT_TEST === "true") {
    const c = (await cookies()).get("pm_hero")?.value;
    if (c === "A" || c === "B") return c;
  }
  return process.env.HERO_VARIANT === "B" ? "B" : "A";
}

/** Live enrollment is shown only when explicitly enabled and the database answers. */
async function enrolledCount(): Promise<number | null> {
  if (process.env.SHOW_FOUNDING_AVAILABILITY !== "true") return null;
  try {
    return await foundingCount(await getDb());
  } catch (err) {
    console.error("[founding] could not load enrollment count", err);
    return null;
  }
}

export default async function SportsHome({ searchParams }: PageProps<"/sports">) {
  const [variant, enrolled] = await Promise.all([resolveVariant(searchParams), enrolledCount()]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#org`,
        name: brand.name,
        url: siteUrl,
        logo: `${siteUrl}/brand/icon.png`,
        image: `${siteUrl}/brand/lockup-dark.png`,
        description: "PlayMakr builds custom systems for business operations and revenue growth.",
        email: brand.contactEmail,
        areaServed: "US",
        knowsAbout: ["sports business technology", "registration automation", "sports marketing automation", "sports facility utilization"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: brand.name,
        publisher: { "@id": `${siteUrl}/#org` },
      },
      {
        "@type": "ProfessionalService",
        name: `${brand.name} Custom Sports Systems`,
        url: `${siteUrl}/sports`,
        provider: { "@id": `${siteUrl}/#org` },
        areaServed: "US",
        serviceType: "Custom technology, automation and integrations for sports businesses",
        audience: audiences.map((a) => ({ "@type": "BusinessAudience", name: a.nav })),
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", name: "First month free", url: `${siteUrl}/apply` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <Header />
      <PageTracker variant={variant} />
      <main id="main">
        <Hero variant={variant} />
        <WhoWeServe />
        <CtaBand location="band_after_choose" line="Not sure where your leaks are? We will find them for you, free." />
        <Founding100 enrolled={enrolled} />
        <RevenueCalculator />
        <CtaBand location="band_after_calculator" />
        <HowItWorks />
        <CtaBand location="band_after_how" tone="light" line="Three minutes to apply. Your free report shows exactly what to fix first." />
        <Examples />
        <CtaBand location="band_after_examples" line="Want a system like these built around how you run?" />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyMobileCta location="home_mobile_bar" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
