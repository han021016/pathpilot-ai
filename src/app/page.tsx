"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Compass,
  Target,
  TrendingUp,
  Users,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
} from "lucide-react";
import PageTransition from "@/components/PageTransition";

// 特性卡片数据
const features = [
  {
    icon: Target,
    title: "智能岗位匹配",
    description: "基于你的技能、经验和兴趣，AI 精准推荐最适合的内部岗位机会",
    color: "blue",
  },
  {
    icon: TrendingUp,
    title: "30 天成长计划",
    description: "为每个目标岗位生成个性化学习路径，清晰规划每一步成长",
    color: "purple",
  },
  {
    icon: Shield,
    title: "数据驱动决策",
    description: "HR 实时掌握转岗数据，科学优化人才配置与组织效能",
    color: "green",
  },
  {
    icon: Users,
    title: "内部人才流动",
    description: "激活组织内部人才市场，降低招聘成本，提升员工留存率",
    color: "orange",
  },
];

// 容器动画配置
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const colorMap: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600",
  purple: "bg-purple-50 text-purple-600",
  green: "bg-green-50 text-green-600",
  orange: "bg-orange-50 text-orange-600",
};

export default function HomePage() {
  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-4rem)]">
        {/* Hero 区域 */}
        <section className="relative overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

          <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              {/* 徽章 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm mb-8"
              >
                <Sparkles className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium text-gray-600">
                  AI 驱动的人才发展平台
                </span>
              </motion.div>

              {/* 标题 */}
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                找到你的
                <span className="gradient-text"> 下一个舞台</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
                PathPilot AI 帮助你在组织内部发现最匹配的岗位机会，
                <br className="hidden md:block" />
                生成个性化成长计划，让你的职业发展不再迷茫。
              </p>

              {/* CTA 按钮 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Link
                  href="/profile"
                  className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300"
                >
                  <Compass className="w-5 h-5" />
                  开始岗位匹配
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-300"
                >
                  <Zap className="w-5 h-5 text-yellow-500" />
                  查看 HR 看板
                </Link>
              </motion.div>
            </motion.div>

            {/* 统计数据 */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-20"
            >
              {[
                { value: "486", label: "员工总数" },
                { value: "23", label: "开放岗位" },
                { value: "128", label: "成功转岗" },
                { value: "71%", label: "平均匹配度" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-100 shadow-sm"
                >
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 特性区域 */}
        <section className="max-w-6xl mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              为什么选择 PathPilot AI？
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              我们不只是匹配岗位，更为你的职业成长提供完整导航
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${
                      colorMap[feature.color]
                    } flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* 底部 CTA */}
        <section className="max-w-6xl mx-auto px-4 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-10 md:p-16 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">
              准备好开启你的职业新篇章了吗？
            </h2>
            <p className="text-blue-100 mb-8 max-w-lg mx-auto">
              只需填写你的技能和兴趣，AI 将在几秒内为你匹配最适合的内部岗位
            </p>
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              免费开始体验
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </section>
      </div>
    </PageTransition>
  );
}
