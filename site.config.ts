/* ==========================================================================
   ★ 사이트 내용 설정 파일
   --------------------------------------------------------------------------
   사이트에 보이는 글자(이름, 소개, 메뉴, 연락처 등)는 대부분 여기에 있습니다.
   따옴표 " " 안의 글자만 바꾸고 저장하면 화면에 바로 반영됩니다.
   (따옴표, 쉼표, 중괄호 { } 는 지우지 않도록 조심!)
   ========================================================================== */

import type { Item } from "@/lib/types";

/* 금란지교 공식 채널 주소 — 여러 곳에서 같이 쓰기 위해 한 번만 적어 둡니다. */
export const BLOG_URL = "https://blog.naver.com/geumran01";
export const SMARTSTORE_URL = "https://smartstore.naver.com/whrmafks01";

/* 무료 사주 운세 페이지 주소 (public/saju/index.html · next.config.ts 의 rewrite 로 연결) */
export const SAJU_PATH = "/saju";

/* 추천템 모음 페이지 주소 (app/picks/page.tsx) — SNS 프로필 링크 하나로 모든 추천 상품에 닿는 페이지 */
export const PICKS_PATH = "/picks";

/* 금란지교 힐링마을 — 벚꽃과 한옥, 연못과 소원나무가 있는 3D 힐링 메타버스 (바깥 사이트, 새 탭에서 열립니다) */
export const HEALING_VILLAGE_URL = "https://whrmafks.whrmafks1.workers.dev/";

/* 쿠팡 파트너스 대가성 문구 — 공정위 고지 규정 문구를 그대로 씁니다. */
const COUPANG_PARTNERS_DISCLOSURE =
  "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";

export type ChannelKey = "blog" | "youtube" | "instagram" | "threads" | "tiktok" | "smartstore";

export type Channel = {
  key: ChannelKey;
  name: string;
  handle: string;
  description: string;
  href: string;
  /** true 면 링크 목록에서 맨 앞에 '메인' 배지로 강조합니다. (블로그) */
  featured?: boolean;
};

export type SeriesItem = {
  tag: string;
  title: string;
  items: string[];
  href: string;
};

export type PickItem = {
  /** 고정 상품 번호 — 영상·채널에서 부르는 번호와 같습니다. 새 상품을 추가해도 기존 번호는 바뀌지 않습니다. */
  number: number;
  /** 번호 빠른 목록에 보이는 짧은 이름 (없으면 제목을 씁니다) */
  shortTitle?: string;
  tag: string;
  title: string;
  summary: string;
  points: string[];
  /** 카드 오른쪽 위 상품 사진 (public 폴더 기준 경로). 없으면 사진 없이 카드가 나옵니다. */
  image?: { src: string; alt: string };
  /** 카드 오른쪽에 크게 보이는 가격 표기 (예: "24,900원") */
  price?: string;
  /** 가격 아래 작은 안내 (확인 날짜·변동 안내) */
  priceNote?: string;
  /** 오른쪽 박스 위쪽 제목 — 없으면 "네이버 쇼핑 최저가 링크" */
  storeLabel?: string;
  /** 오른쪽 박스 아이콘 — 없으면 노트북 아이콘 */
  icon?: "laptop" | "droplets" | "flame" | "hand";
  /** 이 카드에 함께 붙는 대가성 문구 (제휴 프로그램별로 다를 때) */
  disclosure?: string;
  /** 구매(제휴) 링크 — 새 탭에서 열립니다. */
  href: string;
  ctaLabel: string;
  /** 사용기·최저가를 정리한 블로그 글 (있으면 카드 아래 작은 링크로 표시) */
  blogHref?: string;
  blogLabel?: string;
};

