import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dolbomdoc.com";
  const paths = [
    "/",
    "/about",
    "/privacy",
    "/terms",
    // noindex 페이지는 색인 대상에서 제외합니다:
    // "준비 중": /calculators/copayment, /community/jobs, /community/questions, /community/reviews, /community/write
    // 얇은·복붙 안내 페이지: /calculators/salary, /calculators/reduction, /calculators/monthly-limit,
    // /regions/seoul, /regions/incheon, /regions/busan, /regions/daegu,
    // /resources/templates, /resources/forms, /resources/documents
    "/caregiver-info",
    "/caregiver-info/certificate",
    "/caregiver-info/exam",
    "/caregiver-info/faq",
    "/caregiver-info/jobs",
    "/caregiver-info/reality",
    "/caregiver-info/salary",
    "/family-care-calculator",
    "/family-care-guide",
    "/family-care-guide/60min",
    "/family-care-guide/90min",
    "/family-care-guide/conditions",
    "/family-care-guide/dementia",
    "/family-care-guide/reviews",
    "/family-care-guide/salary",
    "/grade-check",
    "/guides",
    "/guides/2027-copayment-guide",
    "/guides/2027-ltc-preview",
    "/guides/care-needs-assessment-tips",
    "/guides/visiting-care-audit-checklist",
    "/long-term-care",
    "/long-term-care/apply",
    "/long-term-care/benefits",
    "/long-term-care/copayment",
    "/long-term-care/faq",
    "/long-term-care/grade",
    "/social-worker-info",
    "/social-worker-info/certificate",
    "/social-worker-info/faq",
    "/social-worker-info/jobs",
    "/social-worker-info/salary",
    "/support-benefits",
    "/support-benefits/copayment-reduction",
    "/support-benefits/documents",
    "/support-benefits/faq",
    "/support-benefits/local-support",
    "/visit-care-calculator",
    "/visit-care-guide",
    "/visit-care-guide/copayment",
    "/visit-care-guide/cost",
    "/visit-care-guide/faq",
    "/visit-care-guide/monthly-limit",
    "/visit-care-guide/service-time",
  ];

  return paths.map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
}
