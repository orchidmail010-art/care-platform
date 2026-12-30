import Link from "next/link";
import SiteHeader from "../components/site-header";
import GradeChecker from "../components/grade-checker";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/grade-check",
  title: "장기요양등급 간편 자가진단 | 돌봄닥",
  description:
    "이름·연락처 입력 없이 클릭 4번으로 장기요양 신청 대상 여부와 다음 단계를 확인해 보세요. 2026년 기준 참고용이며 실제 등급은 국민건강보험공단 인정조사와 등급판정위원회에서 결정됩니다.",
});

export default function GradeCheckPage() {
  return (
    <main className="min-h-screen flex-1 bg-gradient-to-b from-[#F0FBF8] via-[#F7FCFA] to-white text-stone-800">
      <SiteHeader />

      <section className="mx-auto w-full max-w-3xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12">
        <div className="text-center">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-teal-200/70 bg-white px-3 py-1 text-[11px] font-semibold text-teal-800 sm:text-xs">
            개인정보 입력 없음 · 100% 무료
          </p>
          <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-stone-900 [word-break:keep-all] sm:text-4xl">
            장기요양등급 <span className="text-[#0F766E]">간편 자가진단</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone-600 [word-break:keep-all] sm:text-base">
            어르신의 연령·질병, 일상생활 도움 정도, 기억력 변화를 4개 질문으로 확인하고
            <br className="hidden sm:block" /> 신청 가능성과 다음 단계를 안내해 드려요.
          </p>
        </div>

        <div className="mt-7">
          <GradeChecker />
        </div>

        <div className="mt-6 rounded-2xl border border-stone-200/80 bg-white/80 p-4 text-xs leading-6 text-stone-600 sm:p-5 sm:text-[13px]">
          <p className="font-bold text-stone-800">꼭 확인해 주세요</p>
          <p className="mt-1 [word-break:keep-all]">
            이 자가진단은 참고용이며, 실제 등급 판정은 국민건강보험공단 방문 인정조사와 등급판정위원회를 통해
            결정됩니다. 결과는 입력하신 내용에 따른 일반적인 안내이며 의학적 진단이 아닙니다.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-semibold text-[#0F766E]">
            <Link href="/long-term-care" className="hover:underline">
              장기요양 제도 안내
            </Link>
            <Link href="/long-term-care/apply" className="hover:underline">
              신청 절차 보기
            </Link>
            <Link href="/long-term-care/grade" className="hover:underline">
              등급 기준 보기
            </Link>
            <Link href="/visit-care-calculator" className="hover:underline">
              본인부담금 계산기
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
