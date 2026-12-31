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
  path: "/guides/visiting-care-audit-checklist",
  title: "방문요양 평가·환수 자주 걸리는 핵심 체크리스트 (2027년 대응) | 돌봄닥",
  description:
    "2027년 재가급여 정기평가를 앞두고 방문요양 현장에서 점수를 잃거나 환수로 이어지는 항목만 골라 정리했습니다. 기피식품, 위험도평가 반기 1회, 방문상담 필수 기재, 급여제공기록, 방문간격 2시간·입원 중 청구 같은 대표 환수 유형을 체크리스트로 확인하세요.",
  type: "article",
  publishedTime: "2026-12-31",
  modifiedTime: "2026-12-31",
});

const overview = [
  { label: "평가기간", value: "2027. 2. 1. ~ 12. 31. (11개월)" },
  { label: "대상기관", value: "2025. 12. 31.까지 지정·설치된 재가급여기관 중 기관기호 끝자리 홀수 (총 12,021개소)" },
  {
    label: "매뉴얼 변경점",
    value: "2026년 12월판과 지표 구성·배점·평가기준은 동일. 확인방법 세부 문구, 참고자료 경로, 관련근거 법령 등 정비",
  },
  {
    label: "2026년부터 적용된 기준",
    value: "기피식품, 상담직원명·상담대상자명(관계), 급여제공 시작일까지 공단 통보 등은 2027년 평가에도 그대로 적용",
  },
  { label: "기본 평가자료 확인 기간", value: "2025. 1. ~ 평가일 (일부 지표는 매뉴얼의 개별 적용기간 확인)" },
];

const dailyChecks = [
  "당일 방문 일정 변동·취소·대체 투입 여부 확인",
  "전날 급여제공기록지(별지 제12호 서식)·RFID 태그 누락 및 시간 중복 확인",
  "요양보호사·보호자 연락 중 특이사항(입원, 외출, 사망, 상태 변화 등)은 당일 메모",
  "신규 수급자가 있으면 급여제공 시작일 전에 욕구사정·위험도평가·급여제공계획서 일정 잡기",
];

const weeklyChecks = [
  "태그 수정 요청 건·예외사유 메모 정리 (월말까지 미루면 실제 사유를 기억하기 어렵습니다)",
  "일시적 서비스 내용 변경 건이 급여제공기록지에 건별로 기록됐는지 확인",
  "담당 요양보호사 변경·일정 조정 건이 급여제공계획서·상담기록에도 이어졌는지 대조",
];

const monthlyChecks = [
  <>
    <strong className="font-semibold text-stone-900">모든 수급자(보호자)와 매월 방문상담</strong>을 실시하고, 필수 항목 ① 상담일시 ②
    수급자명 ③ 상담직원명 ④ 상담대상자명(관계) ⑤ 상담내용(상태·욕구·건의사항)을 빠짐없이 적습니다. (방문상담 관리 4점)
  </>,
  <>
    입원·사망 등 불가피한 사유로 방문상담을 못 했다면 <strong className="font-semibold text-stone-900">객관적인 사유</strong>를 기록합니다.
  </>,
  <>
    상담결과는 연 1회 이상 급여제공계획서·상태변화기록지·급여제공기록지 중 하나에 반영하고,{" "}
    <strong className="font-semibold text-stone-900">상담일로부터 30일 이내</strong>에 변경 내용이 보이도록 정리합니다.
  </>,
  <>
    수급자 15인 이상 방문요양기관은 <strong className="font-semibold text-stone-900">월 1회 이상 급여제공 시간 중</strong> 모든 수급자
    가정을 방문해 적정 서비스를 확인·기록하고, 욕구사정·급여제공계획 업무를 수행합니다.
  </>,
  <>
    급여관리 방문은 <strong className="font-semibold text-stone-900">특정 수급자에 대해 3개월 연속 누락하면 안 됩니다.</strong> 누락 시
    가산점수가 산정되지 않고, 가족요양 수급자의 급여관리 의무를 위반하면 해당 월 가족요양 전체 급여비용이 90%로 산정됩니다.
  </>,
  <>
    별지 제24호 서식(가정방문형 급여관리 업무수행 일지)으로 방문상담을 함께 충족하려면 상담직원명·상담대상자명(관계) 등 방문상담
    필수 항목이 모두 들어 있어야 합니다.
  </>,
  <>월말에는 태그 미전송·오류·예외사유를 모두 정리하고, 본인부담금 수납·미수금과 청구 시간·횟수가 계획서와 맞는지 최종 점검합니다.</>,
];

