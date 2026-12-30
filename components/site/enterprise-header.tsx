"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./logo";
const links=[["Solutions","/#systems"],["Industries","/#choose"],["Approach","/#delivery"],["Partners","/partners"]];
export function EnterpriseHeader() {
 const [open,setOpen]=useState(false);
 return <header className="sticky top-0 z-50 border-b border-[#dedfd9] bg-[#faf9f6] text-[#161b1a]">
  <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-5 px-5 md:px-12">
   <Logo tone="light" className="shrink-0" />
   <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">{links.map(([label,href])=><Link key={href} href={href} className="text-sm font-medium hover:text-[#35615b]">{label}</Link>)}</nav>
   <Link href="/apply?offer=free-month" className="hidden items-center gap-3 rounded-md bg-[#192422] px-5 py-3 text-sm font-medium text-white hover:bg-[#35615b] sm:inline-flex">Request an assessment <ArrowUpRight size={15} aria-hidden /></Link>
   <button type="button" className="grid h-11 w-11 place-items-center lg:hidden" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={24}/>:<Menu size={24}/>}</button>
  </div>
  {open&&<nav aria-label="Mobile" className="space-y-4 border-t border-[#dedfd9] px-5 pb-6 pt-4 lg:hidden">{links.map(([label,href])=><Link className="block border-b border-[#dedfd9] pb-3 text-base" key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/apply?offer=free-month" className="inline-flex items-center gap-3 rounded-md bg-[#192422] px-5 py-3 text-sm font-medium text-white">Request an assessment <ArrowUpRight size={15}/></Link></nav>}
 </header>;
}
