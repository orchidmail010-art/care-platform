import Link from "next/link";
import SiteHeader from "../../components/site-header";
import MiddleAd from "../../components/ads/middle-ad";
import BottomAd from "../../components/ads/bottom-ad";
import EbookPromo from "../../components/ebook-promo";
import GuideLinks from "../../components/guide-links";
import GuideFaq from "../../components/guide-faq";
import GuideHero from "../../components/guide-hero";
import { GuideCallout, GuideChecklist, GuideSection } from "../../components/guide-ui";
import { guideArticleJsonLd, pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/guides/2027-copayment-guide",
  title: "2027년 장기요양 본인부담금 15%·9%·6%·0% 쉽게 계산하기 (재가·시설 비교) | 돌봄닥",
  description:
    "2027년(고시 제2026-310호 시행) 기준으로 장기요양 본인부담률 재가급여 15%·9%·6%·0%와 시설급여 20%·12%·8%·0%를 비교하고, 4등급 월 한도액 1,462,000원과 방문요양 60분 26,280원·180분 59,190원으로 계산하는 실제 예시 3개를 정리했습니다. 월 한도액 초과분 100% 본인부담과 식사재료비 등 비급여 주의사항도 함께 확인하세요.",
  type: "article",
  publishedTime: "2027-01-02",
  modifiedTime: "2027-01-02",
});

// 2027년 확정 기준 — 보건복지부 고시 제2026-310호(2026.12.31. 발령, 2027.1.1. 시행)
const monthlyLimits = [
  { grade: "1등급", limit: "2,891,400원" },
  { grade: "2등급", limit: "2,682,300원" },
  { grade: "3등급", limit: "1,586,300원" },
  { grade: "4등급", limit: "1,462,000원" },
  { grade: "5등급", limit: "1,254,900원" },
  { grade: "인지지원등급", limit: "700,200원" },
];

const visitCareRates = [
  { time: "30분 이상", fee: "18,110원" },
  { time: "60분 이상", fee: "26,280원" },
  { time: "90분 이상", fee: "35,420원" },
  { time: "120분 이상", fee: "45,080원" },
  { time: "150분 이상", fee: "52,560원" },
  { time: "180분 이상", fee: "59,190원" },
  { time: "210분 이상", fee: "65,940원" },
  { time: "240분 이상", fee: "72,740원" },
];

const rateRows = [
  {
    type: "재가급여",
    detail: "방문요양·방문목욕·방문간호·주야간보호·단기보호·복지용구",
    general: "15%",
    reduction40: "9%",
    reduction60: "6%",
    basic: "0% (면제)",
  },
  {
    type: "시설급여",
    detail: "노인요양시설·노인요양공동생활가정",
    general: "20%",
    reduction40: "12%",
    reduction60: "8%",
    basic: "0% (면제)",
  },
];

const sameUsageByStatus = [
  { status: "일반", rate: "15%", copay: "88,785원", nhis: "503,115원" },
  { status: "감경 40%", rate: "9%", copay: "53,271원", nhis: "538,629원" },
  { status: "감경 60%", rate: "6%", copay: "35,514원", nhis: "556,386원" },
  { status: "기초생활수급자", rate: "0% (면제)", copay: "0원", nhis: "591,900원" },
];

const formulaSteps = [
  <>
    <strong className="font-semibold text-stone-900">등급별 2027년 월 한도액을 확인합니다.</strong> 4등급은 1,462,000원, 1등급은 2,891,400원입니다.
  </>,
  <>
    <strong className="font-semibold text-stone-900">이용한 급여비용을 합산합니다.</strong> 방문요양은 시간 구간별 수가 × 월 이용 횟수이고, 유급휴일 가산
    등 해당 가산이 있으면 함께 더합니다.
  </>,
  <>
    <strong className="font-semibold text-stone-900">월 한도액과 비교해 나눕니다.</strong> 합산 금액이 한도액보다 작으면 전액이 &lsquo;한도 내 금액&rsquo;이고,
    넘으면 한도액까지가 한도 내 금액, 나머지가 &lsquo;초과 금액&rsquo;입니다.
  </>,
  <>
    <strong className="font-semibold text-stone-900">한도 내 금액에 본인부담률을 곱하고 초과 금액을 더합니다.</strong> 원 단위는 반올림하며, 공단 부담금은 한도 내
    금액에서 한도 내 본인부담금을 뺀 금액입니다.
  </>,
];

