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
  path: "/guides/care-needs-assessment-tips",
  title: "방문요양 욕구사정·급여제공계획서·총평 3줄 공식과 흔한 실수 | 돌봄닥",
  description:
    "판단근거가 인정되는 욕구사정 작성법, 연동 불인정을 피하는 급여제공계획서 5가지 기준, 총평(종합의견) 3줄 공식과 상황별 예시, 신입 사회복지사가 자주 놓치는 실수를 현장 경험으로 정리했습니다.",
  type: "article",
  publishedTime: "2026-12-31",
  modifiedTime: "2026-12-31",
});

const needsItems = [
  "신체상태 (일상생활동작 수행능력 등)",
  "질병상태 (과거병력, 현 진단명 등)",
  "인지상태 (정신상태, 감정 등)",
  "의사소통 (청취능력, 발음능력 등)",
  "영양상태 (기피식품 파악, 음식섭취 패턴, 배설 양상 등)",
  "가족 및 환경상태 (가족상황, 거주환경, 수발부담 등)",
  "주관적 욕구 (수급자 또는 보호자가 희망하는 욕구)",
  "자원이용 욕구 (의료기관, 사회복지기관, 기타 서비스 기관 등)",
  "총평 (종합소견 — 서술형 작성만 인정)",
];

const planStandards = [
  { name: "수립 (2점)", detail: "욕구사정·낙상평가·욕창평가·인지기능 평가와 개별 욕구를 반영해 연 1회 이상 작성. 신규는 급여제공 시작일까지." },
  { name: "설명·서명·공단 통보 (1점)", detail: "모든 계획서를 수급자·보호자에게 설명하고 확인서명을 받아 급여제공 시작일까지 공단에 통보." },
  { name: "제공 및 기록 (1점)", detail: "계획대로 제공하고 급여제공기록지(별지 제12호 서식)에 기록. 일시적 변경은 변경 사유를 건별로 기재." },
  { name: "요양보호사 숙지 (1점)", detail: "서비스 제공 전 요양보호사에게 수급자 기능상태·유의사항을 설명하고 숙지 확인." },
  { name: "신체기능 유지·향상 지원 (1점)", detail: "기본동작·일상생활동작 훈련 등 기능 유지·향상을 위한 급여 제공." },
];

const planRequiredItems = [
  "급여종류",
  "수급자명",
  "작성일자",
  "작성자명",
  "장기요양 세부목표",
  "장기요양 필요내용",
  "세부제공내용",
  "횟수",
  "시간",
  "종합의견",
];

const commonMistakes = [
  <>욕구사정에 △(부분도움)만 체크하고 <strong className="font-semibold text-stone-900">판단근거</strong>를 적지 않음</>,
  <>욕구사정·식사 유의사항에 <strong className="font-semibold text-stone-900">기피식품</strong>을 빠뜨림</>,
  <>방문상담 기록에 <strong className="font-semibold text-stone-900">상담직원명·상담대상자명(관계)</strong>을 빼먹음</>,
  <>급여제공계획서 <strong className="font-semibold text-stone-900">공단 통보를 급여제공 시작일 이후</strong>로 미룸</>,
  <>상담결과를 말로만 전달하고 <strong className="font-semibold text-stone-900">30일 이내 서류 반영</strong>을 남기지 않음</>,
  <>종합의견·자택 비치 부본·요양보호사 사전 설명 중 하나를 놓침</>,
  <>복붙하다가 다른 어르신의 이름·성별·질환·기피식품이 섞여 들어감</>,
  <>총평에 &ldquo;특이사항 없음&rdquo;, &ldquo;잘 지내심&rdquo;만 반복함</>,
];

const finalChecks = [
  "욕구사정·위험도평가(낙상·욕창·인지) 작성일이 급여제공계획서보다 먼저이거나, 결과가 계획서에 반영됐는가?",
  "필수 항목 10가지(특히 종합의견)가 빠짐없이 채워졌는가?",
  "확인서명(또는 비대면 발송+유선안내) 후 급여제공 시작일까지 공단에 통보했는가?",
  "어르신 자택에 비치할 부본(사본)을 만들고 담당 요양보호사에게 안내했는가?",
];

