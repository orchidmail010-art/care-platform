import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/community/write",
  noindex: true,
});

export default function CommunityWriteLayout({ children }: { children: ReactNode }) {
  return children;
}
