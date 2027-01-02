"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "dolbomdoc_visited_date";
const EXCLUDE_KEY = "dolbomdoc_exclude_self";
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
  counted?: unknown;
};

function getKstDate(): string {
  return KST_FORMATTER.format(new Date());
}

function isValidCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

/**
 * 본인 방문 제외 스위치(?me=off / ?me=on, ?exclude_me=1 / ?exclude_me=0)를
 * localStorage에 반영하고, 주소창에서는 해당 파라미터만 조용히 정리한다.
 */
function applyExcludeSwitch(): boolean {
  let search = "";
  try {
    search = window.location.search;
  } catch {
    search = "";
  }

  let excludeParam: string | null = null;
  const paramsToClean: string[] = [];

  if (search) {
    try {
      const params = new URLSearchParams(search);
      const excludeMe = params.get("exclude_me");
      const me = params.get("me");
      if (excludeMe === "1" || me === "off") {
        excludeParam = "on";
        if (excludeMe !== null) paramsToClean.push("exclude_me");
        if (me === "off") paramsToClean.push("me");
      } else if (excludeMe === "0" || me === "on") {
        excludeParam = "off";
        if (excludeMe !== null) paramsToClean.push("exclude_me");
        if (me === "on") paramsToClean.push("me");
      }

      if (excludeParam === "on") {
        try {
          window.localStorage.setItem(EXCLUDE_KEY, "1");
        } catch {
          // 저장 실패 시 아래에서 로컬 값으로 다시 판단한다.
        }
      } else if (excludeParam === "off") {
        try {
          window.localStorage.removeItem(EXCLUDE_KEY);
        } catch {
          // 저장 실패는 무시한다.
        }
      }

      if (paramsToClean.length > 0) {
        try {
          for (const key of paramsToClean) params.delete(key);
          const query = params.toString();
          const cleanUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
          window.history.replaceState(window.history.state, "", cleanUrl);
        } catch {
          // 주소 정리 실패는 무시한다.
        }
      }
    } catch {
      // URL 파싱 실패는 무시한다.
    }
  }

  if (excludeParam === "on") return true;
  if (excludeParam === "off") return false;

  try {
    return window.localStorage.getItem(EXCLUDE_KEY) === "1";
  } catch {
    // localStorage를 쓸 수 없으면 집계하지 않는 쪽(GET만)으로 둔다.
    return true;
  }
}

export default function VisitCounter() {
  const [counts, setCounts] = useState<VisitCounts | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      const today = getKstDate();
      const excludeSelf = applyExcludeSwitch();

      let alreadyCounted = excludeSelf;
      if (!alreadyCounted) {
        try {
          alreadyCounted = window.localStorage.getItem(STORAGE_KEY) === today;
        } catch {
          // localStorage를 쓸 수 없는 환경에서는 조회만 해서 중복 증가를 피한다.
          alreadyCounted = true;
        }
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
            window.localStorage.setItem(STORAGE_KEY, today);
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
