import type { Metadata } from "next";

export const SITE_URL = "https://dolbomdoc.com";
export const SITE_NAME = "돌봄닥";

const DEFAULT_OG_IMAGE = {
  url: "/hero-care.jpg",
  width: 1152,
  height: 864,
  alt: "손을 잡고 함께 웃고 있는 어르신과 보호자",
};

type PageSeoOptions = {
  /** Site-relative path, e.g. "/visit-care-guide". Used as the canonical URL. */
  path: string;
  title?: string;
  description?: string;
  /** Set for placeholder pages that are not ready to be indexed yet. */
  noindex?: boolean;
  /** "article" is used for guide posts so OpenGraph carries article metadata. */
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

/**
 * Shared per-page metadata helper.
 *
 * The root layout sets `alternates.canonical: "/"`, so every indexable page
 * declares its own canonical path here to avoid duplicate-canonical errors
 * in Google Search Console. OpenGraph is set per page as well, because
 * Next.js replaces the whole `openGraph` object when a page defines it.
 */
export function pageSeo({
  path,
  title,
  description,
  noindex = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageSeoOptions): Metadata {
  const openGraphBase = {
    url: path,
    siteName: SITE_NAME,
    locale: "ko_KR",
    images: [DEFAULT_OG_IMAGE],
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
  };

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: path },
    openGraph:
      type === "article"
        ? {
            ...openGraphBase,
            type: "article",
            ...(publishedTime ? { publishedTime } : {}),
            ...(modifiedTime ? { modifiedTime } : {}),
          }
        : { ...openGraphBase, type: "website" },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
