import { drizzle } from 'drizzle-orm/d1';
import * as schema from './schema';

// 这个函数将在服务器端使用，通过Cloudflare的绑定获取D1数据库实例
export function getDb(d1: D1Database) {
  return drizzle(d1, { schema });
}

export type DbType = ReturnType<typeof getDb>;

export * from './schema';
