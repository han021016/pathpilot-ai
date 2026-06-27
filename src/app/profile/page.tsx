"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  User,
  Briefcase,
  GraduationCap,
  Heart,
  Code,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  Star,
  Loader2,
  AlertCircle,
  RefreshCw,
  Zap,
  BrainCircuit,
  ScanEye,
  Cpu,
  Building2,
  Calendar,
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { mockEmployees } from "@/lib/mockData";

const steps = [
  { id: 1, title: "基本信息", icon: User, desc: "你的基础资料" },
  { id: 2, title: "技能标签", icon: Code, desc: "你的专业技能" },
  { id: 3, title: "兴趣方向", icon: Heart, desc: "你的职业兴趣" },
  { id: 4, title: "确认提交", icon: Sparkles, desc: "开始 AI 匹配" },
];

const skillOptions = [
  "React", "Vue.js", "Angular", "TypeScript", "JavaScript",
  "Node.js", "Python", "Java", "Go", "Rust",
  "SQL", "MongoDB", "Redis", "PostgreSQL", "Docker",
  "Kubernetes", "AWS", "Azure", "GraphQL", "REST API",
  "数据分析", "机器学习", "深度学习", "NLP", "计算机视觉",
  "产品设计", "用户体验", "用户研究", "交互设计", "视觉设计",
  "项目管理", "敏捷开发", "团队管理", "技术管理", "跨部门协作",
  "内容营销", "SEO", "SEM", "社交媒体", "品牌策划",
  "数据可视化", "Tableau", "Power BI", "Excel", "统计学",
];

const interestOptions = [
  "AI/人工智能", "产品设计", "用户体验", "系统架构",
  "云计算", "数据科学", "技术管理", "项目管理",
  "增长运营", "用户研究", "品牌营销", "数据驱动决策",
  "前端开发", "后端开发", "全栈开发", "移动开发",
  "安全技术", "DevOps", "测试自动化", "技术写作",
];

