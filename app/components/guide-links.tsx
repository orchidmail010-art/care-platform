import Link from "next/link";
import { IconArrowRight } from "./home-icons";

export type GuideCategory = "2027 수가·한도" | "본인부담·감경" | "평가·환수" | "욕구사정·총평";

export type GuideEntry = {
  href: string;
  category: GuideCategory;
  title: string;
  description: string;
  /** Short date label shown next to the tag, e.g. "발행 2027.1.2." */
  dateLabel: string;
};

export const GUIDE_ENTRIES: GuideEntry[] = [
  {
    href: "/guides/2027-copayment-guide",
    category: "본인부담·감경",
    title: "2027년 장기요양 본인부담금 15%·9%·6%·0% 쉽게 계산하기",
    description:
      "재가급여 15%·9%·6%·0%와 시설급여 20%·12%·8%·0% 비교, 4등급 월 한도액 1,462,000원과 방문요양 60분 26,280원·180분 59,190원으로 계산하는 실제 예시 3개, 한도 초과분 100% 본인부담과 비급여 주의사항까지 정리했습니다.",
    dateLabel: "발행 2027.1.2.",
  },
  {
    href: "/guides/2027-ltc-preview",
    category: "2027 수가·한도",
    title: "2027년 장기요양 수가·재가 월 한도액 확정 정리",
    description:
      "보건복지부 고시 제2026-310호(2027.1.1. 시행) 확정 수치로 재가 월 한도액과 방문요양·방문목욕 수가를 정리하고, 인건비 지출비율·유급휴일 가산·중증 수급자 가산 한도액 제외까지 짚어 드립니다.",
    dateLabel: "발행 2026.12.31.",
  },
  {
    href: "/guides/visiting-care-audit-checklist",
    category: "평가·환수",
    title: "방문요양 평가·환수 자주 걸리는 핵심 체크리스트",
    description:
      "기피식품, 위험도평가, 방문상담 필수 기재, 급여제공기록처럼 2027년 정기평가와 환수에서 자주 문제 되는 항목만 골라 정리했습니다.",
    dateLabel: "발행 2026.12.31.",
  },
  {
    href: "/guides/care-needs-assessment-tips",
    category: "욕구사정·총평",
    title: "욕구사정·급여제공계획서·총평 3줄 공식과 흔한 실수",
    description:
      "판단근거가 인정되는 욕구사정 작성법, 연동 불인정을 피하는 급여제공계획서, 총평(종합의견) 3줄 공식과 신입이 자주 놓치는 실수를 정리했습니다.",
    dateLabel: "발행 2026.12.31.",
  },
];

type GuideLinksProps = {
  /** Hide the entry that is already being read on the current guide page. */
  currentHref?: string;
  heading?: string;
  intro?: string;
  showHeading?: boolean;
  showAllLink?: boolean;
  className?: string;
};

/**
 * Compact list of other guides, used under guide pages, calculators and on the home page.
 * The full hub list with category tabs and search lives in guides-list.tsx.
 */
export default function GuideLinks({
  currentHref,
  heading = "함께 보면 좋은 실무 가이드",
  intro,
  showHeading = true,
  showAllLink = true,
  className = "",
}: GuideLinksProps) {
  const guides = GUIDE_ENTRIES.filter((guide) => guide.href !== currentHref);

  if (guides.length === 0) {
    return null;
  }

  return (
    <section aria-label={heading} className={className}>
      {showHeading ? (
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-wider text-teal-700">실무 가이드</p>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-stone-900 [word-break:keep-all] sm:text-xl">
              {heading}
            </h2>
            {intro ? (
              <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600 [word-break:keep-all]">{intro}</p>
            ) : null}
          </div>
          {showAllLink ? (
            <Link
              href="/guides"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#0F766E] transition hover:text-[#115E59]"
            >
              가이드 전체 보기
              <IconArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
      ) : null}

      <div
        className={`overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm shadow-stone-900/[0.03] ${
          showHeading ? "mt-4" : ""
        }`}
      >
        <ul className="divide-y divide-stone-200/80">
          {guides.map((guide) => (
            <li key={guide.href}>
              <Link
                href={guide.href}
                className="group flex items-center gap-3 px-4 py-4 transition hover:bg-teal-50/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F766E] sm:gap-4 sm:px-5"
              >
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="inline-flex w-fit rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700 ring-1 ring-teal-100">
                      {guide.category}
                    </span>
                    <span className="text-[11px] font-medium text-stone-400">{guide.dateLabel}</span>
                  </span>
                  <span className="mt-1.5 block text-[15px] font-bold leading-snug text-stone-900 [word-break:keep-all]">
                    {guide.title}
                  </span>
                  <span className="mt-1 line-clamp-2 block text-[13px] leading-6 text-stone-600 [word-break:keep-all]">
                    {guide.description}
                  </span>
                </span>
                <IconArrowRight className="h-4 w-4 shrink-0 text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-[#0F766E]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
