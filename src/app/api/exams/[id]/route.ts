import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDbFromEnv } from '@/lib/db-helpers';
import { getUserFromRequest } from '@/lib/auth';
import { examPapers } from '@/db/schema';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // 验证用户登录状态
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const db = getDbFromEnv();

    // 获取试卷详情
    const exam = await db.query.examPapers.findFirst({
      where: eq(examPapers.id, id),
    });

    if (!exam) {
      return NextResponse.json({ error: '试卷不存在' }, { status: 404 });
    }

    // 验证试卷所有权
    if (exam.userId !== userPayload.userId) {
      return NextResponse.json({ error: '无权访问' }, { status: 403 });
    }

    // 解析试卷数据
    const questions = JSON.parse(exam.questionsJson);

    return NextResponse.json({
      success: true,
      exam: {
        id: exam.id,
        title: exam.title,
        subject: exam.subject,
        gradeLevel: exam.gradeLevel,
        examType: exam.examType,
        totalScore: exam.totalScore,
        timeLimit: exam.timeLimit,
        questions,
        createdAt: exam.createdAt,
      },
    });
  } catch (error) {
    console.error('Get exam error:', error);
    return NextResponse.json(
      { error: '获取试卷详情失败' },
      { status: 500 }
    );
  }
}
