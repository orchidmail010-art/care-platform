import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/regions/seoul",
});

export default function RegionsSeoulLayout({ children }: { children: ReactNode }) {
  return children;
}
