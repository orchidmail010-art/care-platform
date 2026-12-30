import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/regions/incheon",
});

export default function RegionsIncheonLayout({ children }: { children: ReactNode }) {
  return children;
}