const refundCases = [
  {
    title: "① 제공하지 않았거나 시간을 부풀린 청구",
    cases: [
      "가족여행·외출로 방문하지 않았는데 태그를 전송하고 기록지를 작성해 청구",
      "실제 180분을 제공했는데 240분으로 늘려 청구",
      "서비스를 제공하지 않고 쌀·식료품 등 현물로 대체",
    ],
    tip: "제공한 시간 그대로 기록하고, 제공하지 않은 날은 청구하지 않습니다. 현물 대체는 인정되지 않습니다.",
  },
  {
    title: "② 입원 중이거나 장소가 다른 청구",
    cases: [
      "병원에 입원 중인 수급자에게 병실 간병·빈집 청소를 한 뒤 방문요양으로 청구 (입원 중에는 장기요양급여를 제공할 수 없습니다)",
      "수급자가 경로당·복지관에 있는데 빈집에서 가사만 제공하거나, 가정이 아닌 복지관 등에서 수발한 뒤 청구 (병원동행·시장보기 등 직접 관련된 경우 제외)",
    ],
    tip: "입원 사실과 기간을 바로 확인하고, 방문요양은 수급자 가정에서 제공하는 것이 원칙입니다.",
  },
  {
    title: "③ 방문간격·중복급여 위반",
    cases: [
      "방문간격이 2시간 미만인데 1일 2회로 나눠 청구 (2시간 미만은 합산해 1회로 산정합니다. 같은 날 다른 기관을 이용한 경우 특히 주의)",
      "방문요양과 방문목욕 시간을 중복 제공하고 기록지만 다르게 적어 청구",
      "10시간 이상 연속 근무하고 2시간을 뗀 것처럼 적어 2회로 청구",
    ],
    tip: "다른 기관 이용 여부를 확인하고, 2시간 미만 방문은 합산 1회로 계산합니다.",
  },
  {
    title: "④ 가족요양 기준 위반",
    cases: [
      "가족이 제공했는데 일반 요양보호사 명의로 태그·청구",
      "다른 직장에서 월 160시간 이상 근무하면서 가족요양으로 청구",
      "수급자 15인 이상 기관에서 가족요양 수급자 급여관리 의무 위반 — 방문율 50% 미만이거나 3개월 연속 누락 시 해당 월 가족요양 전체 급여비용 90% 산정",
    ],
    tip: "가족요양 제공자의 근무시간과 명의가 실제 제공자와 일치하는지 확인합니다.",
  },
  {
    title: "⑤ 사회복지사 배치 가산 위반",
    cases: [
      "시설장이 사회복지사 RFID 휴대폰으로 대리 태그한 뒤 사회복지사가 방문한 것처럼 작성",
      "특정 수급자를 3개월 연속 방문하지 않았는데 가산을 청구 (3개월 연속 누락 시 가산점수 일체 미산정)",
    ],
    tip: "방문은 실제로 하고, 그날 확인한 내용을 일지에 남깁니다.",
  },
  {
    title: "⑥ 방문목욕(차량 미이용)의 미산정·환수",
    cases: [
      "전 과정을 요양보호사 1인이 단독 제공 (전액 미산정)",
      "차량을 이용하지 않았는데 차량 이용 수가로 청구",
      "40분 미만 제공 후 청구 (미산정)",
      "수치심 1인 몸 씻기 예외, 주 1회 초과(변실금·요실금 등) 사유를 기록지에 누락",
      "인지지원등급 수급자에게 방문목욕을 제공·청구 (급여 대상이 아닙니다)",
    ],
    tip: "등급, 제공 인원, 차량 이용 여부, 제공 시간을 확인하고 불가피한 사유는 기록지에 남깁니다.",
  },
];

const failPoints = [
  <>
    <strong className="font-semibold text-stone-900">욕구사정</strong>: △(부분도움)만 체크하고 판단근거를 적지 않음 / 기피식품 기록 누락 /
    총평을 서술형으로 쓰지 않음 / 신규 수급자인데 급여제공 시작일 이후 작성
  </>,
  <>
    <strong className="font-semibold text-stone-900">급여제공계획서</strong>: 기준①(수립)이 불인정이면 기준②(설명·서명·공단 통보)도 자동
    불인정 / 위험도 평가 결과 누락 / 필수 항목 중 종합의견 누락 / 확인서명 후 &lsquo;급여제공 시작일까지&rsquo; 공단 통보 미준수 / 자택
    비치 부본 없음 / 요양보호사가 면담 시 계획 내용을 모름
  </>,
  <>
    <strong className="font-semibold text-stone-900">방문상담 관리</strong>: 상담직원명·상담대상자명(관계) 누락 / 입원·사망 미실시 예외
    사유의 객관적 증빙 없음 / 상담결과를 말로만 전달하고 30일 이내 서류 반영 없음
  </>,
  <>
    <strong className="font-semibold text-stone-900">급여제공기록지</strong>: 일시적 서비스 변경 사유를 건별로 적지 않음
  </>,
];

