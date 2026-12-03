import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 외부 이미지를 허용할 주소 목록 (Supabase 저장소, Unsplash)
    remotePatterns: [
      { protocol: "https", hostname: "**.supabase.co" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  experimental: {
    serverActions: {
      // 관리자 페이지에서 올릴 수 있는 이미지 최대 크기
      bodySizeLimit: "5mb",
    },
  },
  /* 무료 사주 운세 페이지는 public/saju/index.html 한 장짜리 HTML입니다.
     /saju 로 들어와도 그 파일이 바로 열리도록 주소를 이어 줍니다. */
  async rewrites() {
    return [{ source: "/saju", destination: "/saju/index.html" }];
  },
};

export default nextConfig;
