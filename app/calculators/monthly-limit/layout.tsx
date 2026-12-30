import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/calculators/monthly-limit",
});

export default function CalculatorsMonthlyLimitLayout({ children }: { children: ReactNode }) {
  return children;
}
