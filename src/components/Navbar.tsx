"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, User, BarChart3, Home, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", label: "首页", icon: Home },
  { href: "/profile", label: "员工画像", icon: User },
  { href: "/results", label: "匹配结果", icon: Compass },
  { href: "/dashboard", label: "HR 看板", icon: BarChart3 },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(10,10,26,0.75)] backdrop-blur-xl border-b border-[rgba(99,102,241,0.1)]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-white">
              PathPilot{" "}
              <span className="gradient-text-blue">AI</span>
            </span>
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>

          {/* 导航链接 */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg bg-indigo-500/15 border border-indigo-400/30"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <Icon
                    className={`w-4 h-4 relative z-10 transition-colors ${
                      isActive ? "text-indigo-300" : "text-[#5c5c8a]"
                    }`}
                  />
                  <span
                    className={`relative z-10 transition-colors ${
                      isActive ? "text-indigo-200" : "text-[#9494b8] hover:text-[#d0d0e0]"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