const faqs = [
  {
    q: "욕구사정, 위험도평가, 급여제공계획서 작성일이 같은 날이어도 되나요?",
    a: "실무에서는 신규 급여 개시 전에 한 번에 진행하는 경우가 많습니다. 세부 인정 범위는 공단 평가매뉴얼의 다빈도 Q&A 최신본과 대조해 두세요. 중요한 것은 계획서에 욕구사정·위험도평가 결과가 실제로 반영되고, 급여제공 시작일까지 공단 통보가 끝나는 것입니다.",
  },
  {
    q: "보호자가 멀리 살아 직접 서명을 받기 어려우면 어떻게 하나요?",
    a: "우편·SNS 등으로 급여제공계획서 전문을 발송한 뒤 유선안내 기록을 남기거나, 스마트장기요양 앱 등 모바일 전자동의로 확인서명을 갈음할 수 있습니다.",
  },
  {
    q: "별지 제24호 서식(급여관리 업무수행 일지) 하나만 쓰면 방문상담 평가도 통과되나요?",
    a: "상담직원명·상담대상자명(관계) 등 방문상담 필수 항목이 모두 들어 있어야 동시 충족으로 인정됩니다. 빠진 칸이 있으면 따로 기록해야 합니다.",
  },
  {
    q: "총평에 무엇을 써야 할지 막막합니다.",
    a: "경과·기능 요약, 반응·변화, 향후 계획 순서로 세 줄을 잡으면 빈말 반복을 피할 수 있습니다. 상황별 문장 틀과 예시는 전자책에서 더 자세히 다룹니다.",
  },
];

