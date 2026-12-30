import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/community/jobs",
  noindex: true,
});

export default function CommunityJobsLayout({ children }: { children: ReactNode }) {
  return children;
}
