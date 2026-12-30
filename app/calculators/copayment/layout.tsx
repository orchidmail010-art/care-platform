import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/calculators/copayment",
  title: "본인부담금 계산 안내 | 방문요양·가족요양 계산기 바로가기",
  description:
    "통합 본인부담금 계산기는 준비 중입니다. 방문요양 계산기와 가족요양 계산기를 바로 이용할 수 있는 안내 페이지입니다.",
  noindex: true,
});

export default function CopaymentCalculatorLayout({ children }: { children: ReactNode }) {
  return children;
}
