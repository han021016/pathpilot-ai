import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import GlowEffect from "@/components/GlowEffect";

export const metadata: Metadata = {
  title: "PathPilot AI - 内部转岗匹配与成长计划助手",
  description: "AI 驱动的员工内部转岗匹配平台，帮助员工发现最适合的岗位并制定成长计划",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-[#0a0a1a] bg-glow">
        <GlowEffect />
        <Navbar />
        <main className="flex-1 pt-16 relative z-10">{children}</main>
      </body>
    </html>
  );
}
