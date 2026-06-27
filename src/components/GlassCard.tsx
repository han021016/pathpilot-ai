"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  delay?: number;
}

/**
 * 通用玻璃拟态卡片
 * - hover: 是否启用 hover 上浮效果
 * - glow: 是否启用边框发光动画
 */
export default function GlassCard({
  children,
  className = "",
  hover = true,
  glow = false,
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`
        glass-card p-6
        ${hover ? "card-float" : ""}
        ${glow ? "animate-border-glow" : ""}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
