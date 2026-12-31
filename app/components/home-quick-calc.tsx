"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { IconArrowRight } from "./home-icons";

type CareGrade = "1등급" | "2등급" | "3등급" | "4등급" | "5등급" | "인지지원";
type CopayOption = "일반 15%" | "감경 9%" | "감경 6%" | "수급자 0%";

// 2027년 확정 기준 — 보건복지부 고시 제2026-310호(2026.12.31. 발령, 2027.1.1. 시행).
// app/visit-care-calculator/page.tsx 와 완전히 동일한 수치를 사용한다.
const GRADE_MONTHLY_LIMITS: Record<CareGrade, number> = {
  "1등급": 2891400,
  "2등급": 2682300,
  "3등급": 1586300,
  "4등급": 1462000,
  "5등급": 1254900,
  인지지원: 700200,
};

const COPAY_RATES: Record<CopayOption, number> = {
  "일반 15%": 0.15,
  "감경 9%": 0.09,
  "감경 6%": 0.06,
  "수급자 0%": 0,
};

// 예시: 방문요양 60분 수가(제18조 가-2) · 주 5일(월 20회)
const VISIT_60MIN_FEE = 26280;
const EXAMPLE_MONTHLY_COUNT = 20;

const GRADE_OPTIONS = Object.keys(GRADE_MONTHLY_LIMITS) as CareGrade[];
const COPAY_OPTIONS = Object.keys(COPAY_RATES) as CopayOption[];

const formatWon = (value: number) => `${Math.round(value).toLocaleString("ko-KR")}원`;

export default function HomeQuickCalc() {
  const [grade, setGrade] = useState<CareGrade>("3등급");
  const [copayOption, setCopayOption] = useState<CopayOption>("일반 15%");

  const result = useMemo(() => {
    const monthlyLimit = GRADE_MONTHLY_LIMITS[grade];
    const rate = COPAY_RATES[copayOption];

    const copay = Math.round(monthlyLimit * rate);
    const nhis = monthlyLimit - copay;

    const exampleTotal = VISIT_60MIN_FEE * EXAMPLE_MONTHLY_COUNT;
    const examplePayable = Math.min(exampleTotal, monthlyLimit);
    const exampleCopay = Math.round(examplePayable * rate);

    return {
      monthlyLimit,
      rate,
      copay,
      nhis,
      exampleTotal,
      exampleCopay,
    };
  }, [copayOption, grade]);

  return (
    <section
      aria-labelledby="home-quick-calc-title"
      className="relative overflow-hidden rounded-3xl border border-stone-200/80 bg-white p-5 shadow-[0_24px_60px_-30px_rgba(15,118,110,0.45)] sm:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-teal-100/70 blur-2xl"
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal-500" />
            3초 미리보기
          </p>
          <p className="text-[11px] font-medium text-stone-400">가입·입력 없음</p>
        </div>

        <h2
          id="home-quick-calc-title"
          className="mt-3 text-lg font-bold leading-snug text-stone-900 [word-break:keep-all] sm:text-xl"
        >
          내 등급 본인부담금 3초 미리보기
        </h2>

        <div className="mt-4">
          <p id="quick-calc-grade-label" className="text-xs font-semibold text-stone-500">
            장기요양 등급
          </p>
          <div
            role="group"
            aria-labelledby="quick-calc-grade-label"
            className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6"
          >
            {GRADE_OPTIONS.map((option) => {
              const selected = option === grade;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setGrade(option)}
                  className={`rounded-xl border px-2 py-2 text-[13px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] sm:text-sm ${
                    selected
                      ? "border-[#0F766E] bg-[#0F766E] text-white shadow-sm"
                      : "border-stone-200 bg-white text-stone-700 hover:border-teal-300 hover:bg-teal-50/60"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4">
          <p id="quick-calc-copay-label" className="text-xs font-semibold text-stone-500">
            본인부담률
          </p>
          <div
            role="group"
            aria-labelledby="quick-calc-copay-label"
            className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {COPAY_OPTIONS.map((option) => {
              const selected = option === copayOption;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setCopayOption(option)}
                  className={`rounded-xl border px-2 py-2 text-[13px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] sm:text-sm ${
                    selected
                      ? "border-[#0F766E] bg-[#0F766E] text-white shadow-sm"
                      : "border-stone-200 bg-white text-stone-700 hover:border-teal-300 hover:bg-teal-50/60"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div
          aria-live="polite"
          className="mt-4 rounded-2xl bg-gradient-to-br from-[#115E59] to-[#0F766E] p-4 text-white sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-teal-100">
              {grade} · 월 한도액 전체 이용 시 예상 본인부담금
            </p>
            <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-teal-50">
              {Math.round(result.rate * 100)}%
            </span>
          </div>
          <p className="mt-1 text-3xl font-extrabold tracking-tight tabular-nums sm:text-[2rem]">
            {formatWon(result.copay)}
          </p>

          <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-white/15 pt-3">
            <div>
              <dt className="text-[11px] font-medium text-teal-200 sm:text-xs">공단 부담금</dt>
              <dd className="mt-0.5 text-sm font-bold tabular-nums text-white sm:text-base">
                {formatWon(result.nhis)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-teal-200 sm:text-xs">{grade} 월 한도액</dt>
              <dd className="mt-0.5 text-sm font-bold tabular-nums text-white sm:text-base">
                {formatWon(result.monthlyLimit)}
              </dd>
            </div>
          </dl>
        </div>

        <p className="mt-3 rounded-xl bg-teal-50/70 px-3 py-2.5 text-xs leading-5 text-teal-900 sm:text-[13px]">
          방문요양 60분 · 주 5일(월 20회) 예시: 총 {formatWon(result.exampleTotal)} 중 본인부담{" "}
          <span className="font-bold tabular-nums">{formatWon(result.exampleCopay)}</span>
        </p>

        <Link
          href="/visit-care-calculator"
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-teal-900/10 transition hover:bg-[#115E59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          시간·횟수별로 자세히 계산하기
          <IconArrowRight className="h-4 w-4" />
        </Link>

        <p className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] leading-4 text-stone-500 sm:text-xs">
          <span className="inline-flex shrink-0 rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-800">
            2027년 확정 기준
          </span>
          <span>보건복지부 고시 제2026-310호(2027.1.1. 시행) 반영 · 실제 금액은 공단 고시와 자격에 따라 달라질 수 있습니다.</span>
        </p>
      </div>
    </section>
  );
}
