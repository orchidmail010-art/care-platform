import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/community/jobs",
  title: "요양보호사 구인구직 안내 (준비 중) | 취업 준비 팁",
  description:
    "요양보호사·사회복지사 구인구직 게시판은 준비 중입니다. 구인 공고 작성 요령과 취업 준비 팁을 확인하세요.",
  noindex: true,
});

export default function CommunityJobsLayout({ children }: { children: ReactNode }) {
  return children;
}
