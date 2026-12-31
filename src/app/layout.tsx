import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { aboutMe } from "@/data/aboutme";
import { customMetadata } from "@/data/title-description";

// 홈페이지 전체에 쓰는 글씨체 (STIX Two Text)
const stix = localFont({
  variable: "--font-main",
  src: [
    { path: "../fonts/stix-two-text-latin-400-normal.woff2", weight: "400" },
    {
      path: "../fonts/stix-two-text-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    { path: "../fonts/stix-two-text-latin-600-normal.woff2", weight: "600" },
  ],
});

export const metadata: Metadata = {
  title: customMetadata.title || aboutMe.name,
  description: customMetadata.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={stix.variable}>
      <body>{children}</body>
    </html>
  );
}
