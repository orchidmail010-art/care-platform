"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

type AdSlotProps = {
  slot: string;
};

type AdStatus = "pending" | "filled" | "unfilled";

/**
 * 애드센스 광고 슬롯.
 * - 광고가 실제로 채워지기 전(pending)과 미게재(unfilled) 상태에서는 높이 0으로 접혀
 *   빈 흰색 카드 박스가 남지 않는다.
 * - <ins className="adsbygoogle"> 는 항상 DOM에 유지해 애드센스 크롤러·승인 심사·광고 로드에
 *   지장이 없도록 한다. (숨김은 CSS의 data-ad-status="unfilled" 규칙이 담당)
 */
export default function AdSlot({ slot }: AdSlotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<AdStatus>("pending");

  // push({})보다 먼저 옵저버를 붙여, 스크립트가 이미 로드된 뒤 클라이언트 이동으로
  // 광고가 즉시 처리되는 경우에도 상태 변화를 놓치지 않게 한다.
  useEffect(() => {
    const ins = containerRef.current?.querySelector<HTMLElement>("ins.adsbygoogle");
    if (!ins) return;

    const sync = () => {
      const value = ins.getAttribute("data-ad-status");
      if (value === "filled") setStatus("filled");
      else if (value === "unfilled") setStatus("unfilled");
    };

    sync();
    const observer = new MutationObserver(sync);
    observer.observe(ins, { attributes: true, attributeFilter: ["data-ad-status"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* 애드센스 스크립트가 아직 없을 때는 스크립트 로드 후 자동으로 처리된다 */
    }
  }, []);

  const containerClass =
    status === "filled"
      ? "mt-5 overflow-hidden"
      : status === "unfilled"
        ? "h-0 overflow-hidden"
        : "overflow-hidden";

  return (
    <div ref={containerRef} className={containerClass}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-3230635014319056"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
