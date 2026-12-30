import Link from "next/link";
import SiteHeader from "../components/site-header";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/about",
  title: "돌봄닥 소개 | 누가 어떤 기준으로 만드는 복지 정보인가",
  description:
    "돌봄닥은 방문요양 현장 경력을 바탕으로 장기요양·가족요양·방문요양 정보와 본인부담금 계산기를 정리해 제공하는 복지 정보 플랫폼입니다.",
});

const services = [
  {
    title: "본인부담금·급여 계산기",
    description: "방문요양과 가족요양의 예상 비용을 이용시간·등급·본인부담률 기준으로 계산해 볼 수 있습니다.",
    href: "/visit-care-calculator",
    linkLabel: "방문요양 계산기",
  },
  {
    title: "장기요양·방문요양·가족요양 안내",
    description: "신청 절차, 등급 판정, 등급별 한도액, 이용시간별 수가와 주의사항을 쉬운 말로 정리했습니다.",
    href: "/visit-care-guide",
    linkLabel: "방문요양 안내",
  },
  {
    title: "요양보호사·사회복지사 정보",
    description: "자격 취득, 급여와 취업 정보, 현장에서 자주 묻는 질문을 주제별로 모았습니다.",
    href: "/caregiver-info",
    linkLabel: "요양보호사 정보",
  },
];

const principles = [
  "국민건강보험공단·보건복지부·지방자치단체가 공개한 자료와 고시를 기준으로 정리합니다.",
  "특정 장기요양기관이나 상품을 광고하거나 추천하지 않습니다. 사이트의 광고는 Google AdSense를 통해 자동으로 게재되며, 광고 수익은 사이트 운영에 사용합니다.",
  "개별 사례에 대한 상담·진단은 제공하지 않습니다. 실제 신청과 이용 여부는 국민건강보험공단과 관할 기관에서 확인하실 수 있도록 안내합니다.",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] text-slate-800">
      <SiteHeader />

      <section className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <p className="inline-flex rounded-full bg-[#E6F4F1] px-3 py-1 text-xs font-medium text-[#0F766E]">돌봄닥 소개</p>
          <h1 className="mt-3 text-2xl font-bold leading-tight text-slate-900 sm:text-4xl">돌봄닥은 이렇게 만듭니다</h1>
          <p className="mt-4 text-sm leading-6 text-slate-700 sm:text-base">
            돌봄닥은 장기요양·가족요양·방문요양을 이용하시는 분과 그 가족, 그리고 요양보호사·사회복지사로 일하시는 분들이
            자주 찾는 정보와 계산기를 한곳에서 확인할 수 있도록 만든 복지 정보 사이트입니다.
          </p>
        </div>

        <section className="mt-5 space-y-4">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-slate-900 sm:text-xl">누가 만들고 있나요</h2>
            <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
              돌봄닥은 현재 재가복지 현장에서 방문요양을 담당하고 있는 사회복지사(경력 4년 차)가 직접 만들고 운영합니다.
              서류와 기준이 자주 바뀌고, 처음에는 어느 자료를 믿어야 할지 막막했던 현장 경험을 바탕으로, 신청자와 신입 실무자가
              알아야 할 내용을 순서대로 정리하고 있습니다.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
              운영자는 한 사람이며, 거창한 기관이나 법인이 아닙니다. 그래서 어려운 용어보다 현장에서 실제로 쓰는 말로 설명하려고 합니다.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-slate-900 sm:text-xl">무엇을 제공하나요</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {services.map((service) => (
                <div key={service.title} className="flex flex-col rounded-xl border border-slate-200 bg-[#FAF9F6] p-4">
                  <h3 className="text-base font-semibold text-slate-900">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-700">{service.description}</p>
                  <Link
                    href={service.href}
                    className="mt-3 text-sm font-semibold text-[#0F766E] hover:underline"
                  >
                    {service.linkLabel} →
                  </Link>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-700 sm:text-base">
              이 밖에도 지원금·감면 제도 안내와 지역별 안내를 제공하고 있으며, 2027년 기준 방문요양 신입 사회복지사 실무 체크리스트
              전자책을 출간 준비 중입니다.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-slate-900 sm:text-xl">돌봄닥이 지키는 원칙</h2>
            <ul className="mt-4 space-y-3">
              {principles.map((principle) => (
                <li key={principle} className="flex gap-3 text-sm leading-6 text-slate-700 sm:text-base">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E6F4F1] text-xs font-bold text-[#0F766E]">
                    ✓
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-xl border border-slate-200 bg-[#FAF9F6] p-4">
              <h3 className="text-base font-semibold text-slate-900">꼭 먼저 확인해 주세요</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                돌봄닥의 모든 안내와 계산기 결과는 참고용입니다. 실제 수급 자격, 등급, 월 한도액, 수가, 본인부담금, 감면 여부는
                국민건강보험공단과 관할 지자체·장기요양기관의 최신 안내를 기준으로 확인하시기 바랍니다.
              </p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-slate-900 sm:text-xl">문의 안내</h2>
            <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
              문의 창구는 현재 준비 중입니다. 이메일·크몽 등 문의 경로가 열리면 이 페이지에 안내하겠습니다.
            </p>
          </article>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">관련 페이지</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Link href="/visit-care-calculator" className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-4 hover:border-[#0F766E]/40 hover:bg-[#E6F4F1]">
              <h3 className="text-base font-semibold text-slate-900">방문요양 계산기</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">방문요양 본인부담금과 예상 급여를 계산해 보세요.</p>
            </Link>
            <Link href="/family-care-calculator" className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-4 hover:border-[#0F766E]/40 hover:bg-[#E6F4F1]">
              <h3 className="text-base font-semibold text-slate-900">가족요양 계산기</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">가족요양 급여를 조건별로 계산해 보세요.</p>
            </Link>
            <Link href="/privacy" className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-4 hover:border-[#0F766E]/40 hover:bg-[#E6F4F1]">
              <h3 className="text-base font-semibold text-slate-900">개인정보처리방침</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">어떤 정보를 어떻게 처리하는지 확인하세요.</p>
            </Link>
            <Link href="/terms" className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-4 hover:border-[#0F766E]/40 hover:bg-[#E6F4F1]">
              <h3 className="text-base font-semibold text-slate-900">이용약관 및 면책 고지</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">정보 이용 시 확인해야 할 기준을 안내합니다.</p>
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
