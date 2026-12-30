import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/regions/seoul",
  title: "서울 지역 장기요양·방문요양 안내 | 지역 서비스 개요",
  description:
    "서울 지역의 장기요양·방문요양 서비스 개요와 신청 절차, 지원 혜택 확인 방법을 안내합니다. 공식 정보는 관할 기관에서 확인하세요.",
  noindex: true,
});

export default function RegionsSeoulLayout({ children }: { children: ReactNode }) {
  return children;
}
