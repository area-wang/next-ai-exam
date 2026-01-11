import { NextRequest, NextResponse } from 'next/server';
import { eq, and } from 'drizzle-orm';
import { getDbFromEnv, getCurrentTimestamp } from '@/lib/db-helpers';
import { getUserFromRequest } from '@/lib/auth';
import { wrongQuestions } from '@/db/schema';

// 标记为已掌握
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const db = getDbFromEnv();
    const body = await request.json() as { isMastered: boolean };
    const { isMastered } = body;

    await db.update(wrongQuestions)
      .set({ 
        isMastered,
        lastReviewedAt: getCurrentTimestamp(),
      })
      .where(
        and(
          eq(wrongQuestions.id, id),
          eq(wrongQuestions.userId, userPayload.userId)
        )
      );

    return NextResponse.json({
      success: true,
      message: '更新成功',
    });
  } catch (error) {
    console.error('Update wrong question error:', error);
    return NextResponse.json(
      { error: '更新失败' },
      { status: 500 }
    );
  }
}

// 删除错题
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const db = getDbFromEnv();

    await db.delete(wrongQuestions)
      .where(
        and(
          eq(wrongQuestions.id, id),
          eq(wrongQuestions.userId, userPayload.userId)
        )
      );

    return NextResponse.json({
      success: true,
      message: '删除成功',
    });
  } catch (error) {
    console.error('Delete wrong question error:', error);
    return NextResponse.json(
      { error: '删除失败' },
      { status: 500 }
    );
  }
}
