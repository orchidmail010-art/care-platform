import Link from "next/link";
import SiteHeader from "../components/site-header";
import MiddleAd from "../components/ads/middle-ad";
import EbookPromo from "../components/ebook-promo";
import GuideLinks from "../components/guide-links";
import { IconArrowRight } from "../components/home-icons";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/guides",
  title: "실무 가이드 | 방문요양 사회복지사가 정리한 2027 기준 가이드 | 돌봄닥",
  description:
    "2027년 장기요양 수가·월 한도액 의결안, 방문요양 평가·환수 체크리스트, 욕구사정·급여제공계획서·총평 3줄 공식까지. 현직 방문요양 사회복지사가 현장 기준으로 정리한 실무 가이드를 모았습니다.",
});

const relatedLinks = [
  { href: "/visit-care-guide", title: "방문요양 제도 안내", description: "이용 시간·수가·본인부담금 계산 방법" },
  { href: "/visit-care-guide/monthly-limit", title: "방문요양 월한도액", description: "등급별 한도액과 한도 초과 시 주의사항" },
  { href: "/long-term-care", title: "장기요양 제도 안내", description: "등급 신청 절차와 이용 가능한 급여" },
  { href: "/support-benefits", title: "지원금·감면 제도", description: "본인부담 경감과 지자체 지원금" },
  { href: "/visit-care-calculator", title: "방문요양 계산기", description: "등급·시간·횟수별 예상 본인부담금" },
  { href: "/family-care-calculator", title: "가족요양 계산기", description: "60분형·90분형 예상 급여와 본인부담금" },
];

export default function GuidesHubPage() {
  return (
    <main className="min-h-screen flex-1 bg-[#FAF9F6] text-stone-800">
      <SiteHeader />

      <div className="bg-gradient-to-b from-[#F0FBF8] via-[#F7FCFA] to-[#FAF9F6]">
        <div className="mx-auto w-full max-w-5xl px-4 pb-6 pt-6 sm:px-6 sm:pt-10">
          <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
            <Link href="/" className="transition hover:text-[#0F766E]">
              홈
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-stone-700">실무 가이드</span>
          </nav>

          <p className="mt-4 inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-teal-800 ring-1 ring-teal-100 sm:text-xs">
            현직 방문요양 사회복지사 정리
          </p>
          <h1 className="mt-4 text-[1.65rem] font-extrabold leading-[1.3] tracking-tight text-stone-900 [word-break:keep-all] sm:text-4xl">
            현장에서 먼저 찾는 <span className="text-[#0F766E]">실무 가이드</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600 [word-break:keep-all] sm:text-base">
            2027년 수가·월 한도액 의결안, 평가·환수 체크리스트, 욕구사정·급여제공계획서·총평 작성법까지. 방문요양 현장에서 바로 쓰는
            내용만 골라 정리했습니다.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-5xl space-y-5 px-4 pb-14 pt-2 sm:px-6 sm:pb-20">
        <GuideLinks showHeading={false} showAllLink={false} />

        <MiddleAd />

        <section aria-labelledby="guides-related-title" className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm shadow-stone-900/[0.03] sm:p-7">
          <p className="text-xs font-bold tracking-wider text-teal-700">함께 보기</p>
          <h2 id="guides-related-title" className="mt-1 text-lg font-bold tracking-tight text-stone-900 sm:text-xl">
            가이드와 함께 보면 좋은 안내
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex flex-col rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 transition hover:border-teal-200 hover:bg-teal-50/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span className="text-sm font-bold text-stone-900 [word-break:keep-all]">{link.title}</span>
                <span className="mt-1 flex-1 text-[13px] leading-6 text-stone-600 [word-break:keep-all]">{link.description}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E]">
                  보기
                  <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <EbookPromo variant="teal" />

        <p className="text-xs leading-6 text-stone-500 [word-break:keep-all]">
          돌봄닥의 가이드는 현직 방문요양 사회복지사가 공개된 고시·공단 자료를 바탕으로 정리한 참고용 안내이며, 국민건강보험공단·보건복지부의
          공식 페이지가 아닙니다. 실제 기준은 최신 고시와 공단 안내를 확인해 주세요.
        </p>
      </div>
    </main>
  );
}