const excessChecklist = [
  <>
    <strong className="font-semibold text-stone-900">월 한도액을 넘은 급여비용은 100% 본인이 부담합니다.</strong> 일반 15%, 감경 9%·6% 어느 자격이든 초과분에는
    같은 비율을 적용하지 않고 전액 본인부담으로 계산합니다.
  </>,
  <>
    <strong className="font-semibold text-stone-900">한도액은 &lsquo;공단이 부담하는 급여의 상한&rsquo;입니다.</strong> 한도액 전부가 본인부담금이 되는 것이 아니라, 실제로
    이용한 급여분에만 본인부담률이 붙습니다.
  </>,
  <>
    <strong className="font-semibold text-stone-900">식사재료비·1인실 사용료 같은 비급여는 별도입니다.</strong> 급여비용에 포함되지 않아 월 한도액과 상관없이 기관에
    직접 납부합니다.
  </>,
  <>
    <strong className="font-semibold text-stone-900">원거리교통비도 월 한도액에 포함되지 않습니다.</strong> 재가급여 월 한도액 제외 항목으로 따로 산정됩니다.
  </>,
  <>
    <strong className="font-semibold text-stone-900">유급휴일 가산은 2027년부터 60%입니다.</strong> 유급휴일에 방문요양급여를 이용하면 수가의 60%(2026년 50%)가
    가산되어 급여비용과 본인부담금이 함께 커집니다(고시 제20조제1항제4호가목).
  </>,
  <>
    <strong className="font-semibold text-stone-900">이용 전에 한도 잔액을 확인합니다.</strong> 월 중간에 한도가 얼마 남았는지, 초과가 예상되는지 기관에 확인하고
    방문 횟수·시간 조정을 미리 상의하세요.
  </>,
];

const faqs = [
  {
    q: "2027년 장기요양 본인부담률은 2026년과 달라지나요?",
    a: "본인부담률은 달라지지 않았습니다. 재가급여는 일반 15%, 감경 40% 9%, 감경 60% 6%, 기초생활수급자(의료급여 수급자) 0% 면제이고, 시설급여는 일반 20%, 감경 40% 12%, 감경 60% 8%, 기초생활수급자 0% 면제입니다. 다만 2027년에는 고시 제2026-310호로 월 한도액과 수가가 올라, 같은 시간을 이용해도 본인부담금이 달라질 수 있습니다.",
  },
  {
    q: "감경 40%와 감경 60%는 어떻게 다른가요?",
    a: "이름은 부담률이 아니라 원래 본인부담금에서 깎아 주는 비율입니다. 재가급여 일반 15% 기준으로 감경 40%는 9%, 감경 60%는 6%가 되고, 시설급여 일반 20% 기준으로는 12%, 8%가 됩니다. 감경 대상 여부는 소득·재산·건강보험료 순위 등에 따라 공단이 정하며, 장기요양기관이나 공단에서 확인할 수 있습니다.",
  },
  {
    q: "월 한도액을 넘으면 초과분은 어떻게 계산되나요?",
    a: "월 한도액을 넘은 급여비용은 공단이 부담하지 않아 100% 본인이 부담합니다. 한도 내 금액에는 본인부담률을 적용하지만, 초과분에는 같은 비율을 적용하지 않고 전액 더합니다. 예를 들어 4등급 일반(15%)으로 180분 방문요양을 월 25회 이용하면 한도 초과분 17,750원이 그대로 본인부담금에 붙습니다.",
  },
  {
    q: "2027년 4등급 월 한도액과 계산 예시를 알려 주세요.",
    a: "2027년 4등급 월 한도액은 1,462,000원입니다. 방문요양 60분 이상 수가 26,280원으로 월 20회 이용하면 총 급여비용은 525,600원이고, 일반 15% 기준 본인부담금은 78,840원입니다. 180분 이상(59,190원) 월 10회라면 총 591,900원으로 일반 88,785원, 감경 40% 53,271원, 감경 60% 35,514원입니다.",
  },
  {
    q: "기초생활수급자는 본인부담금이 정말 0원인가요?",
    a: "기초생활수급자(의료급여 수급자)는 급여비용에 대한 본인부담금이 0%로 면제됩니다. 다만 월 한도액을 넘는 이용분이나 식사재료비 같은 비급여는 급여비용과 달리 별도로 부담이 생길 수 있으므로, 이용 전 기관과 공단에서 확인하는 것이 좋습니다.",
  },
  {
    q: "중증 수급자 가산은 월 한도액에 포함되나요?",
    a: "포함되지 않습니다. 2027년 고시는 제13조제2항제1호·제3호를 신설해 방문요양급여 중증수급자 가산(제19조의2)과 방문목욕급여 중증수급자 가산(제26조의2)을 재가급여 월 한도액에서 빼는 항목으로 정리했습니다. 방문목욕급여 중증수급자 가산은 2027년부터 이 제외 항목에 새로 들어갔습니다.",
  },
];

