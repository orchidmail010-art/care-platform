import Link from "next/link";
import SiteHeader from "../components/site-header";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/terms",
  title: "이용약관 및 면책 고지 | 돌봄닥",
  description:
    "돌봄닥 이용약관과 면책 고지입니다. 계산기와 안내 자료는 참고용이며 최종 기준은 국민건강보험공단 고시와 관할 기관 안내를 확인해야 한다는 점, 저작권 안내를 담았습니다.",
});

const EFFECTIVE_DATE = "2026년 12월 30일";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] text-slate-800">
      <SiteHeader />

      <section className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <p className="inline-flex rounded-full bg-[#E6F4F1] px-3 py-1 text-xs font-medium text-[#0F766E]">이용 안내</p>
          <h1 className="mt-3 text-2xl font-bold leading-tight text-slate-900 sm:text-4xl">이용약관 및 면책 고지</h1>
          <p className="mt-4 text-sm leading-6 text-slate-700 sm:text-base">
            본 약관은 돌봄닥(이하 &ldquo;사이트&rdquo;)이 제공하는 정보와 계산기 서비스를 이용할 때 적용되는 조건과 책임 사항을
            정합니다.
          </p>
          <p className="mt-2 text-xs font-medium text-slate-500">시행일: {EFFECTIVE_DATE}</p>
        </div>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">1. 목적</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
            본 약관은 사이트가 제공하는 장기요양·가족요양·방문요양 관련 안내 콘텐츠와 계산기 기능의 이용 조건, 절차 및 책임 사항을
            정하는 것을 목적으로 합니다.
          </p>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">2. 콘텐츠의 성격과 면책</h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-slate-700 sm:text-base">
            <p>
              사이트의 모든 안내 자료와 계산기 결과는 일반적인 정보 제공을 위한 <strong className="font-semibold text-slate-900">참고용</strong>{" "}
              자료입니다. 법적·의학적·행정적 판단의 근거로 단독 사용해서는 안 됩니다.
            </p>
            <p>
              장기요양 수급 자격, 등급, 월 한도액, 수가, 본인부담금, 감경 여부, 지자체 지원금 등은 국민건강보험공단과 보건복지부의
              고시, 관할 지자체 및 장기요양기관의 안내가 우선합니다.
            </p>
            <p>
              수가와 월 한도액은 매년 또는 정책에 따라 바뀔 수 있습니다. 사이트는 최신 기준을 반영하기 위해 노력하지만, 고시 시점과
              사이트 반영 시점 사이에 차이가 있거나 오류가 있을 수 있습니다.
            </p>
            <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-4">
              <h3 className="text-base font-semibold text-slate-900">면책</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                사이트는 정확한 정보를 제공하기 위해 최선을 다하지만, 사이트의 정보나 계산기 결과를 신뢰하여 발생한 직·간접 손해에
                대해서는 책임을 지지 않습니다. 실제 신청·청구·계약 전에는 반드시 국민건강보험공단, 관할 지자체 또는 장기요양기관에
                확인해 주세요.
              </p>
            </div>
          </div>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">3. 이용자의 의무</h2>
          <ul className="mt-3 list-inside list-disc space-y-1 pl-1 text-sm leading-6 text-slate-700 sm:text-base">
            <li>사이트의 콘텐츠를 무단으로 복제·배포하거나 상업적으로 이용하지 않아야 합니다.</li>
            <li>사이트를 자동화된 수단으로 과도하게 요청하여 운영을 방해하는 행위를 하지 않아야 합니다.</li>
            <li>안내 내용을 이용할 때에는 자신의 상황과 최신 기준을 함께 확인할 책임이 있습니다.</li>
          </ul>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">4. 저작권 안내</h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-slate-700 sm:text-base">
            <p>
              사이트가 직접 작성한 글, 안내 자료, 계산기 구성 등 콘텐츠의 저작권은 돌봄닥 운영자에게 있습니다.
            </p>
            <p>
              출처를 밝혀 일부를 인용하거나 링크로 공유하는 것은 환영합니다. 다만 사전 동의 없는 복제·배포·재판매, 다른 유료 자료나
              전자책으로의 재사용은 금지합니다.
            </p>
            <p>
              국민건강보험공단·보건복지부 등 공공기관의 공개 자료를 인용한 부분의 권리는 원 권리자에게 있으며, 사이트는 이를 근거로
              내용을 알기 쉽게 정리한 것입니다.
            </p>
          </div>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">5. 광고 및 외부 링크</h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-slate-700 sm:text-base">
            <p>
              사이트는 운영 비용을 위해 Google AdSense 등 광고를 게재할 수 있습니다. 광고의 내용과 상품은 사이트가 보증하지 않으며,
              광고를 통한 거래는 해당 광고주와 이용자 사이의 문제입니다.
            </p>
            <p>
              사이트에 포함된 외부 사이트 링크의 내용과 개인정보 처리 방식은 해당 사이트의 책임입니다.
            </p>
          </div>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">6. 약관의 변경 및 시행</h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-slate-700 sm:text-base">
            <p>
              본 약관이 변경되는 경우 사이트를 통해 공지합니다. 변경된 약관은 공지한 날부터 적용됩니다.
            </p>
            <p>본 약관은 대한민국 법령에 따르며, 시행일은 {EFFECTIVE_DATE}입니다.</p>
            <p className="text-xs font-medium text-slate-500">시행일: {EFFECTIVE_DATE}</p>
          </div>
        </article>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap gap-3 text-sm font-medium">
            <Link href="/privacy" className="rounded-md border border-slate-200 bg-[#FAF9F6] px-4 py-2 text-slate-700 hover:border-[#0F766E]/40 hover:bg-[#E6F4F1]">
              개인정보처리방침 보기
            </Link>
            <Link href="/about" className="rounded-md border border-slate-200 bg-[#FAF9F6] px-4 py-2 text-slate-700 hover:border-[#0F766E]/40 hover:bg-[#E6F4F1]">
              돌봄닥 소개 보기
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
