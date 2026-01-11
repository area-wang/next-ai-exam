import { NextRequest, NextResponse } from 'next/server';
import { eq, and } from 'drizzle-orm';
import { getDbFromEnv } from '@/lib/db-helpers';
import { getUserFromRequest } from '@/lib/auth';
import { wrongQuestions } from '@/db/schema';
import { generateSimilarQuestions } from '@/lib/ai-service';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const body = await request.json() as { count?: number };
    const count = body.count || 3; // 默认生成3道相似题

    const db = getDbFromEnv();

    // 获取错题信息
    const wrongQuestion = await db.query.wrongQuestions.findFirst({
      where: and(
        eq(wrongQuestions.id, id),
        eq(wrongQuestions.userId, userPayload.userId)
      ),
    });

    if (!wrongQuestion) {
      return NextResponse.json({ error: '错题不存在' }, { status: 404 });
    }

    // 解析题目信息
    const question = JSON.parse(wrongQuestion.questionJson);

    // 调用 AI 服务生成相似题目
    const similarQuestions = await generateSimilarQuestions(question, count);

    return NextResponse.json({
      success: true,
      questions: similarQuestions,
    });
  } catch (error) {
    console.error('Generate similar questions error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '生成失败，请稍后重试' },
      { status: 500 }
    );
  }
}
