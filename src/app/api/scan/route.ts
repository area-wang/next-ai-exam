import { NextRequest, NextResponse } from 'next/server';
import { getUserFromRequest } from '@/lib/auth';
import { ocrScan } from '@/lib/ai-service';

export async function POST(request: NextRequest) {
  try {
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const body = await request.json() as { image: string };
    const { image } = body;

    if (!image) {
      return NextResponse.json(
        { error: '请提供图片数据' },
        { status: 400 }
      );
    }

    // 调用 AI OCR 服务
    const result = await ocrScan(image);

    return NextResponse.json({
      success: true,
      questions: result.questions,
      answers: result.answers,
    });
  } catch (error) {
    console.error('OCR scan error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '识别失败，请稍后重试' },
      { status: 500 }
    );
  }
}
