import { Award, Check } from "lucide-react";

import { certificateKk as c } from "@/content/kk/certificate";
import { twoCoursesDeck } from "@/content/two-courses-deck";

const ink = "oklch(0.28 0.08 262)";
const blue = "oklch(0.5 0.19 258)";
const gold = "oklch(0.72 0.12 80)";

/** A4-landscape certificate; sizes in cqw so it scales with its container. */
export function Certificate() {
  const topics = twoCoursesDeck.kk.skills.groups;
  return (
    <div className="certificate-sheet relative aspect-[297/210] w-full bg-white [container-type:inline-size]" style={{ color: ink }}>
      <div className="absolute inset-[1.6cqw] rounded-[0.6cqw] border-[0.35cqw]" style={{ borderColor: blue }} />
      <div className="absolute inset-[2.3cqw] rounded-[0.4cqw] border-[0.12cqw]" style={{ borderColor: gold }} />
      <div className="absolute inset-[2.3cqw] overflow-hidden rounded-[0.4cqw]" aria-hidden="true">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: `repeating-radial-gradient(circle at 50% 120%, ${blue} 0 0.08cqw, transparent 0.08cqw 0.9cqw)` }} />
        <div className="absolute -top-[14cqw] -left-[10cqw] size-[30cqw] rounded-full opacity-[0.08]" style={{ background: blue }} />
        <div className="absolute -right-[8cqw] -bottom-[16cqw] size-[30cqw] rounded-full opacity-[0.1]" style={{ background: gold }} />
      </div>
      {["top-[3.2cqw] left-[3.2cqw] border-t-[0.3cqw] border-l-[0.3cqw]", "top-[3.2cqw] right-[3.2cqw] border-t-[0.3cqw] border-r-[0.3cqw]", "bottom-[3.2cqw] left-[3.2cqw] border-b-[0.3cqw] border-l-[0.3cqw]", "bottom-[3.2cqw] right-[3.2cqw] border-b-[0.3cqw] border-r-[0.3cqw]"].map(pos => <div key={pos} aria-hidden="true" className={`absolute size-[4cqw] ${pos}`} style={{ borderColor: gold }} />)}
      <div className="relative flex h-full flex-col px-[6.5cqw] pt-[4.6cqw] pb-[4.4cqw]">
        <div className="flex items-start justify-between gap-[2cqw]">
          <div className="min-w-0">
            <p className="text-[1.1cqw] font-semibold uppercase tracking-[0.3em]" style={{ color: blue }}>Digital AI Zhastar</p>
            <div className="mt-[0.4cqw] w-[34cqw] border-b border-dashed pb-[0.2cqw] text-[1.4cqw] font-semibold text-slate-400">{c.universityPlaceholder}</div>
          </div>
          <div className="grid size-[8cqw] shrink-0 place-items-center rounded-full border-[0.3cqw] text-white shadow-md" style={{ borderColor: gold, background: blue }}>
            <Award className="size-[4.4cqw]" />
          </div>
        </div>
        <h1 className="mt-[0.6cqw] text-center font-display text-[5.6cqw] font-bold uppercase leading-none tracking-[0.12em]" style={{ color: blue }}>{c.label}</h1>
        <div className="mt-[0.8cqw] flex items-center justify-center gap-[1cqw]" aria-hidden="true">
          <span className="h-[0.12cqw] w-[10cqw]" style={{ background: `linear-gradient(90deg, transparent, ${gold})` }} />
          <span className="size-[0.8cqw] rotate-45" style={{ background: gold }} />
          <span className="h-[0.12cqw] w-[10cqw]" style={{ background: `linear-gradient(90deg, ${gold}, transparent)` }} />
        </div>
        <p className="mt-[0.5cqw] text-center text-[1.5cqw] tracking-[0.08em] text-slate-500">{c.title}</p>
        <p className="mt-[1.4cqw] text-center text-[1.3cqw] text-slate-500">{c.awardedTo}</p>
        <div className="mx-auto mt-[0.4cqw] w-[56cqw] border-b-[0.12cqw] pb-[0.3cqw] text-center font-display text-[2.6cqw] font-semibold text-slate-300" style={{ borderColor: ink }}>{c.namePlaceholder}</div>
        <p className="text-center text-[0.95cqw] uppercase tracking-[0.15em] text-slate-400">{c.nameCaption}</p>
        <p className="mt-[1cqw] text-center text-[1.3cqw] text-slate-600">{c.completed}</p>
        <p className="mx-auto mt-[0.4cqw] max-w-[70cqw] text-center font-display text-[2.1cqw] font-bold leading-tight" style={{ color: blue }}>«{c.course}»</p>
        <div className="mt-[1.4cqw] grid grid-cols-3 gap-[0.9cqw]">
          {topics.map((g, i) => (
            <div key={g.title} className="rounded-[0.6cqw] border border-slate-200 bg-slate-50/60 px-[1cqw] py-[0.7cqw]">
              <p className="flex items-center gap-[0.6cqw] text-[1.15cqw] font-semibold">
                <span className="grid size-[1.7cqw] shrink-0 place-items-center rounded-full text-white" style={{ background: blue }}><Check className="size-[1.1cqw]" /></span>
                <span className="min-w-0">0{i + 1} · {g.title}</span>
              </p>
              <p className="mt-[0.3cqw] pl-[2.3cqw] text-[0.9cqw] leading-snug text-slate-500">{g.items.join(" · ")}</p>
            </div>
          ))}
        </div>
        <div className="mt-auto grid grid-cols-3 gap-[4cqw] pt-[1.5cqw]">
          {c.signatures.map((role) => (
            <div key={role} className="text-center">
              <div className="h-[3cqw] border-b-[0.1cqw]" style={{ borderColor: ink }} />
              <p className="mt-[0.4cqw] text-[1.2cqw] font-semibold">{role}</p>
              <div className="mx-auto mt-[0.6cqw] w-[80%] border-b border-dashed text-[1cqw] text-slate-400">{c.signName}</div>
            </div>
          ))}
        </div>
        <div className="mt-[1.6cqw] flex items-center justify-between text-[1cqw] text-slate-500">
          <span>{c.meta}</span>
          <span className="grid size-[4.2cqw] -my-[1.2cqw] place-items-center rounded-full border-[0.15cqw] border-dashed text-[1.1cqw] font-semibold" style={{ borderColor: blue, color: blue }}>{c.seal}</span>
          <span>{c.date}: ____.____.20____ · {c.number}: ________</span>
        </div>
      </div>
    </div>
  );
}
