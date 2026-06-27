"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Users,
  Briefcase,
  TrendingUp,
  Target,
  Star,
  Sparkles,
  BrainCircuit,
  AlertCircle,
  Lightbulb,
  ChevronRight,
  ArrowUpRight,
  Clock,
  Zap,
  Building2,
  PieChart,
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import GlassCard from "@/components/GlassCard";
import { mockDashboardStats } from "@/lib/mockData";

// 模拟数据扩展
const statsCards = [
  {
    label: "总员工数",
    value: 486,
    change: "+12",
    icon: Users,
    gradient: "from-indigo-500 to-cyan-400",
    bgGradient: "from-indigo-500/10 to-cyan-500/5",
  },
  {
    label: "开放岗位",
    value: 23,
    change: "+3",
    icon: Briefcase,
    gradient: "from-purple-500 to-pink-400",
    bgGradient: "from-purple-500/10 to-pink-500/5",
  },
  {
    label: "进行中匹配",
    value: 47,
    change: "+8",
    icon: TrendingUp,
    gradient: "from-cyan-400 to-emerald-400",
    bgGradient: "from-cyan-500/10 to-emerald-500/5",
  },
  {
    label: "成功转岗",
    value: 128,
    change: "+15",
    icon: Target,
    gradient: "from-amber-400 to-orange-400",
    bgGradient: "from-amber-500/10 to-orange-500/5",
  },
];

const hotDirections = [
  { name: "AI/机器学习", count: 86, trend: "up", percent: 78 },
  { name: "全栈开发", count: 72, trend: "up", percent: 65 },
  { name: "产品管理", count: 58, trend: "up", percent: 52 },
  { name: "数据科学", count: 51, trend: "stable", percent: 46 },
  { name: "DevOps", count: 43, trend: "up", percent: 39 },
  { name: "增长运营", count: 38, trend: "up", percent: 34 },
];

const commonGaps = [
  { skill: "Node.js 后端开发", count: 124, level: "high" },
  { skill: "系统架构设计", count: 98, level: "high" },
  { skill: "数据分析能力", count: 87, level: "medium" },
  { skill: "项目管理", count: 76, level: "medium" },
  { skill: "跨部门协作", count: 65, level: "medium" },
];

