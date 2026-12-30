import type { ReactNode } from "react";
import { IconCheck } from "./home-icons";

type GuideSectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
};

/** White card section used across the guide pages. */
export function GuideSection({ id, eyebrow, title, children, className = "" }: GuideSectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm shadow-stone-900/[0.03] sm:p-7 ${className}`}
    >
      {eyebrow ? <p className="text-xs font-bold tracking-wider text-teal-700">{eyebrow}</p> : null}
      <h2 className="mt-1 text-lg font-bold tracking-tight text-stone-900 [word-break:keep-all] sm:text-xl">{title}</h2>
      <div className="mt-3 text-sm leading-7 text-stone-700 [word-break:keep-all] sm:text-[15px]">{children}</div>
    </section>
  );
}

type GuideCalloutProps = {
  tone?: "teal" | "amber" | "stone";
  title?: string;
  children: ReactNode;
  className?: string;
};

const calloutToneClasses: Record<"teal" | "amber" | "stone", string> = {
  teal: "border-teal-100 bg-[#F0FBF8] text-teal-950",
  amber: "border-amber-200 bg-amber-50 text-amber-950",
  stone: "border-stone-200/80 bg-[#FAF9F6] text-stone-700",
};

/** Highlighted note box for notices, examples and disclaimers. */
export function GuideCallout({ tone = "teal", title, children, className = "" }: GuideCalloutProps) {
  return (
    <div className={`rounded-2xl border p-4 sm:p-5 ${calloutToneClasses[tone]} ${className}`}>
      {title ? <p className="text-sm font-bold [word-break:keep-all]">{title}</p> : null}
      <div className={`text-sm leading-7 [word-break:keep-all] ${title ? "mt-1.5" : ""}`}>{children}</div>
    </div>
  );
}

type GuideChecklistProps = {
  items: ReactNode[];
  className?: string;
};

/** Checklist with a mint check mark on each line. */
export function GuideChecklist({ items, className = "" }: GuideChecklistProps) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-2.5">
          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-teal-50 text-[#0F766E] ring-1 ring-teal-100">
            <IconCheck className="h-3.5 w-3.5" />
          </span>
          <span className="min-w-0 flex-1 leading-7 [word-break:keep-all]">{item}</span>
        </li>
      ))}
    </ul>
  );
}
