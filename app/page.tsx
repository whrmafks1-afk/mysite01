import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Intro } from "@/components/sections/intro";
import { Hero } from "@/components/sections/hero";
import { Series } from "@/components/sections/series";
import { PicksTeaser } from "@/components/sections/picks-teaser";
import { Saju } from "@/components/sections/saju";
import { Healing } from "@/components/sections/healing";
import { Channels } from "@/components/sections/channels";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

/* 메인 페이지 = 섹션 블록을 위에서 아래로 쌓아 놓은 것.
   - 섹션 순서 바꾸기: 아래 줄의 순서를 바꾸면 됩니다.
   - 섹션 빼기: 해당 줄을 지우면 됩니다.
   - 새 섹션 추가: components/sections 에 파일을 만들고 여기에 한 줄 추가.
   ※ '금란지교 공식 링크 허브' 구성: 인트로 → 히어로(블로그) → 꿀템 시리즈 → 추천템 모음 → 사주 운세 → 힐링마을 → 공식 채널 → 소개 → 마무리 */

// 관리자 페이지에서 내용을 바꾸면 최대 60초 안에 반영 (저장 즉시 반영도 되어 있음)
export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Intro />
        <Hero />
        <Series />
        <PicksTeaser />
        <Saju />
        <Healing />
        <Channels />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
