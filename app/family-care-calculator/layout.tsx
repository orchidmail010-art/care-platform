import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/family-care-calculator",
  title: "가족요양 급여 계산기 | 가족요양 예상 급여·본인부담금",
  description:
    "가족요양 60분형·90분형 기준으로 등급별 예상 급여와 본인부담금을 계산해보세요. 월 최대 이용 횟수와 감경·기초수급 부담률을 반영합니다.",
});

export default function FamilyCareCalculatorLayout({ children }: { children: ReactNode }) {
  return children;
}
