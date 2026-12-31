import Image from "next/image";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import SiteHeader from "./components/site-header";
import EbookPromo from "./components/ebook-promo";
import GuideLinks from "./components/guide-links";
import HomeQuickCalc from "./components/home-quick-calc";
import heroCare from "../public/hero-care.jpg";
import {
  IconArrowRight,
  IconBadgeCheck,
  IconCalculator,
  IconChartColumn,
  IconClipboardCheck,
  IconClipboardList,
  IconCoins,
  IconHome,
  IconHomeHeart,
  IconShieldCheck,
  IconSparkle,
} from "./components/home-icons";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

const quickLinks: Array<{
  title: string;
  description: string;
  href: string;
  icon: IconType;
  iconBoxClass: string;
}> = [
  {
    title: "장기요양등급 신청",
    description: "신청 방법 · 준비서류 · 절차 한눈에",
    href: "/long-term-care/apply",
    icon: IconClipboardCheck,
    iconBoxClass: "bg-teal-50 text-teal-700",
  },
  {
    title: "방문요양 · 가족요양",
    description: "이용 시간 · 인정 조건 · 급여 안내",
    href: "/visit-care-guide",
    icon: IconHomeHeart,
    iconBoxClass: "bg-orange-50 text-[#EA580C]",
  },
  {
    title: "돌봄비용 계산기",
    description: "등급 · 시간별 본인부담금 3초 확인",
    href: "/visit-care-calculator",
    icon: IconCalculator,
    iconBoxClass: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "돌봄 가이드",
    description: "지원금 · 감면 · 요양보호사 정보",
    href: "/support-benefits",
    icon: IconCoins,
    iconBoxClass: "bg-amber-50 text-amber-700",
  },
];

const steps: Array<{
  step: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  icon: IconType;
}> = [
  {
    step: "01",
    title: "등급 신청 & 인정조사",
    description: "국민건강보험공단에 신청하면 인정조사와 등급판정을 거쳐 등급이 나옵니다.",
    cta: "신청 방법 보기",
    href: "/long-term-care/apply",
    icon: IconClipboardList,
  },
  {
    step: "02",
    title: "월 한도·본인부담금 확인",
    description: "내 등급의 월 한도액과 예상 본인부담금을 계산기로 미리 확인하세요.",
    cta: "계산기 열기",
    href: "/visit-care-calculator",
    icon: IconCalculator,
  },
  {
    step: "03",
    title: "방문·가족요양 시작",
    description: "기관을 정해 계약하고 방문요양이나 가족요양 서비스를 이용합니다.",
    cta: "이용 안내 보기",
    href: "/visit-care-guide",
    icon: IconHome,
  },
];

const trustPoints: Array<{ title: string; description: string; icon: IconType }> = [
  {
    title: "현직 방문요양 사회복지사 정리",
    description: "방문요양 현장에서 일하는 사회복지사가 직접 정리했습니다.",
    icon: IconBadgeCheck,
  },
  {
    title: "계산기 무료 · 가입 없음",
    description: "가입 없이 무료, 개인정보 입력도 필요 없습니다.",
    icon: IconShieldCheck,
  },
  {
    title: "익명 방문자 수만 집계",
    description: "개인을 식별하는 정보는 수집하지 않습니다.",
    icon: IconChartColumn,
  },
];

