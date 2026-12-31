import Link from "next/link";
import SiteHeader from "../../components/site-header";
import MiddleAd from "../../components/ads/middle-ad";
import BottomAd from "../../components/ads/bottom-ad";
import EbookPromo from "../../components/ebook-promo";
import GuideLinks from "../../components/guide-links";
import GuideFaq from "../../components/guide-faq";
import GuideHero from "../../components/guide-hero";
import { GuideCallout, GuideChecklist, GuideSection } from "../../components/guide-ui";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/guides/2027-ltc-preview",
  title: "2027년 장기요양 수가·재가 월 한도액 확정 (고시 제2026-310호) | 돌봄닥",
  description:
    "보건복지부 고시 제2026-310호(2026.12.31. 발령, 2027.1.1. 시행) 확정 기준으로 2027년 재가급여 월 한도액(1등급 2,891,400원~인지지원등급 700,200원), 방문요양 시간별 수가(30분 18,110원~240분 72,740원), 방문목욕 수가(차량 내 92,140원·가정 내 83,070원·차량 미이용 51,870원)와 인건비 지출비율 87.2%, 유급휴일 가산 60%를 정리했습니다.",
  type: "article",
  publishedTime: "2026-12-31",
  modifiedTime: "2026-12-31",
});

const monthlyLimits = [
  { grade: "1등급", y2026: "2,512,900원", y2027: "2,891,400원", diff: "+378,500원" },
  { grade: "2등급", y2026: "2,331,200원", y2027: "2,682,300원", diff: "+351,100원" },
  { grade: "3등급", y2026: "1,528,200원", y2027: "1,586,300원", diff: "+58,100원" },
  { grade: "4등급", y2026: "1,409,700원", y2027: "1,462,000원", diff: "+52,300원" },
  { grade: "5등급", y2026: "1,208,900원", y2027: "1,254,900원", diff: "+46,000원" },
  { grade: "인지지원등급", y2026: "676,320원", y2027: "700,200원", diff: "+23,880원" },
];

const visitRates = [
  { code: "가-1", time: "30분 이상", y2026: "17,450원", y2027: "18,110원", diff: "+660원" },
  { code: "가-2", time: "60분 이상", y2026: "25,320원", y2027: "26,280원", diff: "+960원" },
  { code: "가-3", time: "90분 이상", y2026: "34,120원", y2027: "35,420원", diff: "+1,300원" },
  { code: "가-4", time: "120분 이상", y2026: "43,430원", y2027: "45,080원", diff: "+1,650원" },
  { code: "가-5", time: "150분 이상", y2026: "50,640원", y2027: "52,560원", diff: "+1,920원" },
  { code: "가-6", time: "180분 이상", y2026: "57,020원", y2027: "59,190원", diff: "+2,170원" },
  { code: "가-7", time: "210분 이상", y2026: "63,530원", y2027: "65,940원", diff: "+2,410원" },
  { code: "가-8", time: "240분 이상", y2026: "70,080원", y2027: "72,740원", diff: "+2,660원" },
];

const bathRates = [
  { type: "차량 이용 — 차량 내 (60분 이상)", y2026: "88,990원", y2027: "92,140원", diff: "+3,150원", copay15: "13,821원" },
  { type: "차량 이용 — 가정 내 (60분 이상)", y2026: "80,230원", y2027: "83,070원", diff: "+2,840원", copay15: "12,461원" },
  { type: "차량 미이용 (60분 이상)", y2026: "50,100원", y2027: "51,870원", diff: "+1,770원", copay15: "7,781원" },
];

const nursingRates = [
  { type: "15분 이상 ~ 30분 미만", y2026: "42,880원", y2027: "44,300원", diff: "+1,420원" },
  { type: "30분 이상 ~ 60분 미만", y2026: "53,770원", y2027: "55,560원", diff: "+1,790원" },
  { type: "60분 이상", y2026: "64,690원", y2027: "66,840원", diff: "+2,150원" },
];

