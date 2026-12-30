import type { ReactNode } from "react";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/resources/documents",
});

export default function ResourcesDocumentsLayout({ children }: { children: ReactNode }) {
  return children;
}