export const siteConfig = {
  /* 브라우저 탭 제목과 검색 결과에 보이는 정보 */
  name: "금란지교",
  englishName: "GEUMRANJIGYO",
  title: "금란지교 — 공식 스토어 & 실무 꿀템 링크 허브",
  description:
    "직접 써 보고 고른 실무 꿀템 TOP 3와 최저가 링크, 금란지교의 모든 공식 채널을 한곳에 모았습니다.",

  /* 공식 채널 주소 (버튼·링크가 모두 이 값을 씁니다) */
  links: {
    blog: BLOG_URL,
    youtube: "https://www.youtube.com/@geumarn1108",
    instagram: "https://www.instagram.com/geumran1108",
    threads: "https://www.threads.com/@geumran1108",
    tiktok: "https://www.tiktok.com/@geumran92",
    smartstore: SMARTSTORE_URL,
  },

  /* 상단 메뉴 (href 의 #이름 은 아래 섹션의 id 와 같아야 해당 위치로 이동) */
  nav: [
    { label: "꿀템 시리즈", href: "#series" },
    { label: "추천템", href: PICKS_PATH },
    { label: "사주 운세", href: SAJU_PATH },
    { label: "힐링마을", href: HEALING_VILLAGE_URL },
    { label: "공식 채널", href: "#channels" },
    { label: "소개", href: "#about" },
  ],

  /* 상단 메뉴 제일 오른쪽 버튼 (관리자 페이지는 맨 아래 푸터의 작은 점 • 으로 들어갑니다) */
  navButton: { label: "네이버 블로그", href: BLOG_URL },

  /* 맨 위 인트로 장면 (어두운 배경 + 천천히 도는 입체 글자 + 지구와 링) */
  intro: {
    topLabel: "Geumranjigyo Official Hub",
    subtitle: "온라인 스토어 · 실무 꿀템 아카이브",
    word: "금란지교", // 천천히 360도 회전하는 큰 글자
    controls: {
      label: "장면 조작",
      pause: "회전 일시정지",
      resume: "다시 회전",
      reset: "처음 방향으로",
    },
    title: "직접 써 보고 남는 꿀템만 모았습니다",
    description: "실무 꿀템 TOP 3와 최저가 링크를 네이버 블로그에 정리해 두었습니다.",
    /* 인트로 장면에서 바로 블로그로 넘어가는 첫 버튼 */
    cta: {
      primary: { label: "추천 꿀템 · 최저가 모아보기", href: BLOG_URL },
      secondary: { label: "공식 채널 한눈에 보기", href: "#channels" },
    },
    footLeft: "Geumranjigyo · 3D Experience",
    footRight: "Created for precious connections",
  },

  /* 첫 화면(히어로)
     - title 의 마지막 줄은 보라색으로 보입니다. (\n 이 줄바꿈)
     - 이 글자들은 관리자 페이지(/admin)에서 바꾼 값이 있으면 그 값이 우선입니다.
     - 버튼 주소(href)는 위 links 값을 그대로 씁니다. */
  hero: {
    eyebrow: "Naver Blog · 꿀템 최저가 아카이브",
    title: "추천 꿀템과 최저가,\n한 번에 모아보기",
    description:
      "온라인 셀러가 실제로 써 본 실무 꿀템 TOP 3.\n사용기·시연 영상·최저가 링크까지 블로그 한 곳에 모았습니다.",
    primaryCta: { label: "추천 꿀템 · 최저가 모아보기", href: BLOG_URL },
    secondaryCta: { label: "스마트스토어 둘러보기", href: SMARTSTORE_URL },
    /* 오른쪽 보라 구슬 위에 떠 있는 작은 카드 2개 */
    floatingCards: [
      { caption: "실무 꿀템 TOP 3", label: "Blog Archive" },
      { caption: "최저가 링크", label: "Shopping Connect" },
    ],
    /* 히어로 아래에 작게 놓이는 다른 채널 바로가기 (블로그는 위 큰 버튼이 담당) */
    quickLinksLabel: "다른 채널 바로가기",
  },

  /* 예전 '서비스' 섹션의 글자 — 지금은 app/page.tsx 에서 빼 두었습니다.
     (components/sections/features.tsx 를 다시 넣을 때 쓰는 자리입니다.) */
  features: {
    eyebrow: "Series",
    title: "실무 꿀템\n시리즈",
    description: "블로그에 정리한 꿀템 글을 한눈에 모았습니다.",
  },

  /* 예전 '프로젝트' 섹션의 글자 — 지금은 app/page.tsx 에서 빼 두었습니다.
     (components/sections/projects.tsx 를 다시 넣을 때 쓰는 자리입니다.) */
  projects: {
    eyebrow: "Guides",
    title: "이런 글을\n정리합니다.",
    description: "직접 써 본 물건의 사용기와 최저가 링크를 글로 남깁니다.",
    items: [
      {
        tag: "사용기 · 예시",
        title: "10초 시연 영상",
        description: "제품의 실제 작동 장면을 짧은 영상으로 보여 드립니다.",
      },
      {
        tag: "구매 안내 · 예시",
        title: "최저가 링크",
        description: "같은 물건을 가장 합리적인 가격에 살 수 있는 곳을 안내합니다.",
      },
      {
        tag: "아카이브 · 예시",
        title: "꿀템 시리즈",
        description: "용도별로 꿀템 TOP 3를 묶어 블로그에 정리합니다.",
      },
    ],
  },

  /* 인기 실무 꿀템 시리즈 — 카드를 누르면 해당 블로그 글로 바로 이동합니다. */
  series: {
    eyebrow: "Popular Series",
    title: "인기 실무 꿀템 시리즈",
    description:
      "사진과 10초 시연 영상으로 확인한 꿀템 TOP 3.\n카드를 누르면 블로그 글에서 사용기와 최저가 링크를 볼 수 있습니다.",
    note:
      "각 글에는 실제 사용 장면과 최저가 링크, 그리고 네이버 쇼핑 커넥트 대가성 문구가 함께 들어 있습니다.",
    items: [
      {
        tag: "작업실 정리",
        title: "작업실 10분 정리 꿀템 TOP 3",
        items: ["무선 미니 핸디 청소기", "이동식 3단 수납 트롤리", "타워형 멀티탭"],
        href: "https://blog.naver.com/geumran01/224477574818",
      },
      {
        tag: "데스크 세팅",
        title: "데스크 꿀템 TOP 3",
        items: ["노트북 거치대", "버티컬 마우스", "모니터 스크린바"],
        href: "https://blog.naver.com/geumran01/224476547759",
      },
      {
        tag: "상품 촬영 · 숏폼",
        title: "상품 촬영·숏폼 꿀템 TOP 3",
        items: ["회전 턴테이블", "LED 포토박스", "무선 핀마이크"],
        href: "https://blog.naver.com/geumran01/224475261394",
      },
      {
        tag: "택배 포장 · 발송",
        title: "택배 포장·발송 꿀템 TOP 3",
        items: ["테이프 디스펜서", "미니 열접착기", "폴딩카트"],
        href: "https://blog.naver.com/geumran01/224473901379",
      },
      {
        tag: "실무 필수템",
        title: "실무 필수템 TOP 3",
        items: ["라벨프린터", "세라믹 택배칼", "전자저울"],
        href: "https://blog.naver.com/geumran01/224472568728",
      },
    ] satisfies SeriesItem[],
  },

  /* 추천템 모음 페이지 (/picks)
     - SNS 프로필(인스타·유튜브·틱톡) 링크 하나로 모든 추천 상품에 닿게 하는 페이지입니다.
     - 새 추천템은 items 맨 아래에 한 덩어리씩 추가하면 카드가 하나씩 늘어납니다.
     - 공정위·네이버 쇼핑 커넥트 대가성 문구(disclosure)는 페이지 맨 위에 그대로 보입니다. */
  picks: {
    eyebrow: "Recommended Picks",
    title: "추천템 모음",
    description:
      "직접 써 보고 남는 물건만 골라 한곳에 모았습니다.\n사진과 사용기로 확인한 추천템을 최저가 링크와 함께 이어서 정리합니다.",
    /* 대가성 문구 — 제휴 프로그램마다 문구가 달라서 프로그램별로 나눠 적습니다. */
    disclosures: [
      {
        label: "쿠팡 파트너스",
        text: COUPANG_PARTNERS_DISCLOSURE,
      },
      {
        label: "네이버 쇼핑 커넥트",
        text: "이 페이지는 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 일정액의 수수료를 제공받습니다.",
      },
    ],
    badges: ["직접 써 보고 고른 추천템", "최저가 링크 한곳에"],
    /* 번호 안내 — 영상에서 소개한 번호(01번~)와 똑같이 맞춰 보여 줍니다. */
    numberGuide:
      "영상에서 소개한 번호 그대로 찾아보세요. 번호를 누르면 해당 상품으로 바로 이동합니다.",
    itemsNote: "가격과 재고는 판매처 상황에 따라 달라질 수 있습니다. 링크를 누르면 새 탭에서 판매처가 열립니다.",
    items: [
      {
        number: 1,
        shortTitle: "로티마 가습기 4L",
        tag: "겨울 생활 가전",
        title: "Rotima 대용량 초음파 가습기 4L",
        summary:
          "4L 대용량 물통에 손이 들어가는 통세척 구조라 물때 관리가 쉽습니다. 은은한 무드등이 함께 켜져 침실·아이 방에도 부담이 없습니다.",
        points: [
          "4L 대용량 — 물 보충 횟수를 줄여 밤새 켜 두기 좋음",
          "손이 들어가는 통세척 구조로 안쪽까지 씻기 쉬움",
          "은은한 무드등 + 무소음 표기로 잠자리 곁에도",
          "무료배송·새벽 도착으로 안내되는 상품",
        ],
        image: {
          src: "/picks/rotima-humidifier-4l.webp",
          alt: "Rotima 대용량 초음파 가습기 4L 화이트 제품 사진",
        },
        price: "24,900원",
        priceNote: "2026년 12월 9일 확인 · 쿠폰과 가격은 판매처 사정에 따라 달라질 수 있습니다.",
        storeLabel: "최저가 링크",
        icon: "droplets",
        disclosure: COUPANG_PARTNERS_DISCLOSURE,
        href: "https://link.coupang.com/a/jkprdZqJEG",
        ctaLabel: "최저가 확인하기",
      },
      {
        number: 2,
        shortTitle: "한일의료기 전기요",
        tag: "겨울 난방 가전",
        title: "한일의료기 탄소열선 프리미엄 전기요",
        summary:
          "27년형 신상품으로 나온 탄소열선 전기요입니다. 침대 위에 펼쳐 쓰는 매트형으로, 더블(2인용)과 싱글(1인용) 중에 골라 주문합니다.",
        points: [
          "국내생산 · A/S 1년 표기",
          "탄소열선 방식 — 매트처럼 펼쳐서 사용",
          "더블 2인용(135 × 180cm) / 싱글 1인용(100 × 180cm)",
          "최근 한 달 1만 명 이상 구매 표시",
        ],
        image: {
          src: "/picks/hanil-electric-blanket.webp",
          alt: "한일의료기 탄소열선 프리미엄 전기요 그레이를 침대에 펼친 제품 사진",
        },
        price: "35,890원",
        priceNote:
          "2026년 12월 9일 확인 · 더블(2인용) 기준이고 싱글(1인용)은 2,990원 저렴한 옵션으로 안내됩니다.",
        storeLabel: "최저가 링크",
        icon: "flame",
        disclosure: COUPANG_PARTNERS_DISCLOSURE,
        href: "https://link.coupang.com/a/jkqlQyMsO4",
        ctaLabel: "최저가 확인하기",
      },
      {
        number: 3,
        shortTitle: "온에이블 손난로",
        tag: "겨울 필수템",
        title: "온에이블 1+1 충전식 손난로 보조배터리 세트",
        summary:
          "손난로 두 개가 한 세트로 오는 1+1 구성입니다. 양면이 따뜻해지는 충전식이라 겨울 외출이나 사무실 책상에서 쓰기 좋습니다.",
        points: [
          "1+1 세트 — 핑크+핑크 두 개가 함께 도착",
          "양면 발열로 손바닥 양쪽이 따뜻해짐",
          "충전식이라 보조배터리로도 사용",
          "C타입 충전케이블 세트 포함",
        ],
        image: {
          src: "/picks/onable-hand-warmer.webp",
          alt: "온에이블 충전식 손난로 핑크 두 개를 나란히 놓은 제품 사진",
        },
        price: "19,600원",
        priceNote: "2026년 12월 9일 확인 · 핑크+핑크 1+1 세트 기준입니다.",
        storeLabel: "최저가 링크",
        icon: "hand",
        disclosure: COUPANG_PARTNERS_DISCLOSURE,
        href: "https://link.coupang.com/a/jkqV7YKjRs",
        ctaLabel: "최저가 확인하기",
      },
      {
        number: 4,
        shortTitle: "자바탭 거치대",
        tag: "데스크 꿀템",
        title: "자바탭 360도 회전 노트북 메탈 쿨링홀 태블릿 거치대",
        summary:
          "노트북과 태블릿을 함께 올려 쓰는 메탈 거치대입니다. 받침대가 360도로 돌아가 화면 방향을 바꾸기 쉽고, 쿨링홀 설계로 기기 아래쪽 열이 고이지 않게 했습니다.",
        points: [
          "받침대가 360도 회전 — 화면 방향을 돌려 쓰기 좋음",
          "메탈 소재에 쿨링홀 설계로 열 배출을 돕는 구조",
          "노트북·태블릿 겸용 — 한 대로 두 가지를 받침",
          "최근 한 달 1,000명 이상 구매 표시된 상품",
        ],
        image: {
          src: "/picks/jabatab-laptop-stand.webp",
          alt: "자바탭 360도 회전 노트북 거치대에 노트북을 올려 둔 제품 사진",
        },
        price: "13,800원",
        priceNote: "2026년 12월 9일 확인 · 쿠폰 및 가격은 판매처 사정에 따라 달라질 수 있습니다.",
        storeLabel: "최저가 링크",
        icon: "laptop",
        disclosure: COUPANG_PARTNERS_DISCLOSURE,
        href: "https://link.coupang.com/a/jksGkcjO9c",
        ctaLabel: "최저가 확인하기",
      },
      {
        number: 5,
        shortTitle: "코멧 차렵이불",
        tag: "겨울 침구",
        title: "코멧 홈 양면 극세사 솔리드 차렵이불",
        summary:
          "양면이 모두 극세사인 겨울용 차렵이불입니다. 솜이 일체형으로 들어 있어 이불커버 없이 그대로 덮으면 되고, 가벼워서 난방을 켜 둔 겨울 실내에서도 부담이 없습니다.",
        points: [
          "양면 모두 극세사 — 어느 쪽을 덮어도 보들보들",
          "솜 일체형 차렵이라 이불커버 없이 바로 덮으면 끝",
          "슈퍼싱글 150 × 200cm / 블루 · 차콜 그레이 · 핑크",
          "가볍게 덮기 좋아 난방하는 겨울 실내에 잘 맞는 상품",
        ],
        image: {
          src: "/picks/comet-fleece-blanket.webp",
          alt: "코멧 홈 양면 극세사 솔리드 차렵이불을 세워 놓은 제품 사진",
        },
        price: "2만 원대",
        priceNote:
          "2026년 12월 18일 확인 · 옵션(색상·사이즈)과 판매처 사정에 따라 달라질 수 있습니다.",
        storeLabel: "최저가 링크",
        icon: "flame",
        disclosure: COUPANG_PARTNERS_DISCLOSURE,
        href: "https://link.coupang.com/a/jzeZLnWrIq",
        ctaLabel: "최저가 확인하기",
      },
      {
        number: 6,
        shortTitle: "코멧 방석",
        tag: "겨울 방석",
        title: "코멧 원형 메모리폼 방석 40cm (그레이)",
        summary:
          "겨울 식탁 의자, 앉을 때마다 차갑고 엉덩이 아프셨다면 8천 원대면 충분합니다. 지름 40cm·두께 4cm의 묵직한 메모리폼 원형 방석입니다.",
        points: [
          "지름 40cm · 두께 4cm, 묵직한 메모리폼이라 오래 앉아도 편함",
          "손으로 꾹 눌러도 천천히 제 모양대로 돌아오는 복원력",
          "지퍼형 분리 커버 — 커버만 쏙 벗겨 세탁 가능 (메모리폼 속재는 물세탁 불가)",
          "차가운 겨울 식탁·책상 의자에 딱, 그레이 멜란지 색상",
        ],
        image: {
          src: "/picks/comet-memoryfoam-cushion.webp",
          alt: "코멧 원형 메모리폼 방석 40cm 그레이를 나무 의자에 올려 둔 제품 사진",
        },
        price: "8천 원대",
        priceNote:
          "2026년 12월 19일 확인 · 8,990원(7% 할인) 기준, 쿠폰과 가격은 판매처 사정에 따라 달라질 수 있습니다.",
        storeLabel: "최저가 링크",
        icon: "flame",
        disclosure: COUPANG_PARTNERS_DISCLOSURE,
        href: "https://link.coupang.com/a/jBsYvbigH6",
        ctaLabel: "최저가 확인하기",
      },
      {
        number: 7,
        shortTitle: "이지하임 수면양말",
        tag: "겨울 양말",
        title: "이지하임 4켤레 털빠짐없는 편안한 무압박 남녀공용 수면양말 세트",
        summary:
          "발목을 조이지 않아 자고 있을 때도 편안한 겨울용 수면양말입니다. 4켤레 한 세트라 번갈아 신기 좋고, 7천 원대면 충분합니다.",
        points: [
          "발목을 조이지 않는 무압박 밴드 — 신고 자도 자국이 남지 않아 편함",
          "4켤레 세트(아이보리·오트밀·베이지·코코아)라 매일 번갈아 신기 좋음",
          "남녀공용 FREE — 발길이 220~265mm, 발목 길이",
          "폴리에스터 98% + 폴리우레탄 2%의 포근한 겨울용 수면양말",
        ],
        image: {
          src: "/picks/ezheim-sleep-socks.webp",
          alt: "이지하임 무압박 수면양말 4켤레를 아이보리·오트밀·베이지·코코아 색으로 신고 있는 제품 사진",
        },
        price: "7천 원대",
        priceNote:
          "2026년 12월 20일 확인 · 7,900원(4켤레 세트) 기준, 쿠폰과 가격은 판매처 사정에 따라 달라질 수 있습니다.",
        storeLabel: "최저가 링크",
        icon: "flame",
        disclosure: COUPANG_PARTNERS_DISCLOSURE,
        href: "https://link.coupang.com/a/jBtkBpAIc8",
        ctaLabel: "최저가 확인하기",
      },
      {
        number: 8,
        shortTitle: "미아크 거치대",
        tag: "데스크 꿀템",
        title: "미아크 고급 알루미늄 노트북 거치대",
        summary:
          "각도와 높이를 조절할 수 있는 튼튼한 알루미늄 접이식 거치대. 노트북 화면을 눈높이에 맞춰 목과 어깨의 부담을 덜어 줍니다.",
        points: [
          "각도·높이 조절로 내 눈높이에 맞춰 사용",
          "튼튼한 알루미늄 접이식 — 쓰지 않을 때는 접어 보관",
          "노트북·태블릿 모두 올려 놓을 수 있는 구조",
        ],
        href: "https://naver.me/G2YNMTFg",
        ctaLabel: "최저가 확인하기",
        blogHref: "https://blog.naver.com/geumran01/224476547759",
        blogLabel: "사용기·최저가 글 보기",
      },
      {
        number: 17,
        shortTitle: "홈플래닛 스팀다리미",
        tag: "출근 준비 꿀템",
        title: "홈플래닛 핸디형 스탠드 스팀다리미 MW-801",
        summary:
          "출근 전 구겨진 셔츠를 옷걸이에 걸고 스팀만 쏘이면 되는 핸디형 스팀다리미입니다. 15초 예열에 1500W 강력 스팀, 280ml 분리형 물통을 담았고 2만 원대면 충분합니다.",
        points: [
          "15초 예열 · 1500W 강력 스팀으로 바쁜 아침에 바로 사용",
          "280ml 분리형 물통 — 셔츠 4~6장을 한 번에 다려요",
          "다리미판 없이 옷걸이에 걸고 스팀을 쏘이면 끝",
          "바닥에 세워 두는 스탠드형이라 거치대 없이 보관",
          "직물·섬유 브러시 2종, 물컵, 파우치 포함",
        ],
        image: {
          src: "/picks/homplanat-steam-iron-mw801.webp",
          alt: "홈플래닛 핸디형 스탠드 스팀다리미 MW-801과 브러시·물컵·파우치 구성품 사진",
        },
        price: "2만 원대",
        priceNote:
          "2026년 12월 22일 확인 · 26,990원(54% 할인) 기준, 쿠폰과 가격은 판매처 사정에 따라 달라질 수 있습니다.",
        storeLabel: "최저가 링크",
        icon: "droplets",
        disclosure: COUPANG_PARTNERS_DISCLOSURE,
        href: "https://link.coupang.com/a/jGc1DKr1t6",
        ctaLabel: "최저가 확인하기",
      },
      {
        number: 18,
        shortTitle: "필립스 보풀제거기",
        tag: "겨울 옷 관리",
        title: "필립스 보풀제거기 GC-026 블루",
        summary:
          "겨울 니트에 붙은 보풀을 싹 정리해 주는 필립스 보풀제거기입니다. 분당 최대 8,800회 회전하는 칼날과 3가지 구멍 크기의 제거망으로 옷감에 맞게 골라 쓸 수 있고, 1만 원대 초반이면 충분합니다.",
        points: [
          "분당 최대 8,800회 회전하는 칼날로 보풀을 싹 정리",
          "보풀 제거망 구멍이 3가지 크기 — 옷감에 맞게 골라 사용",
          "섬세한 옷감엔 높이 조절 보호캡을 끼우면 안심",
          "AA 건전지 2개로 작동해 코드 없이 어디서나 간편",
          "탈착식 보풀함과 청소용 브러시 포함",
        ],
        image: {
          src: "/picks/philips-fabric-shaver-gc026.webp",
          alt: "필립스 보풀제거기 GC-026 블루 제품 사진",
        },
        price: "1만 원대 초반",
        priceNote:
          "2026년 12월 22일 확인 · 최근 9,520원까지 내려간 적이 있고 가격 변동이 커서 '1만 원대 초반'으로 표기합니다.",
        storeLabel: "최저가 링크",
        icon: "hand",
        disclosure: COUPANG_PARTNERS_DISCLOSURE,
        href: "https://link.coupang.com/a/jGdaeN43Nc",
        ctaLabel: "최저가 확인하기",
      },
      {
        number: 19,
        shortTitle: "한일전기 미니 온풍기",
        tag: "겨울 난방 가전",
        title: "한일전기 PTC 미니 온풍기 HEF-101MINI (화이트)",
        summary:
          "겨울 책상 위, 손이 시리고 발밑까지 썰렁할 때 올려 두기 좋은 미니 온풍기입니다. 500W·1,000W 2단 조절과 좌우 회전, 자동 온도조절까지 담았고 5만 원대면 충분합니다.",
        points: [
          "500W·1,000W 2단 조절로 바로 따뜻하게",
          "좌우 회전 + 자동 온도조절로 넓고 포근하게",
          "PTC 히터 방식이라 빠르게 따뜻해짐",
          "전도 안전장치·과열 방지·안전망까지 있어 안심",
          "책상 위에 올려두기 좋은 미니 사이즈 (160×225×110mm, 손잡이 제외)",
        ],
        image: {
          src: "/picks/hanil-ptc-mini-heater-hef101.webp",
          alt: "한일전기 PTC 미니 온풍기 HEF-101MINI 화이트 제품 사진",
        },
        price: "5만 원대",
        priceNote:
          "2026년 12월 22일 확인 · 54,900원 기준, 쿠폰과 가격은 판매처 사정에 따라 달라질 수 있습니다.",
        storeLabel: "최저가 링크",
        icon: "flame",
        disclosure: COUPANG_PARTNERS_DISCLOSURE,
        href: "https://link.coupang.com/a/jGc6pEdSTc",
        ctaLabel: "최저가 확인하기",
      },
    ] satisfies PickItem[],
    more: {
      title: "새 추천템이 계속 추가됩니다",
      description:
        "새로 써 보고 남는 물건이 생기면 이 페이지에 차례로 올립니다.\n사용기와 최저가 소식은 네이버 블로그에 가장 먼저 올라갑니다.",
      ctaLabel: "네이버 블로그에서 먼저 보기",
      href: BLOG_URL,
    },
    together: {
      title: "함께 보기",
      description: "추천템 말고 금란지교의 다른 곳도 둘러보세요.",
      links: [
        { label: "🛒 금란지교 스마트스토어", href: SMARTSTORE_URL },
        { label: "📝 금란지교 네이버 블로그", href: BLOG_URL },
      ],
    },
  },

  /* 무료 사주 운세 — public/saju/index.html 페이지로 이동하는 안내 블록 */
  saju: {
    eyebrow: "Free Reading",
    title: "🔮 무료 사주 운세",
    description:
      "생년월일과 태어난 시간만 넣으면 나를 읽는 여덟 글자가 나옵니다.\n사주 원국과 오행의 균형, 타고난 기질, 그리고 2026년부터 2029년까지 네 해의 흐름을 한 장에 담았습니다.",
    points: [
      {
        title: "여덟 글자 원국",
        description: "년·월·일·시 네 기둥과 오행의 균형을 보기 쉽게 정리합니다.",
      },
      {
        title: "타고난 기질",
        description: "일간을 중심으로 성향과 강점, 조심할 점을 풀어 드립니다.",
      },
      {
        title: "2026~2029년 세운",
        description:
          "병오·정미·무신·기유, 네 해의 흐름을 연도 버튼으로 바꿔 보며 밀어붙일 때와 쉬어 갈 때를 짚어 드립니다.",
      },
    ],
    ctaLabel: "무료로 사주 보기",
    badge: "가입 없이 · 결제 없이",
    note:
      "입력한 생년월일과 태어난 시간은 결과를 그 자리에서 계산하는 데만 쓰고, 서버로 보내거나 저장하지 않습니다.",
  },

  /* 🌸 금란지교 힐링마을 — 벚꽃과 한옥이 있는 3D 힐링 메타버스 (새 탭에서 열립니다) */
  healing: {
    eyebrow: "Healing Village",
    title: "🌸 금란지교 힐링마을",
    description:
      "벚꽃과 한옥, 연못과 소원나무가 어우러진 한국 전통마을을 직접 걸어 다니는 3D 힐링 메타버스입니다.\n마음을 느리게 두고 마을을 한 바퀴 산책해 보세요.",
    spotsLabel: "마을에서 만나는 곳",
    spots: [
      { key: "flower", name: "벚꽃 마당" },
      { key: "pond", name: "연꽃 연못" },
      { key: "bridge", name: "달빛 나무다리" },
      { key: "tea", name: "금란 한옥 다실" },
      { key: "pavilion", name: "고요 명상 정자" },
      { key: "garden", name: "라벤더 꽃밭" },
      { key: "wish", name: "천년 소원나무" },
      { key: "waterfall", name: "은하수 폭포" },
    ],
    howto: "이동은 WASD·방향키 또는 조이스틱, 가까이 가서 E를 누르면 차 한 잔, 소원 걸기, 물고기 먹이 주기가 열립니다.",
    ctaLabel: "힐링마을 산책하기",
    badge: "가입 없이 · 무료로",
    note:
      "브라우저에서 바로 열리는 3D 공간입니다. 낮·노을·밤으로 시간대를 바꾸고, 한복 캐릭터를 골라 마을 산책을 시작할 수 있습니다.",
  },

  /* 메인 페이지의 '추천템 모음' 안내 카드 (/picks 로 이동) */
  picksTeaser: {
    eyebrow: "Picks Archive",
    title: "추천템은\n한 페이지에 모았습니다",
    description:
      "인스타·유튜브·틱톡 프로필 링크 하나로 모든 추천템에 닿을 수 있게 정리했습니다.\n겨울 가습기부터 데스크 꿀템까지 차례로 올립니다.",
    ctaLabel: "추천템 모음 보기",
    countLabel: "추천템",
    previewLabel: "지금 올라온 추천템",
  },

  /* 공식 채널 목록 (블로그가 맨 앞 · 메인) */
  channels: {
    eyebrow: "Official Channels",
    title: "금란지교 공식 채널",
    description:
      "새 꿀템과 최저가 소식은 네이버 블로그에 가장 먼저 올라갑니다.\n영상과 짧은 꿀팁은 아래 채널에서 이어집니다.",
    items: [
      {
        key: "blog",
        name: "네이버 블로그",
        handle: "blog.naver.com/geumran01",
        description: "추천 꿀템 TOP 3 · 사용기 · 최저가 링크",
        href: BLOG_URL,
        featured: true,
      },
      {
        key: "youtube",
        name: "유튜브 쇼츠",
        handle: "@geumarn1108",
        description: "10초 실사용 시연 영상",
        href: "https://www.youtube.com/@geumarn1108",
      },
      {
        key: "instagram",
        name: "인스타그램",
        handle: "@geumran1108",
        description: "릴스로 보는 꿀템 사용 장면",
        href: "https://www.instagram.com/geumran1108",
      },
      {
        key: "threads",
        name: "스레드",
        handle: "@geumran1108",
        description: "짧은 꿀팁과 새 글 소식",
        href: "https://www.threads.com/@geumran1108",
      },
      {
        key: "tiktok",
        name: "틱톡",
        handle: "@geumran92",
        description: "숏폼 꿀템 리뷰",
        href: "https://www.tiktok.com/@geumran92",
      },
      {
        key: "smartstore",
        name: "네이버 스마트스토어",
        handle: "smartstore.naver.com/whrmafks01",
        description: "금란지교 공식 스토어",
        href: SMARTSTORE_URL,
      },
    ] satisfies Channel[],
  },

  /* 회사소개 섹션 (어두운 배경) */
  about: {
    eyebrow: "About Geumranjigyo",
    title: "생활을 가볍게 하는\n물건을 고릅니다.",
    paragraphs: [
      "금란지교는 온라인 스토어를 운영하며 직접 써 보고 남는 물건만 소개합니다.",
      "제품의 실제 모습과 사용 장면을 사진·영상으로 담고,",
      "가격이 오가는 물건은 가장 합리적인 구매처를 함께 안내합니다.",
    ],
    values: [
      { title: "실제 모습 그대로", description: "제품의 진짜 모습과 사용 장면을 사진과 영상으로 보여 드립니다." },
      { title: "가격을 비교합니다", description: "같은 물건이라면 가장 합리적인 구매처를 찾아 링크로 안내합니다." },
      { title: "대가성을 밝힙니다", description: "제휴 링크가 들어간 글에는 항상 수수료 안내 문구를 함께 적습니다." },
    ],
  },

  /* 마무리 안내(CTA) 섹션 */
  contact: {
    eyebrow: "Start here",
    title: "꿀템 이야기는\n블로그에서 이어집니다",
    description: "새 글과 최저가 소식은 네이버 블로그에 가장 먼저 올라갑니다.",
    button: { label: "네이버 블로그 열기", href: BLOG_URL },
  },

  /* 맨 아래(푸터) */
  footer: {
    brandLine: "금란지교 · 온라인 스토어 & 실무 꿀템 아카이브",
    disclosure:
      "이 사이트에 걸린 상품 링크는 쿠팡 파트너스 및 네이버 쇼핑 커넥트 활동의 일환으로, 링크를 통해 구매가 이루어질 경우 일정액의 수수료를 지급받을 수 있습니다.",
    copyright: "© GEUMRANJIGYO",
    backToTop: "맨 위로",
  },

  /* 관리자 페이지에서 관리할 섹션 목록.
     key  = 데이터베이스에 저장되는 이름(영문 소문자),
     label = 관리자 화면에 보이는 이름.
     예) 포트폴리오라면 { key: "works", label: "작업물" } 을 추가 */
  adminSections: [{ key: "features", label: "서비스" }],
};

/* Supabase를 아직 연결하지 않았을 때 대신 보여줄 예시 카드(서비스 섹션).
   Supabase를 연결하면 이 내용 대신 관리자 페이지에서 등록한 카드가 보입니다. */
export const sampleItems: Item[] = [
  {
    id: "sample-1",
    section: "features",
    title: "맞춤형 AI 개발",
    description: "비즈니스의 목표와 환경을 살펴보고, 필요한 문제를 해결하는 AI 서비스를 설계합니다.",
    image_url: null,
    link_url: null,
    sort_order: 1,
    is_visible: true,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "sample-2",
    section: "features",
    title: "업무 프로세스 자동화",
    description: "반복적인 작업과 흩어진 업무 흐름을 연결해 더 간결하고 효율적인 일상을 만듭니다.",
    image_url: null,
    link_url: null,
    sort_order: 2,
    is_visible: true,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "sample-3",
    section: "features",
    title: "AI 도입 컨설팅",
    description: "어디서부터 시작할지 함께 고민하고, 우리에게 맞는 AI 활용 방향을 찾아갑니다.",
    image_url: null,
    link_url: null,
    sort_order: 3,
    is_visible: true,
    created_at: "2026-01-01T00:00:00Z",
  },
];
