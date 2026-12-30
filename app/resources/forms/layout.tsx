import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/resources/forms",
});

export default function ResourcesFormsLayout({ children }: { children: ReactNode }) {
  return children;
}
