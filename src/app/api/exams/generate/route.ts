import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDbFromEnv, generateId, getCurrentTimestamp } from '@/lib/db-helpers';
import { getUserFromRequest } from '@/lib/auth';
import { users, examPapers, transactions } from '@/db/schema';
import { generateExam } from '@/lib/ai-service';
import type { ExamConfig } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: ExamConfig = await request.json();

    // 验证请求数据
    if (!body.subject || !body.gradeLevel || !body.examType) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      );
    }

    if (!body.questionTypes || body.questionTypes.length === 0) {
      return NextResponse.json(
        { error: '请至少配置一种题型' },
        { status: 400 }
      );
    }

    const totalScore = body.questionTypes.reduce((sum, qt) => sum + qt.score, 0);
    if (totalScore !== 100) {
      return NextResponse.json(
        { error: `总分必须为100分，当前为${totalScore}分` },
        { status: 400 }
      );
    }

    // 验证用户登录状态
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const db = getDbFromEnv();

    // 检查虚拟货币余额
    const user = await db.query.users.findFirst({
      where: eq(users.id, userPayload.userId),
    });

    if (!user) {
      return NextResponse.json({ error: '用户不存在' }, { status: 404 });
    }

    const cost = 10; // 生成试卷消耗10虚拟币
    if (user.virtualCurrency < cost) {
      return NextResponse.json({ error: '虚拟货币不足' }, { status: 400 });
    }

    // 调用AI服务生成试卷
    const questions = await generateExam(body);

    // 创建试卷数据
    const examId = generateId();
    const now = getCurrentTimestamp();
    const title = `${body.subject} ${body.examType}`;

    // 保存到数据库
    await db.insert(examPapers).values({
      id: examId,
      userId: user.id,
      title,
      subject: body.subject,
      gradeLevel: body.gradeLevel,
      examType: body.examType,
      questionsJson: JSON.stringify(questions),
      totalScore,
      timeLimit: body.timeLimit,
      createdAt: now,
    });

    // 扣除虚拟货币
    const newBalance = user.virtualCurrency - cost;
    await db.update(users)
      .set({ 
        virtualCurrency: newBalance,
        updatedAt: now,
      })
      .where(eq(users.id, user.id));

    // 记录交易
    await db.insert(transactions).values({
      id: generateId(),
      userId: user.id,
      amount: -cost,
      type: 'generate_exam',
      description: `生成试卷：${title}`,
      balanceAfter: newBalance,
      createdAt: now,
    });

    return NextResponse.json({
      success: true,
      examId,
      exam: {
        id: examId,
        userId: user.id,
        title,
        subject: body.subject,
        gradeLevel: body.gradeLevel,
        examType: body.examType,
        totalScore,
        timeLimit: body.timeLimit,
        questions,
        createdAt: now,
      },
      newBalance,
    });
  } catch (error) {
    console.error('Generate exam error:', error);
    return NextResponse.json(
      { error: '生成试卷失败，请稍后重试' },
      { status: 500 }
    );
  }
}
