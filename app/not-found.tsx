import Link from "next/link";
import { buttonClass } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-ink px-5 text-center">
      <p className="label text-ash-400">404</p>
      <h1 className="font-display mt-4 text-[2.4rem] leading-none text-bone">This page doesn’t exist.</h1>
      <Link href="/" className={buttonClass("primary", "md", "mt-8")}>Back to home</Link>
    </main>
  );
}
