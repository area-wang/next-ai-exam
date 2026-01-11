import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDbFromEnv, generateId, getCurrentTimestamp } from '@/lib/db-helpers';
import { hashPassword, generateToken } from '@/lib/auth';
import { users } from '@/db/schema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as { name: string; email: string; password: string };
    const { name, email, password } = body;

    // 验证输入
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: '请填写所有必填字段' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: '密码至少需要6个字符' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: '邮箱格式不正确' },
        { status: 400 }
      );
    }

    const db = getDbFromEnv();

    // 检查邮箱是否已存在
    const existingUser = await db.query.users.findFirst({
      where: eq(users.email, email),
    });
    
    if (existingUser) {
      return NextResponse.json(
        { error: '该邮箱已被注册' },
        { status: 409 }
      );
    }

    // 加密密码
    const passwordHash = await hashPassword(password);

    // 创建用户
    const userId = generateId();
    const now = getCurrentTimestamp();
    
    await db.insert(users).values({
      id: userId,
      email,
      name,
      passwordHash,
      virtualCurrency: 100, // 注册赠送100虚拟币
      createdAt: now,
      updatedAt: now,
    });

    // 生成 JWT token
    const token = generateToken({ userId, email });

    return NextResponse.json({
      success: true,
      message: '注册成功',
      token,
      user: {
        id: userId,
        name,
        email,
        virtualCurrency: 100,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json(
      { error: '注册失败，请稍后重试' },
      { status: 500 }
    );
  }
}
