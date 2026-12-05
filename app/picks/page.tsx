import type { Metadata } from "next";

import { PICKS_PATH, siteConfig } from "@/site.config";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PicksPage } from "@/components/sections/picks";

/* 추천템 모음 페이지 (/picks)
   - 인스타·유튜브·틱톡 프로필에 이 주소 하나만 걸어 두면 모든 추천 상품으로 연결됩니다.
   - 상품 추가·문구 수정은 site.config.ts 의 picks 에서 합니다.
   - 공개 페이지·메타태그에는 지역·규모 수식어를 쓰지 않습니다. */

const description =
  "직접 써 보고 남는 추천템을 한곳에 모았습니다. 미아크 고급 알루미늄 노트북 거치대를 시작으로 최저가 링크와 사용기를 이어서 정리합니다.";

export const metadata: Metadata = {
  title: `추천템 모음 | ${siteConfig.name}`,
  description,
  keywords: ["금란지교", "추천템 모음", "노트북 거치대", "최저가 링크", "네이버 쇼핑 커넥트"],
  alternates: { canonical: PICKS_PATH },
  openGraph: {
    title: `추천템 모음 | ${siteConfig.name}`,
    description,
    url: PICKS_PATH,
    siteName: siteConfig.name,
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary",
    title: `추천템 모음 | ${siteConfig.name}`,
    description,
  },
};

export default function PicksRoute() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PicksPage />
      </main>
      <Footer />
    </>
  );
}
