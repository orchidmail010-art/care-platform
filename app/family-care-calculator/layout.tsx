import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/family-care-calculator",
});

export default function FamilyCareCalculatorLayout({ children }: { children: ReactNode }) {
  return children;
}
