import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/calculators/monthly-limit",
  title: "월 한도액 안내 | 등급별 한도 기준과 관련 계산기",
  description:
    "장기요양 등급별 월 한도액 기준과 초과 시 주의사항을 안내하고 방문요양·가족요양 계산기와 장기요양등급 자가진단으로 바로 이동할 수 있습니다.",
  noindex: true,
});

export default function CalculatorsMonthlyLimitLayout({ children }: { children: ReactNode }) {
  return children;
}
