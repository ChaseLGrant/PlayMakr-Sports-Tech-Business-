import Link from "next/link";
import { brand } from "@/lib/brand";
import { Mark } from "./logo";
import { Logo } from "./logo";
import { coreAudiences, secondaryAudiences } from "@/lib/audiences";

const col = "label text-ash-400";
const link = "link-draw text-ash-200 transition-colors hover:text-bone";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-bone/10 bg-ink text-ash-300">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 py-16 sm:py-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ash-300">
              <span className="font-semibold text-bone">Transform and scale your sports business.</span> Custom fixes that plug the leaks in the systems you already use, for facilities and complexes, club and travel teams, college athletics and high school athletics.
            </p>
            <a href={`mailto:${brand.contactEmail}`} className={`mt-6 inline-block text-sm ${link}`}>
              {brand.contactEmail}
            </a>
          </div>
          <div className="md:col-span-3">
            <p className={col}>Who we serve</p>
            <ul className="mt-5 space-y-3 text-sm">
              {coreAudiences.map((a) => (
                <li key={a.slug}><Link className={link} href={`/for/${a.slug}`}>{a.nav}</Link></li>
              ))}
            </ul>
            <p className={`${col} mt-8`}>Also serving</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {secondaryAudiences.map((a) => (
                <li key={a.slug}><Link className={link} href={`/for/${a.slug}`}>{a.nav}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className={col}>Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link className={link} href="/#choose">Choose Your Business</Link></li>
              <li><Link className={link} href="/#calculator">Cost of Waiting Calculator</Link></li>
              <li><Link className={link} href="/#how-it-works">How It Works</Link></li>
              <li><Link className={link} href="/#founding-100">The Founding 100</Link></li>
              <li><Link className={link} href="/apply">Claim Your Free Report</Link></li>
              <li><Link className={link} href="/partners">Sports Partnerships</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className={col}>Legal</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link className={link} href="/privacy">Privacy Policy</Link></li>
              <li><Link className={link} href="/terms">Terms</Link></li>
            </ul>
          </div>
        </div>

        {/* Oversized mark as a closing signature */}
        <div aria-hidden className="pointer-events-none -mb-[3.2vw] flex select-none justify-end text-bone/[0.07]">
          <Mark className="h-[16vw] max-h-56 w-auto" />
        </div>
      </div>
      <div className="relative border-t border-bone/10 bg-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-ash-400 sm:px-8 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {brand.legalName}. All rights reserved.</p>
          <p className="max-w-2xl md:text-right">
            Calculator outputs are estimates. They are not guarantees of results or representations of past client
            work.
          </p>
        </div>
      </div>
    </footer>
  );
}
