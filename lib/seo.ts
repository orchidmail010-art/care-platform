import type { Metadata } from "next";

export const SITE_URL = "https://dolbomdoc.com";
export const SITE_NAME = "돌봄닥";

type PageSeoOptions = {
  /** Site-relative path, e.g. "/visit-care-guide". Used as the canonical URL. */
  path: string;
  title?: string;
  description?: string;
  /** Set for placeholder pages that are not ready to be indexed yet. */
  noindex?: boolean;
};

/**
 * Shared per-page metadata helper.
 *
 * The root layout sets `alternates.canonical: "/"`, so every indexable page
 * declares its own canonical path here to avoid duplicate-canonical errors
 * in Google Search Console.
 */
export function pageSeo({
  path,
  title,
  description,
  noindex = false,
}: PageSeoOptions): Metadata {
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
