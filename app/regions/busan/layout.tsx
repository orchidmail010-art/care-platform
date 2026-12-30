import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/regions/busan",
});

export default function RegionsBusanLayout({ children }: { children: ReactNode }) {
  return children;
}
