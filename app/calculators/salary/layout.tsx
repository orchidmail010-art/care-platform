import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/calculators/salary",
  title: "급여 계산 안내 | 요양·사회복지 급여 구성과 관련 계산기",
  description:
    "급여 계산기는 준비 중입니다. 급여 구성 요소와 자주 묻는 질문을 안내하고, 방문요양·가족요양 계산기와 장기요양등급 자가진단으로 바로 이동할 수 있습니다.",
  noindex: true,
});

export default function CalculatorsSalaryLayout({ children }: { children: ReactNode }) {
  return children;
}
