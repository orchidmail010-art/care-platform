import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/community/questions",
  noindex: true,
});

export default function CommunityQuestionsLayout({ children }: { children: ReactNode }) {
  return children;
}
