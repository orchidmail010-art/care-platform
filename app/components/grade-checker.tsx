"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type AgeKey = "senior65" | "disease" | "none";
type HelpKey = "most" | "partial" | "much" | "bed";
type CogKey = "none" | "mild" | "dementia";
type GradeKey = "before" | "has" | "unknown";

type Answers = {
  age: AgeKey | null;
  help: HelpKey | null;
  cognition: CogKey | null;
  grade: GradeKey | null;
};

type StepKey = keyof Answers;

type Option<K extends string> = {
  value: K;
  label: string;
  hint?: string;
};

type Question = {
  key: StepKey;
  title: string;
  helper: string;
  options: Option<string>[];
};

const QUESTIONS: Question[] = [
  {
    key: "age",
    title: "어르신의 연령과 질병은 어떻게 되시나요?",
    helper: "장기요양 신청은 만 65세 이상이거나, 65세 미만이어도 노인성 질병이 있어야 대상이 됩니다.",
    options: [
      { value: "senior65", label: "만 65세 이상", hint: "나이 요건에 해당합니다" },
      { value: "disease", label: "65세 미만 + 노인성 질병 있음", hint: "치매·뇌혈관질환·파킨슨병 등" },
      { value: "none", label: "65세 미만 + 노인성 질병 없음", hint: "현재는 신청 대상이 아닐 수 있습니다" },
    ],
  },
  {
    key: "help",
    title: "일상생활에서 도움이 얼마나 필요한가요?",
    helper: "식사·세면·이동·목욕처럼 매일 반복하는 활동을 기준으로 생각해 주세요.",
    options: [
      { value: "most", label: "스스로 대부분 가능" },
      { value: "partial", label: "식사·이동·목욕 등 부분 도움 필요" },
      { value: "much", label: "상당 부분 도움 필요" },
      { value: "bed", label: "거동이 거의 불가 · 상시 돌봄 필요" },
    ],
  },
  {
    key: "cognition",
    title: "기억력이나 판단력에 변화가 있으신가요?",
    helper: "최근 몇 달 사이의 모습을 떠올려 주세요.",
    options: [
      { value: "none", label: "특별한 변화 없음" },
      { value: "mild", label: "자주 잊거나 길 찾기·판단이 어려움" },
      { value: "dementia", label: "치매 진단 있음", hint: "진단명은 참고용으로만 사용됩니다" },
    ],
  },
  {
    key: "grade",
    title: "현재 장기요양등급을 보유하고 계신가요?",
    helper: "인정서를 받아 본 적이 있는지 알려 주세요.",
    options: [
      { value: "before", label: "아직 신청 전" },
      { value: "has", label: "등급 있음" },
      { value: "unknown", label: "잘 모름" },
    ],
  },
];

type ResultInfo = {
  badge: string;
  badgeClass: string;
  cardClass: string;
  title: string;
  summary: string;
  steps: string[];
};

function buildResult(a: Answers): ResultInfo {
  const knownAge = a.age === "senior65" || a.age === "disease";

  if (a.age === "none") {
    return {
      badge: "확인 필요",
      badgeClass: "bg-amber-100 text-amber-800",
      cardClass: "border-amber-200 bg-amber-50/70",
      title: "지금은 신청 대상이 아닐 수 있어요",
      summary:
        "만 65세 미만이고 노인성 질병(치매·뇌혈관질환·파킨슨병 등)이 없다면 일반적으로 장기요양 신청 대상이 아닙니다. 다만 일상생활이 어렵다면 공단에 먼저 상담해 보세요.",
      steps: [
        "국민건강보험공단(1577-1000)에 노인성 질병 인정 여부를 먼저 상담합니다.",
        "의사 진단·소견서로 노인성 질병을 확인할 수 있는지 준비합니다.",
        "돌봄 부담이 크면 지자체 복지 서비스(노인맞춤돌봄 등)도 함께 알아봅니다.",
      ],
    };
  }

  if (a.grade === "has") {
    return {
      badge: "등급 보유 중",
      badgeClass: "bg-teal-100 text-teal-800",
      cardClass: "border-teal-200 bg-teal-50/70",
      title: "이미 장기요양등급을 보유하고 계세요",
      summary:
        "새로 신청하기보다, 보유 등급과 유효기간을 확인하고 이용할 급여(방문요양·가족요양 등)를 골라 비용을 비교해 보는 단계입니다.",
      steps: [
        "인정서에서 보유 등급·유효기간을 확인합니다. 갱신은 만료 전 공단에 신청합니다.",
        "희망하는 급여(방문요양·가족요양 등)와 이용 기관을 정합니다.",
        "계산기로 예상 본인부담금을 확인한 뒤 기관과 계약합니다.",
      ],
    };
  }

  if (a.help === "most" && a.cognition === "none") {
    return {
      badge: "확인 필요",
      badgeClass: "bg-amber-100 text-amber-800",
      cardClass: "border-amber-200 bg-amber-50/70",
      title: "아직 등급 기준에는 못 미칠 수 있어요",
      summary:
        "스스로 대부분 가능하고 기억력 변화도 없다면 현재로선 등급 판정 기준에 못 미칠 수 있습니다. 상태가 달라지면 그때 신청을 권장합니다.",
      steps: [
        "지금 상태가 그래도 걱정된다면 공단(1577-1000)에 상담해 신청 가능성을 확인합니다.",
        "식사·목욕·이동 등 도움이 필요해지면 국민건강보험공단에 장기요양 인정을 신청합니다.",
        "기억력 저하가 뚜렷해지면 치매 검사와 함께 노인성 질병 여부를 확인합니다.",
      ],
    };
  }

  const dementiaNote = a.cognition === "dementia" ? " 치매 진단이 있으면 65세 미만이어도 노인성 질병으로 신청할 수 있습니다." : "";
  const cognitionNote =
    a.cognition === "mild" ? " 기억력·판단력 저하는 인정조사에서 중요한 판단 자료가 됩니다." : "";

  return {
    badge: "신청 가능",
    badgeClass: "bg-[#F97352] text-white",
    cardClass: "border-orange-200 bg-orange-50/70",
    title: "장기요양 신청 대상에 해당할 가능성이 높아요",
    summary: `${knownAge ? "연령·질병 요건에 해당하고, " : ""}일상생활에 도움이 필요한 상태로 보입니다. 국민건강보험공단에 장기요양 인정을 신청해 보세요.${dementiaNote}${cognitionNote}`,
    steps: [
      "신분증을 준비해 국민건강보험공단 지사·온라인 또는 1577-1000으로 장기요양 인정을 신청합니다.",
      "공단 조사원이 가정을 방문해 인정조사(보통 신청 후 30일 이내)를 진행합니다.",
      "등급판정위원회 결과를 받은 뒤 이용할 급여와 기관을 정해 계약합니다.",
    ],
  };
}

