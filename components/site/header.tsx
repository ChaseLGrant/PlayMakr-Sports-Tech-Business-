"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { coreAudiences, secondaryAudiences } from "@/lib/audiences";
import { Logo } from "./logo";
import { CtaLink } from "@/components/ui/tracked-link";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/sports#founding-100", label: "Sports Founding 100" },
  { href: "/#calculator", label: "Cost of Waiting" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const pathname = usePathname();
  const sports = pathname === "/sports" || pathname.startsWith("/for/");
  const partner = pathname === "/partners";
  const cta = partner ? { href: "/apply?type=agency_partner&offer=partner", label: "Become a partner" } : sports ? { href: "/apply?offer=founding-100", label: "Claim my free report" } : { href: "/apply?offer=business-audit", label: "Get a free audit" };
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open ? "border-bone/10 bg-ink" : "border-transparent bg-ink",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-bone focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-8">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {[{ href: "/#solutions", label: "Solutions" }, { href: "/#choose", label: "Industries" }, { href: "/sports", label: "Sports" }, { href: "/partners", label: "Partners" }].map((n) => (
            <Link key={n.href} href={n.href} className="label link-draw py-1 text-ash-200 transition-colors hover:text-bone">{n.label}</Link>
          ))}
          <div className="group relative">
            <button type="button" className="label inline-flex items-center gap-1 py-1 text-ash-400 transition-colors hover:text-bone group-focus-within:text-bone group-hover:text-bone">
              More <ChevronDown size={14} aria-hidden className="transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute right-0 top-full z-50 w-64 pt-3 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="border border-bone/15 bg-ink p-2">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="block px-3 py-2 text-sm text-bone hover:bg-bone hover:text-ink">{n.label}</Link>
                  </li>
                ))}
                <li className="label mt-1 border-t border-bone/10 px-3 pb-1 pt-3 text-ash-400">Sports industries</li>
                {[...coreAudiences, ...secondaryAudiences].map((a) => (
                  <li key={a.slug}>
                    <Link href={`/for/${a.slug}`} className="block px-3 py-1.5 text-[13px] text-ash-300 hover:bg-bone hover:text-ink">{a.nav}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
        <div className="flex items-center gap-2">
          <CtaLink href={cta.href} location="header" size="md" className="hidden h-10 px-4 text-[11.5px] sm:inline-flex">
            {cta.label}
          </CtaLink>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-bone lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-bone/10 bg-ink px-5 pb-8 pt-3 lg:hidden">
          <ul className="grid grid-cols-2 gap-2 pt-3">
            {[{ href: "/#solutions", label: "Solutions" }, { href: "/#choose", label: "Industries" }, { href: "/sports", label: "Sports" }, { href: "/partners", label: "Become a partner" }].map((n) => <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)} className="block rounded border border-bone/15 p-3 text-sm font-semibold">{n.label}</Link></li>)}
          </ul>
          <p className="label pt-6 text-ash-300">Sports audiences</p>
          <ul className="mt-3 grid grid-cols-2 gap-px border border-bone/15 bg-bone/15">
            {coreAudiences.map((a) => (
              <li key={a.slug}>
                <Link href={`/for/${a.slug}`} onClick={() => setOpen(false)} className="flex h-full min-h-16 items-center bg-ink px-3.5 py-3 text-[14px] font-semibold text-bone active:bg-bone active:text-ink">
                  {a.nav}
                </Link>
              </li>
            ))}
          </ul>
          <p className="label pt-6 text-ash-400">Also serving</p>
          <ul className="mt-1 grid grid-cols-2 gap-x-4">
            {secondaryAudiences.map((a) => (
              <li key={a.slug}>
                <Link href={`/for/${a.slug}`} onClick={() => setOpen(false)} className="block py-2 text-[13px] text-ash-300">
                  {a.nav}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 flex flex-col border-t border-bone/10">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-bone/10 py-3.5 text-[15px] text-ash-100"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <CtaLink href={cta.href} location="mobile_nav" className="mt-6 w-full" onClick={() => setOpen(false)}>
            {cta.label}
          </CtaLink>
        </nav>
      )}
    </header>
  );
}
