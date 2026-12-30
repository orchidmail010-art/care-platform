import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/community/write",
  title: "글쓰기 전 확인사항 | 커뮤니티 작성 가이드(준비 중)",
  description:
    "질문·후기·구인구직 글을 작성하기 전 확인해야 할 개인정보 주의사항과 작성 규칙을 안내합니다. 현재 저장 기능은 준비 중입니다.",
  noindex: true,
});

export default function CommunityWriteLayout({ children }: { children: ReactNode }) {
  return children;
}
