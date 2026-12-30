import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/calculators/salary",
});

export default function CalculatorsSalaryLayout({ children }: { children: ReactNode }) {
  return children;
}
