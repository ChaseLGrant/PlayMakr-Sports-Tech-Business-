import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { CalendarCta } from "@/components/apply/calendar-cta";
import { Mark } from "@/components/site/logo";
import { buttonClass } from "@/components/ui/button";
import { brand, calendarUrl } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Application Received",
  robots: { index: false, follow: false },
};

export default async function ConfirmedPage({ searchParams }: PageProps<"/apply/confirmed">) {
  const partner = (await searchParams).offer === "partner";
  // The existing audit calendar is not assumed to be a partner calendar.
  const partnerCalendar = process.env.NEXT_PUBLIC_PARTNER_CALENDAR_URL || "";
  const bookingUrl = partner ? partnerCalendar : calendarUrl;
  return (
    <>
      <Header />
      <main id="main" className="relative flex min-h-[80dvh] items-center overflow-hidden bg-ink px-5 pb-20 pt-32">
        <div className="relative mx-auto w-full max-w-2xl text-center">
          <Mark className="mx-auto h-14 w-auto animate-fade-up text-bone" />
          <h1 className="font-display mt-10 text-balance text-[2.3rem] leading-[0.95] text-bone sm:text-[3.2rem]">
            Your application has been received.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-lg text-ash-300">
            {partner ? "Thank you for your interest in partnering with PlayMakr." : "Thank you for requesting a PlayMakr audit."} Our team personally reviews every application.
          </p>

          <div className="mt-12 border border-bone/15 p-6 text-left sm:p-8">
            <h2 className="label text-ash-300">Next steps</h2>
            <ol className="mt-5 space-y-3 text-[15px] text-ash-200">
              <li><span className="label mr-3 text-ash-400">01</span>We review your organization and goals.</li>
              <li>
                <span className="label mr-3 text-ash-400">02</span>
                {bookingUrl ? (partner ? "Pick a time for the partner conversation below, or we’ll reach out to schedule." : "Pick a time for your audit call below, or we’ll reach out to schedule.") : partner ? "We contact you to discuss your partnership inquiry." : "We contact you to schedule your audit call."}
              </li>
              <li><span className="label mr-3 text-ash-400">03</span>{partner ? "If there is a fit, we agree on a scoped client demonstration and discuss terms." : "You receive prioritized recommendations, with no obligation."}</li>
            </ol>
            {bookingUrl ? (
              <div className="mt-7 flex flex-col items-start gap-3 border-t border-bone/15 pt-7 sm:flex-row sm:items-center">
                <CalendarCta url={bookingUrl} label={partner ? "Schedule a partner conversation" : undefined} />
                <p className="text-sm text-ash-400">Opens our scheduling page in a new tab.</p>
              </div>
            ) : null}
          </div>

          <p className="mt-8 text-sm text-ash-400">
            Questions? Email <a className="text-ash-100 underline-offset-2 hover:underline" href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>
          </p>
          <Link href="/" className={buttonClass("ghost", "md", "mt-4")}>Back to home</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
