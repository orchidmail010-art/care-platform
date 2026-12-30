import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/regions/daegu",
});

export default function RegionsDaeguLayout({ children }: { children: ReactNode }) {
  return children;
}
