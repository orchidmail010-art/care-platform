export type GuideFaqItem = {
  q: string;
  a: string;
};

type GuideFaqProps = {
  items: GuideFaqItem[];
  title?: string;
  /** Short line shown above the list, e.g. a note that the answers are general guidance. */
  intro?: string;
};

/**
 * FAQ accordion used on guide pages.
 * Also emits FAQPage structured data that matches the visible questions and answers.
 */
export default function GuideFaq({ items, title = "자주 묻는 질문", intro }: GuideFaqProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section
      aria-labelledby="guide-faq-title"
      className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm shadow-stone-900/[0.03] sm:p-6"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <h2 id="guide-faq-title" className="text-lg font-bold tracking-tight text-stone-900 sm:text-xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-2 text-sm leading-6 text-stone-600 [word-break:keep-all]">{intro}</p>
      ) : null}

      <div className="mt-4 space-y-3">
        {items.map((faq) => (
          <details
            key={faq.q}
            className="group rounded-2xl border border-stone-200/80 bg-[#FAF9F6] transition-colors open:border-teal-200"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-sm font-semibold text-stone-900 [&::-webkit-details-marker]:hidden sm:text-base">
              <span className="[word-break:keep-all]">{faq.q}</span>
              <span aria-hidden="true" className="relative h-5 w-5 shrink-0 text-[#0F766E]">
                <span className="absolute left-1/2 top-1/2 h-0.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current" />
                <span className="absolute left-1/2 top-1/2 h-3.5 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition-transform duration-200 group-open:rotate-90" />
              </span>
            </summary>
            <p className="border-t border-stone-200/70 px-4 py-4 text-sm leading-7 text-stone-700 [word-break:keep-all]">
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
