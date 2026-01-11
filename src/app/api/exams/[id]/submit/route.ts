import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDbFromEnv, generateId, getCurrentTimestamp } from '@/lib/db-helpers';
import { getUserFromRequest } from '@/lib/auth';
import { examPapers, examSubmissions, wrongQuestions } from '@/db/schema';
import { gradeExam } from '@/lib/ai-service';
import type { Answer, Question } from '@/types';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json() as { answers: Answer[]; timeSpent: number };
    const { answers, timeSpent } = body;

    if (!answers || !Array.isArray(answers)) {
      return NextResponse.json(
        { error: '答案格式不正确' },
        { status: 400 }
      );
    }

    // 验证用户登录状态
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const db = getDbFromEnv();

    // 获取试卷信息
    const exam = await db.query.examPapers.findFirst({
      where: eq(examPapers.id, id),
    });

    if (!exam) {
      return NextResponse.json({ error: '试卷不存在' }, { status: 404 });
    }

    // 解析试卷题目
    const questions: Question[] = JSON.parse(exam.questionsJson);

    // 调用AI服务进行自动阅卷
    const gradedAnswers = await gradeExam(questions, answers);

    // 计算总分和正确数
    const totalScore = gradedAnswers.reduce((sum, a) => sum + (a.score || 0), 0);
    const correctCount = gradedAnswers.filter(a => a.isCorrect).length;

    // 保存答题记录
    const submissionId = generateId();
    const now = getCurrentTimestamp();

    await db.insert(examSubmissions).values({
      id: submissionId,
      userId: userPayload.userId,
      examPaperId: id,
      answersJson: JSON.stringify(gradedAnswers),
      totalScore,
      correctCount,
      timeSpent: timeSpent || 0,
      submittedAt: now,
    });

    // 将错题添加到错题本
    const wrongAnswers = gradedAnswers.filter(a => !a.isCorrect);
    for (const answer of wrongAnswers) {
      const question = questions.find(q => q.id === answer.questionId);
      if (question) {
        // 检查是否已存在该错题
        const existing = await db.query.wrongQuestions.findFirst({
          where: eq(wrongQuestions.questionId, question.id),
        });

        if (existing) {
          // 更新错题次数
          await db.update(wrongQuestions)
            .set({
              wrongCount: existing.wrongCount + 1,
              lastReviewedAt: now,
            })
            .where(eq(wrongQuestions.id, existing.id));
        } else {
          // 添加新错题
          await db.insert(wrongQuestions).values({
            id: generateId(),
            userId: userPayload.userId,
            questionId: question.id,
            questionJson: JSON.stringify(question),
            userAnswer: answer.userAnswer,
            correctAnswer: question.answer,
            wrongCount: 1,
            isMastered: false,
            addedAt: now,
            lastReviewedAt: now,
          });
        }
      }
    }

    return NextResponse.json({
      success: true,
      submissionId,
      result: {
        id: submissionId,
        userId: userPayload.userId,
        examPaperId: id,
        answers: gradedAnswers,
        totalScore,
        correctCount,
        timeSpent: timeSpent || 0,
        submittedAt: now,
      },
    });
  } catch (error) {
    console.error('Submit exam error:', error);
    return NextResponse.json(
      { error: '提交失败，请稍后重试' },
      { status: 500 }
    );
  }
}
