import Link from "next/link";
import VisitCounter from "./visit-counter";

const calculatorLinks = [
  { label: "방문요양 계산기", href: "/visit-care-calculator" },
  { label: "가족요양 계산기", href: "/family-care-calculator" },
];

const policyLinks = [
  { label: "소개", href: "/about" },
  { label: "개인정보처리방침", href: "/privacy" },
  { label: "이용약관", href: "/terms" },
];

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-bold text-slate-900">돌봄닥</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              장기요양·가족요양·방문요양 정보와 본인부담금 계산기를 제공하는 복지 정보 플랫폼입니다.
            </p>
          </div>
          <nav aria-label="계산기 바로가기" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
            {calculatorLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-slate-900 hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="text-xs leading-5 text-slate-500">
          돌봄닥의 안내와 계산 결과는 참고용입니다. 실제 급여·본인부담금·이용 기준은 국민건강보험공단 고시와 관할 기관의 안내를 기준으로 확인해 주세요.
        </p>

        <p className="text-xs leading-5 text-slate-500">
          국민건강보험공단 공식 사이트가 아닌 민간 안내 서비스입니다.
        </p>

        <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="사이트 정책" className="flex flex-wrap gap-x-4 gap-y-1 font-medium text-slate-600">
            {policyLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-slate-900 hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <VisitCounter />
            <p>© 2026 돌봄닥. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
