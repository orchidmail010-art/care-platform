import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/community/reviews",
  noindex: true,
});

export default function CommunityReviewsLayout({ children }: { children: ReactNode }) {
  return children;
}
