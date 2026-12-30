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
  title: "2027년 장기요양 수가·재가 월 한도액 의결안 정리 | 돌봄닥",
  description:
    "2026-10-30 제5차 장기요양위원회 의결안 기준으로 2027년 재가급여 월 한도액(1등급 2,891,400원~인지지원등급 700,200원)과 방문목욕 수가(차량 내 92,140원·가정 내 83,070원·차량 미이용 51,870원)를 정리했습니다. 최종 고시 발령 전 확인할 체크포인트 포함.",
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

const bathRates = [
  { type: "차량 이용 — 차량 내 (60분 이상)", y2026: "88,990원", y2027: "92,140원", diff: "+3,150원", copay15: "13,821원" },
  { type: "차량 이용 — 가정 내 (60분 이상)", y2026: "80,230원", y2027: "83,070원", diff: "+2,840원", copay15: "12,461원" },
  { type: "차량 미이용 (60분 이상)", y2026: "50,100원", y2027: "51,870원", diff: "+1,770원", copay15: "7,781원" },
];

const copayExamples = [
  { grade: "1등급", y2026: "376,935원", y2027: "433,710원" },
  { grade: "3등급", y2026: "229,230원", y2027: "237,945원" },
  { grade: "인지지원등급", y2026: "101,448원", y2027: "105,030원" },
];

const checkpoints = [
  <>
    <strong className="font-semibold text-stone-900">의결안과 최종 고시는 다를 수 있습니다.</strong> 2027년 수가는 2026-10-30 제5차
    장기요양위원회 의결을 거친 값으로, 보건복지부의 최종 고시가 발령될 때 금액이 절사·조정될 수 있습니다.
  </>,
  <>
    <strong className="font-semibold text-stone-900">시행 시점을 확인하세요.</strong> 기관 계약서·안내문·청구에 2027년 수가가 반영되는
    시점은 2027년 1월 1일부터입니다. 최종 고시 시행일을 한 번 더 대조해 두세요.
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
    q: "2027년 장기요양 수가는 언제 확정되나요?",
    a: "2026년 10월 30일 제5차 장기요양위원회에서 의결됐고, 이후 보건복지부의 최종 고시가 발령되면 확정됩니다. 이 글은 의결안 기준으로 정리했으며, 최종 고시가 발령되면 확정 수치로 다시 반영할 예정입니다.",
  },
  {
    q: "1등급 월 한도액은 얼마나 오르나요?",
    a: "의결안 기준으로 2026년 2,512,900원에서 2027년 2,891,400원으로 378,500원 오릅니다. 2등급은 351,100원, 3등급은 58,100원, 인지지원등급은 23,880원 오르는 것으로 의결됐습니다.",
  },
  {
    q: "월 한도액이 오르면 본인부담금도 오르나요?",
    a: "한도액은 급여의 상한선일 뿐 실제 본인부담금은 이용한 급여분에만 부과됩니다. 이용량이 같다면 부담금 변화는 크지 않을 수 있지만, 한도를 꽉 채워 이용하면 일반 15% 기준 1등급은 최대 433,710원, 인지지원등급은 105,030원까지 본인부담금이 발생할 수 있습니다.",
  },
  {
    q: "돌봄닥 계산기는 2027년 금액을 반영하고 있나요?",
    a: "지금은 2026년 기준 수가로 계산됩니다. 2027년 최종 고시가 확정되면 계산기와 안내 페이지에 반영할 예정이며, 그 전까지는 이 글의 의결안 수치로 미리 예상해 보실 수 있습니다.",
  },
  {
    q: "방문요양 2027년 수가는 얼마인가요?",
    a: "이 글에서는 위원회 의결 보도자료에서 확인된 재가급여 월 한도액과 방문목욕 수가만 정리했습니다. 방문요양의 세부 시간별 수가는 최종 고시 발령 후 확정 수치를 확인해 반영할 예정입니다.",
  },
];

