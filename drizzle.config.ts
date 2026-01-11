import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'sqlite',
  // Drizzle Kit 不需要连接到远程数据库
  // 只用于生成迁移 SQL 文件
});