const faqs = [
  {
    q: "2027년 정기평가 대상인지 어떻게 알 수 있나요?",
    a: "2027년 정기평가는 2025년 12월 31일까지 지정·설치된 재가급여기관 중 기관기호 끝자리 홀수가 대상이며, 평가기간은 2027년 2월 1일부터 12월 31일까지입니다.",
  },
  {
    q: "위험도 평가는 얼마나 자주 하나요?",
    a: "낙상·욕창·인지기능 위험도 평가는 반기 1회 이상 실시하고, 그 결과를 급여제공계획서에 반영해야 합니다.",
  },
  {
    q: "어르신이 입원해서 이번 달 방문상담을 못 했는데 감점되나요?",
    a: "입원·사망 등 불가피한 사유가 객관적으로 확인되면 예외로 인정됩니다. 입원 사실과 기간을 증빙·기록으로 남겨 두세요.",
  },
  {
    q: "차량 미이용 방문목욕을 40분만 제공하면 급여가 전혀 없나요?",
    a: "아닙니다. 40분 미만이면 미산정이고, 40분 이상 60분 미만은 60분 이상 수가의 80% 비율로 산정됩니다. 수치심을 사유로 몸 씻기만 1인 제공한 예외라면 40분 이상 60분 미만 70%, 60분 이상 80%입니다.",
  },
  {
    q: "가족요양 수급자도 매월 방문해야 하나요?",
    a: "수급자 15인 이상 기관은 가족요양 수급자에도 급여관리 의무가 있습니다. 방문율이 50% 미만이거나 특정 수급자를 3개월 연속 누락하면 해당 월 가족요양 전체 급여비용이 90%로 감액됩니다.",
  },
  {
    q: "2026년에 바뀐 기준이 2027년 평가에도 적용되나요?",
    a: "예. 기피식품 기록, 상담직원명·상담대상자명(관계), 급여제공 시작일까지의 공단 통보 등 2026년 1월부터 적용된 신설·변경 기준은 2027년 평가에도 그대로 적용됩니다.",
  },
  {
    q: "방문목욕할 때 비누·수건·로션값을 보호자에게 따로 받아도 되나요?",
    a: "안 됩니다. 물·비누·수건·욕조·목욕의자·로션과 이동 교통비는 급여비용에 포함되어 있어 별도로 요구할 수 없습니다.",
  },
];