const aiInsights = [
  {
    icon: BrainCircuit,
    title: "热门转岗趋势",
    desc: "技术岗向全栈/架构方向发展的人数较上月增长 23%，AI/ML 方向成为最热门目标领域。",
    color: "indigo",
  },
  {
    icon: AlertCircle,
    title: "共性能力缺口",
    desc: "Node.js 后端开发是当前最大的共性缺口，影响 26% 的转岗候选人。建议开设内部培训。",
    color: "amber",
  },
  {
    icon: Lightbulb,
    title: "HR 行动建议",
    desc: "建议优先推动 AI 和全栈方向的内部分享会，同时建立 Node.js 和架构设计的 mentor 计划。",
    color: "emerald",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">HR 数据看板</h1>
            </div>
            <p className="text-sm text-[#5c5c8a] ml-11">
              内部人才流动全景 · 实时数据更新
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 text-[10px] font-medium">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            数据实时
          </div>
        </motion.div>

        {/* 统计卡片 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        >
          {statsCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div key={card.label} variants={itemVariants}>
                <GlassCard hover className="relative overflow-hidden group">
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-[#5c5c8a]">{card.label}</span>
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${card.gradient} flex items-center justify-center opacity-80`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">
                      {mounted ? card.value : "—"}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-emerald-400">
                      <ArrowUpRight className="w-3 h-3" />
                      {card.change} 较上月
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* 双栏：热门方向 + 共性缺口 */}
        <div className="grid lg:grid-cols-2 gap-6 mb-10">
          {/* 热门转岗方向 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="h-full">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-orange-400" />
                </div>
                <h3 className="text-sm font-semibold text-white">热门转岗方向</h3>
              </div>
              <div className="space-y-3">
                {hotDirections.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.06 }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-[#5c5c8a] w-4">{i + 1}</span>
                        <span className="text-xs font-medium text-[#b0b0cc] group-hover:text-white transition-colors">
                          {item.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-[#5c5c8a]">{item.count} 人</span>
                        <span className="text-[10px] text-emerald-400">{item.percent}%</span>
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.03] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full progress-gradient"
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percent}%` }}
                        transition={{ duration: 0.8, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* 共性能力缺口 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="h-full">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                </div>
                <h3 className="text-sm font-semibold text-white">共性能力缺口</h3>
              </div>
              <div className="space-y-3">
                {commonGaps.map((item, i) => (
                  <motion.div
                    key={item.skill}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.06 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.03] hover:border-amber-400/10 transition-all"
                  >
                    <div
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        item.level === "high" ? "bg-red-400" : "bg-amber-400"
                      }`}
                    />
                    <span className="text-xs text-[#b0b0cc] flex-1">{item.skill}</span>
                    <span className="text-[10px] text-[#5c5c8a]">{item.count} 人</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded ${
                        item.level === "high"
                          ? "bg-red-500/10 text-red-400"
                          : "bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      {item.level === "high" ? "高优先级" : "中优先级"}
                    </span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-indigo-400" />
            </div>
            <h3 className="text-sm font-semibold text-white">AI 洞察</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {aiInsights.map((insight, i) => {
              const Icon = insight.icon;
              const colorMap: Record<string, string> = {
                indigo: "border-indigo-400/20 bg-indigo-500/[0.03]",
                amber: "border-amber-400/20 bg-amber-500/[0.03]",
                emerald: "border-emerald-400/20 bg-emerald-500/[0.03]",
              };
              const iconColorMap: Record<string, string> = {
                indigo: "text-indigo-400",
                amber: "text-amber-400",
                emerald: "text-emerald-400",
              };
              return (
                <motion.div
                  key={insight.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <GlassCard className={`h-full border ${colorMap[insight.color]} !rounded-xl`}>
                    <Icon className={`w-5 h-5 ${iconColorMap[insight.color]} mb-3`} />
                    <h4 className="text-sm font-semibold text-white mb-2">{insight.title}</h4>
                    <p className="text-xs text-[#9494b8] leading-relaxed">{insight.desc}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* 最近匹配记录 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <GlassCard className="overflow-hidden">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-cyan-400" />
                </div>
                <h3 className="text-sm font-semibold text-white">最近匹配记录</h3>
              </div>
              <span className="text-[10px] text-[#5c5c8a]">
                共 {mockDashboardStats.recentMatches.length} 条
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-white/[0.04]">
                    <th className="text-left py-2.5 px-3 text-[#5c5c8a] font-medium">员工</th>
                    <th className="text-left py-2.5 px-3 text-[#5c5c8a] font-medium">原岗位</th>
                    <th className="text-left py-2.5 px-3 text-[#5c5c8a] font-medium">推荐岗位</th>
                    <th className="text-right py-2.5 px-3 text-[#5c5c8a] font-medium">匹配度</th>
                  </tr>
                </thead>
                <tbody>
                  {mockDashboardStats.recentMatches.map((match, i) => (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 + i * 0.04 }}
                      className="border-b border-white/[0.02] hover:bg-white/[0.01] transition-colors"
                    >
                      <td className="py-3 px-3">
                        <span className="text-[#b0b0cc]">{match.employee}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="text-[#5c5c8a]">{match.from}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="text-indigo-300 flex items-center gap-1.5">
                          <ArrowUpRight className="w-3 h-3" />
                          {match.to}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <span
                          className={`px-2 py-1 rounded-lg text-[10px] font-medium ${
                            match.score >= 80
                              ? "bg-emerald-500/10 text-emerald-400"
                              : match.score >= 70
                              ? "bg-indigo-500/10 text-indigo-400"
                              : "bg-amber-500/10 text-amber-400"
                          }`}
                        >
                          {match.score}%
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </PageTransition>
  );
}
