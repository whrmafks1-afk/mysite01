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
  "직접 써 보고 남는 추천템을 한곳에 모았습니다. Rotima 대용량 초음파 가습기 4L, 한일의료기 탄소열선 전기요, 온에이블 1+1 충전식 손난로에 자바탭 360도 회전 노트북·태블릿 거치대, 코멧 홈 양면 극세사 솔리드 차렵이불, 코멧 원형 메모리폼 방석, 이지하임 무압박 수면양말 세트, 홈플래닛 핸디형 스탠드 스팀다리미, 필립스 보풀제거기, 한일전기 PTC 미니 온풍기와 미아크 노트북 거치대까지 사진·최저가 링크와 함께 정리합니다.";

export const metadata: Metadata = {
  title: `추천템 모음 | ${siteConfig.name}`,
  description,
  keywords: [
    "금란지교",
    "추천템 모음",
    "가습기 추천",
    "Rotima 가습기 4L",
    "한일의료기 전기요",
    "탄소열선 전기요",
    "충전식 손난로",
    "겨울 이불",
    "차렵이불 추천",
    "극세사 차렵이불",
    "코멧 차렵이불",
    "겨울 방석",
    "방석 추천",
    "메모리폼 방석",
    "코멧 방석",
    "수면양말",
    "수면양말 추천",
    "무압박 수면양말",
    "이지하임 수면양말",
    "겨울 양말",
    "스팀다리미",
    "핸디형 스팀다리미",
    "홈플래닛 스팀다리미",
    "보풀제거기",
    "필립스 보풀제거기",
    "니트 보풀",
    "미니 온풍기",
    "한일전기 온풍기",
    "PTC 온풍기",
    "책상 온풍기",
    "노트북 거치대",
    "태블릿 거치대",
    "자바탭 거치대",
    "최저가 링크",
  ],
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