const distanceRates = [
  { type: "5km 이상 ~ 10km 미만", y2026: "3,400원", y2027: "4,420원", diff: "+1,020원" },
  { type: "10km 이상 ~ 15km 미만", y2026: "5,100원", y2027: "6,630원", diff: "+1,530원" },
  { type: "15km 이상 ~ 20km 미만", y2026: "6,800원", y2027: "8,840원", diff: "+2,040원" },
  { type: "20km 이상 ~ 25km 미만", y2026: "8,500원", y2027: "11,050원", diff: "+2,550원" },
  { type: "25km 이상 ~ 30km 미만", y2026: "10,200원", y2027: "13,260원", diff: "+3,060원" },
  { type: "30km 이상 ~ 35km 미만", y2026: "11,900원", y2027: "15,470원", diff: "+3,570원" },
  { type: "35km 이상", y2026: "13,600원", y2027: "17,680원", diff: "+4,080원" },
];

const staffingRatios = [
  { type: "방문요양", y2026: "87.0%", y2027: "87.2%" },
  { type: "방문목욕", y2026: "49.7%", y2027: "49.9%" },
  { type: "방문간호", y2026: "60.2%", y2027: "60.6%" },
  { type: "주·야간보호", y2026: "48.6%", y2027: "48.8%" },
  { type: "단기보호", y2026: "58.9%", y2027: "59.1%" },
  { type: "노인요양시설", y2026: "62.6%", y2027: "64.7%" },
  { type: "노인요양공동생활가정", y2026: "65.2%", y2027: "65.4%" },
];

const copayExamples = [
  { grade: "1등급", y2026: "376,935원", y2027: "433,710원" },
  { grade: "3등급", y2026: "229,230원", y2027: "237,945원" },
  { grade: "인지지원등급", y2026: "101,448원", y2027: "105,030원" },
];

const checkpoints = [
  <>
    <strong className="font-semibold text-stone-900">확정 고시를 기준으로 봅니다.</strong> 2027년 수가와 재가급여 월 한도액은 2026년
    12월 31일 발령된 보건복지부 고시 제2026-310호로 확정됐고, 2027년 1월 1일부터 시행됩니다. 2026년 10월 30일 제5차
    장기요양위원회 의결 금액과 같은 수치입니다.
  </>,
  <>
    <strong className="font-semibold text-stone-900">급여관리 업무 수행 내역 공단 제출은 2027년 7월 1일부터입니다.</strong> 제57조제1항
    본문과 제69조의2제1항 개정분만 시행일이 따로 정해져 있습니다. 2027년 상반기까지는 종전처럼 급여관리 업무를 수행하면 되고,
    7월 1일부터는 수행 내역을 전자문서교환방식으로 공단에 제출해야 배치 가산을 받을 수 있습니다.
  </>,
  <>
    <strong className="font-semibold text-stone-900">월 한도액이 오르면 이용 계획도 다시 계산합니다.</strong> 등급이 같은 수급자라도
    이용 시간·횟수에 따라 한도 초과 구간이 달라지므로, 인상된 한도액 기준으로 계획서를 다시 점검하세요.
  </>,
  <>
    <strong className="font-semibold text-stone-900">방문목욕은 구분과 시간을 함께 봅니다.</strong> 차량 이용(차량 내·가정 내), 차량
    미이용 구분에 따라 수가가 다르고, 차량 미이용은 40분 미만이면 급여가 산정되지 않습니다.
  </>,
  <>
    <strong className="font-semibold text-stone-900">인지지원등급은 방문목욕 급여 대상이 아닙니다.</strong> 등급별로 이용할 수 있는
    급여 종류가 다르므로, 청구 전 수급자 등급과 급여 종류를 함께 확인하세요.
  </>,
  <>
    <strong className="font-semibold text-stone-900">본인부담률은 자격과 맞춰 대조합니다.</strong> 일반 15%, 감경 40%는 9%, 감경 60%는
    6%입니다. 공단에서 확인한 수급자 자격 정보와 청구서의 부담률이 일치하는지 확인하세요.
  </>,
];

