import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/calculators/reduction",
});

export default function CalculatorsReductionLayout({ children }: { children: ReactNode }) {
  return children;
}