export default function ProfilePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedEmployee, setSelectedEmployee] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [aiStatusText, setAiStatusText] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    currentRole: "",
    department: "",
    yearsOfExperience: 0,
    education: "",
    skills: [] as string[],
    interests: [] as string[],
  });

  const updateField = (field: string, value: string | number | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleSkill = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const quickFill = (empId: string) => {
    setSelectedEmployee(empId);
    const emp = mockEmployees.find((e) => e.id === empId);
    if (emp) {
      setFormData({
        name: emp.name,
        currentRole: emp.currentRole,
        department: emp.department,
        yearsOfExperience: emp.yearsOfExperience,
        education: emp.education,
        skills: emp.skills,
        interests: emp.interests,
      });
    }
  };

  // AI loading 文案轮换
  const loadingTexts = useMemo(() => [
    "正在解析你的技能图谱...",
    "AI 正在搜索内部岗位库...",
    "计算多维匹配度...",
    "生成个性化成长路径...",
    "构建能力差距分析报告...",
  ], []);

  const handleSubmit = async () => {
    setIsLoading(true);
    setError("");

    // 启动 loading 文案轮换
    let textIndex = 0;
    setAiStatusText(loadingTexts[0]);
    const textTimer = setInterval(() => {
      textIndex = (textIndex + 1) % loadingTexts.length;
      setAiStatusText(loadingTexts[textIndex]);
    }, 1800);

    try {
      const requestBody = {
        name: formData.name,
        currentRole: formData.currentRole,
        department: formData.department,
        skills: formData.skills,
        yearsOfExperience: formData.yearsOfExperience,
        interests: formData.interests,
        education: formData.education,
        pastProjects: [],
      };

      const response = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || "匹配失败，请稍后重试");
      }

      sessionStorage.setItem("pathpilot-results", JSON.stringify(result));
      sessionStorage.setItem("pathpilot-profile", JSON.stringify(formData));
      router.push("/results");
    } catch (err) {
      console.error("匹配请求失败:", err);
      setError(
        err instanceof Error ? err.message : "网络错误，请检查网络后重试"
      );
    } finally {
      clearInterval(textTimer);
      setIsLoading(false);
      setAiStatusText("");
    }
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };
  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  // 完成度百分比
  const completionPercent = useMemo(() => {
    let score = 0;
    if (formData.name) score += 20;
    if (formData.currentRole) score += 15;
    if (formData.department) score += 10;
    if (formData.yearsOfExperience > 0) score += 10;
    if (formData.education) score += 10;
    if (formData.skills.length > 0) score += Math.min(formData.skills.length * 5, 20);
    if (formData.interests.length > 0) score += Math.min(formData.interests.length * 3, 15);
    return Math.min(score, 100);
  }, [formData]);

  // 渲染步骤指示器
  const renderStepIndicator = () => (
    <div className="flex items-center justify-center gap-1 mb-8">
      {steps.map((step, i) => {
        const isActive = currentStep === step.id;
        const isDone = currentStep > step.id;
        const Icon = step.icon;
        return (
          <div key={step.id} className="flex items-center">
            <button
              onClick={() => {
                if (isDone || isActive) setCurrentStep(step.id);
              }}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-300 ${
                isActive
                  ? "bg-indigo-500/15 border border-indigo-400/30 text-indigo-300"
                  : isDone
                  ? "bg-emerald-500/10 border border-emerald-400/20 text-emerald-400"
                  : "bg-white/3 border border-white/5 text-[#5c5c8a]"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  isActive
                    ? "bg-indigo-500 text-white"
                    : isDone
                    ? "bg-emerald-500 text-white"
                    : "bg-white/5 text-[#5c5c8a]"
                }`}
              >
                {isDone ? <Check className="w-3 h-3" /> : step.id}
              </div>
              <span className="hidden md:inline">{step.title}</span>
            </button>
            {i < steps.length - 1 && (
              <div
                className={`w-6 h-0.5 mx-1 ${
                  isDone ? "bg-emerald-400/40" : "bg-white/5"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );

  // 渲染第一步：基本信息
  const renderStep1 = () => (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-5"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center">
          <User className="w-5 h-5 text-indigo-400" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">基本信息</h3>
          <p className="text-xs text-[#5c5c8a]">填写你的基础资料</p>
        </div>
      </div>

      {/* 快速填充 */}
      <div className="p-4 rounded-xl border border-indigo-400/10 bg-indigo-500/[0.03]">
        <p className="text-xs text-[#5c5c8a] mb-3">快速体验：选择模拟员工自动填充</p>
        <div className="flex flex-wrap gap-2">
          {mockEmployees.map((emp) => (
            <button
              key={emp.id}
              onClick={() => quickFill(emp.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                selectedEmployee === emp.id
                  ? "bg-indigo-500/20 border border-indigo-400/40 text-indigo-300"
                  : "bg-white/[0.03] border border-white/5 text-[#9494b8] hover:border-indigo-400/20 hover:text-indigo-300"
              }`}
            >
              {emp.name} · {emp.currentRole}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-[#9494b8] mb-1.5">姓名</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="请输入姓名"
            className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder:text-[#5c5c8a] input-glow transition-all duration-200"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#9494b8] mb-1.5">当前岗位</label>
          <input
            type="text"
            value={formData.currentRole}
            onChange={(e) => updateField("currentRole", e.target.value)}
            placeholder="例如：前端开发工程师"
            className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder:text-[#5c5c8a] input-glow transition-all duration-200"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#9494b8] mb-1.5">部门</label>
          <input
            type="text"
            value={formData.department}
            onChange={(e) => updateField("department", e.target.value)}
            placeholder="例如：技术部"
            className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder:text-[#5c5c8a] input-glow transition-all duration-200"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#9494b8] mb-1.5">工作年限</label>
          <input
            type="number"
            value={formData.yearsOfExperience || ""}
            onChange={(e) => updateField("yearsOfExperience", parseInt(e.target.value) || 0)}
            placeholder="例如：3"
            className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder:text-[#5c5c8a] input-glow transition-all duration-200"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-medium text-[#9494b8] mb-1.5">学历</label>
          <input
            type="text"
            value={formData.education}
            onChange={(e) => updateField("education", e.target.value)}
            placeholder="例如：计算机科学 本科"
            className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder:text-[#5c5c8a] input-glow transition-all duration-200"
          />
        </div>
      </div>
    </motion.div>
  );

  // 渲染第二步：技能选择
  const renderStep2 = () => (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-purple-500/10 flex items-center justify-center">
          <Code className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">技能标签</h3>
          <p className="text-xs text-[#5c5c8a]">已选 {formData.skills.length} 项技能</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {skillOptions.map((skill) => {
          const isSelected = formData.skills.includes(skill);
          return (
            <motion.button
              key={skill}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSkill(skill)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 border ${
                isSelected ? "tag-selected" : "tag-default"
              }`}
            >
              {skill}
              {isSelected && <Check className="w-3 h-3 inline-block ml-1.5" />}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );

  // 渲染第三步：兴趣选择
  const renderStep3 = () => (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-pink-500/10 flex items-center justify-center">
          <Heart className="w-5 h-5 text-pink-400" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">兴趣方向</h3>
          <p className="text-xs text-[#5c5c8a]">已选 {formData.interests.length} 个方向</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {interestOptions.map((interest) => {
          const isSelected = formData.interests.includes(interest);
          return (
            <motion.button
              key={interest}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleInterest(interest)}
              className={`px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border ${
                isSelected ? "tag-selected" : "tag-default"
              }`}
            >
              {interest}
              {isSelected && <Star className="w-3 h-3 inline-block ml-1.5 fill-current" />}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );

  // 渲染第四步：确认
  const renderStep4 = () => (
    <motion.div
      key="step4"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-cyan-400" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">确认提交</h3>
          <p className="text-xs text-[#5c5c8a]">AI 准备分析你的画像</p>
        </div>
      </div>

      <div className="p-5 rounded-xl border border-indigo-400/10 bg-gradient-to-br from-indigo-500/[0.04] to-purple-500/[0.04]">
        <div className="flex items-start gap-3">
          <BrainCircuit className="w-5 h-5 text-indigo-400 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-white mb-1">AI 匹配就绪</p>
            <p className="text-xs text-[#9494b8] leading-relaxed">
              点击下方按钮，AI 将分析你的技能画像，匹配内部岗位，并生成个性化 30 天成长计划。
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );

  // 画像预览卡片（右侧）
  const renderProfilePreview = () => (
    <div className="glass-card p-5 sticky top-24">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <ScanEye className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">员工画像预览</h3>
          <p className="text-[10px] text-[#5c5c8a]">AI 画像构建器</p>
        </div>
      </div>

      {/* 完成度条 */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-[#5c5c8a]">画像完整度</span>
          <span className="text-[10px] text-indigo-400 font-medium">{completionPercent}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
          <motion.div
            className="h-full rounded-full progress-gradient"
            animate={{ width: `${completionPercent}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* 基本信息 */}
      <div className="space-y-3 mb-5">
        <div className="flex items-center gap-2.5">
          <User className="w-4 h-4 text-indigo-400" />
          <span className="text-xs text-[#9494b8]">
            {formData.name || "未填写"}
            {formData.currentRole && (
              <span className="text-[#5c5c8a]"> · {formData.currentRole}</span>
            )}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <Building2 className="w-4 h-4 text-purple-400" />
          <span className="text-xs text-[#9494b8]">
            {formData.department || "未填写部门"}
            {formData.yearsOfExperience > 0 && (
              <span className="text-[#5c5c8a]"> · {formData.yearsOfExperience} 年经验</span>
            )}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <GraduationCap className="w-4 h-4 text-cyan-400" />
          <span className="text-xs text-[#9494b8]">{formData.education || "未填写学历"}</span>
        </div>
      </div>

      {/* 技能预览 */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Code className="w-3.5 h-3.5 text-purple-400" />
          <span className="text-[10px] text-[#5c5c8a]">
            技能 ({formData.skills.length})
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          {formData.skills.length === 0 && (
            <span className="text-[10px] text-[#5c5c8a] italic">尚未选择技能</span>
          )}
          {formData.skills.slice(0, 6).map((s) => (
            <span
              key={s}
              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-400/20"
            >
              {s}
            </span>
          ))}
          {formData.skills.length > 6 && (
            <span className="px-2 py-0.5 rounded-md text-[10px] text-[#5c5c8a]">
              +{formData.skills.length - 6}
            </span>
          )}
        </div>
      </div>

      {/* 兴趣预览 */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Heart className="w-3.5 h-3.5 text-pink-400" />
          <span className="text-[10px] text-[#5c5c8a]">
            兴趣方向 ({formData.interests.length})
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          {formData.interests.length === 0 && (
            <span className="text-[10px] text-[#5c5c8a] italic">尚未选择兴趣</span>
          )}
          {formData.interests.slice(0, 4).map((i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-purple-500/10 text-purple-300 border border-purple-400/20"
            >
              {i}
            </span>
          ))}
          {formData.interests.length > 4 && (
            <span className="px-2 py-0.5 rounded-md text-[10px] text-[#5c5c8a]">
              +{formData.interests.length - 4}
            </span>
          )}
        </div>
      </div>
    </div>
  );

  // AI Loading 覆盖层
  const renderLoadingOverlay = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#0a0a1a]/90 backdrop-blur-xl flex items-center justify-center"
    >
      <div className="text-center max-w-sm">
        {/* 旋转核心 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 mx-auto mb-8 relative"
        >
          <div className="absolute inset-0 rounded-full border-2 border-indigo-400/20" />
          <div className="absolute inset-2 rounded-full border-2 border-t-indigo-400 border-r-purple-400 border-b-transparent border-l-transparent" />
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
            <Cpu className="w-6 h-6 text-indigo-400" />
          </div>
        </motion.div>

        <h2 className="text-xl font-bold text-white mb-2">AI 正在分析</h2>
        <motion.p
          key={aiStatusText}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-[#9494b8] mb-8"
        >
          {aiStatusText}
        </motion.p>

        {/* 进度条 */}
        <div className="h-1 rounded-full bg-white/[0.04] overflow-hidden">
          <motion.div
            className="h-full rounded-full progress-gradient"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 8, ease: "easeInOut" }}
          />
        </div>
      </div>
    </motion.div>
  );

  return (
    <PageTransition>
      <AnimatePresence>
        {isLoading && renderLoadingOverlay()}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            AI 画像构建器
          </h1>
          <p className="text-sm text-[#5c5c8a] mt-2 ml-10">
            完善你的职业画像，让 AI 为你匹配最佳内部机会
          </p>
        </motion.div>

        {/* 步骤指示器 */}
        {renderStepIndicator()}

        {/* 左右分栏 */}
        <div className="grid lg:grid-cols-[1fr_340px] gap-8">
          {/* 左侧：表单 */}
          <div className="glass-card p-6">
            <AnimatePresence mode="wait">
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}
              {currentStep === 4 && renderStep4()}
            </AnimatePresence>

            {/* 导航按钮 */}
            <div className="flex items-center justify-between mt-8 pt-5 border-t border-white/[0.04]">
              <button
                onClick={prevStep}
                disabled={currentStep === 1 || isLoading}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                  currentStep === 1 || isLoading
                    ? "text-[#3d3d6a] cursor-not-allowed"
                    : "text-[#9494b8] hover:text-white hover:bg-white/[0.03]"
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                上一步
              </button>

              {currentStep < 4 ? (
                <button
                  onClick={nextStep}
                  disabled={isLoading}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white text-xs font-medium hover:bg-white/[0.08] transition-all"
                >
                  下一步
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div className="flex flex-col items-end gap-3">
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 px-3 py-2 bg-red-500/10 border border-red-400/20 text-red-400 rounded-lg text-xs"
                    >
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{error}</span>
                      <button
                        onClick={handleSubmit}
                        className="flex items-center gap-1 text-red-300 hover:text-red-200 font-medium ml-1"
                      >
                        <RefreshCw className="w-3 h-3" />
                        重试
                      </button>
                    </motion.div>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSubmit}
                    disabled={!formData.name || formData.skills.length === 0 || isLoading}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      formData.name && formData.skills.length > 0 && !isLoading
                        ? "btn-glow bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-500/40"
                        : "bg-white/[0.03] text-[#5c5c8a] cursor-not-allowed border border-white/[0.04]"
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    开始 AI 匹配
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              )}
            </div>
          </div>

          {/* 右侧：画像预览 */}
          <div className="hidden lg:block">
            {renderProfilePreview()}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
