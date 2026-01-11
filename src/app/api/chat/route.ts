import { NextRequest, NextResponse } from 'next/server';
import { getUserFromRequest } from '@/lib/auth';
import { chatTutor } from '@/lib/ai-service';
import type { ChatMessage } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const body = await request.json() as {
      questionId: string;
      messages: ChatMessage[];
    };

    const { questionId, messages } = body;

    if (!questionId || !messages || messages.length === 0) {
      return NextResponse.json(
        { error: '请提供问题ID和对话历史' },
        { status: 400 }
      );
    }

    // 调用 AI 对话服务
    const reply = await chatTutor(questionId, messages);

    return NextResponse.json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error('Chat tutor error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '对话失败，请稍后重试' },
      { status: 500 }
    );
  }
}
