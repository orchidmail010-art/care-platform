import Link from "next/link";

const highlights = [
  {
    title: "욕구사정 → 급여제공계획서",
    description: "욕구사정 기록이 급여제공계획서·변경 사유서와 어긋나지 않게 쓰는 순서와 문구 팁",
  },
  {
    title: "총평(종합의견) 3줄 공식",
    description: "무엇을 어떤 순서로 써야 할지 막막한 총평 문구를 정리하는 방법",
  },
  {
    title: "환수·부당청구 대표 사례",
    description: "환수가 발생하는 경우와 미리 막아야 할 체크포인트",
  },
  {
    title: "평가·불인정 체크",
    description: "2027년 재가급여 평가에서 점수를 잃거나 불인정·연동 탈락이 나는 유형",
  },
];

type EbookPromoProps = {
  /** Hide the guide button when the section is already shown on the guide page. */
  showGuideLink?: boolean;
};

export default function EbookPromo({ showGuideLink = true }: EbookPromoProps) {
  return (
    <section
      aria-labelledby="ebook-promo-title"
      className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-2">
        <p className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">실무 가이드</p>
        <p className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
          출간 준비 중 · 곧 공개
        </p>
      </div>

      <h2 id="ebook-promo-title" className="mt-3 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
        2027년 방문요양 신입 사회복지사 실무 체크리스트 전자책
      </h2>
      <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
        방문요양 현장에서 4년간 일해 온 사회복지사가 실제 업무 순서대로 정리한 &lsquo;신입 방문요양 사회복지사 1년 업무·서류
        체크리스트&rsquo;입니다. 욕구사정, 급여제공계획서·변경 사유서, 총평(종합의견), 환수·평가 불인정처럼 처음에는 어디서부터
        손대야 할지 막막한 부분을 한 권으로 묶었습니다. 크몽 등록 전이며, 출간되면 이곳에서 안내합니다.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {highlights.map((item) => (
          <div key={item.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        {showGuideLink ? (
          <Link
            href="/visit-care-guide"
            className="inline-flex w-full items-center justify-center rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 sm:w-auto sm:px-5 sm:text-base"
          >
            방문요양 안내 보기
          </Link>
        ) : null}
        <Link
          href="/visit-care-calculator"
          className={`inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold shadow-sm transition sm:w-auto sm:px-5 sm:text-base ${
            showGuideLink
              ? "border border-blue-700 bg-white text-blue-800 hover:bg-blue-50"
              : "bg-blue-700 text-white hover:bg-blue-800"
          }`}
        >
          방문요양 계산기
        </Link>
        <Link
          href="/family-care-calculator"
          className="inline-flex w-full items-center justify-center rounded-xl border border-blue-700 bg-white px-4 py-3 text-sm font-semibold text-blue-800 transition hover:bg-blue-50 sm:w-auto sm:px-5 sm:text-base"
        >
          가족요양 계산기
        </Link>
      </div>
    </section>
  );
}
