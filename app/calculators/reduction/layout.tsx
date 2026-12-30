import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/calculators/reduction",
  title: "본인부담 감경 안내 | 감경 제도와 관련 계산기 바로가기",
  description:
    "본인부담 감경 제도와 신청 절차, 감경 대상을 안내하고 방문요양·가족요양 계산기와 장기요양등급 자가진단으로 바로 이동할 수 있습니다.",
  noindex: true,
});

export default function CalculatorsReductionLayout({ children }: { children: ReactNode }) {
  return children;
}
