"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { IconArrowRight } from "./home-icons";
import type { GuideEntry } from "./guide-links";

const CATEGORIES = ["전체", "2027 수가·한도", "본인부담·감경", "평가·환수", "욕구사정·총평"] as const;
type Category = (typeof CATEGORIES)[number];

type GuidesListProps = {
  guides: GuideEntry[];
};

/** Guide hub list: category tabs + title/description search + compact board-style rows. */
export default function GuidesList({ guides }: GuidesListProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("전체");
  const [query, setQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<Category, number> = {
      전체: guides.length,
      "2027 수가·한도": 0,
      "본인부담·감경": 0,
      "평가·환수": 0,
      "욕구사정·총평": 0,
    };
    for (const guide of guides) {
      counts[guide.category] += 1;
    }
    return counts;
  }, [guides]);

  const normalizedQuery = query.trim().toLowerCase();
  const isFiltered = activeCategory !== "전체" || normalizedQuery.length > 0;

  const filteredGuides = useMemo(() => {
    const searchWords = normalizedQuery.length > 0 ? normalizedQuery.split(/\s+/) : [];
    return guides.filter((guide) => {
      if (activeCategory !== "전체" && guide.category !== activeCategory) {
        return false;
      }
      if (searchWords.length === 0) {
        return true;
      }
      const haystack = `${guide.category} ${guide.title} ${guide.description}`.toLowerCase();
      return searchWords.every((word) => haystack.includes(word));
    });
  }, [activeCategory, guides, normalizedQuery]);

  const resetFilters = () => {
    setActiveCategory("전체");
    setQuery("");
  };

  return (
    <section aria-label="실무 가이드 목록">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0">
          <div className="flex w-max gap-1.5" role="group" aria-label="주제별 보기">
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] sm:text-[13px] ${
                    selected
                      ? "border-[#0F766E] bg-[#0F766E] text-white"
                      : "border-stone-200/80 bg-white text-stone-600 hover:border-teal-200 hover:text-[#0F766E]"
                  }`}
                >
                  {category}
                  <span className={selected ? "text-[11px] font-medium text-white/80" : "text-[11px] font-medium text-stone-400"}>
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative shrink-0 sm:w-60">
          <label htmlFor="guides-search" className="sr-only">
            가이드 제목·내용 검색
          </label>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.2-3.2" />
          </svg>
          <input
            id="guides-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="제목·내용 검색 (예: 본인부담)"
            className="w-full rounded-full border border-stone-200/80 bg-white py-2 pl-9 pr-3 text-[13px] text-stone-800 outline-none ring-[#0F766E] transition placeholder:text-stone-400 focus:border-teal-200 focus:ring-2"
          />
        </div>
      </div>

      <div className="mt-3 flex min-h-6 items-center justify-between gap-3">
        <p className="text-xs text-stone-500" aria-live="polite">
          {isFiltered ? (
            <>
              검색 결과 <strong className="font-semibold text-stone-800">총 {filteredGuides.length}편</strong>
              <span className="text-stone-400"> · 전체 {guides.length}편</span>
            </>
          ) : (
            <>
              총 <strong className="font-semibold text-stone-800">{guides.length}편</strong>
            </>
          )}
        </p>
        {isFiltered ? (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-[#0F766E] transition hover:text-[#115E59]"
          >
            필터 초기화
          </button>
        ) : null}
      </div>

      <div className="mt-2 overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm shadow-stone-900/[0.03]">
        {filteredGuides.length > 0 ? (
          <ul className="divide-y divide-stone-200/80">
            {filteredGuides.map((guide) => (
              <li key={guide.href}>
                <Link
                  href={guide.href}
                  className="group flex items-center gap-3 px-4 py-4 transition hover:bg-teal-50/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F766E] sm:gap-4 sm:px-5 sm:py-5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="inline-flex w-fit rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700 ring-1 ring-teal-100">
                        {guide.category}
                      </span>
                      <span className="text-[11px] font-medium text-stone-400">{guide.dateLabel}</span>
                    </span>
                    <span className="mt-1.5 block text-[15px] font-bold leading-snug text-stone-900 [word-break:keep-all] sm:text-base">
                      {guide.title}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-[13px] leading-6 text-stone-600 [word-break:keep-all] sm:text-sm">
                      {guide.description}
                    </span>
                  </span>
                  <IconArrowRight className="h-5 w-5 shrink-0 text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-[#0F766E]" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="px-4 py-12 text-center">
            <p className="text-sm font-semibold text-stone-700">조건에 맞는 가이드가 없습니다.</p>
            <p className="mt-1 text-xs leading-6 text-stone-500">
              검색어를 짧게 바꾸거나 다른 주제 탭을 눌러 보세요.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center justify-center rounded-full border border-teal-700/30 bg-white px-4 py-2 text-xs font-semibold text-teal-800 transition hover:bg-teal-50"
            >
              전체 가이드 보기
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