export default function LtcPreview2027Page() {
  return (
    <main className="min-h-screen flex-1 bg-[#FAF9F6] text-stone-800">
      <SiteHeader />

      <article>
        <GuideHero
          badge="2027 수가·한도액"
          h1={
            <>
              2027년 장기요양 수가·재가 월 한도액,
              <br className="hidden sm:block" /> 의결안으로 미리 보기
            </>
          }
          lead="2026년 10월 30일 제5차 장기요양위원회에서 의결된 2027년 재가급여 월 한도액과 방문목욕 수가를 정리했습니다. 최종 고시가 나오기 전에 꼭 확인해야 할 포인트까지 함께 봅니다."
          meta={["현직 방문요양 사회복지사 정리", "기준: 2026-10-30 제5차 장기요양위원회 의결", "참고용 안내 · 최종 기준은 공단 고시 확인"]}
          notice={
            <GuideCallout tone="amber" title="확정 전 안내" className="mt-4">
              2026-10-30 제5차 장기요양위원회 의결안 기준 · 최종 고시 발령 후 확정 수치 반영 예정
            </GuideCallout>
          }
          summary={[
            <>
              2027년 재가급여 월 한도액(의결안)은 1등급 <strong className="font-semibold text-stone-900">2,891,400원</strong>부터
              인지지원등급 <strong className="font-semibold text-stone-900">700,200원</strong>까지입니다.
            </>,
            <>
              방문목욕 60분 이상 수가(의결안)는 차량 내 <strong className="font-semibold text-stone-900">92,140원</strong>, 가정 내{" "}
              <strong className="font-semibold text-stone-900">83,070원</strong>, 차량 미이용{" "}
              <strong className="font-semibold text-stone-900">51,870원</strong>입니다.
            </>,
            <>모든 금액은 위원회 의결값이라 최종 고시에서 달라질 수 있습니다. 확정 전에는 이 표와 체크포인트로 미리 대비하세요.</>,
          ]}
          toc={[
            { id: "monthly-limit", label: "재가 월 한도액" },
            { id: "bath-visit", label: "방문목욕 수가" },
            { id: "copay", label: "본인부담금 영향" },
            { id: "checklist", label: "최종 고시 전 체크포인트" },
            { id: "faq", label: "자주 묻는 질문" },
          ]}
        />

        <div className="mx-auto w-full max-w-4xl space-y-5 px-4 pb-14 pt-4 sm:px-6 sm:pb-20">
          <GuideSection id="monthly-limit" eyebrow="2027 의결안" title="2027년 재가급여 월 한도액 (2026년 대비)">
            <p>
              월 한도액은 등급별로 한 달 동안 장기요양급여를 이용할 수 있는 최대 금액입니다. 2027년 의결안은 2026년과 비교해 1·2등급이
              35만~38만 원, 3등급 이하와 인지지원등급이 2만~6만 원 정도 오르는 구조입니다.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <caption className="sr-only">2027년 재가급여 월 한도액 의결안과 2026년 대비 증감</caption>
                <thead>
                  <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                    <th scope="col" className="py-2 pr-3">등급</th>
                    <th scope="col" className="py-2 pr-3 text-right">2026년 기준</th>
                    <th scope="col" className="py-2 pr-3 text-right">2027년 의결안</th>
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

          <GuideSection id="bath-visit" eyebrow="2027 의결안" title="2027년 방문목욕 수가 — 60분 이상, 이용 구분별">
            <p>
              방문목욕은 차량 이용 여부와 제공 장소, 제공 시간에 따라 수가가 달라집니다. 아래 표는 60분 이상 제공 기준 의결안이며,
              본인부담금은 일반 15% 기준으로 단순 계산한 값입니다.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <caption className="sr-only">2027년 방문목욕 60분 이상 수가 의결안과 2026년 대비 증감, 일반 15% 기준 본인부담금</caption>
                <thead>
                  <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                    <th scope="col" className="py-2 pr-3">구분</th>
                    <th scope="col" className="py-2 pr-3 text-right">2026년 기준</th>
                    <th scope="col" className="py-2 pr-3 text-right">2027년 의결안</th>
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
              <li>2027년 방문요양의 시간별 세부 수가는 최종 고시에서 확인해 이 글에 반영할 예정입니다.</li>
            </ul>
          </GuideSection>

          <MiddleAd />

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
                      <th scope="col" className="py-2 text-right">2027년 의결안</th>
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
                <p className="text-sm font-bold text-stone-900">방문요양 계산기 (2026년 기준)</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">등급·시간·횟수를 넣으면 예상 본인부담금이 바로 나옵니다.</p>
              </Link>
              <Link
                href="/family-care-calculator"
                className="group rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 transition hover:border-teal-200 hover:bg-teal-50/50"
              >
                <p className="text-sm font-bold text-stone-900">가족요양 계산기 (2026년 기준)</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">60분형·90분형별 예상 급여와 본인부담금을 확인하세요.</p>
              </Link>
            </div>
          </GuideSection>

          <GuideSection id="checklist" eyebrow="확정 전 준비" title="최종 고시 전 체크포인트">
            <GuideChecklist items={checkpoints} />
          </GuideSection>

          <BottomAd />

          <GuideFaq items={faqs} intro="2027년 수가와 월 한도액에 대해 가장 많이 묻는 질문을 모았습니다." />

          <GuideSection eyebrow="참고 자료" title="이 글의 기준이 된 자료">
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-stone-600">
              <li>보건복지부 보도자료 「중증 어르신 재가 돌봄 월 이용 한도액 최대 37만 원 인상」(2026.10.30. 제5차 장기요양위원회 의결 2027년 수가)</li>
              <li>보건복지부 고시 제2026-189호 「장기요양급여 제공기준 및 급여비용 산정방법 등에 관한 고시」(2026.10.1. 시행)</li>
              <li>국민건강보험공단 「2027년 재가급여(방문요양) 평가매뉴얼」(2026.12.17. 게시)</li>
            </ul>
            <GuideCallout tone="stone" className="mt-4">
              이 글은 현직 방문요양 사회복지사가 공개 자료를 정리한 참고용 안내로, 국민건강보험공단·보건복지부의 공식 페이지가 아닙니다.
              실제 급여와 본인부담금은 최종 고시와 개별 수급자의 자격에 따라 달라집니다.
            </GuideCallout>
          </GuideSection>

          <GuideLinks currentHref="/guides/2027-ltc-preview" heading="함께 보면 좋은 실무 가이드" />

          <EbookPromo variant="teal" />
        </div>
      </article>
    </main>
  );
}
