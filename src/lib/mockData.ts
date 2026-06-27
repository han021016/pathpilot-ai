// ============================================
// 模拟数据 - PathPilot AI 的数据仓库
// 这个文件包含所有假数据，模拟真实系统中
// 从数据库读取的员工信息和岗位信息
// ============================================

// 员工数据类型定义
export interface Employee {
  id: string;
  name: string;
  currentRole: string;
  department: string;
  skills: string[];
  yearsOfExperience: number;
  interests: string[];
  education: string;
  pastProjects: string[];
}

// 岗位数据类型定义
export interface JobPosition {
  id: string;
  title: string;
  department: string;
  requiredSkills: string[];
  preferredSkills: string[];
  description: string;
  level: string;
}

// 匹配结果类型定义
export interface MatchResult {
  job: JobPosition;
  matchScore: number;
  matchReasons: string[];
  skillGaps: string[];
  actionPlan: ActionPlanItem[];
}

// 30 天行动计划项
export interface ActionPlanItem {
  week: number;
  title: string;
  tasks: string[];
}

// AI 返回的匹配结果类型（DeepSeek 返回的字段）
export interface AIMatchResult {
  job_title: string;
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

// 发送给 /api/match 的请求体
export interface MatchRequest {
  name: string;
  currentRole: string;
  department: string;
  skills: string[];
  yearsOfExperience: number;
  interests: string[];
  education: string;
  pastProjects: string[];
}

// /api/match 的响应体
export interface MatchResponse {
  success: boolean;
  data?: AIMatchResult[];
  error?: string;
  fallback?: boolean; // 是否使用了模拟数据降级
}

// 看板统计数据
export interface DashboardStats {
  totalEmployees: number;
  openPositions: number;
  matchInProgress: number;
  successfulTransfers: number;
  avgMatchScore: number;
  departmentDistribution: { name: string; count: number }[];
  recentMatches: { employee: string; from: string; to: string; score: number }[];
}

// 模拟员工数据
export const mockEmployees: Employee[] = [
  {
    id: "emp-001",
    name: "张小明",
    currentRole: "前端开发工程师",
    department: "技术部",
    skills: ["React", "TypeScript", "CSS", "Vue.js", "JavaScript"],
    yearsOfExperience: 3,
    interests: ["产品设计", "用户体验", "AI应用"],
    education: "计算机科学 本科",
    pastProjects: ["电商平台重构", "内部管理系统", "移动端 H5 活动页"],
  },
  {
    id: "emp-002",
    name: "李婷婷",
    currentRole: "市场营销专员",
    department: "市场部",
    skills: ["数据分析", "内容营销", "SEO", "社交媒体运营"],
    yearsOfExperience: 2,
    interests: ["数据驱动营销", "产品增长", "用户研究"],
    education: "市场营销 本科",
    pastProjects: ["双11营销活动", "品牌升级项目", "社群运营"],
  },
  {
    id: "emp-003",
    name: "王建国",
    currentRole: "Java 后端开发",
    department: "技术部",
    skills: ["Java", "Spring Boot", "MySQL", "Redis", "Docker"],
    yearsOfExperience: 5,
    interests: ["系统架构", "云计算", "技术管理"],
    education: "软件工程 硕士",
    pastProjects: ["支付系统重构", "微服务架构迁移", "高并发秒杀系统"],
  },
];

// 模拟岗位数据
export const mockJobs: JobPosition[] = [
  {
    id: "job-001",
    title: "全栈开发工程师",
    department: "技术部",
    requiredSkills: ["React", "Node.js", "TypeScript", "数据库"],
    preferredSkills: ["Docker", "AWS", "GraphQL"],
    description: "负责公司核心产品的全栈开发，参与前后端架构设计，推动技术方案落地。",
    level: "P6-P7",
  },
  {
    id: "job-002",
    title: "产品经理",
    department: "产品部",
    requiredSkills: ["需求分析", "产品设计", "数据分析", "项目管理"],
    preferredSkills: ["用户体验设计", "技术背景", "AI产品经验"],
    description: "负责产品规划和迭代，深入理解用户需求，推动产品从概念到上线。",
    level: "P5-P6",
  },
  {
    id: "job-003",
    title: "数据分析师",
    department: "数据部",
    requiredSkills: ["SQL", "Python", "数据可视化", "统计分析"],
    preferredSkills: ["机器学习", "Tableau", "业务分析"],
    description: "通过数据分析驱动业务决策，搭建数据指标体系，输出分析报告。",
    level: "P5-P6",
  },
  {
    id: "job-004",
    title: "技术主管",
    department: "技术部",
    requiredSkills: ["Java", "系统架构", "团队管理", "项目管理"],
    preferredSkills: ["云原生", "微服务", "敏捷开发"],
    description: "带领技术团队完成项目交付，负责技术方案评审和团队成长。",
    level: "P7-P8",
  },
  {
    id: "job-005",
    title: "用户增长运营",
    department: "运营部",
    requiredSkills: ["数据分析", "用户运营", "活动策划", "A/B测试"],
    preferredSkills: ["增长黑客", "社群运营", "内容创作"],
    description: "负责用户增长策略制定与执行，通过数据驱动优化转化漏斗。",
    level: "P5-P6",
  },
];

// 模拟匹配结果（为每个员工预设的匹配）
export const mockMatchResults: Record<string, MatchResult[]> = {
  "emp-001": [
    {
      job: mockJobs[0],
      matchScore: 78,
      matchReasons: [
        "你精通 React 和 TypeScript，与全栈岗位高度匹配",
        "3 年项目经验证明你具备独立开发能力",
        "对 AI 应用的兴趣与团队未来方向一致",
      ],
      skillGaps: ["Node.js 后端开发经验", "数据库设计与优化", "GraphQL"],
      actionPlan: [
        {
          week: 1,
          title: "后端基础入门",
          tasks: [
            "完成 Node.js 官方教程前 5 章",
            "搭建一个简单的 Express API 服务",
            "学习 RESTful API 设计规范",
          ],
        },
        {
          week: 2,
          title: "数据库技能提升",
          tasks: [
            "学习 PostgreSQL 基础操作",
            "完成一个 CRUD 练习项目",
            "了解数据库索引和查询优化",
          ],
        },
        {
          week: 3,
          title: "全栈项目实战",
          tasks: [
            "用 Next.js + Prisma 搭建全栈应用",
            "实现用户认证和数据管理功能",
            "学习 GraphQL 基础并实践",
          ],
        },
        {
          week: 4,
          title: "面试准备与总结",
          tasks: [
            "整理学习笔记和技术博客",
            "模拟全栈开发技术面试",
            "准备转岗申请材料",
          ],
        },
      ],
    },
    {
      job: mockJobs[1],
      matchScore: 62,
      matchReasons: [
        "你具备技术背景，能更好地理解产品技术可行性",
        "对产品设计和用户体验的兴趣与 PM 岗位匹配",
        "前端经验让你能与设计团队高效协作",
      ],
      skillGaps: ["产品需求文档撰写", "用户研究方法论", "数据分析能力", "项目排期管理"],
      actionPlan: [
        {
          week: 1,
          title: "产品思维入门",
          tasks: [
            "阅读《启示录：打造用户喜爱的产品》前 3 章",
            "学习产品需求文档（PRD）撰写规范",
            "分析 3 款你常用的 App 的产品设计",
          ],
        },
        {
          week: 2,
          title: "用户研究方法",
          tasks: [
            "学习用户访谈和问卷调查方法",
            "完成一次小规模用户调研",
            "绘制用户体验地图",
          ],
        },
        {
          week: 3,
          title: "数据分析与决策",
          tasks: [
            "学习数据驱动决策方法论",
            "用 Excel/SQL 分析一组用户行为数据",
            "撰写一份产品优化建议报告",
          ],
        },
        {
          week: 4,
          title: "实战模拟",
          tasks: [
            "为一个功能撰写完整 PRD",
            "与产品经理 mentor 交流获取反馈",
            "准备产品经理面试常见问题",
          ],
        },
      ],
    },
    {
      job: mockJobs[3],
      matchScore: 55,
      matchReasons: [
        "你的技术基础扎实，有成为技术主管的潜力",
        "3 年经验证明你已具备一定的项目把控能力",
        "对技术方向的思考显示你的成长意愿",
      ],
      skillGaps: ["团队管理经验", "系统架构设计", "Java 技术栈", "跨部门协调"],
      actionPlan: [
        {
          week: 1,
          title: "管理基础",
          tasks: [
            "阅读《人月神话》前 4 章",
            "了解敏捷开发流程和 Scrum 框架",
            "在现有项目中尝试承担更多协调工作",
          ],
        },
        {
          week: 2,
          title: "架构能力",
          tasks: [
            "学习常见系统架构模式",
            "研究公司现有系统的架构设计",
            "完成一个系统设计练习（如设计一个短链接服务）",
          ],
        },
        {
          week: 3,
          title: "领导力培养",
          tasks: [
            "担任一次技术分享的主讲人",
            "主动 mentor 一位初级同事",
            "学习有效的 1v1 沟通技巧",
          ],
        },
        {
          week: 4,
          title: "规划与展望",
          tasks: [
            "制定个人技术管理发展路线",
            "与当前主管沟通转岗意向",
            "准备技术主管岗位面试",
          ],
        },
      ],
    },
  ],
  "emp-002": [
    {
      job: mockJobs[4],
      matchScore: 85,
      matchReasons: [
        "你的营销和数据分析背景与增长运营岗位高度吻合",
        "内容营销和 SEO 经验可直接迁移",
        "对用户研究的兴趣是增长运营的核心能力",
      ],
      skillGaps: ["A/B 测试方法论", "增长模型搭建", "SQL 基础查询"],
      actionPlan: [
        {
          week: 1,
          title: "增长方法论",
          tasks: [
            "学习 AARRR 增长模型",
            "了解 A/B 测试的设计与分析方法",
            "阅读《增长黑客》前 3 章",
          ],
        },
        {
          week: 2,
          title: "数据技能",
          tasks: [
            "学习 SQL 基础查询语句",
            "用 SQL 分析用户留存数据",
            "搭建一个简单的转化漏斗看板",
          ],
        },
        {
          week: 3,
          title: "实战练习",
          tasks: [
            "设计一个用户激活实验方案",
            "分析竞品的增长策略",
            "撰写增长运营周报模板",
          ],
        },
        {
          week: 4,
          title: "总结与面试",
          tasks: [
            "整理增长运营方法论笔记",
            "准备一个增长案例分享",
            "申请增长运营岗位内部转岗",
          ],
        },
      ],
    },
    {
      job: mockJobs[3],
      matchScore: 45,
      matchReasons: [
        "你具备数据分析能力，可辅助数据驱动决策",
        "跨部门沟通经验有助于团队协作",
      ],
      skillGaps: ["技术团队管理", "编程基础", "系统设计", "技术方案评审"],
      actionPlan: [
        {
          week: 1,
          title: "技术基础",
          tasks: ["学习编程基础概念", "了解常见技术栈和工具链", "与技术团队进行 shadowing"],
        },
        {
          week: 2,
          title: "管理入门",
          tasks: ["学习项目管理基础", "了解技术团队运作模式", "参加技术团队周会观摩"],
        },
        {
          week: 3,
          title: "综合提升",
          tasks: ["学习技术方案评审流程", "了解敏捷开发实践", "与技术主管进行职业规划交流"],
        },
        {
          week: 4,
          title: "评估与决策",
          tasks: ["评估转岗可行性和时间线", "制定长期学习计划", "考虑先从 TPM 角色切入"],
        },
      ],
    },
  ],
  "emp-003": [
    {
      job: mockJobs[3],
      matchScore: 92,
      matchReasons: [
        "5 年 Java 后端经验，技术深度满足技术主管要求",
        "已有微服务和 Docker 实践经验",
        "硕士学历和对系统架构的兴趣显示你的成长潜力",
      ],
      skillGaps: ["团队管理经验（可通过带新人积累）", "跨部门沟通协调"],
      actionPlan: [
        {
          week: 1,
          title: "管理能力准备",
          tasks: [
            "开始 mentor 1-2 名初级工程师",
            "学习有效的代码评审方法",
            "阅读《成为技术领导者》前 3 章",
          ],
        },
        {
          week: 2,
          title: "架构视野拓展",
          tasks: [
            "研究业界主流架构演进案例",
            "撰写团队技术方案模板",
            "主持一次技术方案评审会议",
          ],
        },
        {
          week: 3,
          title: "影响力建设",
          tasks: [
            "在公司内部做一次技术分享",
            "撰写技术博客 1 篇",
            "参与跨团队技术项目",
          ],
        },
        {
          week: 4,
          title: "转岗准备",
          tasks: [
            "与直属上级沟通晋升意向",
            "准备技术主管面试材料",
            "制定团队管理 90 天计划",
          ],
        },
      ],
    },
    {
      job: mockJobs[0],
      matchScore: 68,
      matchReasons: [
        "后端经验扎实，转全栈有天然优势",
        "Docker 和数据库经验可直接复用",
        "5 年经验赋予你快速学习新技能的能力",
      ],
      skillGaps: ["React/Vue 前端框架", "TypeScript", "前端工程化"],
      actionPlan: [
        {
          week: 1,
          title: "前端基础",
          tasks: [
            "学习 HTML5/CSS3 现代特性",
            "完成 JavaScript ES6+ 核心概念复习",
            "搭建第一个 React 项目",
          ],
        },
        {
          week: 2,
          title: "React 深入",
          tasks: [
            "学习 React Hooks 核心概念",
            "掌握状态管理（Zustand/Redux）",
            "完成一个 Todo 应用开发",
          ],
        },
        {
          week: 3,
          title: "TypeScript + Next.js",
          tasks: [
            "学习 TypeScript 类型系统",
            "用 Next.js 搭建全栈应用",
            "实现 SSR/SSG 页面渲染",
          ],
        },
        {
          week: 4,
          title: "项目实战",
          tasks: [
            "完成一个全栈 CRUD 项目",
            "学习前端测试基础",
            "准备全栈开发岗位面试",
          ],
        },
      ],
    },
  ],
};

// 看板模拟数据
export const mockDashboardStats: DashboardStats = {
  totalEmployees: 486,
  openPositions: 23,
  matchInProgress: 47,
  successfulTransfers: 128,
  avgMatchScore: 71,
  departmentDistribution: [
    { name: "技术部", count: 156 },
    { name: "产品部", count: 42 },
    { name: "市场部", count: 68 },
    { name: "数据部", count: 35 },
    { name: "运营部", count: 89 },
    { name: "设计部", count: 28 },
    { name: "人事部", count: 22 },
    { name: "财务部", count: 46 },
  ],
  recentMatches: [
    { employee: "张小明", from: "前端开发", to: "全栈开发", score: 78 },
    { employee: "李婷婷", from: "市场营销", to: "增长运营", score: 85 },
    { employee: "王建国", from: "Java后端", to: "技术主管", score: 92 },
    { employee: "赵丽丽", from: "UI设计", to: "产品经理", score: 73 },
    { employee: "陈伟", from: "数据分析", to: "数据科学家", score: 81 },
    { employee: "孙芳", from: "测试工程师", to: "DevOps", score: 76 },
    { employee: "周杰", from: "运营专员", to: "产品运营", score: 69 },
    { employee: "吴敏", from: "HR专员", to: "HRBP", score: 88 },
  ],
};
