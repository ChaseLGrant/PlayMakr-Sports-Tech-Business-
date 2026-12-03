import { CalendarClock, Check, Mail, MessageSquareText, ShieldAlert } from "lucide-react";

const items = [
  { icon: Mail, title: "Follow up: 2027 LHP from Saturday's showcase", meta: "Email drafted" },
  { icon: ShieldAlert, title: "Dead period starts Monday", meta: "2 recruit calls moved up" },
  { icon: MessageSquareText, title: "Bus leaves 7:15, not 7:45", meta: "Parent message ready" },
  { icon: CalendarClock, title: "Road trip: hotel + bus options", meta: "Ready for approval" },
];

/** Concept design of the 6:30 am briefing. Sample data only; clearly labeled. */
export function PhoneConcept() {
  return (
    <figure className="relative mx-auto w-full max-w-[320px]">
      <div aria-hidden className="absolute -inset-10 rounded-full bg-electric-500/20 blur-[80px]" />
      <div className="relative rounded-[2.6rem] border border-white/15 bg-gradient-to-b from-navy-700 to-navy-900 p-2.5 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)]">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-navy-950 px-4 pb-6 pt-3">
          <div aria-hidden className="mx-auto mb-4 h-6 w-24 rounded-full bg-black/80" />
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span className="font-mono uppercase tracking-[0.16em] text-electric-300">Morning briefing</span>
            <span className="font-mono">6:30 AM</span>
          </div>
          <p className="mt-3 text-[19px] font-semibold tracking-tight text-white">Good morning, Coach.</p>
          <p className="mt-1 text-[12.5px] text-slate-400">Today&rsquo;s must-dos. Everything is drafted.</p>
          <ul className="mt-4 space-y-2">
            {items.map((it) => (
              <li key={it.title} className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.035] p-2.5">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-electric-500/15 text-electric-300">
                  <it.icon size={14} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-medium leading-snug text-slate-100">{it.title}</span>
                  <span className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                    <Check size={11} className="text-electric-400" aria-hidden /> {it.meta}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex h-11 items-center justify-center rounded-xl bg-electric-500 text-[14px] font-semibold text-white shadow-[0_8px_30px_-8px_rgb(47_124_246/0.7)]">
            Review &amp; approve
          </div>
          <p className="mt-2.5 text-center text-[11px] text-slate-500">Nothing sends until you tap approve.</p>
        </div>
      </div>
      <figcaption className="relative mt-5 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
        Concept design · sample data
      </figcaption>
    </figure>
  );
}
