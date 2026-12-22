import { cn } from "@/lib/utils";

/**
 * Monochrome buttons. Square-ish corners, uppercase Archivo label, and a hard
 * invert on hover. "primary" is bone on dark grounds; "ink" is black on light grounds.
 */
export const buttonStyles = {
  base:
    "group/btn inline-flex items-center justify-center gap-2.5 rounded-[3px] border font-display not-italic font-bold uppercase tracking-[0.08em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60 whitespace-nowrap [font-stretch:100%] [word-spacing:0.14em] [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5",
  size: {
    md: "h-11 px-5 text-[12px]",
    lg: "h-12 px-6 text-[13px] sm:h-[3.25rem] sm:px-7",
  },
  variant: {
    primary: "border-bone bg-bone text-ink hover:bg-transparent hover:text-bone",
    secondary: "border-bone/35 bg-transparent text-bone hover:border-bone hover:bg-bone hover:text-ink",
    ink: "border-ink bg-ink text-bone hover:bg-transparent hover:text-ink",
    dark: "border-ink bg-ink text-bone hover:bg-transparent hover:text-ink",
    outlineDark: "border-ink/30 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-bone",
    ghost: "border-transparent text-ash-300 hover:text-bone",
  },
};

export type ButtonVariant = keyof typeof buttonStyles.variant;
export type ButtonSize = keyof typeof buttonStyles.size;

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(buttonStyles.base, buttonStyles.size[size], buttonStyles.variant[variant], className);
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}
