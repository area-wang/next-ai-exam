import { getDb } from '@/db';

// 从 Cloudflare 环境获取数据库实例
export function getDbFromEnv(): ReturnType<typeof getDb> {
  try {
    // 在 Cloudflare Workers 运行时，使用动态导入
    // @ts-ignore - getCloudflareContext 在运行时可用
    const { getCloudflareContext } = require('@opennextjs/cloudflare');
    const { env } = getCloudflareContext();
    return getDb(env.DB);
  } catch (error) {
    throw new Error(
      '数据库未配置。\n\n' +
      '在 Next.js 开发环境中，D1 数据库绑定不可用。\n' +
      '请使用以下方式之一：\n\n' +
      '1. 使用 Cloudflare Pages 预览模式：\n' +
      '   npm run preview\n\n' +
      '2. 部署到 Cloudflare Pages：\n' +
      '   npm run deploy\n\n' +
      '详见文档：docs/LOCAL_DEVELOPMENT.md'
    );
  }
}

// 生成唯一 ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
}

// 获取当前时间戳
export function getCurrentTimestamp(): Date {
  return new Date();
}
