"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Compass,
  Target,
  AlertCircle,
  CheckCircle2,
  Calendar,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  Sparkles,
  Star,
  Zap,
  ArrowRight,
  MessageCircle,
  Info,
  Trophy,
  TrendingUp,
  BrainCircuit,
  Lightbulb,
  Clock,
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import {
  mockMatchResults,
  type MatchResult,
  type Employee,
  type AIMatchResult,
} from "@/lib/mockData";

// 统一的结果展示类型
interface DisplayResult {
  job_title: string;
  department?: string;
  level?: string;
  description?: string;
  requiredSkills?: string[];
  match_score: number;
  match_reason: string;
  strengths: string[];
  gaps: string[];
  action_plan_30_days: {
    week: number;
    title: string;
    tasks: string[];
  }[];
  questions_for_hr: string[];
}

// 分数颜色
const getScoreColor = (score: number) => {
  if (score >= 80) return { text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-400/30", ring: "rgba(52,211,153,0.5)" };
  if (score >= 60) return { text: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-400/30", ring: "rgba(99,102,241,0.5)" };
  return { text: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-400/30", ring: "rgba(251,191,36,0.5)" };
};

// 旧版数据转换
function oldToDisplay(result: MatchResult): DisplayResult {
  return {
    job_title: result.job.title,
    department: result.job.department,
    level: result.job.level,
    description: result.job.description,
    requiredSkills: result.job.requiredSkills,
    match_score: result.matchScore,
    match_reason: result.matchReasons.join("；"),
    strengths: result.matchReasons,
    gaps: result.skillGaps,
    action_plan_30_days: result.actionPlan.map((a) => ({ week: a.week, title: a.title, tasks: a.tasks })),
    questions_for_hr: ["该岗位的团队规模和结构是怎样的？", "转岗后的试用期和考核标准是什么？", "是否有 mentor 带领适应新岗位？"],
  };
}

function aiToDisplay(result: AIMatchResult): DisplayResult {
  return {
    job_title: result.job_title,
    match_score: result.match_score,
    match_reason: result.match_reason,
    strengths: result.strengths,
    gaps: result.gaps,
    action_plan_30_days: result.action_plan_30_days,
    questions_for_hr: result.questions_for_hr,
  };
}

export default function ResultsPage() {
  const [profile, setProfile] = useState<Partial<Employee> | null>(null);
  const [results, setResults] = useState<DisplayResult[]>([]);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const savedProfile = sessionStorage.getItem("pathpilot-profile");
    const savedResults = sessionStorage.getItem("pathpilot-results");
    const minLoadTime = 1500;
    const startTime = Date.now();

    const loadData = () => {
      const remaining = Math.max(0, minLoadTime - (Date.now() - startTime));
      setTimeout(() => {
        if (savedProfile) setProfile(JSON.parse(savedProfile));

        if (savedResults) {
          try {
            const parsed = JSON.parse(savedResults);
            if (parsed.success && parsed.data?.length > 0) {
              setResults(parsed.data.map((item: AIMatchResult) => aiToDisplay(item)));
              setIsFallback(!!parsed.fallback);
              if (parsed.fallback && parsed.error) setErrorMsg(parsed.error);
              setIsLoading(false);
              return;
            }
          } catch { console.warn("解析 AI 结果失败，降级到模拟数据"); }
        }

        const parsed = savedProfile ? JSON.parse(savedProfile) : null;
        const name = parsed?.name || "";
        let oldResults: MatchResult[] = [];
        if (name.includes("小明")) oldResults = mockMatchResults["emp-001"];
        else if (name.includes("婷婷")) oldResults = mockMatchResults["emp-002"];
        else if (name.includes("建国")) oldResults = mockMatchResults["emp-003"];
        else oldResults = mockMatchResults["emp-001"];

        setResults(oldResults.map(oldToDisplay));
        setIsFallback(true);
        setIsLoading(false);
      }, remaining);
    };
    loadData();
  }, []);

  // Top1 自动展开
  useEffect(() => {
    if (!isLoading && results.length > 0 && expandedCard === null) {
      setExpandedCard(0);
    }
  }, [isLoading, results]);

  if (isLoading) {
    return (
      <PageTransition>
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 mx-auto mb-8 relative"
            >
              <div className="absolute inset-0 rounded-full border-2 border-indigo-400/20" />
              <div className="absolute inset-2 rounded-full border-2 border-t-indigo-400 border-r-purple-400 border-b-transparent border-l-transparent" />
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                <BrainCircuit className="w-6 h-6 text-indigo-400" />
              </div>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl font-semibold text-white mb-2"
            >
              AI 正在分析你的画像...
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-[#9494b8]"
            >
              正在匹配最佳岗位机会
            </motion.p>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 200 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="h-1 progress-gradient rounded-full mt-6 mx-auto"
            />
          </div>
        </div>
      </PageTransition>
    );
  }

  const top1 = results[0];

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* 顶部导航 */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-10"
        >
          <Link
            href="/profile"
            className="flex items-center gap-2 text-[#9494b8] hover:text-white transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            返回修改画像
          </Link>
          {profile && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/20">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[10px] font-bold text-white">
                {profile.name?.[0]}
              </div>
              <span className="text-xs font-medium text-indigo-300">
                {profile.name} · {profile.currentRole}
              </span>
            </div>
          )}
        </motion.div>

        {/* 标题区域 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            AI 匹配完成
            {isFallback && <span className="text-[10px] text-indigo-400/60">(降级数据)</span>}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            你的岗位匹配结果
          </h1>
          <p className="text-[#9494b8] text-sm">
            共找到 {results.length} 个匹配岗位，按匹配度从高到低排列
          </p>
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-400/20 text-amber-400 text-xs"
            >
              <Info className="w-3.5 h-3.5" />
              AI 服务暂时不可用（{errorMsg}），已展示模拟匹配结果
            </motion.div>
          )}
        </motion.div>

        {/* Top 1 推荐 — 突出展示 */}
        {top1 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-10"
          >
            <div className="relative glass-card overflow-hidden p-0 border-indigo-400/20">
              {/* 顶部光条 */}
              <div className="absolute top-0 left-0 right-0 h-1 progress-gradient" />
              {/* 角标 */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/20 text-amber-400 text-[10px] font-medium">
                <Trophy className="w-3 h-3" />
                最佳推荐
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between gap-6 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold text-white mb-2">{top1.job_title}</h2>
                    <div className="flex items-center gap-2 text-sm text-[#9494b8] mb-4">
                      {top1.department && <span>{top1.department}</span>}
                      {top1.level && (
                        <>
                          <span className="w-1 h-1 rounded-full bg-[#5c5c8a]" />
                          <span>{top1.level}</span>
                        </>
                      )}
                    </div>
                    <p className="text-sm text-[#9494b8] leading-relaxed max-w-lg">
                      {top1.match_reason}
                    </p>
                  </div>

                  {/* 大号分数环 */}
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="relative w-24 h-24">
                      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50" cy="50" r="42"
                          fill="none"
                          stroke="rgba(255,255,255,0.05)"
                          strokeWidth="6"
                        />
                        <motion.circle
                          cx="50" cy="50" r="42"
                          fill="none"
                          stroke="url(#scoreGradient1)"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeDasharray={`${(top1.match_score / 100) * 264} 264`}
                          initial={{ strokeDashoffset: 264 }}
                          animate={{ strokeDashoffset: 264 - (top1.match_score / 100) * 264 }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                          style={{ filter: `drop-shadow(0 0 6px ${getScoreColor(top1.match_score).ring})` }}
                        />
                        <defs>
                          <linearGradient id="scoreGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#8b5cf6" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center flex-col">
                        <span className={`text-2xl font-bold ${getScoreColor(top1.match_score).text}`}>
                          {top1.match_score}
                        </span>
                        <span className="text-[10px] text-[#5c5c8a]">匹配度</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 快速操作 */}
                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-white/[0.04]">
                  <button
                    onClick={() => setExpandedCard(expandedCard === 0 ? null : 0)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 text-xs font-medium hover:bg-indigo-500/20 transition-all"
                  >
                    {expandedCard === 0 ? "收起详情" : "查看详情"}
                    <motion.div animate={{ rotate: expandedCard === 0 ? 180 : 0 }}>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </motion.div>
                  </button>
                </div>
              </div>

              {/* Top1 展开详情 */}
              <AnimatePresence>
                {expandedCard === 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <ResultDetail result={top1} index={0} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* 其他推荐卡片 */}
        <div className="space-y-4">
          {results.slice(1).map((result, i) => {
            const realIndex = i + 1;
            return (
              <motion.div
                key={realIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className="glass-card overflow-hidden p-0 hover:border-indigo-400/20 transition-all duration-300">
                  <div className="p-5">
                    <div
                      className="flex items-start justify-between gap-4 cursor-pointer"
                      onClick={() => setExpandedCard(expandedCard === realIndex ? null : realIndex)}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-[10px] text-[#5c5c8a]">推荐 #{realIndex + 1}</span>
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-1">{result.job_title}</h3>
                        <div className="flex items-center gap-2 text-xs text-[#9494b8]">
                          {result.department && <span>{result.department}</span>}
                          {result.level && (
                            <>
                              <span className="w-1 h-1 rounded-full bg-[#5c5c8a]" />
                              <span>{result.level}</span>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className={`text-center px-3 py-2 rounded-xl ${getScoreColor(result.match_score).bg} border ${getScoreColor(result.match_score).border}`}>
                          <span className={`text-lg font-bold ${getScoreColor(result.match_score).text}`}>
                            {result.match_score}
                          </span>
                          <span className="text-[10px] text-[#5c5c8a] block">匹配度</span>
                        </div>
                        <motion.div animate={{ rotate: expandedCard === realIndex ? 180 : 0 }}>
                          <ChevronDown className="w-4 h-4 text-[#5c5c8a]" />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedCard === realIndex && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <ResultDetail result={result} index={realIndex} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 底部 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 pb-8"
        >
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/[0.06] text-[#9494b8] hover:text-white hover:border-white/10 hover:bg-white/[0.02] transition-all text-sm"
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

// 展开详情子组件
function ResultDetail({ result, index }: { result: DisplayResult; index: number }) {
  const { strengths, gaps, action_plan_30_days, questions_for_hr, match_reason } = result;
  const isTop1 = index === 0;

  return (
    <div className="px-5 pb-6 border-t border-white/[0.04]">
      <div className="grid md:grid-cols-2 gap-6 pt-6">
        {/* 优势 */}
        <div>
          <h4 className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" />
            匹配优势
          </h4>
          <div className="space-y-2">
            {strengths.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-2.5 p-2.5 rounded-lg bg-emerald-500/[0.04] border border-emerald-400/[0.08]"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                <span className="text-xs text-[#b0b0cc] leading-relaxed">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 能力差距 */}
        <div>
          <h4 className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-3">
            <AlertCircle className="w-3.5 h-3.5" />
            能力差距
          </h4>
          <div className="space-y-2">
            {gaps.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-2.5 p-2.5 rounded-lg bg-amber-500/[0.04] border border-amber-400/[0.08]"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                <span className="text-xs text-[#b0b0cc] leading-relaxed">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* 30 天计划 — 时间线 */}
      <div className="mt-6">
        <h4 className="flex items-center gap-2 text-xs font-semibold text-indigo-400 mb-4">
          <Calendar className="w-3.5 h-3.5" />
          30 天成长行动计划
        </h4>
        <div className="relative">
          {/* 时间线竖线 */}
          <div className="absolute left-[17px] top-2 bottom-2 w-0.5 timeline-line opacity-30 hidden md:block" />
          <div className="space-y-0">
            {action_plan_30_days.map((week, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 py-3"
              >
                {/* 时间线节点 */}
                <div className="hidden md:flex flex-col items-center flex-shrink-0">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 relative z-10">
                    <span className="text-xs font-bold text-white">{week.week}</span>
                  </div>
                </div>
                {/* 内容 */}
                <div className="flex-1 glass-card !p-4 !rounded-xl hover:border-indigo-400/20 transition-all duration-300">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="md:hidden w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-white">{week.week}</span>
                    </div>
                    <span className="text-xs text-[#5c5c8a]">第 {week.week} 周</span>
                    <span className="text-sm font-semibold text-white">{week.title}</span>
                  </div>
                  <ul className="space-y-1.5">
                    {week.tasks.map((task, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-[#9494b8]">
                        <ChevronRight className="w-3 h-3 mt-0.5 flex-shrink-0 text-[#5c5c8a]" />
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* HR 咨询问题 */}
      {questions_for_hr?.length > 0 && (
        <div className="mt-6">
          <h4 className="flex items-center gap-2 text-xs font-semibold text-cyan-400 mb-3">
            <MessageCircle className="w-3.5 h-3.5" />
            建议向 HR 咨询
          </h4>
          <div className="grid md:grid-cols-3 gap-2">
            {questions_for_hr.map((q, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-cyan-500/[0.04] border border-cyan-400/[0.08] hover:border-cyan-400/20 transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-cyan-400" />
                <span className="text-xs text-[#b0b0cc] leading-relaxed">{q}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
