import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mini News Times | 미니 뉴스 학습지",
  description: "읽고 끝나는 뉴스가 아닌, 배우는 뉴스",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
