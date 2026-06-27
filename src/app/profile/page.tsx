"use client";

import { useState } from "react";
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
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { mockEmployees } from "@/lib/mockData";

// 多步骤表单的步骤定义
const steps = [
  { id: 1, title: "基本信息", icon: User, description: "你的基础资料" },
  { id: 2, title: "技能标签", icon: Code, description: "你的专业技能" },
  { id: 3, title: "兴趣方向", icon: Heart, description: "你的职业兴趣" },
  { id: 4, title: "确认提交", icon: Sparkles, description: "开始 AI 匹配" },
];

// 可选的技能标签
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

// 可选的兴趣方向
const interestOptions = [
  "AI/人工智能", "产品设计", "用户体验", "系统架构",
  "云计算", "数据科学", "技术管理", "项目管理",
  "增长运营", "用户研究", "品牌营销", "数据驱动决策",
  "前端开发", "后端开发", "全栈开发", "移动开发",
  "安全技术", "DevOps", "测试自动化", "技术写作",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export default function ProfilePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedEmployee, setSelectedEmployee] = useState<string>("");

  // 表单数据
  const [formData, setFormData] = useState({
    name: "",
    currentRole: "",
    department: "",
    yearsOfExperience: 0,
    education: "",
    skills: [] as string[],
    interests: [] as string[],
  });

  // 更新表单字段
  const updateField = (field: string, value: string | number | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // 切换技能选择
  const toggleSkill = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  // 切换兴趣选择
  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  // 快速填充（用模拟员工数据）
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

  // 提交表单
  const handleSubmit = () => {
    // 将表单数据存入 sessionStorage，供结果页读取
    sessionStorage.setItem("pathpilot-profile", JSON.stringify(formData));
    router.push("/results");
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };
  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  // 渲染步骤指示器
  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-12">
      {steps.map((step, i) => {
        const isActive = currentStep === step.id;
        const isDone = currentStep > step.id;
        const Icon = step.icon;
        return (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                  backgroundColor: isActive
                    ? "rgb(59 130 246)"
                    : isDone
                    ? "rgb(34 197 94)"
                    : "rgb(226 232 240)",
                }}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  isActive || isDone ? "text-white" : "text-gray-400"
                }`}
              >
                {isDone ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </motion.div>
              <span
                className={`text-xs mt-2 font-medium ${
                  isActive
                    ? "text-blue-600"
                    : isDone
                    ? "text-green-600"
                    : "text-gray-400"
                }`}
              >
                {step.title}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`w-12 md:w-20 h-0.5 mx-2 mt-[-16px] ${
                  isDone ? "bg-green-400" : "bg-gray-200"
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
      className="space-y-6"
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        填写你的基本信息
      </h2>

      {/* 快速填充 */}
      <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
        <p className="text-sm font-medium text-blue-700 mb-3">
          快速体验：选择一位模拟员工自动填充
        </p>
        <div className="flex flex-wrap gap-2">
          {mockEmployees.map((emp) => (
            <button
              key={emp.id}
              onClick={() => quickFill(emp.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedEmployee === emp.id
                  ? "bg-blue-500 text-white shadow-md"
                  : "bg-white text-gray-700 hover:bg-blue-100 border border-blue-200"
              }`}
            >
              {emp.name} - {emp.currentRole}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            姓名
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="请输入你的姓名"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            当前岗位
          </label>
          <input
            type="text"
            value={formData.currentRole}
            onChange={(e) => updateField("currentRole", e.target.value)}
            placeholder="例如：前端开发工程师"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            部门
          </label>
          <input
            type="text"
            value={formData.department}
            onChange={(e) => updateField("department", e.target.value)}
            placeholder="例如：技术部"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            工作年限
          </label>
          <input
            type="number"
            value={formData.yearsOfExperience || ""}
            onChange={(e) =>
              updateField("yearsOfExperience", parseInt(e.target.value) || 0)
            }
            placeholder="例如：3"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            学历
          </label>
          <input
            type="text"
            value={formData.education}
            onChange={(e) => updateField("education", e.target.value)}
            placeholder="例如：计算机科学 本科"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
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
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        选择你的技能标签
      </h2>
      <p className="text-gray-500 mb-6">
        已选择 {formData.skills.length} 个技能
      </p>
      <div className="flex flex-wrap gap-2">
        {skillOptions.map((skill) => {
          const isSelected = formData.skills.includes(skill);
          return (
            <motion.button
              key={skill}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSkill(skill)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                isSelected
                  ? "bg-blue-500 text-white shadow-md shadow-blue-500/25"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              {skill}
              {isSelected && (
                <Check className="w-3.5 h-3.5 inline-block ml-1" />
              )}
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
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        选择你感兴趣的方向
      </h2>
      <p className="text-gray-500 mb-6">
        已选择 {formData.interests.length} 个方向
      </p>
      <div className="flex flex-wrap gap-3">
        {interestOptions.map((interest) => {
          const isSelected = formData.interests.includes(interest);
          return (
            <motion.button
              key={interest}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleInterest(interest)}
              className={`px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                isSelected
                  ? "bg-purple-500 text-white shadow-md shadow-purple-500/25"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-purple-300 hover:text-purple-600"
              }`}
            >
              {interest}
              {isSelected && (
                <Star className="w-3.5 h-3.5 inline-block ml-1 fill-current" />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );

  // 渲染第四步：确认提交
  const renderStep4 = () => (
    <motion.div
      key="step4"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        确认你的画像信息
      </h2>
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-2 divide-x divide-gray-100">
          <div className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <User className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium text-gray-500">
                基本信息
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">姓名</span>
                <span className="font-medium">{formData.name || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">当前岗位</span>
                <span className="font-medium">{formData.currentRole || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">部门</span>
                <span className="font-medium">{formData.department || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">工作年限</span>
                <span className="font-medium">
                  {formData.yearsOfExperience || 0} 年
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">学历</span>
                <span className="font-medium">{formData.education || "-"}</span>
              </div>
            </div>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <Code className="w-5 h-5 text-purple-500" />
              <span className="text-sm font-medium text-gray-500">
                技能 ({formData.skills.length})
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {formData.skills.length === 0 && (
                <span className="text-sm text-gray-400">未选择</span>
              )}
              {formData.skills.map((s) => (
                <span
                  key={s}
                  className="px-2 py-1 bg-blue-50 text-blue-600 rounded-md text-xs font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3 mb-3">
              <Heart className="w-5 h-5 text-pink-500" />
              <span className="text-sm font-medium text-gray-500">
                兴趣方向 ({formData.interests.length})
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {formData.interests.length === 0 && (
                <span className="text-sm text-gray-400">未选择</span>
              )}
              {formData.interests.map((i) => (
                <span
                  key={i}
                  className="px-2 py-1 bg-purple-50 text-purple-600 rounded-md text-xs font-medium"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">
              AI 匹配准备就绪
            </h3>
            <p className="text-sm text-gray-600">
              点击"开始匹配"后，AI 将分析你的技能画像，在内部岗位库中寻找最匹配的机会，并为你生成个性化成长计划。
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* 步骤指示器 */}
        {renderStepIndicator()}

        {/* 表单卡片 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <AnimatePresence mode="wait">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
          </AnimatePresence>

          {/* 导航按钮 */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                currentStep === 1
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              上一步
            </button>

            {currentStep < 4 ? (
              <button
                onClick={nextStep}
                className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-all"
              >
                下一步
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                disabled={!formData.name || formData.skills.length === 0}
                className={`flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold transition-all ${
                  formData.name && formData.skills.length > 0
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                <Sparkles className="w-4 h-4" />
                开始 AI 匹配
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
