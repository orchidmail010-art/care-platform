import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/resources/templates",
});

export default function ResourcesTemplatesLayout({ children }: { children: ReactNode }) {
  return children;
}
