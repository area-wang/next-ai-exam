import { NextRequest, NextResponse } from 'next/server';
import { eq, desc } from 'drizzle-orm';
import { getDbFromEnv } from '@/lib/db-helpers';
import { getUserFromRequest } from '@/lib/auth';
import { examPapers } from '@/db/schema';

export async function GET(request: NextRequest) {
  try {
    // 验证用户登录状态
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const db = getDbFromEnv();

    // 获取用户的所有试卷
    const exams = await db.query.examPapers.findMany({
      where: eq(examPapers.userId, userPayload.userId),
      orderBy: [desc(examPapers.createdAt)],
    });

    // 解析试卷数据
    const examList = exams.map(exam => ({
      id: exam.id,
      title: exam.title,
      subject: exam.subject,
      gradeLevel: exam.gradeLevel,
      examType: exam.examType,
      totalScore: exam.totalScore,
      timeLimit: exam.timeLimit,
      questionCount: JSON.parse(exam.questionsJson).length,
      createdAt: exam.createdAt,
    }));

    return NextResponse.json({
      success: true,
      exams: examList,
    });
  } catch (error) {
    console.error('Get exams error:', error);
    return NextResponse.json(
      { error: '获取试卷列表失败' },
      { status: 500 }
    );
  }
}
