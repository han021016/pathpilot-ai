"use client";

import { motion } from "framer-motion";
import {
  Users,
  Briefcase,
  TrendingUp,
  Award,
  Target,
  Building2,
  Activity,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { mockDashboardStats } from "@/lib/mockData";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

// 统计卡片配置
const statsCards = [
  {
    label: "员工总数",
    value: mockDashboardStats.totalEmployees,
    icon: Users,
    color: "blue",
    change: "+12",
    changeUp: true,
  },
  {
    label: "开放岗位",
    value: mockDashboardStats.openPositions,
    icon: Briefcase,
    color: "purple",
    change: "+5",
    changeUp: true,
  },
  {
    label: "匹配进行中",
    value: mockDashboardStats.matchInProgress,
    icon: Activity,
    color: "orange",
    change: "+8",
    changeUp: true,
  },
  {
    label: "成功转岗",
    value: mockDashboardStats.successfulTransfers,
    icon: Award,
    color: "green",
    change: "+23",
    changeUp: true,
  },
];

const colorMap: Record<string, { bg: string; text: string; icon: string }> = {
  blue: {
    bg: "bg-blue-50",
    text: "text-blue-600",
    icon: "text-blue-500",
  },
  purple: {
    bg: "bg-purple-50",
    text: "text-purple-600",
    icon: "text-purple-500",
  },
  orange: {
    bg: "bg-orange-50",
    text: "text-orange-600",
    icon: "text-orange-500",
  },
  green: {
    bg: "bg-green-50",
    text: "text-green-600",
    icon: "text-green-500",
  },
};

export default function DashboardPage() {
  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            HR 数据看板
          </h1>
          <p className="text-gray-500">
            内部人才流动全景 · 实时数据概览
          </p>
        </motion.div>

        {/* 统计卡片 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {statsCards.map((card, i) => {
            const Icon = card.icon;
            const colors = colorMap[card.color];
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -3 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${colors.icon}`} />
                  </div>
                  <div
                    className={`flex items-center gap-0.5 text-xs font-medium ${
                      card.changeUp ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {card.changeUp ? (
                      <ArrowUp className="w-3 h-3" />
                    ) : (
                      <ArrowDown className="w-3 h-3" />
                    )}
                    {card.change}
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {card.value}
                </div>
                <div className="text-sm text-gray-500">{card.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* 部门分布 */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <Building2 className="w-5 h-5 text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-900">
                部门人员分布
              </h2>
            </div>
            <div className="space-y-3">
              {mockDashboardStats.departmentDistribution.map((dept, i) => {
                const maxCount = Math.max(
                  ...mockDashboardStats.departmentDistribution.map(
                    (d) => d.count
                  )
                );
                const widthPercent = (dept.count / maxCount) * 100;
                return (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600">
                        {dept.name}
                      </span>
                      <span className="text-sm font-medium text-gray-900">
                        {dept.count} 人
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${widthPercent}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          delay: i * 0.1,
                          ease: "easeOut",
                        }}
                        className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* 最近匹配 */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <Activity className="w-5 h-5 text-purple-500" />
              <h2 className="text-lg font-semibold text-gray-900">
                最近匹配记录
              </h2>
            </div>
            <div className="space-y-1">
              {/* 表头 */}
              <div className="grid grid-cols-4 gap-3 pb-3 border-b border-gray-100">
                <span className="text-xs font-medium text-gray-400">员工</span>
                <span className="text-xs font-medium text-gray-400">原岗位</span>
                <span className="text-xs font-medium text-gray-400">目标岗位</span>
                <span className="text-xs font-medium text-gray-400 text-right">
                  匹配度
                </span>
              </div>
              {/* 数据行 */}
              {mockDashboardStats.recentMatches.map((match, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="grid grid-cols-4 gap-3 py-2.5 border-b border-gray-50 last:border-0"
                >
                  <span className="text-sm font-medium text-gray-900">
                    {match.employee}
                  </span>
                  <span className="text-sm text-gray-500">{match.from}</span>
                  <span className="text-sm text-gray-500">{match.to}</span>
                  <span className="text-sm font-semibold text-right">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        match.score >= 80
                          ? "bg-green-50 text-green-600"
                          : match.score >= 60
                          ? "bg-blue-50 text-blue-600"
                          : "bg-orange-50 text-orange-600"
                      }`}
                    >
                      {match.score}%
                    </span>
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 平均匹配度 */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Target className="w-5 h-5 text-green-500" />
            <h2 className="text-lg font-semibold text-gray-900">
              整体匹配效率
            </h2>
          </div>
          <div className="flex items-center gap-8">
            {/* 匹配度环形图 */}
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="12"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${
                    2 * Math.PI * 52
                  }`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                  whileInView={{
                    strokeDashoffset:
                      2 *
                      Math.PI *
                      52 *
                      (1 - mockDashboardStats.avgMatchScore / 100),
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    {mockDashboardStats.avgMatchScore}%
                  </div>
                  <div className="text-xs text-gray-400">平均匹配度</div>
                </div>
              </div>
            </div>

            {/* 说明 */}
            <div className="flex-1">
              <div className="grid grid-cols-3 gap-4">
                {[
                  {
                    label: "高匹配 (≥80%)",
                    value: "42%",
                    color: "bg-green-500",
                  },
                  {
                    label: "中匹配 (60-79%)",
                    value: "35%",
                    color: "bg-blue-500",
                  },
                  {
                    label: "低匹配 (<60%)",
                    value: "23%",
                    color: "bg-orange-500",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="text-center p-3 rounded-xl bg-gray-50"
                  >
                    <div className="flex items-center justify-center gap-1.5 mb-1">
                      <div
                        className={`w-2.5 h-2.5 rounded-full ${item.color}`}
                      />
                      <span className="text-xs text-gray-500">
                        {item.label}
                      </span>
                    </div>
                    <div className="text-lg font-bold text-gray-900">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