const articleJsonLd = guideArticleJsonLd({
  path: "/guides/2027-copayment-guide",
  headline: "2027년 장기요양 본인부담금 15%·9%·6%·0% 쉽게 계산하기",
  description:
    "2027년 고시 제2026-310호 기준으로 재가급여 15%·9%·6%·0%와 시설급여 20%·12%·8%·0%를 비교하고, 4등급 월 한도액 1,462,000원과 방문요양 60분 26,280원·180분 59,190원으로 계산하는 예시 3개를 정리했습니다.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  breadcrumbs: [
    { name: "홈", path: "/" },
    { name: "실무 가이드", path: "/guides" },
    { name: "2027년 본인부담금 15%·9%·6%·0% 계산", path: "/guides/2027-copayment-guide" },
  ],
});

export default function CopaymentGuide2027Page() {
  return (
    <main className="min-h-screen flex-1 bg-[#FAF9F6] text-stone-800">
      <SiteHeader />

      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
        />

        <GuideHero
          badge="본인부담·감경"
          h1={
            <>
              2027년 장기요양 본인부담금,
              <br className="hidden sm:block" /> 15%·9%·6%·0% 쉽게 계산하기
            </>
          }
          lead="재가급여는 일반 15%, 감경 9%·6%, 기초생활수급자 0%이고 시설급여는 20%·12%·8%·0%로 다릅니다. 2027년 확정 월 한도액과 방문요양 수가를 넣어 실제 계산 예시 3개로 직접 풀어 봤습니다."
          meta={[
            "현직 방문요양 사회복지사 정리",
            "기준: 보건복지부 고시 제2026-310호(2027.1.1. 시행) · 노인장기요양보험법 시행령 제15조의8",
            "참고용 안내 · 최종 기준은 공단 고시 원문 확인",
          ]}
          notice={
            <GuideCallout tone="teal" title="2027년 확정 기준" className="mt-4">
              월 한도액과 방문요양 수가는 2026. 12. 31. 발령 · 2027. 1. 1. 시행 보건복지부 고시 제2026-310호 확정
              수치입니다. 본인부담률(재가 15%·9%·6%·0%, 시설 20%·12%·8%·0%)은 2027년에도 그대로 적용됩니다.
            </GuideCallout>
          }
          summary={[
            <>
              재가급여 본인부담률은 일반 <strong className="font-semibold text-stone-900">15%</strong>, 감경 40%{" "}
              <strong className="font-semibold text-stone-900">9%</strong>, 감경 60%{" "}
              <strong className="font-semibold text-stone-900">6%</strong>, 기초생활수급자(의료급여 수급자){" "}
              <strong className="font-semibold text-stone-900">0%</strong>입니다. 시설급여는 일반 20%, 감경 12%·8%, 0%로 재가급여보다
              5%p 높습니다.
            </>,
            <>
              본인부담금 = <strong className="font-semibold text-stone-900">(월 한도액 안에서 이용한 급여비용 × 본인부담률)</strong> +{" "}
              <strong className="font-semibold text-stone-900">(월 한도액을 넘은 금액 × 100%)</strong>으로 계산합니다.
            </>,
            <>
              2027년 4등급 월 한도액 <strong className="font-semibold text-stone-900">1,462,000원</strong>, 방문요양 60분 이상{" "}
              <strong className="font-semibold text-stone-900">26,280원</strong>·180분 이상{" "}
              <strong className="font-semibold text-stone-900">59,190원</strong>으로 계산한 예시 3개와 한도 초과·비급여 주의사항을 아래에
              정리했습니다.
            </>,
          ]}
          toc={[
            { id: "rates", label: "본인부담률 한눈에" },
            { id: "formula", label: "계산 공식" },
            { id: "examples", label: "계산 예시 3개" },
            { id: "over-limit", label: "한도 초과·비급여" },
            { id: "changes", label: "2027년 달라지는 점" },
            { id: "tools", label: "계산기·관련 글" },
            { id: "faq", label: "자주 묻는 질문" },
          ]}
        />

        <div className="mx-auto w-full max-w-4xl space-y-5 px-4 pb-14 pt-4 sm:px-6 sm:pb-20">
          <GuideSection id="rates" eyebrow="2027 확정" title="본인부담률 한눈에 — 재가급여 vs 시설급여">
            <p>
              본인부담률은 <strong className="font-semibold text-stone-900">재가급여</strong>와{" "}
              <strong className="font-semibold text-stone-900">시설급여</strong>로 먼저 나뉘고, 그 안에서 자격(일반·감경·기초생활수급자)에
              따라 달라집니다. 2027년에도 이 비율은 바뀌지 않았습니다.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <caption className="sr-only">2027년 장기요양 재가급여·시설급여 자격별 본인부담률 비교</caption>
                <thead>
                  <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                    <th scope="col" className="py-2 pr-3">
                      구분
                    </th>
                    <th scope="col" className="py-2 pr-3 text-right">
                      일반
                    </th>
                    <th scope="col" className="py-2 pr-3 text-right">
                      감경 40%
                    </th>
                    <th scope="col" className="py-2 pr-3 text-right">
                      감경 60%
                    </th>
                    <th scope="col" className="py-2 text-right">
                      기초생활수급자
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rateRows.map((row) => (
                    <tr key={row.type} className="border-b border-stone-100 last:border-b-0">
                      <th scope="row" className="py-3 pr-3 align-top">
                        <span className="block font-semibold text-stone-800">{row.type}</span>
                        <span className="mt-0.5 block text-xs font-normal leading-5 text-stone-500">{row.detail}</span>
                      </th>
                      <td className="py-3 pr-3 text-right align-top font-bold text-[#0F766E]">{row.general}</td>
                      <td className="py-3 pr-3 text-right align-top text-stone-700">{row.reduction40}</td>
                      <td className="py-3 pr-3 text-right align-top text-stone-700">{row.reduction60}</td>
                      <td className="py-3 text-right align-top text-stone-700">{row.basic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <GuideCallout tone="stone" title="감경 40%·60%는 '부담률'이 아니라 '깎아 주는 비율'입니다" className="mt-4">
              일반 본인부담금에서 각각 40%, 60%를 깎아 준다는 뜻입니다. 그래서 재가급여는 15% → 9%(감경 40%), 15% → 6%(감경 60%)가
              되고, 시설급여는 20% → 12%, 20% → 8%가 됩니다. 기초생활수급자(의료급여 수급자)는 급여비용 본인부담이 면제(0%)됩니다.
            </GuideCallout>

            <p className="mt-3 text-xs leading-6 text-stone-500">
              근거: 노인장기요양보험법 시행령 제15조의8(재가급여 15%, 시설급여 20%), 「장기요양 본인부담금 감경에 관한 고시」(감경 대상).
              감경 대상 여부는 소득·재산·건강보험료 순위 등에 따라 공단이 정하며, 장기요양기관이나 공단에서 확인할 수 있습니다.
            </p>
          </GuideSection>

          <GuideSection id="formula" eyebrow="계산 순서" title="본인부담금 계산 공식 — 4단계면 끝">
            <GuideCallout tone="teal" title="계산 공식">
              본인부담금 = (월 한도액 안에서 이용한 급여비용 × 본인부담률) + (월 한도액을 넘은 급여비용 × 100%)
            </GuideCallout>

            <div className="mt-4">
              <GuideChecklist items={formulaSteps} />
            </div>

            <h3 className="mt-6 text-sm font-bold text-stone-900">2027년 재가급여 월 한도액 (고시 제13조제1항)</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full min-w-[360px] border-collapse text-left text-sm">
                <caption className="sr-only">2027년 등급별 재가급여 월 한도액 확정 금액</caption>
                <thead>
                  <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                    <th scope="col" className="py-2 pr-3">
                      등급
                    </th>
                    <th scope="col" className="py-2 text-right">
                      월 한도액
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyLimits.map((row) => (
                    <tr key={row.grade} className="border-b border-stone-100 last:border-b-0">
                      <th scope="row" className="py-2.5 pr-3 font-semibold text-stone-800">
                        {row.grade}
                      </th>
                      <td className="py-2.5 text-right font-bold text-[#0F766E]">{row.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-6 text-sm font-bold text-stone-900">2027년 방문요양 시간별 수가 (고시 제18조)</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full min-w-[360px] border-collapse text-left text-sm">
                <caption className="sr-only">2027년 방문요양급여 시간 구간별 수가 확정 금액</caption>
                <thead>
                  <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                    <th scope="col" className="py-2 pr-3">
                      이용시간
                    </th>
                    <th scope="col" className="py-2 text-right">
                      수가
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visitCareRates.map((row) => (
                    <tr key={row.time} className="border-b border-stone-100 last:border-b-0">
                      <th scope="row" className="py-2.5 pr-3 font-semibold text-stone-800">
                        {row.time}
                      </th>
                      <td className="py-2.5 text-right font-bold text-[#0F766E]">{row.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-stone-500">
              2026년 대비 월 한도액은 4등급 1,409,700원 → 1,462,000원, 1등급 2,512,900원 → 2,891,400원으로 올랐고, 방문요양 수가도 60분
              이상 25,320원 → 26,280원, 180분 이상 57,020원 → 59,190원으로 인상됐습니다.
            </p>
          </GuideSection>

          <MiddleAd />

          <GuideSection id="examples" eyebrow="2027 확정 수치로 계산" title="실제 계산 예시 3개">
            <div className="space-y-4">
              <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 sm:p-5">
                <p className="text-xs font-bold tracking-wider text-[#0F766E]">예시 1 · 한도 내 이용</p>
                <h3 className="mt-1 text-base font-bold leading-snug text-stone-900 [word-break:keep-all]">
                  4등급 · 일반(15%) · 방문요양 60분 월 20회
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm leading-7 text-stone-700">
                  <li>① 2027년 4등급 월 한도액: 1,462,000원</li>
                  <li>② 방문요양 60분 이상 수가: 26,280원</li>
                  <li>
                    ③ 월 급여비용: 26,280원 × 20회 = <strong className="font-semibold text-stone-900">525,600원</strong> (한도액 이내)
                  </li>
                  <li>
                    ④ 본인부담금: 525,600원 × 15% ={" "}
                    <strong className="font-semibold text-[#0F766E]">78,840원</strong>
                  </li>
                  <li>공단 부담금: 525,600원 − 78,840원 = 446,760원</li>
                </ul>
                <p className="mt-2 text-xs leading-6 text-stone-500">
                  4등급 한도액의 약 36%만 쓴 경우로, 월 한도액 초과분은 없습니다.
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 sm:p-5">
                <p className="text-xs font-bold tracking-wider text-[#0F766E]">예시 2 · 같은 이용량, 자격별 비교</p>
                <h3 className="mt-1 text-base font-bold leading-snug text-stone-900 [word-break:keep-all]">
                  4등급 · 방문요양 180분 월 10회 → 일반·감경·기초수급 비교
                </h3>
                <p className="mt-3 text-sm leading-7 text-stone-700">
                  180분 이상 수가 59,190원 × 10회 = <strong className="font-semibold text-stone-900">591,900원</strong> (4등급 한도액
                  1,462,000원 이내). 같은 급여비용에 자격별 본인부담률만 바꿔 계산하면 다음과 같습니다.
                </p>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                    <caption className="sr-only">591,900원 급여비용에 대한 자격별 본인부담금과 공단 부담금</caption>
                    <thead>
                      <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                        <th scope="col" className="py-2 pr-3">
                          자격
                        </th>
                        <th scope="col" className="py-2 pr-3 text-right">
                          본인부담률
                        </th>
                        <th scope="col" className="py-2 pr-3 text-right">
                          본인부담금
                        </th>
                        <th scope="col" className="py-2 text-right">
                          공단 부담금
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {sameUsageByStatus.map((row) => (
                        <tr key={row.status} className="border-b border-stone-200/60 last:border-b-0">
                          <th scope="row" className="py-2.5 pr-3 font-semibold text-stone-800">
                            {row.status}
                          </th>
                          <td className="py-2.5 pr-3 text-right text-stone-600">{row.rate}</td>
                          <td className="py-2.5 pr-3 text-right font-bold text-[#0F766E]">{row.copay}</td>
                          <td className="py-2.5 text-right text-stone-600">{row.nhis}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-xs leading-6 text-stone-500">
                  감경 60% 대상자는 일반 부담금 88,785원의 40% 수준인 35,514원만 부담합니다.
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 sm:p-5">
                <p className="text-xs font-bold tracking-wider text-[#0F766E]">예시 3 · 월 한도액 초과</p>
                <h3 className="mt-1 text-base font-bold leading-snug text-stone-900 [word-break:keep-all]">
                  4등급 · 일반(15%) · 방문요양 180분 월 25회
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm leading-7 text-stone-700">
                  <li>① 월 급여비용: 59,190원 × 25회 = 1,479,750원</li>
                  <li>② 4등급 월 한도액 1,462,000원 → 한도 내 1,462,000원, 초과 17,750원</li>
                  <li>
                    ③ 한도 내 본인부담금: 1,462,000원 × 15% = <strong className="font-semibold text-stone-900">219,300원</strong>
                  </li>
                  <li>④ 한도 초과분: 17,750원 × 100% = 17,750원</li>
                  <li>
                    본인부담금 합계: 219,300원 + 17,750원 ={" "}
                    <strong className="font-semibold text-[#0F766E]">237,050원</strong>
                  </li>
                  <li>공단 부담금: 1,462,000원 − 219,300원 = 1,242,700원</li>
                </ul>
                <GuideCallout tone="amber" title="한도액을 넘긴 한 번의 차이" className="mt-3">
                  같은 조건으로 월 24회(1,420,560원)만 이용하면 한도 안이라 본인부담금이 213,084원입니다. 25회째 한 번 때문에 초과분 17,750원이
                  100% 본인부담으로 붙어 23,966원이 더 늘어납니다.
                </GuideCallout>
              </div>
            </div>
          </GuideSection>

          <GuideSection id="over-limit" eyebrow="계산 전 확인" title="월 한도액 초과·비급여, 여기서 많이 갈립니다">
            <GuideChecklist items={excessChecklist} />
          </GuideSection>

          <GuideSection id="changes" eyebrow="제도 변경" title="2027년부터 달라지는 점 — 중증 수급자 가산은 월 한도액 제외">
            <p>
              2027년 고시는 제13조제2항에 제1호와 제3호를 신설해{" "}
              <strong className="font-semibold text-stone-900">방문요양급여 중증수급자 가산(제19조의2)</strong>과{" "}
              <strong className="font-semibold text-stone-900">방문목욕급여 중증수급자 가산(제26조의2)</strong>을 재가급여 월 한도액에 포함되지
              않는 항목으로 정리했습니다. 방문요양 중증수급자 가산은 종전 제6호에서 제1호로 자리를 옮겼고, 방문목욕급여 중증수급자 가산은
              2027년부터 월 한도액 제외 항목에 새로 들어갔습니다.
            </p>
            <p className="mt-3">
              두 가산은 월 한도액 계산과 별도로 산정됩니다. 월 한도액을 다 쓴 달이라도 중증 수급자 가산 대상이면 청구와 본인부담 안내가
              달라질 수 있으니, 한도 계산 시 가산을 한도액 안에 넣어 세지 않도록 주의하세요.
            </p>
            <GuideCallout tone="stone" className="mt-4">
              중증 수급자 가산의 구체 금액은 이번 개정 고시 문서에 실려 있지 않아 이 글에서 추정하지 않았습니다. 금액과 적용 조건은 공단
              청구 안내와 고시 원문에서 확인해 주세요.
            </GuideCallout>
          </GuideSection>

          <BottomAd />

          <GuideSection id="tools" eyebrow="바로 계산" title="계산기와 함께 보면 좋은 글">
            <p>
              아래 계산기는 모두 보건복지부 고시 제2026-310호(2027.1.1. 시행) 확정 월 한도액과 방문요양 수가를 반영합니다. 등급·시간·횟수와
              본인부담률을 넣으면 한도 초과분까지 같은 방식으로 계산해 줍니다.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <Link
                href="/visit-care-calculator"
                className="group rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 transition hover:border-teal-200 hover:bg-teal-50/50"
              >
                <p className="text-sm font-bold text-stone-900">방문요양 계산기</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">등급·시간·횟수별 예상 본인부담금과 공단 부담금</p>
              </Link>
              <Link
                href="/family-care-calculator"
                className="group rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 transition hover:border-teal-200 hover:bg-teal-50/50"
              >
                <p className="text-sm font-bold text-stone-900">가족요양 계산기</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">60분형·90분형 예상 급여와 감경·기초수급 부담률</p>
              </Link>
              <Link
                href="/guides/2027-ltc-preview"
                className="group rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 transition hover:border-teal-200 hover:bg-teal-50/50"
              >
                <p className="text-sm font-bold text-stone-900">2027년 확정 수가·월 한도액</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">고시 제2026-310호 월 한도액·방문요양·방문목욕 수가 정리</p>
              </Link>
            </div>
            <p className="mt-3 text-xs leading-6 text-stone-500">
              계산 결과는 입력값 기준 예상 금액입니다. 실제 청구 금액은 공단의 자격 확인(감경 여부), 기관의 실제 제공 기록, 가산 적용 여부에
              따라 달라질 수 있습니다.
            </p>
          </GuideSection>

          <GuideFaq items={faqs} intro="2027년 본인부담금 계산 전에 가장 많이 묻는 질문 6가지를 모았습니다." />

          <GuideSection eyebrow="참고 자료" title="이 글의 기준이 된 자료">
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-stone-600">
              <li>
                보건복지부 고시 제2026-310호 「장기요양급여 제공기준 및 급여비용 산정방법 등에 관한 고시」 일부개정 (2026.12.31. 발령,
                2027.1.1. 시행. 제13조·제18조·제20조 개정분 반영)
              </li>
              <li>
                노인장기요양보험법 시행령 제15조의8(본인부담금) — 재가급여 15%, 시설급여 20% (2027.1.1. 시행)
              </li>
              <li>「장기요양 본인부담금 감경에 관한 고시」 — 감경 40%·60% 대상 및 기초생활수급자(의료급여 수급자) 면제</li>
              <li>보건복지부 보도자료 「중증 어르신 재가 돌봄 월 이용 한도액 최대 37만 원 인상」(2026.10.30. 제5차 장기요양위원회 의결 2027년 수가)</li>
            </ul>
            <GuideCallout tone="stone" className="mt-4">
              이 글의 계산 예시는 모두 가상의 이용 조건으로 계산한 참고용 예시입니다. 실제 급여와 본인부담금은 고시 원문과 개별 수급자의
              자격에 따라 달라집니다. 이 글은 국민건강보험공단·보건복지부의 공식 페이지가 아닙니다.
            </GuideCallout>
          </GuideSection>

          <GuideLinks currentHref="/guides/2027-copayment-guide" heading="함께 보면 좋은 실무 가이드" />

          <EbookPromo variant="teal" />
        </div>
      </article>
    </main>
  );
}
