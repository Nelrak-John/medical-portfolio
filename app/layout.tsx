import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karlen | 병·의원 전문 웹 퍼블리셔 & 디자이너",
  description: "웹 표준과 웹 접근성을 준수하며, 메디컬 도메인에 최적화된 고성능 반응형 웹사이트를 제작합니다.",
  keywords: ["웹퍼블리셔", "웹디자이너", "병원마케팅", "SEO최적화", "반응형웹", "블로그브랜딩"],
  openGraph: {
    title: "Karlen Portfolio",
    description: "초대졸 요건을 압도하는 실무 중심의 메디컬 디자인/퍼블리싱 아카이브",
    url: "https://karlen-portfolio.vercel.app",
    siteName: "Karlen Portfolio",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="bg-white text-slate-800 scroll-smooth">
      <body className="antialiased min-h-screen font-sans">{children}</body>
    </html>
  );
}