export default function VisitingCareAuditChecklistPage() {
  return (
    <main className="min-h-screen flex-1 bg-[#FAF9F6] text-stone-800">
      <SiteHeader />

      <article>
        <GuideHero
          badge="평가·환수"
          h1={
            <>
              방문요양 평가·환수,
              <br className="hidden sm:block" /> 자주 걸리는 것만 모은 체크리스트
            </>
          }
          lead="2027년 재가급여 정기평가를 앞두고, 현장에서 실제로 점수를 잃거나 환수로 이어지는 항목만 골라 정리했습니다. 매일·매주·매월·반기로 나눠 확인해 보세요."
          meta={["현직 방문요양 사회복지사 정리", "기준: 2027년 재가급여 평가매뉴얼(2026.12.17. 게시) · 고시 제2026-310호(2027.1.1. 시행)", "참고용 안내 · 최신 평가매뉴얼 원문 확인"]}
          notice={
            <GuideCallout tone="amber" title="2027년 정기평가 대상" className="mt-4">
              2025. 12. 31.까지 지정·설치된 재가급여기관 중 <strong className="font-semibold">기관기호 끝자리 홀수</strong>가 대상입니다.
              평가기간은 2027. 2. 1. ~ 12. 31., 총 12,021개소입니다.
            </GuideCallout>
          }
          summary={[
            <>점수를 잃는 1순위는 판단근거 없는 체크, 그리고 기피식품·상담직원명 누락입니다.</>,
            <>급여제공계획서는 수립(기준①)이 불인정이면 서명·공단 통보(기준②)도 연동 불인정입니다.</>,
            <>환수는 고의가 아니어도 기준 위반이면 발생합니다. 방문간격 2시간, 입원 중 청구, 단독 방문목욕을 특히 조심하세요.</>,
          ]}
          toc={[
            { id: "overview", label: "2027년 평가 한눈에" },
            { id: "daily", label: "매일·매주 루틴" },
            { id: "monthly", label: "매월 점검" },
            { id: "periodic", label: "반기·연 1회" },
            { id: "refund", label: "환수 대표 유형" },
            { id: "fail", label: "불인정·연동 탈락" },
            { id: "faq", label: "자주 묻는 질문" },
          ]}
        />

        <div className="mx-auto w-full max-w-4xl space-y-5 px-4 pb-14 pt-4 sm:px-6 sm:pb-20">
          <GuideSection id="overview" eyebrow="한눈에" title="2027년 재가급여 정기평가, 무엇이 달라지나">
            <dl className="divide-y divide-stone-100">
              {overview.map((item) => (
                <div key={item.label} className="grid gap-1 py-3 sm:grid-cols-[180px_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-stone-800">{item.label}</dt>
                  <dd className="text-sm leading-7 text-stone-600">{item.value}</dd>
                </div>
              ))}
            </dl>
            <GuideCallout tone="teal" className="mt-4">
              지표 구성과 배점은 2026년과 같습니다. 결국 점수를 가르는 것은 새 제도가 아니라, <strong className="font-semibold">확인 항목을
              빠짐없이 기록으로 남겼는지</strong>입니다.
            </GuideCallout>
          </GuideSection>

          <GuideSection id="daily" eyebrow="매일 · 매주" title="출근 직후 10분, 그리고 주 1회 정리">
            <p className="text-sm font-semibold text-stone-900">매일 출근 직후 10분</p>
            <GuideChecklist items={dailyChecks} className="mt-3" />

            <p className="mt-5 text-sm font-semibold text-stone-900">매주 1회 주간 정리</p>
            <GuideChecklist items={weeklyChecks} className="mt-3" />
          </GuideSection>

          <MiddleAd />

          <GuideSection id="monthly" eyebrow="매월" title="방문상담·급여관리·청구 전 최종 점검">
            <GuideChecklist items={monthlyChecks} />
            <GuideCallout tone="stone" className="mt-4">
              급여관리 업무는 고시 제57조·제69조의2에 따른 것으로, 18시~06시에만 서비스가 제공되는 수급자는 제공 외 시간에 방문할 때 매월
              수급자와 급여제공자 모두를 면담해야 합니다. 고시 제2026-310호에 따라 2027년 7월 1일부터는 급여관리 업무 수행 내역을
              전자문서교환방식으로 공단에 제출해야 배치 가산을 받을 수 있습니다.
            </GuideCallout>
          </GuideSection>

          <GuideSection id="periodic" eyebrow="반기 · 연 1회" title="욕구사정·위험도평가·급여제공계획서">
            <div className="space-y-4">
              <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4">
                <h3 className="text-base font-bold text-stone-900">욕구사정 (연 1회 이상, 신규는 급여제공 시작일까지)</h3>
                <GuideChecklist
                  className="mt-3"
                  items={[
                    "해당 급여직원이 대면으로 실시하고, 수급자명·일자·작성자명·세부내용을 모두 기재",
                    "필수 세부내용 9개 항목(신체·질병·인지·의사소통·영양·가족 및 환경·주관적 욕구·자원이용 욕구·총평) 확인",
                    <>
                      <strong className="font-semibold text-stone-900">기피식품</strong>(종교·건강·개인 기호로 못 드시는 음식)을 영양상태와 식사
                      유의사항에 기록
                    </>,
                    "△(부분도움) 같은 체크만 하지 말고 판단근거를 한 줄 이상 서술, 총평은 서술형으로 작성",
                  ]}
                />
              </div>

              <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4">
                <h3 className="text-base font-bold text-stone-900">위험도 평가 (반기 1회 이상)</h3>
                <GuideChecklist
                  className="mt-3"
                  items={[
                    "낙상·욕창·인지기능 위험도 평가를 반기 1회 이상 실시",
                    "평가일과 결과를 기록하고, 최신 결과가 급여제공계획서에 반영됐는지 확인",
                  ]}
                />
              </div>

              <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4">
                <h3 className="text-base font-bold text-stone-900">급여제공계획서 (연 1회 이상, 신규는 급여제공 시작일까지)</h3>
                <GuideChecklist
                  className="mt-3"
                  items={[
                    "수립: 욕구사정·낙상·욕창·인지기능 평가와 개별 욕구를 반영하고, 필수 항목(급여종류, 수급자명, 작성일자, 작성자명, 장기요양 세부목표, 장기요양 필요내용, 세부제공내용, 횟수, 시간, 종합의견) 모두 기재",
                    "설명·서명·통보: 수급자·보호자에게 설명하고 확인서명을 받아 급여제공 시작일까지 공단에 통보 (비대면은 계획서 전문 발송 후 유선안내 기록, 스마트장기요양 앱 전자동의 가능)",
                    "제공 및 기록: 계획대로 제공하고 급여제공기록지(별지 제12호)에 기록, 일시적 변경은 건별로 사유 기재",
                    "요양보호사 숙지: 서비스 제공 전 수급자 기능상태·유의사항을 설명하고 자택 비치 부본 확인",
                    "신체기능 유지·향상 지원: 기본동작·일상생활동작 훈련 등 기능 유지 급여 제공",
                  ]}
                />
              </div>
            </div>
          </GuideSection>

          <BottomAd />

          <GuideSection id="refund" eyebrow="환수 · 부당청구" title="환수로 이어지는 대표 유형 6가지와 예방 포인트">
            <p>
              법령상 부당청구는 고의뿐 아니라 단순 실수와 기준 위반도 포함합니다. 아래 6가지는 공단 사례집과 고시 기준에서 반복적으로
              등장하는 유형입니다.
            </p>
            <div className="mt-4 space-y-3">
              {refundCases.map((item) => (
                <div key={item.title} className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 sm:p-5">
                  <h3 className="text-base font-bold text-stone-900">{item.title}</h3>
                  <p className="mt-2 text-xs font-semibold tracking-wide text-stone-500">이런 경우</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-7 text-stone-700">
                    {item.cases.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="mt-3 rounded-xl bg-white px-3 py-2 text-sm leading-7 text-[#0F766E] ring-1 ring-teal-100">
                    <strong className="font-semibold">예방 포인트</strong> · {item.tip}
                  </p>
                </div>
              ))}
            </div>
          </GuideSection>

          <GuideSection id="fail" eyebrow="평가 감점" title="불인정·연동 탈락이 나는 대표적인 경우">
            <GuideChecklist items={failPoints} />
            <GuideCallout tone="amber" className="mt-4">
              급여제공계획서는 수립이 불인정이면 서명·공단 통보도 자동으로 불인정됩니다. 계획서를 쓰기 전에 욕구사정과 위험도 평가일이 먼저
              있는지부터 확인하세요.
            </GuideCallout>
          </GuideSection>

          <GuideFaq items={faqs} intro="현장에서 가장 자주 나오는 질문 7가지를 모았습니다." />

          <GuideSection eyebrow="참고 자료" title="이 글의 기준이 된 자료">
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-stone-600">
              <li>국민건강보험공단 「2027년 재가급여(방문요양) 평가매뉴얼」(2026.12.17. 게시)</li>
              <li>국민건강보험공단 「2027년 재가급여 정기평가 계획」(요양기획실-2026-제35호)</li>
              <li>보건복지부 고시 제2026-310호 「장기요양급여 제공기준 및 급여비용 산정방법 등에 관한 고시」 일부개정 (2026.12.31. 발령, 2027.1.1. 시행. 제57조제1항 본문·제69조의2제1항은 2027.7.1. 시행)</li>
              <li>보건복지부 고시 제2026-189호 「장기요양급여 제공기준 및 급여비용 산정방법 등에 관한 고시」(2026.10.1. 시행, 2026년 기준)</li>
              <li>국민건강보험공단 「장기요양기관 부당청구 사례집」(재가급여 방문요양·방문목욕 사례)</li>
            </ul>
            <GuideCallout tone="stone" className="mt-4">
              이 글은 현직 방문요양 사회복지사가 공개 자료를 바탕으로 정리한 참고용 안내입니다. 실제 평가 결과와 환수 여부는 공단의 개별 심사에
              따라 달라지므로, 최신 평가매뉴얼 원문과 관할 지사 안내를 함께 확인하세요.
            </GuideCallout>
          </GuideSection>

          <GuideLinks currentHref="/guides/visiting-care-audit-checklist" heading="함께 보면 좋은 실무 가이드" />

          <EbookPromo variant="teal" />
        </div>
      </article>
    </main>
  );
}
