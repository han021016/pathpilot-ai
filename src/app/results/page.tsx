"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Compass,
  Target,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Calendar,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  Sparkles,
  Star,
  Zap,
  BookOpen,
  Lightbulb,
  Clock,
  ArrowRight,
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { mockMatchResults, type MatchResult, type Employee } from "@/lib/mockData";

// 匹配度颜色映射
const getScoreColor = (score: number) => {
  if (score >= 80) return "text-green-500";
  if (score >= 60) return "text-blue-500";
  return "text-orange-500";
};

const getScoreBg = (score: number) => {
  if (score >= 80) return "bg-green-50 border-green-200";
  if (score >= 60) return "bg-blue-50 border-blue-200";
  return "bg-orange-50 border-orange-200";
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function ResultsPage() {
  const [profile, setProfile] = useState<Partial<Employee> | null>(null);
  const [matchResults, setMatchResults] = useState<MatchResult[]>([]);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 模拟 AI 加载延迟
    const timer = setTimeout(() => {
      // 从 sessionStorage 读取用户画像
      const saved = sessionStorage.getItem("pathpilot-profile");
      if (saved) {
        setProfile(JSON.parse(saved));
      }

      // 根据姓名匹配结果（实际应用中由 AI 算法完成）
      const parsed = saved ? JSON.parse(saved) : null;
      const name = parsed?.name || "";
      let results: MatchResult[] = [];

      if (name.includes("小明")) {
        results = mockMatchResults["emp-001"];
      } else if (name.includes("婷婷")) {
        results = mockMatchResults["emp-002"];
      } else if (name.includes("建国")) {
        results = mockMatchResults["emp-003"];
      } else {
        // 默认显示第一组结果
        results = mockMatchResults["emp-001"];
      }

      setMatchResults(results);
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // 加载中状态
  if (isLoading) {
    return (
      <PageTransition>
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto mb-6"
            >
              <Compass className="w-16 h-16 text-blue-500" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl font-semibold text-gray-900 mb-2"
            >
              AI 正在分析你的画像...
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-gray-500"
            >
              正在匹配最佳岗位机会
            </motion.p>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 200 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mt-6 mx-auto"
            />
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 顶部导航 */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/profile"
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">返回修改画像</span>
          </Link>
          {profile && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-full">
              <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-xs font-bold text-white">
                  {profile.name?.[0]}
                </span>
              </div>
              <span className="text-sm font-medium text-blue-700">
                {profile.name} · {profile.currentRole}
              </span>
            </div>
          )}
        </div>

        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 rounded-full text-purple-600 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            AI 匹配完成
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            你的岗位匹配结果
          </h1>
          <p className="text-gray-500">
            共找到 {matchResults.length} 个匹配岗位，按匹配度从高到低排列
          </p>
        </motion.div>

        {/* 匹配结果卡片列表 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {matchResults.map((result, index) => (
            <MatchCard
              key={result.job.id}
              result={result}
              index={index}
              isExpanded={expandedCard === index}
              onToggle={() =>
                setExpandedCard(expandedCard === index ? null : index)
              }
            />
          ))}
        </motion.div>

        {/* 底部操作 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 pb-8"
        >
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 font-medium rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all"
          >
            <Target className="w-4 h-4" />
            查看 HR 数据看板
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </PageTransition>
  );
}

// 单个匹配卡片组件
function MatchCard({
  result,
  index,
  isExpanded,
  onToggle,
}: {
  result: MatchResult;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const { job, matchScore, matchReasons, skillGaps, actionPlan } = result;

  return (
    <motion.div
      variants={itemVariants}
      layout
      className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all duration-300 ${
        isExpanded ? "shadow-md" : "hover:shadow-md"
      }`}
    >
      {/* 卡片头部 */}
      <button onClick={onToggle} className="w-full text-left p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-medium text-gray-400">
                推荐 #{index + 1}
              </span>
              {matchScore >= 80 && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-yellow-50 text-yellow-600 rounded-full text-xs font-medium">
                  <Star className="w-3 h-3 fill-current" />
                  高度匹配
                </span>
              )}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-1">
              {job.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>{job.department}</span>
              <span className="w-1 h-1 rounded-full bg-gray-300" />
              <span>{job.level}</span>
            </div>
          </div>

          {/* 匹配度圆环 */}
          <div className="flex-shrink-0 text-center">
            <div
              className={`w-16 h-16 rounded-full border-4 flex items-center justify-center ${getScoreBg(
                matchScore
              )}`}
            >
              <span
                className={`text-xl font-bold ${getScoreColor(matchScore)}`}
              >
                {matchScore}
              </span>
            </div>
            <span className="text-xs text-gray-400 mt-1 block">匹配度</span>
          </div>

          {/* 展开箭头 */}
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            className="flex-shrink-0 mt-4"
          >
            <ChevronDown className="w-5 h-5 text-gray-400" />
          </motion.div>
        </div>

        {/* 岗位描述 */}
        <p className="text-sm text-gray-500 mt-3 line-clamp-2">
          {job.description}
        </p>

        {/* 所需技能预览 */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {job.requiredSkills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="px-2 py-0.5 bg-gray-50 text-gray-500 rounded-md text-xs"
            >
              {skill}
            </span>
          ))}
          {job.requiredSkills.length > 4 && (
            <span className="px-2 py-0.5 text-gray-400 text-xs">
              +{job.requiredSkills.length - 4}
            </span>
          )}
        </div>
      </button>

      {/* 展开详情 */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-gray-100">
              <div className="grid md:grid-cols-2 gap-6 pt-6">
                {/* 匹配理由 */}
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    匹配理由
                  </h4>
                  <ul className="space-y-2">
                    {matchReasons.map((reason, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 flex-shrink-0" />
                        {reason}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* 能力差距 */}
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                    <AlertCircle className="w-4 h-4 text-orange-500" />
                    能力差距
                  </h4>
                  <ul className="space-y-2">
                    {skillGaps.map((gap, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
                        {gap}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 30 天行动计划 */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-4">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  30 天成长行动计划
                </h4>
                <div className="grid md:grid-cols-4 gap-3">
                  {actionPlan.map((week, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-100"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center">
                          <span className="text-xs font-bold text-white">
                            {week.week}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-gray-700">
                          第 {week.week} 周
                        </span>
                      </div>
                      <h5 className="text-sm font-semibold text-gray-900 mb-2">
                        {week.title}
                      </h5>
                      <ul className="space-y-1.5">
                        {week.tasks.map((task, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-1.5 text-xs text-gray-500"
                          >
                            <ChevronRight className="w-3 h-3 mt-0.5 flex-shrink-0 text-gray-300" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
