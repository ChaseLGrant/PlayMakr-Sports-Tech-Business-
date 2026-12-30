import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { WorkflowDemo } from "./workflow-demo";
const headline=<>Custom systems for<br className="hidden sm:block"/> the business of sports.</>;
export const heroVariants={
 A:{headline,sub:"PlayMakr designs and builds connected operating systems for sports facilities, clubs, camps and athletic programs. Bring inquiries, bookings, registrations, payments and reporting together around the way your business actually runs."},
 B:{headline,sub:"We build custom systems that connect the tools you already use. Give your sports organization a clearer view of operations, a better customer experience and more time to focus on growth."}
} as const;
export function Hero({variant}:{variant:"A"|"B"}){
 const v=heroVariants[variant];
 return <section aria-labelledby="hero-title" className="overflow-hidden border-b border-[#dedfd9] bg-[#faf9f6] text-[#192422]">
  <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-16 sm:px-10 sm:pb-24 sm:pt-20">
   <div className="mx-auto max-w-[940px] text-center">
    <span className="inline-flex items-center gap-2 rounded-full border border-[#d5dcd6] bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#55736a]"><span className="h-1.5 w-1.5 rounded-full bg-[#55736a]"/> Technology designed exclusively for sports</span>
    <h1 id="hero-title" className="mt-7 text-balance text-[clamp(3rem,6.4vw,6.2rem)] font-semibold leading-[0.99] tracking-[-0.068em]">{v.headline}</h1>
    <p className="mx-auto mt-6 max-w-[780px] text-pretty text-[16px] leading-[1.7] text-[#5d6964] sm:text-[19px]">{v.sub}</p>
    <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
     <Link href="/apply?offer=free-month" className="inline-flex min-h-13 items-center justify-center gap-3 rounded-md bg-[#192422] px-7 text-sm font-semibold text-white hover:bg-[#35615b]">Request a system assessment <ArrowUpRight size={16} aria-hidden/></Link>
     <Link href="#workflow-demo" className="inline-flex min-h-13 items-center justify-center gap-3 rounded-md border border-[#cdd4d0] bg-white px-7 text-sm font-semibold hover:border-[#35615b]">Explore the system examples <ArrowRight size={15} aria-hidden/></Link>
    </div>
    <p className="mt-5 text-[12px] text-[#75827e]">Personalized discovery · Custom implementation · Sports industry focus</p>
   </div>
   <div className="mx-auto mt-12 max-w-[1100px] sm:mt-14"><WorkflowDemo/></div>
   <div className="mx-auto mt-6 flex max-w-[1100px] flex-wrap items-center justify-between gap-2 text-[12px] text-[#66756f]"><span>One custom operating system. Multiple connected workflows.</span><Link href="/#choose" className="inline-flex items-center gap-2 font-medium text-[#35615b]">See your industry <ArrowUpRight size={14}/></Link></div>
  </div>
 </section>
}
