import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/community/questions",
  title: "장기요양 질문게시판 안내 (준비 중) | 자주 묻는 질문 예시",
  description:
    "장기요양·가족요양·방문요양 관련 질문게시판은 준비 중입니다. 게시판 이용 안내와 자주 묻는 질문 예시를 확인하세요.",
  noindex: true,
});

export default function CommunityQuestionsLayout({ children }: { children: ReactNode }) {
  return children;
}
