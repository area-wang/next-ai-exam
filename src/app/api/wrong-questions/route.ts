import { NextRequest, NextResponse } from 'next/server';
import { eq, desc, and } from 'drizzle-orm';
import { getDbFromEnv } from '@/lib/db-helpers';
import { getUserFromRequest } from '@/lib/auth';
import { wrongQuestions } from '@/db/schema';

export async function GET(request: NextRequest) {
  try {
    // 验证用户登录状态
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const db = getDbFromEnv();
    const { searchParams } = new URL(request.url);
    const subject = searchParams.get('subject');
    const isMastered = searchParams.get('isMastered');

    // 构建查询条件
    const conditions = [eq(wrongQuestions.userId, userPayload.userId)];
    
    if (isMastered !== null) {
      conditions.push(eq(wrongQuestions.isMastered, isMastered === 'true'));
    }

    // 获取错题列表
    const questions = await db.query.wrongQuestions.findMany({
      where: and(...conditions),
      orderBy: [desc(wrongQuestions.addedAt)],
    });

    // 解析并过滤题目
    let questionList = questions.map(q => {
      const questionData = JSON.parse(q.questionJson);
      return {
        id: q.id,
        questionId: q.questionId,
        question: questionData,
        userAnswer: q.userAnswer,
        correctAnswer: q.correctAnswer,
        wrongCount: q.wrongCount,
        isMastered: q.isMastered,
        addedAt: q.addedAt,
        lastReviewedAt: q.lastReviewedAt,
      };
    });

    // 按科目过滤
    if (subject) {
      questionList = questionList.filter(q => q.question.subject === subject);
    }

    return NextResponse.json({
      success: true,
      questions: questionList,
    });
  } catch (error) {
    console.error('Get wrong questions error:', error);
    return NextResponse.json(
      { error: '获取错题列表失败' },
      { status: 500 }
    );
  }
}
