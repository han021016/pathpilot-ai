import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { mockJobs, mockMatchResults, type AIMatchResult } from "@/lib/mockData";

// 将模拟 MatchResult 转换为 AI 返回格式作为 fallback
function mockToAIFormat(employeeId: string) {
  const results = mockMatchResults[employeeId];
  if (!results) return null;
  return results.map((r) => ({
    job_title: r.job.title,
    match_score: r.matchScore,
    match_reason: r.matchReasons.join("；"),
    strengths: r.matchReasons,
    gaps: r.skillGaps,
    action_plan_30_days: r.actionPlan.map((a) => ({
      week: a.week,
      title: a.title,
      tasks: a.tasks,
    })),
    questions_for_hr: [
      "该岗位的团队规模和结构是怎样的？",
      "转岗后的试用期和考核标准是什么？",
      "是否有 mentor 带领适应新岗位？",
    ],
  }));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, currentRole, department, skills, yearsOfExperience, interests, education, pastProjects } = body;

    // 基本验证
    if (!name || !currentRole || !skills?.length) {
      return NextResponse.json(
        { success: false, error: "请填写完整的员工画像信息" },
        { status: 400 }
      );
    }

    // 检查 API Key 是否配置
    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      console.warn("⚠️ DEEPSEEK_API_KEY 未配置，使用模拟数据");
      return NextResponse.json({
        success: true,
        data: mockToAIFormat("emp-001") || [],
        fallback: true,
      });
    }

    // 构建可用岗位描述
    const jobsDescription = mockJobs
      .map(
        (j, i) =>
          `岗位${i + 1}: ${j.title}（${j.department}，${j.level}）\n` +
          `  描述: ${j.description}\n` +
          `  必需技能: ${j.requiredSkills.join("、")}\n` +
          `  优先技能: ${j.preferredSkills.join("、")}`
      )
      .join("\n\n");

    // 构建员工画像
    const employeeProfile = `
姓名: ${name}
当前岗位: ${currentRole}
部门: ${department}
技能: ${skills.join("、")}
工作年限: ${yearsOfExperience}年
兴趣方向: ${interests?.join("、") || "未填写"}
学历: ${education || "未填写"}
过往项目: ${pastProjects?.join("、") || "未填写"}`;

    const prompt = `你是一个专业的企业内部人才匹配专家。请根据以下员工画像和可用岗位列表，为该员工推荐 3 个最合适的内部转岗岗位。

${"=".repeat(50)}
【员工画像】
${employeeProfile}

${"=".repeat(50)}
【可用岗位列表】
${jobsDescription}

${"=".repeat(50)}
【输出要求】
请严格返回以下 JSON 格式（不要包含任何其他文字，只返回 JSON）：
{
  "recommendations": [
    {
      "job_title": "岗位名称（必须从可用岗位列表中选择）",
      "match_score": 85,
      "match_reason": "整体匹配理由，100字以内",
      "strengths": ["优势1", "优势2", "优势3"],
      "gaps": ["能力差距1", "能力差距2", "能力差距3"],
      "action_plan_30_days": [
        { "week": 1, "title": "第1周主题", "tasks": ["任务1", "任务2", "任务3"] },
        { "week": 2, "title": "第2周主题", "tasks": ["任务1", "任务2", "任务3"] },
        { "week": 3, "title": "第3周主题", "tasks": ["任务1", "任务2", "任务3"] },
        { "week": 4, "title": "第4周主题", "tasks": ["任务1", "任务2", "任务3"] }
      ],
      "questions_for_hr": ["建议向HR咨询的问题1", "建议向HR咨询的问题2", "建议向HR咨询的问题3"]
    }
  ]
}

注意：
1. match_score 是 0-100 的整数
2. 每个 strengths/gaps 数组包含 3-5 项
3. action_plan_30_days 必须恰好 4 周，每周 3 个具体任务
4. questions_for_hr 包含 3 个实用的转岗咨询问题
5. 必须返回 3 个推荐，按 match_score 从高到低排序
6. 只返回 JSON，不要包含 markdown 代码块标记`;

    // 调用 DeepSeek API
    const client = new OpenAI({
      apiKey: apiKey,
      baseURL: "https://api.deepseek.com",
    });

    const completion = await client.chat.completions.create({
      model: "deepseek-v4-pro",
      messages: [
        {
          role: "system",
          content: "你是一个专业的企业内部人才匹配专家。你只返回严格的 JSON 格式数据，不包含任何其他内容。",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 4096,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("DeepSeek 返回内容为空");
    }

    // 解析 AI 返回的 JSON
    let parsed: { recommendations: AIMatchResult[] };
    try {
      // 尝试去除可能的 markdown 代码块标记
      const cleanedContent = content
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/, "")
        .trim();
      parsed = JSON.parse(cleanedContent);
    } catch {
      console.error("DeepSeek 返回内容解析失败:", content.substring(0, 200));
      throw new Error("AI 返回格式异常，无法解析");
    }

    if (!parsed.recommendations || !Array.isArray(parsed.recommendations) || parsed.recommendations.length === 0) {
      throw new Error("AI 返回的推荐列表为空");
    }

    return NextResponse.json({
      success: true,
      data: parsed.recommendations,
      fallback: false,
    });
  } catch (error) {
    console.error("❌ /api/match 错误:", error);

    // 降级到模拟数据
    const fallbackData = mockToAIFormat("emp-001");
    return NextResponse.json({
      success: true,
      data: fallbackData || [],
      fallback: true,
      error: error instanceof Error ? error.message : "未知错误",
    });
  }
}
