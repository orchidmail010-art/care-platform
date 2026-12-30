import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/community/reviews",
  title: "요양 서비스 후기게시판 안내 (준비 중) | 후기 예시 주제",
  description:
    "가족요양·방문요양·요양보호사 후기게시판은 준비 중입니다. 후기 작성 시 유의사항과 예시 주제를 확인하세요.",
  noindex: true,
});

export default function CommunityReviewsLayout({ children }: { children: ReactNode }) {
  return children;
}
