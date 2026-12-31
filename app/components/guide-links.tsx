import Link from "next/link";
import { IconArrowRight } from "./home-icons";

export type GuideEntry = {
  href: string;
  tag: string;
  title: string;
  description: string;
};

export const GUIDE_ENTRIES: GuideEntry[] = [
  {
    href: "/guides/2027-ltc-preview",
    tag: "2027 수가·한도액",
    title: "2027년 장기요양 수가·재가 월 한도액 확정 정리",
    description:
      "보건복지부 고시 제2026-310호(2027.1.1. 시행) 확정 수치로 재가 월 한도액과 방문요양·방문목욕 수가를 정리하고, 인건비 지출비율·유급휴일 가산·중증 수급자 가산 한도액 제외까지 짚어 드립니다.",
  },
  {
    href: "/guides/visiting-care-audit-checklist",
    tag: "평가·환수",
    title: "방문요양 평가·환수 자주 걸리는 핵심 체크리스트",
    description:
      "기피식품, 위험도평가, 방문상담 필수 기재, 급여제공기록처럼 2027년 정기평가와 환수에서 자주 문제 되는 항목만 골라 정리했습니다.",
  },
  {
    href: "/guides/care-needs-assessment-tips",
    tag: "욕구사정·총평",
    title: "욕구사정·급여제공계획서·총평 3줄 공식과 흔한 실수",
    description:
      "판단근거가 인정되는 욕구사정 작성법, 연동 불인정을 피하는 급여제공계획서, 총평(종합의견) 3줄 공식과 신입이 자주 놓치는 실수를 정리했습니다.",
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

export default function GuideLinks({
  currentHref,
  heading = "함께 보면 좋은 실무 가이드",
  intro,
  showHeading = true,
  showAllLink = true,
  className = "",
}: GuideLinksProps) {
  const guides = GUIDE_ENTRIES.filter((guide) => guide.href !== currentHref);
  const gridCols = guides.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3";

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

      <div className={`grid gap-3 ${showHeading ? "mt-4" : ""} ${gridCols}`}>
        {guides.map((guide) => (
          <Link
            key={guide.href}
            href={guide.href}
            className="group flex flex-col rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm shadow-stone-900/[0.03] transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            <span className="inline-flex w-fit rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700">
              {guide.tag}
            </span>
            <h3 className="mt-3 text-[15px] font-bold leading-snug text-stone-900 [word-break:keep-all]">
              {guide.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-stone-600 [word-break:keep-all]">{guide.description}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#0F766E]">
              읽어보기
              <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