const faqs = [
  {
    q: "2027년 장기요양 수가는 언제 확정됐나요?",
    a: "2026년 12월 31일 발령된 보건복지부 고시 제2026-310호(장기요양급여 제공기준 및 급여비용 산정방법 등에 관한 고시 일부개정)로 확정됐습니다. 2027년 1월 1일부터 시행되며, 금액은 2026년 10월 30일 제5차 장기요양위원회 의결값과 같습니다.",
  },
  {
    q: "1등급 월 한도액은 얼마나 오르나요?",
    a: "2026년 2,512,900원에서 2027년 2,891,400원으로 378,500원 오릅니다. 2등급은 351,100원, 3등급은 58,100원, 4등급은 52,300원, 5등급은 46,000원, 인지지원등급은 23,880원 오릅니다.",
  },
  {
    q: "월 한도액이 오르면 본인부담금도 오르나요?",
    a: "한도액은 급여의 상한선일 뿐 실제 본인부담금은 이용한 급여분에만 부과됩니다. 이용량이 같다면 부담금 변화는 크지 않을 수 있지만, 한도를 꽉 채워 이용하면 일반 15% 기준 1등급은 최대 433,710원, 인지지원등급은 105,030원까지 본인부담금이 발생할 수 있습니다.",
  },
  {
    q: "돌봄닥 계산기는 2027년 금액을 반영하고 있나요?",
    a: "네. 홈 3초 계산기와 방문요양 계산기가 보건복지부 고시 제2026-310호(2027.1.1. 시행) 확정 월 한도액과 방문요양 시간별 수가로 계산됩니다.",
  },
  {
    q: "방문요양 2027년 시간별 수가는 얼마인가요?",
    a: "30분 이상 18,110원, 60분 이상 26,280원, 90분 이상 35,420원, 120분 이상 45,080원, 150분 이상 52,560원, 180분 이상 59,190원, 210분 이상 65,940원, 240분 이상 72,740원입니다.",
  },
  {
    q: "유급휴일에 방문요양을 제공하면 가산이 달라지나요?",
    a: "네. 제20조제1항제4호에 따라 유급휴일에 방문요양급여를 제공하면 2027년부터 수가의 60%를 가산합니다(2026년 50%). 방문간호급여는 50% 가산이고, 종일방문요양급여도 유급휴일 가산율이 60%로 오릅니다.",
  },
  {
    q: "중증 수급자 가산은 월 한도액에 포함되나요?",
    a: "포함되지 않습니다. 제13조제2항제1호와 제3호에 따라 방문요양급여 중증수급자 가산과 방문목욕급여 중증수급자 가산은 월 한도액과 별도로 산정됩니다. 이번 개정으로 방문목욕급여 중증수급자 가산이 월 한도액 제외 항목에 새로 들어갔습니다.",
  },
  {
    q: "급여관리 업무 수행 내역 공단 제출은 언제부터 해야 하나요?",
    a: "2027년 7월 1일부터입니다. 고시 본문은 2027년 1월 1일 시행이지만, 제57조제1항 본문과 제69조의2제1항(급여관리 업무 수행 내역의 전자문서교환방식 공단 제출)은 부칙에 따라 2027년 7월 1일부터 시행됩니다.",
  },
];

