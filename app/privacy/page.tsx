import Link from "next/link";
import SiteHeader from "../components/site-header";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo({
  path: "/privacy",
  title: "개인정보처리방침 | 돌봄닥",
  description:
    "돌봄닥의 개인정보처리방침입니다. 수집하는 정보의 최소화, 쿠키 및 Google AdSense 맞춤형 광고 안내와 해제 방법, 방문자 수 집계 방식을 안내합니다.",
});

const EFFECTIVE_DATE = "2026년 12월 30일";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] text-slate-800">
      <SiteHeader />

      <section className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <p className="inline-flex rounded-full bg-[#E6F4F1] px-3 py-1 text-xs font-medium text-[#0F766E]">정책 안내</p>
          <h1 className="mt-3 text-2xl font-bold leading-tight text-slate-900 sm:text-4xl">개인정보처리방침</h1>
          <p className="mt-4 text-sm leading-6 text-slate-700 sm:text-base">
            돌봄닥(이하 &ldquo;사이트&rdquo;)은 이용자의 개인정보를 소중히 여기며, 「개인정보 보호법」 등 관련 법령을 준수합니다.
            본 방침은 사이트가 어떤 정보를 어떤 목적으로 처리하는지 쉽게 풀어 안내합니다.
          </p>
          <p className="mt-2 text-xs font-medium text-slate-500">시행일: {EFFECTIVE_DATE}</p>
        </div>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">1. 수집하는 정보와 수집 방법</h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-slate-700 sm:text-base">
            <p>
              사이트는 회원가입·로그인·댓글·게시글 저장 기능을 운영하지 않으며, 이름·전화번호·이메일 주소 등 이용자가 직접 입력하는
              개인정보를 수집하지 않습니다.
            </p>
            <p>
              방문요양·가족요양 계산기 등에 입력하는 값(등급, 이용시간, 본인부담률 등)은 이용자의 브라우저 안에서만 계산에 사용되며,
              서버로 전송되거나 저장되지 않습니다.
            </p>
            <p>
              다만 다음 정보는 웹사이트 운영 과정에서 자동으로 생성·수집될 수 있습니다.
            </p>
            <ul className="list-inside list-disc space-y-1 pl-1">
              <li>접속 기록: IP 주소, 접속 일시, 방문 페이지, 브라우저 및 기기 정보</li>
              <li>쿠키 등 자동 저장 정보(아래 3항 참고)</li>
            </ul>
            <p>
              다만 사이트 하단에 표시되는 방문자 수 집계는 개인을 식별하지 않는 익명 누적·일일 숫자만 사용하며, IP 주소나 방문 기록은
              저장하지 않습니다(아래 4항 참고).
            </p>
          </div>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">2. 개인정보의 이용 목적</h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-slate-700 sm:text-base">
            <ul className="list-inside list-disc space-y-1 pl-1">
              <li>사이트 운영과 콘텐츠 품질 개선</li>
              <li>광고 게재 및 부정 접속 방지 등 서비스 안정성 확보</li>
            </ul>
            <p>사이트는 위 목적 외에 수집한 정보를 이용하지 않으며, 개인정보를 판매하거나 제3자에게 제공하지 않습니다.</p>
          </div>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">3. 쿠키 및 제3자 광고(Google AdSense)</h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-slate-700 sm:text-base">
            <p>
              사이트는 운영 비용을 마련하기 위해 Google AdSense 광고를 게재합니다. Google을 포함한 제3자 광고 사업자는 쿠키를 사용하여
              이용자의 이전 방문 기록을 바탕으로 맞춤형 광고를 표시할 수 있습니다.
            </p>
            <p>
              Google은 광고 쿠키를 사용하여 이용자가 이 사이트와 다른 웹사이트를 방문한 기록에 기반한 광고를 제공합니다. 이 과정에서
              Google 등 제3자에게 전달되는 정보에는 쿠키 식별자, 대략적인 접속 위치, 브라우저 정보 등이 포함될 수 있으며, 이름·전화번호
              같은 이용자가 직접 입력한 정보는 포함되지 않습니다.
            </p>
            <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-4">
              <h3 className="text-base font-semibold text-slate-900">맞춤형 광고 거부·해제 방법</h3>
              <ul className="mt-2 list-inside list-disc space-y-1 pl-1 text-sm leading-6 text-slate-700">
                <li>
                  Google 광고 설정(
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0F766E] hover:underline"
                  >
                    adssettings.google.com
                  </a>
                  )에서 &ldquo;맞춤형 광고&rdquo;를 끌 수 있습니다.
                </li>
                <li>
                  브라우저 설정에서 쿠키 저장을 거부하거나 저장된 쿠키를 삭제할 수 있습니다. 다만 쿠키를 차단하면 일부 기능이나
                  광고 표시가 정상적으로 동작하지 않을 수 있습니다.
                </li>
                <li>
                  Google의 광고 관련 정보 처리에 대한 자세한 내용은{" "}
                  <a
                    href="https://policies.google.com/technologies/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0F766E] hover:underline"
                  >
                    Google 광고 정책
                  </a>
                  에서 확인하실 수 있습니다.
                </li>
              </ul>
            </div>
          </div>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">4. 방문 통계 및 방문자 수 집계</h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-slate-700 sm:text-base">
            <p>
              사이트는 현재 Google Analytics 등 별도의 방문 통계·분석 도구를 사용하지 않습니다.
            </p>
            <p>
              사이트 하단에 표시되는 방문자 수는 개인을 식별하지 않는 익명 누적 숫자와 일별 숫자만 집계합니다. 방문할 때마다 숫자만 1씩
              늘려 셀 뿐, IP 주소·쿠키·브라우저 정보 같은 개인식별정보나 개별 방문 기록은 저장하지 않습니다.
            </p>
            <p>향후 다른 방문 통계·분석 도구를 도입할 경우 본 방침을 통해 먼저 안내하겠습니다.</p>
          </div>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">5. 보유 기간 및 파기</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
            사이트가 직접 수집·보관하는 개인정보가 없으므로 별도의 보유 기간을 두지 않습니다. 호스팅 사업자와 Google AdSense 등 제3자
            서비스가 수집하는 정보는 각 사업자의 개인정보처리방침에 따라 처리되며, 사이트 운영자는 그 내용을 통제할 수 없습니다.
          </p>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">6. 이용자의 권리</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
            이용자는 언제든지 쿠키 저장을 거부하거나 제3자 광고의 맞춤형 광고 수신을 해지할 수 있습니다. 자세한 방법은 위 3항을
            참고해 주세요.
          </p>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">7. 아동의 개인정보</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
            사이트는 만 14세 미만 아동의 개인정보를 의도적으로 수집하지 않습니다. 아동의 개인정보가 수집된 사실을 알게 된 경우 지체 없이
            삭제하겠습니다.
          </p>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">8. 문의 및 방침의 변경</h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-slate-700 sm:text-base">
            <p>
              개인정보 관련 문의 창구는 현재 준비 중입니다. 문의 경로가 마련되면 본 페이지에 안내하겠습니다.
            </p>
            <p>
              본 방침의 내용이 변경되거나 관련 법령·서비스가 바뀌면 시행 전후로 사이트를 통해 알리며, 변경된 방침은 이 페이지에
              게시합니다.
            </p>
            <p className="text-xs font-medium text-slate-500">시행일: {EFFECTIVE_DATE}</p>
          </div>
        </article>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap gap-3 text-sm font-medium">
            <Link href="/terms" className="rounded-md border border-slate-200 bg-[#FAF9F6] px-4 py-2 text-slate-700 hover:border-[#0F766E]/40 hover:bg-[#E6F4F1]">
              이용약관 보기
            </Link>
            <Link href="/about" className="rounded-md border border-slate-200 bg-[#FAF9F6] px-4 py-2 text-slate-700 hover:border-[#0F766E]/40 hover:bg-[#E6F4F1]">
              돌봄닥 소개 보기
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
