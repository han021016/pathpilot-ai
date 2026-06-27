"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Brain, Cpu, Database, Search, CheckCircle2, Loader2 } from "lucide-react";

const analysisSteps = [
  { icon: Database, label: "加载内部岗位库...", duration: 800 },
  { icon: Search, label: "分析技能匹配度...", duration: 1200 },
  { icon: Brain, label: "AI 推理最佳路径...", duration: 1000 },
  { icon: CheckCircle2, label: "生成成长计划...", duration: 800 },
];

/**
 * 模拟 AI 分析面板 — 首页使用，展示 PathPilot 的处理流程
 */
export default function AIAnalysisPanel() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (currentStep >= analysisSteps.length) {
      const timer = setTimeout(() => setIsComplete(true), 500);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
    }, analysisSteps[currentStep]?.duration || 1000);

    return () => clearTimeout(timer);
  }, [currentStep]);

  useEffect(() => {
    // 循环播放
    if (isComplete) {
      const timer = setTimeout(() => {
        setCurrentStep(0);
        setIsComplete(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isComplete]);

  return (
    <div className="glass-card p-6 max-w-md mx-auto relative overflow-hidden">
      {/* 顶部扫描线 */}
      <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent animate-scan" />

      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
          <Cpu className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">PathPilot AI 引擎</h3>
          <p className="text-xs text-[#9494b8]">
            {isComplete ? "分析完成" : "正在处理..."}
          </p>
        </div>
        {!isComplete && (
          <Loader2 className="w-4 h-4 text-indigo-400 animate-spin ml-auto" />
        )}
        {isComplete && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="ml-auto"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </motion.div>
        )}
      </div>

      {/* 分析步骤 */}
      <div className="space-y-2.5">
        <AnimatePresence mode="wait">
          {analysisSteps.map((step, i) => {
            const Icon = step.icon;
            const isActive = i === currentStep && !isComplete;
            const isDone = i < currentStep || isComplete;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-indigo-500/10 border border-indigo-400/20"
                    : isDone
                    ? "bg-transparent"
                    : "bg-transparent opacity-30"
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                    isActive
                      ? "bg-indigo-500/20 text-indigo-400"
                      : isDone
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-white/5 text-[#5c5c8a]"
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Icon className={`w-4 h-4 ${isActive ? "animate-pulse" : ""}`} />
                  )}
                </div>
                <span
                  className={`text-xs transition-colors ${
                    isActive
                      ? "text-indigo-200 font-medium"
                      : isDone
                      ? "text-[#9494b8]"
                      : "text-[#5c5c8a]"
                  }`}
                >
                  {step.label}
                </span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* 完成状态展示 */}
      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-white/5"
          >
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>3 个岗位匹配完成，平均匹配度 78%</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