export default function LtcPreview2027Page() {
  return (
    <main className="min-h-screen flex-1 bg-[#FAF9F6] text-stone-800">
      <SiteHeader />

      <article>
        <GuideHero
          badge="2027 수가·한도액 확정"
          h1={
            <>
              2027년 장기요양 수가·재가 월 한도액,
              <br className="hidden sm:block" /> 확정 고시로 정리
            </>
          }
          lead="보건복지부 고시 제2026-310호(2026.12.31. 발령, 2027.1.1. 시행) 확정 수치로 2027년 재가급여 월 한도액, 방문요양 시간별 수가, 방문목욕 수가와 함께 달라지는 제도를 정리했습니다."
          meta={["현직 방문요양 사회복지사 정리", "기준: 보건복지부 고시 제2026-310호(2027.1.1. 시행)", "참고용 안내 · 최종 기준은 공단 고시 원문 확인"]}
          notice={
            <GuideCallout tone="teal" title="확정 고시 반영" className="mt-4">
              2026. 12. 31. 발령 · 2027. 1. 1. 시행 보건복지부 고시 제2026-310호 확정 수치입니다.
            </GuideCallout>
          }
          summary={[
            <>
              2027년 재가급여 월 한도액(확정)은 1등급 <strong className="font-semibold text-stone-900">2,891,400원</strong>부터
              인지지원등급 <strong className="font-semibold text-stone-900">700,200원</strong>까지입니다.
            </>,
            <>
              방문요양 60분 이상 수가(확정)는 <strong className="font-semibold text-stone-900">26,280원</strong>, 방문목욕 60분 이상 수가는
              차량 내 <strong className="font-semibold text-stone-900">92,140원</strong>, 가정 내{" "}
              <strong className="font-semibold text-stone-900">83,070원</strong>, 차량 미이용{" "}
              <strong className="font-semibold text-stone-900">51,870원</strong>입니다.
            </>,
            <>방문요양 인건비 지출비율은 87.2%, 유급휴일 가산율은 60%로 오릅니다. 급여관리 업무 수행 내역 공단 제출은 2027년 7월 1일부터입니다.</>,
          ]}
          toc={[
            { id: "monthly-limit", label: "재가 월 한도액" },
            { id: "visit-care", label: "방문요양 수가" },
            { id: "bath-visit", label: "방문목욕 수가" },
            { id: "other-rates", label: "방문간호·교통비·종일방문요양" },
            { id: "changes", label: "달라지는 제도" },
            { id: "copay", label: "본인부담금 영향" },
            { id: "checklist", label: "적용 체크포인트" },
            { id: "faq", label: "자주 묻는 질문" },
          ]}
        />

        <div className="mx-auto w-full max-w-4xl space-y-5 px-4 pb-14 pt-4 sm:px-6 sm:pb-20">
          <GuideSection id="monthly-limit" eyebrow="2027 확정" title="2027년 재가급여 월 한도액 (2026년 대비)">
            <p>
              월 한도액은 등급별로 한 달 동안 장기요양급여를 이용할 수 있는 최대 금액입니다. 2027년 확정 한도액은 2026년과 비교해 1·2등급이
              35만~38만 원, 3등급 이하와 인지지원등급이 2만~6만 원 정도 오르는 구조입니다.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <caption className="sr-only">2027년 재가급여 월 한도액 확정 금액과 2026년 대비 증감</caption>
                <thead>
                  <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                    <th scope="col" className="py-2 pr-3">등급</th>
                    <th scope="col" className="py-2 pr-3 text-right">2026년 기준</th>
                    <th scope="col" className="py-2 pr-3 text-right">2027년 확정</th>
                    <th scope="col" className="py-2 text-right">증감</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyLimits.map((row) => (
                    <tr key={row.grade} className="border-b border-stone-100 last:border-b-0">
                      <th scope="row" className="py-3 pr-3 font-semibold text-stone-800">{row.grade}</th>
                      <td className="py-3 pr-3 text-right text-stone-500">{row.y2026}</td>
                      <td className="py-3 pr-3 text-right font-bold text-[#0F766E]">{row.y2027}</td>
                      <td className="py-3 text-right text-stone-600">{row.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <GuideCallout tone="stone" className="mt-4">
              인지지원등급은 방문목욕 급여 대상이 아닙니다. 월 한도액이 있어도 등급별로 이용할 수 있는 급여 종류가 다르므로, 청구 전에
              수급자 등급과 급여 종류를 함께 확인해야 합니다.
            </GuideCallout>
          </GuideSection>

          <GuideSection id="visit-care" eyebrow="2027 확정" title="2027년 방문요양 시간별 수가 (제18조)">
            <p>
              방문요양급여는 요양보호사 1인이 수급자의 가정을 방문해 제공한 시간 구간에 따라 수가가 정해집니다. 2026년과 비교해 30분 이상은
              660원, 240분 이상은 2,660원 올랐습니다.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <caption className="sr-only">2027년 방문요양급여 시간별 수가 확정 금액과 2026년 대비 증감</caption>
                <thead>
                  <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                    <th scope="col" className="py-2 pr-3">분류</th>
                    <th scope="col" className="py-2 pr-3">이용시간</th>
                    <th scope="col" className="py-2 pr-3 text-right">2026년 기준</th>
                    <th scope="col" className="py-2 pr-3 text-right">2027년 확정</th>
                    <th scope="col" className="py-2 text-right">증감</th>
                  </tr>
                </thead>
                <tbody>
                  {visitRates.map((row) => (
                    <tr key={row.code} className="border-b border-stone-100 last:border-b-0">
                      <td className="py-2.5 pr-3 text-stone-500">{row.code}</td>
                      <th scope="row" className="py-2.5 pr-3 font-semibold text-stone-800">{row.time}</th>
                      <td className="py-2.5 pr-3 text-right text-stone-500">{row.y2026}</td>
                      <td className="py-2.5 pr-3 text-right font-bold text-[#0F766E]">{row.y2027}</td>
                      <td className="py-2.5 text-right text-stone-600">{row.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-3 text-xs leading-6 text-stone-500">
              유급휴일에 방문요양급여를 제공한 경우에는 제20조제1항제4호에 따라 위 수가의 60%(2026년 50%)를 가산합니다.
            </p>
          </GuideSection>

          <MiddleAd />

          <GuideSection id="bath-visit" eyebrow="2027 확정" title="2027년 방문목욕 수가 — 60분 이상, 이용 구분별">
            <p>
              방문목욕은 차량 이용 여부와 제공 장소, 제공 시간에 따라 수가가 달라집니다. 아래 표는 60분 이상 제공 기준 확정 수가이며,
              본인부담금은 일반 15% 기준으로 단순 계산한 값입니다.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <caption className="sr-only">2027년 방문목욕 60분 이상 수가 확정 금액과 2026년 대비 증감, 일반 15% 기준 본인부담금</caption>
                <thead>
                  <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                    <th scope="col" className="py-2 pr-3">구분</th>
                    <th scope="col" className="py-2 pr-3 text-right">2026년 기준</th>
                    <th scope="col" className="py-2 pr-3 text-right">2027년 확정</th>
                    <th scope="col" className="py-2 pr-3 text-right">증감</th>
                    <th scope="col" className="py-2 text-right">본인부담금 15%</th>
                  </tr>
                </thead>
                <tbody>
                  {bathRates.map((row) => (
                    <tr key={row.type} className="border-b border-stone-100 last:border-b-0">
                      <th scope="row" className="py-3 pr-3 font-semibold text-stone-800">{row.type}</th>
                      <td className="py-3 pr-3 text-right text-stone-500">{row.y2026}</td>
                      <td className="py-3 pr-3 text-right font-bold text-[#0F766E]">{row.y2027}</td>
                      <td className="py-3 pr-3 text-right text-stone-600">{row.diff}</td>
                      <td className="py-3 text-right text-stone-600">{row.copay15}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-7 text-stone-600">
              <li>차량 미이용 방문목욕은 40분 미만이면 급여가 산정되지 않고, 40분 이상 60분 미만은 60분 이상 수가의 80% 비율로 산정됩니다.</li>
              <li>전 과정을 요양보호사 1인이 단독 제공하면 급여가 전액 미산정됩니다. 차량 미이용에 한해 수치심을 사유로 &lsquo;몸 씻기&rsquo; 과정만 1인 제공한 경우 등 예외 요건은 기록지에 사유를 남겨야 합니다.</li>
              <li>방문목욕급여 중증수급자 가산은 2027년부터 월 한도액에 포함되지 않는 별도 항목으로 정비됐습니다.</li>
            </ul>
          </GuideSection>

          <GuideSection id="other-rates" eyebrow="2027 확정" title="방문간호·원거리교통비·종일방문요양">
            <p>
              같은 고시에서 함께 바뀐 수가입니다. 방문요양 청구와 직접 엮이는 원거리교통비, 종일방문요양(장기요양가족휴가제) 급여도 같이
              확인해 두세요.
            </p>

            <h3 className="mt-5 text-sm font-bold text-stone-900">방문간호 수가 (제28조제1항)</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <caption className="sr-only">2027년 방문간호 수가 확정 금액과 2026년 대비 증감</caption>
                <thead>
                  <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                    <th scope="col" className="py-2 pr-3">분류</th>
                    <th scope="col" className="py-2 pr-3 text-right">2026년 기준</th>
                    <th scope="col" className="py-2 pr-3 text-right">2027년 확정</th>
                    <th scope="col" className="py-2 text-right">증감</th>
                  </tr>
                </thead>
                <tbody>
                  {nursingRates.map((row) => (
                    <tr key={row.type} className="border-b border-stone-100 last:border-b-0">
                      <th scope="row" className="py-2.5 pr-3 font-semibold text-stone-800">{row.type}</th>
                      <td className="py-2.5 pr-3 text-right text-stone-500">{row.y2026}</td>
                      <td className="py-2.5 pr-3 text-right font-bold text-[#0F766E]">{row.y2027}</td>
                      <td className="py-2.5 text-right text-stone-600">{row.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-6 text-sm font-bold text-stone-900">원거리교통비 (제21조제1항, 방문당)</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <caption className="sr-only">2027년 원거리교통비 확정 금액과 2026년 대비 증감</caption>
                <thead>
                  <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                    <th scope="col" className="py-2 pr-3">거리</th>
                    <th scope="col" className="py-2 pr-3 text-right">2026년 기준</th>
                    <th scope="col" className="py-2 pr-3 text-right">2027년 확정</th>
                    <th scope="col" className="py-2 text-right">증감</th>
                  </tr>
                </thead>
                <tbody>
                  {distanceRates.map((row) => (
                    <tr key={row.type} className="border-b border-stone-100 last:border-b-0">
                      <th scope="row" className="py-2.5 pr-3 font-semibold text-stone-800">{row.type}</th>
                      <td className="py-2.5 pr-3 text-right text-stone-500">{row.y2026}</td>
                      <td className="py-2.5 pr-3 text-right font-bold text-[#0F766E]">{row.y2027}</td>
                      <td className="py-2.5 text-right text-stone-600">{row.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-stone-500">
              원거리교통비는 제1항에 따른 방문요양·방문간호급여의 월 한도액에 포함되지 않습니다.
            </p>

            <h3 className="mt-6 text-sm font-bold text-stone-900">종일방문요양급여 (제36조의3제2항)</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-7 text-stone-600">
              <li>1회당 기본 급여비용: 2026년 98,860원 → 2027년 <strong className="font-semibold text-stone-900">114,630원</strong></li>
              <li>1회 제공당 가산금: 2026년 78,820원 → 2027년 <strong className="font-semibold text-stone-900">91,400원</strong> (수급자 부담 없음)</li>
              <li>유급휴일 가산율: 2026년 50% → 2027년 <strong className="font-semibold text-stone-900">60%</strong></li>
            </ul>
          </GuideSection>

          <GuideSection id="changes" eyebrow="제도 변경" title="2027년에 함께 달라지는 제도">
            <h3 className="text-sm font-bold text-stone-900">인건비 지출비율 (제11조의2제1항)</h3>
            <p className="mt-1 text-sm leading-7 text-stone-600">
              급여유형별 인건비 지출비율이 소폭 올랐습니다. 방문요양은 87.0%에서 87.2%로 오릅니다.
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[360px] border-collapse text-left text-sm">
                <caption className="sr-only">2027년 급여유형별 인건비 지출비율 확정 값과 2026년 비교</caption>
                <thead>
                  <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                    <th scope="col" className="py-2 pr-3">급여유형</th>
                    <th scope="col" className="py-2 pr-3 text-right">2026년 기준</th>
                    <th scope="col" className="py-2 text-right">2027년 확정</th>
                  </tr>
                </thead>
                <tbody>
                  {staffingRatios.map((row) => (
                    <tr key={row.type} className="border-b border-stone-100 last:border-b-0">
                      <th scope="row" className="py-2.5 pr-3 font-semibold text-stone-800">{row.type}</th>
                      <td className="py-2.5 pr-3 text-right text-stone-500">{row.y2026}</td>
                      <td className="py-2.5 text-right font-bold text-[#0F766E]">{row.y2027}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4">
                <h3 className="text-sm font-bold text-stone-900">유급휴일 가산율 인상 (제20조제1항제4호)</h3>
                <p className="mt-1 text-sm leading-7 text-stone-600">
                  유급휴일에 급여를 제공한 경우 방문요양급여는 수가의 50%에서 <strong className="font-semibold text-stone-900">60%</strong>로
                  오르고, 방문간호급여는 50%를 가산합니다. 종일방문요양급여(제36조의3제2항제1호다목)의 유급휴일 가산율도 50%에서 60%로
                  올랐고, 종전 &lsquo;근로자의 날&rsquo; 문구는 유급휴일로 정리됐습니다.
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4">
                <h3 className="text-sm font-bold text-stone-900">중증 수급자 가산, 월 한도액에서 제외 (제13조제2항제1호·제3호)</h3>
                <p className="mt-1 text-sm leading-7 text-stone-600">
                  방문요양급여 중증수급자 가산(제19조의2)과 방문목욕급여 중증수급자 가산(제26조의2)은 재가급여 월 한도액에 포함되지 않는
                  항목으로 정비됐습니다. 방문목욕급여 중증수급자 가산은 이번 개정에서 월 한도액 제외 항목에 새로 들어갔습니다.
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4">
                <h3 className="text-sm font-bold text-stone-900">급여관리 업무 수행 내역 공단 제출 의무화 (제57조·제69조의2)</h3>
                <p className="mt-1 text-sm leading-7 text-stone-600">
                  방문요양 사회복지사 등 배치 가산(제57조)은 급여관리 업무를 수행하고 그 수행 내역을 전자문서교환방식으로 공단에 제출해야
                  급여비용을 가산하도록 바뀌었습니다. 제69조의2제1항도 급여관리 업무를 수행한 뒤 수행 내역을 전자문서교환방식으로 공단에
                  제출하도록 정비됐습니다. 다만 이 두 조항은 부칙에 따라 <strong className="font-semibold text-stone-900">2027년 7월 1일</strong>부터
                  시행됩니다.
                </p>
              </div>
            </div>
          </GuideSection>

          <GuideSection id="copay" eyebrow="내 부담금에 미치는 영향" title="월 한도액이 오르면 본인부담금은 어떻게 달라지나">
            <p>
              본인부담금은 <strong className="font-semibold text-stone-900">(한도 내 급여 × 본인부담률) + 한도 초과분</strong>으로
              계산합니다. 한도액이 오르면 같은 시간을 이용해도 한도를 넘어 전액 본인부담이 되는 구간이 줄어듭니다. 반대로 한도를 꽉 채워
              이용하면 본인부담금 자체는 늘어날 수 있습니다.
            </p>

            <GuideCallout tone="teal" title="한도를 전부 사용했을 때의 본인부담금 계산 예시 (일반 15% 기준)" className="mt-4">
              <div className="mt-2 overflow-x-auto">
                <table className="w-full min-w-[360px] border-collapse text-left text-sm text-teal-950">
                  <thead>
                    <tr className="border-b border-teal-200/70 text-xs font-semibold text-teal-800">
                      <th scope="col" className="py-2 pr-3">등급</th>
                      <th scope="col" className="py-2 pr-3 text-right">2026년 기준</th>
                      <th scope="col" className="py-2 text-right">2027년 확정</th>
                    </tr>
                  </thead>
                  <tbody>
                    {copayExamples.map((row) => (
                      <tr key={row.grade} className="border-b border-teal-200/40 last:border-b-0">
                        <th scope="row" className="py-2.5 pr-3 font-semibold">{row.grade}</th>
                        <td className="py-2.5 pr-3 text-right">{row.y2026}</td>
                        <td className="py-2.5 text-right font-bold">{row.y2027}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-6 text-teal-900/80">
                실제 본인부담금은 이용한 급여분에만 부과되므로 위 금액은 한도를 전부 사용했을 때의 최대치 예시입니다. 감경 대상자(감경 40%
                9%, 감경 60% 6%)는 부담률이 더 낮습니다.
              </p>
            </GuideCallout>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link
                href="/visit-care-calculator"
                className="group rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 transition hover:border-teal-200 hover:bg-teal-50/50"
              >
                <p className="text-sm font-bold text-stone-900">방문요양 계산기 (2027년 확정 기준)</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">등급·시간·횟수를 넣으면 예상 본인부담금이 바로 나옵니다.</p>
              </Link>
              <Link
                href="/family-care-calculator"
                className="group rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 transition hover:border-teal-200 hover:bg-teal-50/50"
              >
                <p className="text-sm font-bold text-stone-900">가족요양 계산기</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">60분형·90분형별 예상 급여와 본인부담금을 확인하세요.</p>
              </Link>
            </div>
          </GuideSection>

          <GuideSection id="checklist" eyebrow="적용 전 확인" title="2027년 확정 고시 적용 체크포인트">
            <GuideChecklist items={checkpoints} />
          </GuideSection>

          <BottomAd />

          <GuideFaq items={faqs} intro="2027년 수가와 월 한도액에 대해 가장 많이 묻는 질문을 모았습니다." />

          <GuideSection eyebrow="참고 자료" title="이 글의 기준이 된 자료">
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-stone-600">
              <li>
                보건복지부 고시 제2026-310호 「장기요양급여 제공기준 및 급여비용 산정방법 등에 관한 고시」 일부개정 (2026.12.31. 발령,
                2027.1.1. 시행. 제57조제1항 본문·제69조의2제1항은 2027.7.1. 시행)
              </li>
              <li>보건복지부 보도자료 「중증 어르신 재가 돌봄 월 이용 한도액 최대 37만 원 인상」(2026.10.30. 제5차 장기요양위원회 의결 2027년 수가)</li>
              <li>보건복지부 고시 제2026-189호 「장기요양급여 제공기준 및 급여비용 산정방법 등에 관한 고시」(2026.10.1. 시행, 2026년 기준)</li>
              <li>국민건강보험공단 「2027년 재가급여(방문요양) 평가매뉴얼」(2026.12.17. 게시)</li>
            </ul>
            <GuideCallout tone="stone" className="mt-4">
              이 글은 현직 방문요양 사회복지사가 공개 자료를 정리한 참고용 안내로, 국민건강보험공단·보건복지부의 공식 페이지가 아닙니다.
              실제 급여와 본인부담금은 고시 원문과 개별 수급자의 자격에 따라 달라집니다.
            </GuideCallout>
          </GuideSection>

          <GuideLinks currentHref="/guides/2027-ltc-preview" heading="함께 보면 좋은 실무 가이드" />

          <EbookPromo variant="teal" />
        </div>
      </article>
    </main>
  );
}
