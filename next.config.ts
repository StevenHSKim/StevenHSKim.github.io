import type { NextConfig } from "next";

// GitHub Pages는 정적 파일만 제공하므로 out/ 폴더로 내보냅니다.
// basePath는 배포할 때 저장소 이름에 맞춰 자동으로 정해집니다.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { unoptimized: true },
};

export default nextConfig;
