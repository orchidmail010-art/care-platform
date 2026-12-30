import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/resources/documents",
  title: "공단·기관 제출 서류 안내 | 장기요양·방문요양 신청서류",
  description:
    "장기요양과 방문요양, 가족요양 신청 시 자주 요구되는 제출 서류와 준비 시 유의사항을 안내합니다.",
  noindex: true,
});

export default function ResourcesDocumentsLayout({ children }: { children: ReactNode }) {
  return children;
}
