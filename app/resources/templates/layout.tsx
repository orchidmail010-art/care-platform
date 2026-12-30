import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/resources/templates",
  title: "실무 템플릿 안내 | 상담·사례회의 템플릿 작성 팁",
  description:
    "상담 기록과 사례회의, 어르신 상담, 사회복지사 업무에 활용할 수 있는 템플릿 구성과 작성 팁을 안내합니다.",
  noindex: true,
});

export default function ResourcesTemplatesLayout({ children }: { children: ReactNode }) {
  return children;
}