export default function CareNeedsAssessmentTipsPage() {
  return (
    <main className="min-h-screen flex-1 bg-[#FAF9F6] text-stone-800">
      <SiteHeader />

      <article>
        <GuideHero
          badge="욕구사정·총평"
          h1={
            <>
              욕구사정 → 급여제공계획서 → 총평,
              <br className="hidden sm:block" /> 3줄 공식으로 쓰는 법
            </>
          }
          lead="방문요양 서류에서 점수를 잃는 이유는 대부분 '체크만 하고 근거를 안 적어서'입니다. 욕구사정부터 급여제공계획서, 총평까지 한 줄로 이어지는 작성 순서와 흔한 실수를 정리했습니다."
          meta={["현직 방문요양 사회복지사 정리", "기준: 고시 제2026-189호 · 재가급여 평가매뉴얼", "참고용 안내 · 사례는 모두 가상 예시"]}
          summary={[
            <>욕구사정은 △만 체크하지 말고 &lsquo;왜 그렇게 판단했는지&rsquo; 한 줄 근거를 붙여야 인정됩니다.</>,
            <>욕구사정·위험도평가 → 급여제공계획서 → 급여제공기록지가 같은 내용으로 이어져야 합니다.</>,
            <>총평은 &lsquo;경과·기능 요약 → 반응·변화 → 향후 계획&rsquo; 3줄로 쓰면 빈말 반복을 피할 수 있습니다.</>,
          ]}
          toc={[
            { id: "needs", label: "욕구사정" },
            { id: "plan", label: "급여제공계획서" },
            { id: "summary-formula", label: "총평 3줄 공식" },
            { id: "link-example", label: "한 줄로 잇는 예시" },
            { id: "mistakes", label: "흔한 실수" },
            { id: "faq", label: "자주 묻는 질문" },
          ]}
        />

        <div className="mx-auto w-full max-w-4xl space-y-5 px-4 pb-14 pt-4 sm:px-6 sm:pb-20">
          <GuideSection id="needs" eyebrow="1단계" title="욕구사정 — 판단근거가 점수를 가릅니다">
            <p>
              욕구사정은 연 1회 이상, 신규 수급자는 <strong className="font-semibold text-stone-900">급여제공 시작일까지</strong> 실시합니다.
              해당 급여직원이 <strong className="font-semibold text-stone-900">대면 실시</strong>하는 것이 원칙이고, 수급자명·일자·작성자명·세부내용이
              모두 들어가야 합니다.
            </p>

            <p className="mt-4 text-sm font-semibold text-stone-900">필수 세부내용 9개 항목</p>
            <ol className="mt-2 grid gap-2 sm:grid-cols-2">
              {needsItems.map((item, index) => (
                <li key={item} className="flex items-start gap-2 rounded-xl border border-stone-200/80 bg-[#FAF9F6] px-3 py-2 text-sm leading-6">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[11px] font-bold text-[#0F766E]">
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1">{item}</span>
                </li>
              ))}
            </ol>

            <GuideCallout tone="amber" title="절대 감점되는 작성 vs 인정되는 작성" className="mt-4">
              <p>
                <strong className="font-semibold">불인정 예</strong> · 옷 벗고 입기 항목에 &ldquo;△(부분도움)&rdquo;만 체크하고 끝냄
              </p>
              <p className="mt-1.5">
                <strong className="font-semibold">인정 예</strong> · &ldquo;△(부분도움)&rdquo; + 판단근거 &ldquo;왼쪽 편마비로 옷을 갈아입을 때
                일부 도움을 주어야 함&rdquo; 기재
              </p>
              <p className="mt-2 text-xs leading-6">
                단순 체크리스트라면 항목별 또는 총평에 반드시 수급자의 기능·상태에 기반한 판단근거를 함께 적어야 합니다.
              </p>
            </GuideCallout>

            <GuideCallout tone="teal" title="2026년부터 강화된 기피식품 기록" className="mt-3">
              종교, 알러지·소화 문제 같은 건강 사유, 개인 기호로 못 드시는 음식을 <strong className="font-semibold">기피식품</strong>으로
              파악해 영양상태와 식사 유의사항에 남깁니다. 예: &ldquo;매운 음식, 유제품(소화불량)&rdquo;. 2027년 평가에도 그대로 적용됩니다.
            </GuideCallout>
          </GuideSection>

          <GuideSection id="plan" eyebrow="2단계" title="급여제공계획서 — 5가지 기준과 연동 불인정">
            <p>
              급여제공계획서는 욕구사정·낙상평가·욕창평가·인지기능 평가와 개별 욕구를 반영해 연 1회 이상(신규는 급여제공 시작일까지) 작성합니다.
              공단이 발급한 <strong className="font-semibold text-stone-900">개인별장기요양이용계획서</strong>를 참고하면 방향을 잡기 쉽습니다.
            </p>

            <div className="mt-4 space-y-2.5">
              {planStandards.map((item) => (
                <div key={item.name} className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4">
                  <p className="text-sm font-bold text-stone-900">{item.name}</p>
                  <p className="mt-1 text-sm leading-7 text-stone-600">{item.detail}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm font-semibold text-stone-900">필수 항목 10가지</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {planRequiredItems.map((item) => (
                <li key={item} className="rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                  {item}
                </li>
              ))}
            </ul>

            <GuideCallout tone="amber" title="연동 불인정 주의" className="mt-4">
              기준①(수립)이 불인정(N)이면 기준②(설명·서명·공단 통보)도 자동으로 불인정(N)이 됩니다. 계획서를 쓰기 전에 욕구사정과
              위험도평가 결과가 먼저 갖춰졌는지 확인하세요.
            </GuideCallout>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-red-200/70 bg-red-50/60 p-4">
                <p className="text-xs font-bold text-red-700">아쉬운 변경 사유</p>
                <p className="mt-1.5 text-sm leading-7 text-stone-700">&ldquo;보호자 요청으로 시간 변경함.&rdquo;</p>
              </div>
              <div className="rounded-2xl border border-teal-200/70 bg-[#F0FBF8] p-4">
                <p className="text-xs font-bold text-[#0F766E]">나은 변경 사유</p>
                <p className="mt-1.5 text-sm leading-7 text-stone-700">
                  &ldquo;보호자 직장 출근 시간 변경으로 오전 케어 수요가 발생해 기존 오후 2시 방문에서 오전 9시로 조정 요청함. 어르신 동의
                  확인 후 변경 계획 안내 및 서명 완료.&rdquo;
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              컨디션 변화로 서비스 내용을 바꿀 때도 마찬가지입니다. &lsquo;무슨 변화 때문에, 무엇을, 어떻게&rsquo; 바꿨는지가 보이게 적습니다.
            </p>
          </GuideSection>

          <MiddleAd />

          <GuideSection id="summary-formula" eyebrow="3단계" title="총평(종합의견) 3줄 공식">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { step: "1줄", title: "경과·기능 요약", desc: "계획한 목표대로 어떻게 제공됐는지, 현재 신체·인지·식사 상태 근거" },
                { step: "2줄", title: "반응·변화", desc: "직전 대비 유지·악화·호전 여부와 수급자·보호자의 반응" },
                { step: "3줄", title: "향후 계획", desc: "앞으로 유지할 부분, 보완할 부분, 유의사항" },
              ].map((item) => (
                <div key={item.step} className="rounded-2xl border border-teal-100 bg-[#F0FBF8] p-4">
                  <p className="text-xs font-extrabold tracking-widest text-[#0F766E]">{item.step}</p>
                  <p className="mt-1 text-sm font-bold text-stone-900">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-6 text-stone-600">{item.desc}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm font-semibold text-stone-900">예시 (가상 예시)</p>
            <div className="mt-2 space-y-3">
              <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4">
                <p className="text-xs font-bold text-teal-700">유지·안정형</p>
                <p className="mt-1.5 text-sm leading-7 text-stone-700">
                  &ldquo;계획된 일정에 맞춰 식사·위생 및 정서 지원이 안정적으로 제공됨. 어르신께서 방문 시간을 기다리시며 일상 활력이 유지되고
                  있어, 다음 주기에도 동일 계획을 유지하되 계절성 건강 관리에 유의할 예정임.&rdquo;
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4">
                <p className="text-xs font-bold text-teal-700">건강·낙상 주의형</p>
                <p className="mt-1.5 text-sm leading-7 text-stone-700">
                  &ldquo;거동 시 어지럼증 호소가 간헐적으로 있어 이동 보조 중심으로 케어를 집중함. 현재까지 낙상 사고 없이 안전하게 지내고
                  계시나, 향후 컨디션 변화에 따라 방문 시간 및 신체활동 지원 비중을 재점검할 필요가 있음.&rdquo;
                </p>
              </div>
            </div>

            <GuideCallout tone="stone" title="피하면 좋은 표현" className="mt-4">
              &ldquo;특이사항 없음&rdquo;, &ldquo;만족함&rdquo;, &ldquo;잘 지내심&rdquo;, &ldquo;양호함&rdquo;만 단독으로 적거나, 다른
              어르신 총평과 토씨 하나 다르지 않게 복붙하는 것은 피해야 합니다.
            </GuideCallout>
          </GuideSection>

          <GuideSection id="link-example" eyebrow="한 줄로 잇기" title="욕구사정 → 계획서 → 기록지, 같은 내용으로 이어 쓰기 (가상 예시)">
            <div className="space-y-3">
              <div className="rounded-2xl border border-stone-200/80 bg-white p-4 ring-1 ring-stone-100">
                <p className="text-xs font-bold text-[#0F766E]">① 욕구사정</p>
                <p className="mt-1.5 text-sm leading-7 text-stone-700">
                  &ldquo;보행 시 어지럼증과 다리 힘 빠짐이 있어 낙상 위험이 높음. 실내 이동 시 보호 및 부축이 필요하며, 보호자는 안전한 이동과
                  규칙적인 식사 지원(기피식품: 매운 음식, 유제품 소화불량)을 희망함.&rdquo;
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200/80 bg-white p-4 ring-1 ring-stone-100">
                <p className="text-xs font-bold text-[#0F766E]">② 급여제공계획서</p>
                <p className="mt-1.5 text-sm leading-7 text-stone-700">
                  이동 도움·낙상 예방 안전 확인, 소화 편한 식단 조리 및 식사 보조 목표 반영
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200/80 bg-white p-4 ring-1 ring-stone-100">
                <p className="text-xs font-bold text-[#0F766E]">③ 급여제공기록지</p>
                <p className="mt-1.5 text-sm leading-7 text-stone-700">
                  &ldquo;실내 화장실 이동 시 옆에서 부축하여 낙상 없이 이동함. 속이 편한 죽·달걀찜 위주로 식사 제공 및 섭취량 확인함.&rdquo;
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              세 서류에 같은 단어(낙상, 부축, 기피식품)가 이어지면 평가자가 &ldquo;욕구를 사정해 계획하고 제공했다&rdquo;는 흐름을 한눈에
              확인할 수 있습니다.
            </p>
          </GuideSection>

          <BottomAd />

          <GuideSection id="mistakes" eyebrow="체크" title="신입이 가장 많이 놓치는 실수 8가지">
            <GuideChecklist items={commonMistakes} />
          </GuideSection>

          <GuideSection eyebrow="저장·통보 전" title="1분 최종 체크리스트">
            <GuideChecklist items={finalChecks} />
          </GuideSection>

          <GuideFaq items={faqs} intro="서류 작성 전에 가장 많이 묻는 질문 4가지를 모았습니다." />

          <GuideSection eyebrow="참고 자료" title="이 글의 기준이 된 자료">
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-stone-600">
              <li>보건복지부 고시 제2026-189호 「장기요양급여 제공기준 및 급여비용 산정방법 등에 관한 고시」(2026.10.1. 시행)</li>
              <li>국민건강보험공단 「2027년 재가급여(방문요양) 평가매뉴얼」(2026.12.17. 게시)</li>
            </ul>
            <GuideCallout tone="stone" className="mt-4">
              이 글의 사례와 문장은 모두 가상 예시이며, 실제 기록은 수급자의 상태와 기관의 기록 양식에 맞게 작성해야 합니다. 이 글은 참고용
              안내로 국민건강보험공단·보건복지부의 공식 페이지가 아닙니다.
            </GuideCallout>
          </GuideSection>

          <GuideLinks currentHref="/guides/care-needs-assessment-tips" heading="함께 보면 좋은 실무 가이드" />

          <EbookPromo variant="teal" />
        </div>
      </article>
    </main>
  );
}
