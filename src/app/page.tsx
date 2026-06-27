"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  BrainCircuit,
  Target,
  CalendarCheck,
  Zap,
  Shield,
  Users,
  TrendingUp,
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import GlassCard from "@/components/GlassCard";
import AIAnalysisPanel from "@/components/AIAnalysisPanel";

const valueCards = [
  {
    icon: BrainCircuit,
    title: "智能岗位匹配",
    desc: "AI 深度分析你的技能画像，在内部岗位库中精准匹配最适合你的机会",
    color: "from-indigo-500 to-cyan-400",
    bgColor: "bg-indigo-500/10",
    textColor: "text-indigo-400",
  },
  {
    icon: Target,
    title: "能力差距诊断",
    desc: "清晰展示你与目标岗位之间的能力差距，让成长方向一目了然",
    color: "from-purple-500 to-pink-400",
    bgColor: "bg-purple-500/10",
    textColor: "text-purple-400",
  },
  {
    icon: CalendarCheck,
    title: "30 天成长计划",
    desc: "AI 生成个性化四周行动计划，每周具体任务，助你稳步迈向新岗位",
    color: "from-cyan-400 to-emerald-400",
    bgColor: "bg-cyan-500/10",
    textColor: "text-cyan-400",
  },
];

const stats = [
  { label: "内部岗位", value: "23", suffix: "个" },
  { label: "成功转岗", value: "128", suffix: "人" },
  { label: "平均匹配度", value: "78", suffix: "%" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function HomePage() {
  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-4">
        {/* ========== Hero 区域 ========== */}
        <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 text-center">
          {/* 装饰光点 */}
          <motion.div
            animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-1/4 w-3 h-3 rounded-full bg-cyan-400 blur-sm animate-pulse-dot"
          />
          <motion.div
            animate={{ opacity: [0.2, 0.7, 0.2], scale: [1, 1.3, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="absolute top-20 right-1/3 w-2 h-2 rounded-full bg-purple-400 blur-sm animate-pulse-dot"
          />

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-400/20 bg-indigo-500/5 mb-8"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-indigo-200">AI Copilot for HR</span>
          </motion.div>

          {/* 主标题 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            <span className="gradient-text">PathPilot AI</span>
          </motion.h1>

          {/* 副标题 */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-[#9494b8] max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            用 AI 连接员工发展意愿与组织内部机会
          </motion.p>

          {/* CTA 按钮 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
            <Link
              href="/profile"
              className="btn-glow group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-semibold text-base shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-500/40 transition-all duration-300 hover:scale-105"
            >
              <BrainCircuit className="w-5 h-5" />
              开始岗位匹配
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 text-[#9494b8] hover:text-white hover:border-white/20 hover:bg-white/5 transition-all duration-300 font-medium text-sm"
            >
              <TrendingUp className="w-4 h-4" />
              查看数据看板
            </Link>
          </motion.div>
        </section>

        {/* ========== 统计数据条 ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-12 md:gap-20 py-10 mb-8 border-y border-white/5"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold stat-number">
                {stat.value}
                <span className="text-lg md:text-xl">{stat.suffix}</span>
              </div>
              <div className="text-xs text-[#5c5c8a] mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* ========== 价值卡片 ========== */}
        <section className="py-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-3">
              三大核心能力
            </h2>
            <p className="text-[#9494b8]">
              PathPilot AI 为内部人才流动提供全链路支持
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {valueCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div key={card.title} variants={itemVariants}>
                  <GlassCard hover className="h-full group">
                    <div
                      className={`w-12 h-12 rounded-xl ${card.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`w-6 h-6 ${card.textColor}`} />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#9494b8] leading-relaxed">
                      {card.desc}
                    </p>
                    <div
                      className={`mt-4 h-1 rounded-full w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r ${card.color}`}
                    />
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* ========== 双栏：AI 面板 + 特性 ========== */}
        <section className="py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* 左侧：AI 分析面板 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <AIAnalysisPanel />
            </motion.div>

            {/* 右侧：特性列表 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white mb-2">
                你的 AI 职业导航员
              </h2>
              <p className="text-[#9494b8] leading-relaxed">
                PathPilot AI 不仅告诉你"能去哪里"，更告诉你"怎么到达"。
                从岗位匹配到能力补足，再到 30 天行动计划，全程 AI 陪伴。
              </p>

              <div className="space-y-4">
                {[
                  { icon: Zap, label: "秒级响应", desc: "提交画像后秒级完成全岗位匹配分析" },
                  { icon: Shield, label: "数据安全", desc: "所有数据在企业内部处理，安全合规" },
                  { icon: Users, label: "HR 协同", desc: "HR 可查看匹配数据，主动联系合适人才" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-4 p-4 rounded-xl border border-white/5 hover:border-indigo-400/20 hover:bg-white/[0.02] transition-all duration-300"
                    >
                      <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-indigo-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white mb-0.5">
                          {item.label}
                        </h4>
                        <p className="text-xs text-[#5c5c8a]">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ========== 底部 CTA ========== */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-20 text-center"
        >
          <div className="glass-card max-w-2xl mx-auto p-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5" />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                准备好发现你的下一个舞台了吗？
              </h2>
              <p className="text-[#9494b8] mb-8">
                立即体验 AI 驱动的内部岗位匹配，开启职业新篇章
              </p>
              <Link
                href="/profile"
                className="btn-glow group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-semibold shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-500/40 transition-all duration-300 hover:scale-105"
              >
                <Sparkles className="w-5 h-5" />
                免费开始匹配
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.section>
      </div>
    </PageTransition>
  );
}
