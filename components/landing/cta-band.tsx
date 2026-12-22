import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/ui/tracked-link";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** Slim call to action placed after each section. */
export function CtaBand({
  location,
  href = "/apply?offer=free-month",
  line = "Every month on leaky systems costs you money and hours. Find out how much, free.",
  tone = "dark",
}: {
  location: string;
  href?: string;
  line?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className={cn(tone === "dark" ? "bg-navy-950" : "bg-paper")}>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex flex-col items-start gap-4 rounded-2xl border px-6 py-5 sm:flex-row sm:items-center sm:justify-between",
            tone === "dark" ? "border-electric-400/20 bg-electric-500/[0.07]" : "border-navy-900/10 bg-white shadow-sm",
          )}
        >
          <div>
            <p className={cn("text-[15px] font-semibold", tone === "dark" ? "text-white" : "text-navy-900")}>{line}</p>
            <p className={cn("mt-1 text-[13px]", tone === "dark" ? "text-slate-400" : "text-slate-500")}>
              {brand.programName}: founding terms are capped at {brand.foundingCap} organizations.
            </p>
          </div>
          <CtaLink href={href} location={location} size="md" className="w-full shrink-0 sm:w-auto">
            Claim My Free Report <ArrowRight size={16} aria-hidden />
          </CtaLink>
        </div>
      </div>
    </div>
  );
}
