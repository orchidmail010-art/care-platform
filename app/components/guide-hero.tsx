import Link from "next/link";
import type { ReactNode } from "react";

type GuideHeroProps = {
  /** Short label shown in the breadcrumb and badge, e.g. "2027 수가·한도액". */
  badge: string;
  h1: ReactNode;
  lead: string;
  /** Small meta lines such as author, basis date and disclaimer. */
  meta: string[];
  /** Optional highlighted notice shown right under the lead text. */
  notice?: ReactNode;
  /** 2–4 line key takeaway shown in the summary card. */
  summary: ReactNode[];
  /** In-page anchors for the table of contents. */
  toc: Array<{ id: string; label: string }>;
};

export default function GuideHero({ badge, h1, lead, meta, notice, summary, toc }: GuideHeroProps) {
  return (
    <div className="bg-gradient-to-b from-[#F0FBF8] via-[#F7FCFA] to-[#FAF9F6]">
      <div className="mx-auto w-full max-w-4xl px-4 pb-4 pt-6 sm:px-6 sm:pt-10">
        <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
          <Link href="/" className="transition hover:text-[#0F766E]">
            홈
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/guides" className="transition hover:text-[#0F766E]">
            실무 가이드
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-stone-700">{badge}</span>
        </nav>

        <p className="mt-4 inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-teal-800 ring-1 ring-teal-100 sm:text-xs">
          실무 가이드 · {badge}
        </p>

        <h1 className="mt-4 text-[1.65rem] font-extrabold leading-[1.3] tracking-tight text-stone-900 [word-break:keep-all] sm:text-4xl sm:leading-[1.25]">
          {h1}
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600 [word-break:keep-all] sm:text-base">{lead}</p>

        <ul className="mt-4 flex flex-col gap-1 text-xs leading-5 text-stone-500 sm:flex-row sm:flex-wrap sm:gap-x-4">
          {meta.map((line) => (
            <li key={line} className="[word-break:keep-all]">
              {line}
            </li>
          ))}
        </ul>

        {notice}

        <div className="mt-5 rounded-2xl border border-teal-100 bg-white p-5 shadow-sm shadow-teal-900/5 sm:p-6">
          <p className="text-xs font-bold tracking-wider text-[#0F766E]">핵심 요약</p>
          <ul className="mt-3 space-y-2.5">
            {summary.map((line, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm leading-7 text-stone-700 [word-break:keep-all]">
                <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[11px] font-bold text-[#0F766E]">
                  {index + 1}
                </span>
                <span className="min-w-0 flex-1">{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="목차" className="mt-5 flex flex-wrap gap-2">
          {toc.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-full border border-stone-200/80 bg-white px-3 py-1.5 text-xs font-semibold text-stone-600 transition hover:border-teal-200 hover:text-[#0F766E]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
