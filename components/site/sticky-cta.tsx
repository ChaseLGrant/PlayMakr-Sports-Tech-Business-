"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/ui/tracked-link";
import { cn } from "@/lib/utils";

/** Mobile-only bottom bar that appears once the visitor scrolls past the hero. */
export function StickyMobileCta({ href = "/apply?offer=free-month", location, label = "Claim My Free Report" }: { href?: string; location: string; label?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <div aria-hidden className="h-[4.5rem] bg-ink sm:hidden" />
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-bone/15 bg-ink p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 sm:hidden",
          show ? "translate-y-0" : "translate-y-full",
        )}
      >
        <CtaLink href={href} location={location} size="md" className="h-12 w-full">
          {label} <ArrowRight size={16} aria-hidden />
        </CtaLink>
      </div>
    </>
  );
}
