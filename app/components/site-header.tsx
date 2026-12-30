"use client";

import Link from "next/link";
import { useState } from "react";

interface NavItem {
  label: string;
  href: string;
  submenu: Array<{ label: string; href: string }>;
}

const ChevronDownIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    className={`h-3.5 w-3.5 transition-transform duration-200 ${
      isOpen ? "rotate-180" : ""
    }`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 14l-7 7m0 0l-7-7m7 7V3"
    />
  </svg>
);

interface NavItem {
  label: string;
  href: string;
  submenu: Array<{ label: string; href: string }>;
}

const navItems: NavItem[] = [
  {
    label: "장기요양",
    href: "/long-term-care",
    submenu: [
      { label: "장기요양 안내", href: "/long-term-care" },
      { label: "신청방법", href: "/long-term-care/apply" },
      { label: "등급안내", href: "/long-term-care/grade" },
      { label: "본인부담금", href: "/long-term-care/copayment" },
      { label: "혜택안내", href: "/long-term-care/benefits" },
      { label: "FAQ", href: "/long-term-care/faq" },
    ],
  },
  {
    label: "가족요양",
    href: "/family-care-guide",
    submenu: [
      { label: "가족요양 안내", href: "/family-care-guide" },
      { label: "60분 기준", href: "/family-care-guide/60min" },
      { label: "90분 기준", href: "/family-care-guide/90min" },
      { label: "조건", href: "/family-care-guide/conditions" },
      { label: "월급", href: "/family-care-guide/salary" },
      { label: "치매 가족요양", href: "/family-care-guide/dementia" },
      { label: "후기", href: "/family-care-guide/reviews" },
    ],
  },
  {
    label: "방문요양",
    href: "/visit-care-guide",
    submenu: [
      { label: "방문요양 안내", href: "/visit-care-guide" },
      { label: "본인부담금", href: "/visit-care-guide/copayment" },
      { label: "월한도액", href: "/visit-care-guide/monthly-limit" },
      { label: "이용시간", href: "/visit-care-guide/service-time" },
      { label: "실제 비용", href: "/visit-care-guide/cost" },
      { label: "FAQ", href: "/visit-care-guide/faq" },
    ],
  },
  {
    label: "요양보호사",
    href: "/caregiver-info",
    submenu: [
      { label: "요양보호사 안내", href: "/caregiver-info" },
      { label: "자격증", href: "/caregiver-info/certificate" },
      { label: "월급", href: "/caregiver-info/salary" },
      { label: "취업정보", href: "/caregiver-info/jobs" },
      { label: "현실후기", href: "/caregiver-info/reality" },
      { label: "시험일정", href: "/caregiver-info/exam" },
      { label: "FAQ", href: "/caregiver-info/faq" },
    ],
  },
  {
    label: "사회복지사",
    href: "/social-worker-info",
    submenu: [
      { label: "사회복지사 안내", href: "/social-worker-info" },
      { label: "자격증", href: "/social-worker-info/certificate" },
      { label: "취업정보", href: "/social-worker-info/jobs" },
      { label: "급여정보", href: "/social-worker-info/salary" },
      { label: "FAQ", href: "/social-worker-info/faq" },
    ],
  },
  {
    label: "지원금",
    href: "/support-benefits",
    submenu: [
      { label: "지원금/감면 제도", href: "/support-benefits" },
      { label: "본인부담금 감면", href: "/support-benefits/copayment-reduction" },
      { label: "지자체 지원금", href: "/support-benefits/local-support" },
      { label: "신청서류", href: "/support-benefits/documents" },
      { label: "FAQ", href: "/support-benefits/faq" },
    ],
  },
  {
    label: "계산기",
    href: "#",
    submenu: [
      { label: "가족요양 계산기", href: "/family-care-calculator" },
      { label: "방문요양 계산기", href: "/visit-care-calculator" },
      { label: "본인부담금 계산기", href: "/calculators/copayment" },
      { label: "월한도액 계산기", href: "/calculators/monthly-limit" },
      { label: "급여 계산기", href: "/calculators/salary" },
      { label: "감경 계산기", href: "/calculators/reduction" },
    ],
  },
];

function NavDropdown({ item }: { item: NavItem }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Desktop Menu Button */}
      <button className="flex items-center gap-1 transition-colors hover:text-teal-700">
        <span>{item.label}</span>
        <ChevronDownIcon isOpen={isOpen} />
      </button>

      {/* Desktop Dropdown */}
      <div className="absolute left-0 top-full z-50 hidden pt-2 group-hover:block">
  <div className="min-w-[180px] overflow-hidden rounded-xl border border-stone-200 bg-white shadow-lg">
    {item.submenu.map((subitem, idx) => (
      <Link
        key={subitem.label}
        href={subitem.href}
        className={`block px-4 py-2 text-sm font-medium text-stone-700 hover:bg-teal-50/60 hover:text-teal-800 ${
          idx !== item.submenu.length - 1 ? "border-b border-stone-100" : ""
        }`}
      >
        {subitem.label}
      </Link>
    ))}
  </div>
</div>

      {/* Mobile Dropdown */}
      <div className="hidden flex-col sm:hidden">
        {isOpen && (
          <div className="mt-2 flex flex-col rounded-lg border border-slate-200 bg-white shadow-lg">
            {item.submenu.map((subitem, idx) => (
              <Link
                key={subitem.label}
                href={subitem.href}
                className={`px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 ${
                  idx !== item.submenu.length - 1 ? "border-b border-slate-100" : ""
                } ${idx === 0 ? "rounded-t-md" : ""} ${
                  idx === item.submenu.length - 1 ? "rounded-b-md" : ""
                }`}
                onClick={() => setIsOpen(false)}
              >
                {subitem.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MobileNav({ items }: { items: NavItem[] }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <nav className="flex flex-col gap-1 sm:hidden">
      {items.map((item) => (
        <div key={item.label} className="border-b border-stone-100 last:border-b-0">
          <button
            onClick={() =>
              setOpenMenu(openMenu === item.label ? null : item.label)
            }
            className="flex w-full items-center justify-between px-3 py-2 text-xs font-medium text-stone-600 hover:text-teal-700"
          >
            <span>{item.label}</span>
            <ChevronDownIcon isOpen={openMenu === item.label} />
          </button>
          {openMenu === item.label && (
            <div className="flex flex-col bg-stone-50">
              {item.submenu.map((subitem) => (
                <Link
                  key={subitem.label}
                  href={subitem.href}
                  className="px-6 py-2 text-xs font-medium text-stone-600 hover:bg-teal-50 hover:text-teal-800"
                  onClick={() => setOpenMenu(null)}
                >
                  {subitem.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 leading-tight text-stone-900"
          >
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
              <span className="text-sm font-bold tracking-tight sm:text-base">
                돌봄닥
              </span>

              <span className="text-[11px] font-medium text-stone-500 sm:text-xs">
                국민돌봄 복지플랫폼
              </span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-stone-600 sm:gap-x-5 sm:flex sm:text-sm">
          {navItems.map((item) => (
            <NavDropdown key={item.label} item={item} />
          ))}
        </nav>

        {/* Mobile Navigation */}
        <MobileNav items={navItems} />
      </div>
    </header>
  );
}
