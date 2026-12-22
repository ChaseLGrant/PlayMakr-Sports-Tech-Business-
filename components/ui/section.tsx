import { cn } from "@/lib/utils";

export type Tone = "dark" | "light" | "deep";

export function Section({
  id,
  tone = "dark",
  className,
  children,
  labelledBy,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative py-20 sm:py-28 lg:py-32",
        tone === "dark" && "bg-ink text-ash-200",
        tone === "deep" && "bg-ink text-ash-200",
        tone === "light" && "bg-bone text-ash-700",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

/** Numbered section label: "01 — How it works", with a hairline running to the edge. */
export function Eyebrow({
  children,
  tone = "dark",
  n,
  rule = true,
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
  n?: string;
  rule?: boolean;
}) {
  return (
    <div className={cn("mb-7 flex items-center gap-4 sm:mb-9", tone === "dark" ? "text-ash-300" : "text-ash-600")}>
      {n && <span className="label tabular-nums">{n}</span>}
      {n && <span aria-hidden className={cn("h-px w-6", tone === "dark" ? "bg-bone/40" : "bg-ink/40")} />}
      <p className="label">{children}</p>
      {rule && <span aria-hidden className={cn("h-px flex-1", tone === "dark" ? "bg-bone/15" : "bg-ink/15")} />}
    </div>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  n,
  title,
  lede,
  tone = "dark",
  align = "left",
  className,
}: {
  id: string;
  eyebrow: string;
  n?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <Eyebrow tone={tone} n={n}>{eyebrow}</Eyebrow>
      <div className={cn("grid gap-6 lg:grid-cols-12 lg:gap-10", align === "center" && "lg:grid-cols-1")}>
        <h2
          id={id}
          className={cn(
            "font-display text-balance text-[2.35rem] leading-[0.95] sm:text-[3.4rem] lg:text-[4.1rem]",
            lede && align === "left" ? "lg:col-span-7" : "lg:col-span-10",
            tone === "dark" ? "text-bone" : "text-ink",
          )}
        >
          {title}
        </h2>
        {lede && (
          <p
            className={cn(
              "text-pretty text-[17px] leading-relaxed lg:col-span-5 lg:self-end",
              align === "center" && "mx-auto max-w-2xl",
              tone === "dark" ? "text-ash-300" : "text-ash-600",
            )}
          >
            {lede}
          </p>
        )}
      </div>
    </div>
  );
}
