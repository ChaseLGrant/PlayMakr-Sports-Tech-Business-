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
  const dark = tone === "dark";
  return (
    <div className={cn(dark ? "bg-ink" : "bg-bone")}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          className={cn(
            "flex flex-col items-start gap-6 border-y py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-10",
            dark ? "border-bone/15" : "border-ink/15",
          )}
        >
          <div className="flex gap-5">
            <span aria-hidden className={cn("mt-1.5 hidden h-3 w-3 shrink-0 -skew-x-[17deg] sm:block", dark ? "bg-bone" : "bg-ink")} />
            <div>
              <p className={cn("text-[17px] font-semibold leading-snug", dark ? "text-bone" : "text-ink")}>{line}</p>
              <p className={cn("mt-1.5 text-[13px]", dark ? "text-ash-400" : "text-ash-600")}>
                {brand.programName}: founding terms are capped at {brand.foundingCap} organizations.
              </p>
            </div>
          </div>
          <CtaLink
            href={href}
            location={location}
            size="md"
            variant={dark ? "primary" : "ink"}
            className="w-full shrink-0 sm:w-auto"
          >
            Claim My Free Report <ArrowRight size={15} aria-hidden />
          </CtaLink>
        </div>
      </div>
    </div>
  );
}
