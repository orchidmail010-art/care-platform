import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/resources/forms",
  title: "실무 서식 안내 | 상담일지·방문기록지 작성 요령",
  description:
    "상담일지, 방문기록지, 사례관리 기록 등 현장에서 자주 쓰는 실무 서식의 구성과 작성 요령을 안내합니다.",
  noindex: true,
});

export default function ResourcesFormsLayout({ children }: { children: ReactNode }) {
  return children;
}
