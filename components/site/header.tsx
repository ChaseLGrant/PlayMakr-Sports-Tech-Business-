"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { coreAudiences, secondaryAudiences } from "@/lib/audiences";
import { Logo } from "./logo";
import { CtaLink } from "@/components/ui/tracked-link";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/partners", label: "Partner with us" },
  { href: "/#founding-100", label: "Founding 100" },
  { href: "/#calculator", label: "Cost of Waiting" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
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
          {coreAudiences.map((a) => (
            <Link key={a.slug} href={`/for/${a.slug}`} className="label link-draw py-1 text-ash-200 transition-colors hover:text-bone">
              {a.short ?? a.nav}
            </Link>
          ))}
          <Link href="/partners" className="label link-draw py-1 text-ash-200 transition-colors hover:text-bone">Partners</Link>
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
                <li className="label mt-1 border-t border-bone/10 px-3 pb-1 pt-3 text-ash-400">Also serving</li>
                {secondaryAudiences.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/for/${a.slug}`} className="block px-3 py-1.5 text-[13px] text-ash-300 hover:bg-bone hover:text-ink">{a.nav}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
        <div className="flex items-center gap-2">
          <CtaLink href="/apply?offer=free-month" location="header" size="md" className="hidden h-10 px-4 text-[11.5px] sm:inline-flex">
            Claim My Free Report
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
          <p className="label pt-3 text-ash-300">Choose your business</p>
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
          <CtaLink href="/apply?offer=free-month" location="mobile_nav" className="mt-6 w-full" onClick={() => setOpen(false)}>
            Claim My Free Report
          </CtaLink>
        </nav>
      )}
    </header>
  );
}