const DISCLAIMER = "이 자가진단은 참고용이며, 실제 등급 판정은 국민건강보험공단 방문 인정조사와 등급판정위원회를 통해 결정됩니다.";

export default function GradeChecker() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({
    age: null,
    help: null,
    cognition: null,
    grade: null,
  });

  const isDone = stepIndex >= QUESTIONS.length;
  const question = QUESTIONS[Math.min(stepIndex, QUESTIONS.length - 1)];
  const result = useMemo(() => (isDone ? buildResult(answers) : null), [answers, isDone]);

  const selectOption = (key: StepKey, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStepIndex((prev) => prev + 1);
  };

  const goBack = () => setStepIndex((prev) => Math.max(0, prev - 1));

  const reset = () => {
    setAnswers({ age: null, help: null, cognition: null, grade: null });
    setStepIndex(0);
  };

  return (
    <div className="rounded-3xl border border-stone-200/80 bg-white p-5 shadow-[0_24px_60px_-32px_rgba(15,118,110,0.4)] sm:p-7">
      {!isDone ? (
        <>
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-bold tracking-wider text-[#EA580C]">
              질문 {stepIndex + 1} / {QUESTIONS.length}
            </p>
            <p className="text-[11px] font-medium text-stone-400">이름·연락처 입력 없음</p>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-100" aria-hidden="true">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#2DD4BF] transition-all duration-300"
              style={{ width: `${((stepIndex + 1) / QUESTIONS.length) * 100}%` }}
            />
          </div>

          <h2 className="mt-5 text-lg font-bold leading-snug text-stone-900 [word-break:keep-all] sm:text-xl">
            {question.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-stone-600 [word-break:keep-all]">{question.helper}</p>

          <div role="group" aria-label={question.title} className="mt-5 space-y-2.5">
            {question.options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => selectOption(question.key, option.value)}
                className="flex w-full items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-3.5 text-left transition hover:border-[#0F766E] hover:bg-[#F0FBF8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>
                  <span className="block text-sm font-semibold text-stone-800 sm:text-base">{option.label}</span>
                  {option.hint ? (
                    <span className="mt-0.5 block text-xs text-stone-500">{option.hint}</span>
                  ) : null}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-stone-300 text-stone-400"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="h-3.5 w-3.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
                  </svg>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <button
              type="button"
              onClick={goBack}
              disabled={stepIndex === 0}
              className="rounded-lg px-2 py-1.5 text-sm font-medium text-stone-500 transition hover:text-stone-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ← 이전
            </button>
            <p className="text-xs text-stone-400">클릭 {QUESTIONS.length}번이면 끝나요</p>
          </div>
        </>
      ) : (
        <div aria-live="polite">
          <div className={`rounded-2xl border p-5 sm:p-6 ${result!.cardClass}`}>
            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${result!.badgeClass}`}>
              {result!.badge}
            </span>
            <h2 className="mt-3 text-xl font-extrabold leading-snug text-stone-900 [word-break:keep-all] sm:text-2xl">
              {result!.title}
            </h2>
            <p className="mt-2 text-sm leading-7 text-stone-700 [word-break:keep-all] sm:text-[15px]">
              {result!.summary}
            </p>
          </div>

          <h3 className="mt-6 text-sm font-bold text-stone-900">다음 단계</h3>
          <ol className="mt-3 space-y-2.5">
            {result!.steps.map((line, idx) => (
              <li key={line} className="flex gap-3 rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-3.5">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span className="text-sm leading-6 text-stone-700 [word-break:keep-all]">{line}</span>
              </li>
            ))}
          </ol>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <Link
              href="/long-term-care/apply"
              className="inline-flex items-center justify-center rounded-xl bg-[#F97352] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#EA580C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
            >
              신청 절차 보기
            </Link>
            <Link
              href="/visit-care-calculator"
              className="inline-flex items-center justify-center rounded-xl border border-[#0F766E]/30 bg-white px-5 py-3 text-sm font-bold text-[#0F766E] transition hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              3초 본인부담금 계산
            </Link>
            <a
              href="tel:15771000"
              className="inline-flex items-center justify-center rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              공단 문의 1577-1000
            </a>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
            <p className="text-xs leading-5 text-stone-500 [word-break:keep-all] sm:text-[13px]">{DISCLAIMER}</p>
            <button
              type="button"
              onClick={reset}
              className="shrink-0 rounded-lg px-2 py-1.5 text-xs font-semibold text-[#0F766E] underline underline-offset-2 hover:text-[#115E59]"
            >
              다시 진단
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
