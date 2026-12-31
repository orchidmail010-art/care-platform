"use client";

import Link from "next/link";
import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
  description?: string;
  submenu: Array<{ label: string; href: string; note?: string }>;
};

const navItems: NavItem[] = [
  {
    label: "장기요양",
    href: "/long-term-care",
    submenu: [
      { label: "장기요양 한눈에", href: "/long-term-care", note: "제도 개요" },
      { label: "신청 절차", href: "/long-term-care/apply", note: "공단 신청 → 인정조사" },
      { label: "등급 안내", href: "/long-term-care/grade", note: "1~5등급 · 인지지원등급" },
      { label: "급여(혜택) 안내", href: "/long-term-care/benefits", note: "방문요양·가족요양 등" },
      { label: "본인부담금", href: "/long-term-care/copayment", note: "15% · 감경 9%·6%" },
      { label: "자주 묻는 질문", href: "/long-term-care/faq", note: "FAQ" },
    ],
  },
  {
    label: "방문·가족요양",
    href: "/visit-care-guide",
    submenu: [
      { label: "방문요양 안내", href: "/visit-care-guide", note: "이용 방식과 절차" },
      { label: "방문요양 이용시간", href: "/visit-care-guide/service-time", note: "30분·60분·90분 기준" },
      { label: "가족요양 안내", href: "/family-care-guide", note: "가족이 직접 돌보는 제도" },
      { label: "가족요양 인정 조건", href: "/family-care-guide/conditions", note: "자격·관계 요건" },
    ],
  },
  {
    label: "비용 계산기",
    href: "/visit-care-calculator",
    submenu: [
      { label: "방문요양 계산기", href: "/visit-care-calculator", note: "시간·횟수별 본인부담금" },
      { label: "가족요양 계산기", href: "/family-care-calculator", note: "월 급여·본인부담금" },
      { label: "월 한도액 계산기", href: "/calculators/monthly-limit", note: "등급별 월 한도액" },
      { label: "감경 계산기", href: "/calculators/reduction", note: "9%·6% 감경 적용" },
      { label: "급여 계산기", href: "/calculators/salary", note: "요양보호사 급여" },
    ],
  },
  {
    label: "돌봄 가이드",
    href: "/caregiver-info",
    submenu: [
      { label: "요양보호사 정보", href: "/caregiver-info", note: "자격·급여·현장" },
      { label: "사회복지사 정보", href: "/social-worker-info", note: "상담·사례관리" },
      { label: "지원금·감면", href: "/support-benefits", note: "본인부담 경감 제도" },
      { label: "신청서류 모음", href: "/resources/documents", note: "필요 서류 정리" },
    ],
  },
  {
    label: "실무 자료",
    href: "/guides",
    submenu: [
      { label: "실무 가이드 전체", href: "/guides", note: "2027 기준 현장 가이드 모음" },
      { label: "2027 수가·월 한도액 확정", href: "/guides/2027-ltc-preview", note: "고시 제2026-310호 반영" },
      { label: "평가·환수 체크리스트", href: "/guides/visiting-care-audit-checklist", note: "방문요양 실무 점검" },
      { label: "욕구사정·총평 3줄 공식", href: "/guides/care-needs-assessment-tips", note: "서류 작성 팁" },
      {
        label: "2027년 방문요양 신입 체크리스트",
        href: "/#ebook-promo",
        note: "현직 사회복지사가 정리한 전자책 (출간 준비 중)",
      },
    ],
  },
];

function ChevronDownIcon({ isOpen, className = "" }: { isOpen: boolean; className?: string }) {
  return (
    <svg
      className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""} ${className}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m6 9 6 6 6-6" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {open ? (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 6l12 12M18 6 6 18" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

function DesktopNavItem({
  item,
  openKey,
  setOpenKey,
}: {
  item: NavItem;
  openKey: string | null;
  setOpenKey: (key: string | null) => void;
}) {
  const isOpen = openKey === item.label;

  return (
    <li
      className="relative"
      onMouseEnter={() => setOpenKey(item.label)}
      onMouseLeave={() => setOpenKey(null)}
    >
      <div className="flex items-center">
        <Link
          href={item.href}
          className="rounded-lg px-2.5 py-2 text-[13px] font-semibold text-stone-700 transition-colors hover:text-[#0F766E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] lg:text-sm"
        >
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-label={`${item.label} 하위 메뉴`}
          onClick={() => setOpenKey(isOpen ? null : item.label)}
          className="-ml-1.5 rounded-md p-1 text-stone-400 transition-colors hover:text-[#0F766E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          <ChevronDownIcon isOpen={isOpen} />
        </button>
      </div>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 pt-2">
          <ul className="min-w-[240px] overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-1.5 shadow-[0_18px_40px_-18px_rgba(28,25,23,0.35)]">
            {item.submenu.map((subitem) => (
              <li key={subitem.label}>
                <Link
                  href={subitem.href}
                  onClick={() => setOpenKey(null)}
                  className="block rounded-xl px-3 py-2 transition-colors hover:bg-[#F0FBF8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                >
                  <span className="block text-sm font-semibold text-stone-800">{subitem.label}</span>
                  {subitem.note ? (
                    <span className="mt-0.5 block text-xs text-stone-500">{subitem.note}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export default function SiteHeader() {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileMenu(null);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 leading-tight text-stone-900" onClick={closeMobile}>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="h-5 w-5"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
            </svg>
          </span>
          <span className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-stone-900">돌봄닥</span>
            <span className="hidden text-[11px] font-medium text-stone-500 sm:block">민간 돌봄 정보 안내</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="주요 메뉴" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <DesktopNavItem key={item.label} item={item} openKey={openKey} setOpenKey={setOpenKey} />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/grade-check"
            className="hidden items-center justify-center rounded-xl bg-[#F97352] px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-orange-900/15 transition hover:bg-[#EA580C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] sm:inline-flex"
          >
            등급 자가진단
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 lg:hidden"
          >
            <MenuIcon open={mobileOpen} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav id="mobile-nav" aria-label="모바일 메뉴" className="border-t border-stone-100 bg-white lg:hidden">
          <div className="mx-auto w-full max-w-6xl px-4 py-3 sm:px-6">
            <Link
              href="/grade-check"
              onClick={closeMobile}
              className="mb-3 flex w-full items-center justify-center rounded-xl bg-[#F97352] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#EA580C]"
            >
              등급 자가진단
            </Link>

            <ul className="divide-y divide-stone-100">
              {navItems.map((item) => {
                const expanded = mobileMenu === item.label;
                return (
                  <li key={item.label}>
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={closeMobile}
                        className="flex-1 px-1 py-3 text-sm font-semibold text-stone-800"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-label={`${item.label} 하위 메뉴 펼치기`}
                        onClick={() => setMobileMenu(expanded ? null : item.label)}
                        className="rounded-lg p-2 text-stone-400"
                      >
                        <ChevronDownIcon isOpen={expanded} />
                      </button>
                    </div>
                    {expanded && (
                      <ul className="mb-2 space-y-0.5 rounded-xl bg-[#F7FCFA] p-1.5">
                        {item.submenu.map((subitem) => (
                          <li key={subitem.label}>
                            <Link
                              href={subitem.href}
                              onClick={closeMobile}
                              className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-white"
                            >
                              {subitem.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
