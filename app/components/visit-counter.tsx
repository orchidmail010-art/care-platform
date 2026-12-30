"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "dolbomdoc_visited_date";
const KST_FORMATTER = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

type VisitCounts = { total: number; today: number };

type VisitsResponse = {
  configured?: boolean;
  total?: unknown;
  today?: unknown;
};

function getKstDate(): string {
  return KST_FORMATTER.format(new Date());
}

function isValidCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

export default function VisitCounter() {
  const [counts, setCounts] = useState<VisitCounts | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      const today = getKstDate();
      let alreadyCounted = false;
      try {
        alreadyCounted = window.sessionStorage.getItem(STORAGE_KEY) === today;
      } catch {
        // sessionStorage를 쓸 수 없는 환경에서는 조회만 해서 중복 증가를 피한다.
        alreadyCounted = true;
      }

      try {
        const res = await fetch("/api/visits", {
          method: alreadyCounted ? "GET" : "POST",
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as VisitsResponse;
        if (!active) return;
        if (data.configured !== true) return;
        if (!isValidCount(data.total) || !isValidCount(data.today)) return;

        if (!alreadyCounted) {
          try {
            window.sessionStorage.setItem(STORAGE_KEY, today);
          } catch {
            // 저장 실패는 무시한다.
          }
        }

        setCounts({ total: data.total, today: data.today });
      } catch {
        // 네트워크 오류 시에는 표시하지 않는다.
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, []);

  if (!counts) return null;

  return (
    <p
      aria-label={`오늘 방문자 ${counts.today.toLocaleString("ko-KR")}명, 누적 방문자 ${counts.total.toLocaleString("ko-KR")}명`}
      className="inline-flex items-center gap-1.5 rounded-full border border-slate-100 bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium tabular-nums text-slate-500"
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
      <span>
        오늘 {counts.today.toLocaleString("ko-KR")}명 · 누적 {counts.total.toLocaleString("ko-KR")}명
      </span>
    </p>
  );
}