const faqs: Array<{ question: string; answer: string }> = [
  {
    question: "장기요양 등급은 어떻게 신청하나요?",
    answer:
      "국민건강보험공단에 장기요양 인정을 신청하면 공단 직원이 가정을 방문해 조사하고, 의사 소견서를 토대로 등급을 결정합니다. 신청부터 등급 결정까지는 보통 30일 이내에 진행됩니다.",
  },
  {
    question: "본인부담금은 얼마나 되나요?",
    answer:
      "방문요양 본인부담률은 일반 15%이고, 감경 대상이면 9% 또는 6%, 수급자는 0%가 적용됩니다. 실제 부담금은 등급별 월 한도액과 이용시간·횟수에 따라 달라지므로 위 계산기로 미리 확인해 보세요.",
  },
  {
    question: "가족요양은 아무 가족이나 할 수 있나요?",
    answer:
      "아니요. 수급자가 장기요양등급을 보유해야 하고, 서비스 제공자가 요양보호사 자격을 갖춘 배우자·직계혈족 등 공단이 인정하는 가족이어야 합니다. 실제 인정 여부는 공단 심사로 결정됩니다.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen flex-1 bg-[#FAF9F6] text-stone-800">
      <SiteHeader />

      {/* 히어로 */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0FBF8] via-[#F7FCFA] to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-teal-100/60 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-orange-100/50 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-12 lg:pt-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <p className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-teal-800 ring-1 ring-teal-100 sm:text-xs">
                <IconSparkle className="h-3.5 w-3.5" />
                어르신 돌봄 정보, 어렵지 않게
              </p>

              <h1 className="mt-4 text-[1.85rem] font-extrabold leading-[1.25] tracking-tight text-stone-900 [word-break:keep-all] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.2]">
                어르신 돌봄, 막막할 때
                <br />
                <span className="text-[#0F766E]">돌봄닥</span>에서 한 번에
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600 [word-break:keep-all] sm:text-base">
                장기요양 신청부터 방문요양·가족요양 조건, 본인부담금 계산까지.
                <br className="hidden sm:block" /> 어려운 돌봄 정보를 현장 경험으로 쉽게 풀어드립니다.
              </p>

              <ul className="mt-5 flex flex-wrap gap-2 text-[11px] font-semibold sm:text-xs">
                <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-teal-800 ring-1 ring-teal-100">
                  <IconBadgeCheck className="h-3.5 w-3.5 text-teal-600" />
                  현직 방문요양 사회복지사 정리
                </li>
                <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-teal-800 ring-1 ring-teal-100">
                  <IconShieldCheck className="h-3.5 w-3.5 text-teal-600" />
                  가입·상담 입력 없음 · 100% 무료
                </li>
              </ul>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href="#quick-calc"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F97352] px-5 py-3.5 text-sm font-bold text-white shadow-sm shadow-orange-900/15 transition hover:bg-[#EA580C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] sm:text-base"
                >
                  3초 본인부담금 계산
                  <IconArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/grade-check"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#0F766E]/30 bg-white px-5 py-3.5 text-sm font-bold text-[#0F766E] shadow-sm shadow-teal-900/5 transition hover:border-[#0F766E]/50 hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] sm:text-base"
                >
                  장기요양등급 자가진단
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_70px_-35px_rgba(15,118,110,0.55)] ring-8 ring-white/70">
                <Image
                  src={heroCare}
                  alt="한국 가정 거실 소파에서 손을 잡고 함께 웃는 70~80대 할머니와 30~40대 여성 보호자"
                  priority
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -left-4 -z-0 hidden h-24 w-24 rounded-full bg-teal-100/70 blur-xl sm:block"
              />
            </div>
          </div>

          {/* 4칸 바로가기 카드 */}
          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-start gap-3 rounded-2xl border border-stone-200/70 bg-white p-4 shadow-sm shadow-stone-900/[0.03] transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                >
                  <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconBoxClass}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-bold text-stone-900 [word-break:keep-all]">{item.title}</span>
                    <span className="mt-1 block text-xs leading-5 text-stone-500 [word-break:keep-all] sm:text-[13px]">
                      {item.description}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3초 본인부담금 미리보기 */}
      <section id="quick-calc" className="scroll-mt-24 bg-[#FAF9F6]">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-wider text-[#EA580C]">1분 만에 확인</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-stone-900 [word-break:keep-all] sm:text-2xl">
              내 등급 본인부담금, 지금 바로 확인해 보세요
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600 [word-break:keep-all] sm:text-base">
              등급과 본인부담률만 누르면 예상 금액이 바로 나옵니다. 연락처 입력 없이 무료로 확인하세요.
            </p>
          </div>

          <div className="mx-auto mt-6 max-w-3xl">
            <HomeQuickCalc />
          </div>

          <p className="mt-4 text-center text-xs leading-5 text-stone-500 sm:text-[13px]">
            <span className="mr-1 inline-flex rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-800">
              2027년 확정 기준
            </span>
            보건복지부 고시 제2026-310호(2027.1.1. 시행) 반영 · 실제 금액은 공단 고시와 자격에 따라 달라질 수 있습니다.
          </p>
        </div>
      </section>

      {/* 3단계 이용 흐름 */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="rounded-3xl border border-stone-200/80 bg-white p-5 shadow-sm shadow-stone-900/[0.03] sm:p-8">
          <p className="text-xs font-bold tracking-wider text-teal-700">이용 흐름</p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-stone-900 [word-break:keep-all] sm:text-2xl">
            처음이라면 이 순서대로
          </h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {steps.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.step}
                  href={item.href}
                  className="group relative flex flex-col rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-5 transition hover:border-teal-200 hover:bg-teal-50/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold tracking-[0.18em] text-teal-700">{item.step}</span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm ring-1 ring-stone-200/70">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-stone-900 [word-break:keep-all]">{item.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-6 text-stone-600 [word-break:keep-all]">{item.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700">
                    {item.cta}
                    <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 신뢰 포인트 배너 */}
      <section aria-label="돌봄닥이 신뢰할 수 있는 이유" className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-[#115E59] px-5 py-6 text-white sm:px-8 sm:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-16 h-52 w-52 rounded-full bg-teal-300/20 blur-2xl"
          />
          <ul className="relative grid gap-5 sm:grid-cols-3 sm:gap-6">
            {trustPoints.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#CCFBF1]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold [word-break:keep-all] sm:text-base">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-5 text-teal-100/90 [word-break:keep-all] sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 자주 찾는 질문 */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-teal-700">FAQ</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">자주 찾는 질문</h2>
          </div>
          <Link
            href="/long-term-care/faq"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-teal-700 transition hover:text-teal-900"
          >
            전체 보기
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-stone-200/80 bg-white shadow-sm shadow-stone-900/[0.03] transition-colors open:border-teal-200"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-stone-900 [&::-webkit-details-marker]:hidden sm:text-base">
                <span className="[word-break:keep-all]">{faq.question}</span>
                <span aria-hidden="true" className="relative h-5 w-5 shrink-0 text-teal-700">
                  <span className="absolute left-1/2 top-1/2 h-0.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current" />
                  <span className="absolute left-1/2 top-1/2 h-3.5 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition-transform duration-200 group-open:rotate-90" />
                </span>
              </summary>
              <p className="border-t border-stone-100 px-5 py-4 text-sm leading-7 text-stone-600 [word-break:keep-all]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 실무 가이드 */}
      <section aria-labelledby="home-guides-title" className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-teal-700">실무 가이드</p>
            <h2 id="home-guides-title" className="mt-1 text-xl font-bold tracking-tight text-stone-900 [word-break:keep-all] sm:text-2xl">
              현장에서 먼저 찾는 글
            </h2>
          </div>
          <Link
            href="/guides"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#0F766E] transition hover:text-[#115E59]"
          >
            전체 보기
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5">
          <GuideLinks showHeading={false} showAllLink={false} />
        </div>
      </section>

      {/* 전자책 안내 */}
      <section id="ebook-promo" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pb-14 sm:px-6 sm:pb-20">
        <EbookPromo variant="teal" />
      </section>
    </main>
  );
}
