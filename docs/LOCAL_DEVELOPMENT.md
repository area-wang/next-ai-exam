# 本地开发指南

## 问题说明

Next.js 开发服务器（`npm run dev`）无法直接访问 Cloudflare D1 数据库绑定。数据库绑定只在以下环境中可用：

1. **Cloudflare Workers 生产环境**（部署后）
2. **Wrangler 开发模式**（使用 `wrangler dev`）

## 解决方案

### 方案 1: 使用 Wrangler Pages Dev（推荐）

使用 Wrangler 的开发服务器，它会模拟 Cloudflare 环境：

```bash
# 1. 先构建 Next.js
npm run build

# 2. 使用 wrangler pages dev 运行
npx wrangler pages dev .next --compatibility-flag=nodejs_compat --d1=DB=ai-exam-db
```

### 方案 2: 使用 OpenNext Cloudflare Preview

```bash
npm run preview
```

这会构建并在本地运行 Cloudflare Workers 环境。

### 方案 3: 模拟数据库（快速开发）

在开发时使用内存数据库或 mock 数据，部署时使用真实 D1 数据库。

修改 `src/lib/db-helpers.ts`:

```typescript
import { getDb } from '@/db';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';

export function getDbFromEnv(): ReturnType<typeof getDb> {
  // 开发环境：使用本地 SQLite
  if (process.env.NODE_ENV === 'development') {
    const sqlite = new Database('.wrangler/state/v3/d1/miniflare-D1DatabaseObject/db.sqlite');
    return drizzle(sqlite, { schema: require('@/db/schema') });
  }

  // 生产环境：使用 Cloudflare D1
  try {
    const { getCloudflareContext } = require('@opennextjs/cloudflare');
    const { env } = getCloudflareContext();
    if (env.DB) {
      return getDb(env.DB);
    }
  } catch (error) {
    // Fallback
  }

  const env = process.env as any;
  if (env.DB) {
    return getDb(env.DB);
  }

  throw new Error('数据库未配置');
}
```

然后安装 better-sqlite3:

```bash
npm install better-sqlite3
npm install -D @types/better-sqlite3
```

## 推荐工作流程

### 开发阶段

使用方案 3（本地 SQLite）进行快速开发：

```bash
# 1. 启动开发服务器
npm run dev

# 2. 访问 http://localhost:3000
```

### 测试阶段

使用方案 1 或 2 测试 Cloudflare 环境：

```bash
# 构建并预览
npm run preview
```

### 部署阶段

部署到 Cloudflare Pages：

```bash
npm run deploy
```

## 数据库迁移

### 本地数据库

```bash
# 执行本地迁移
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/0000_slippery_marrow.sql
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/0001_next_madrox.sql
```

### 生产数据库

```bash
# 执行生产迁移
npx wrangler d1 execute ai-exam-db --remote --file=./drizzle/0000_slippery_marrow.sql
npx wrangler d1 execute ai-exam-db --remote --file=./drizzle/0001_next_madrox.sql
```

## 常见问题

### Q: 为什么 `npm run dev` 无法连接数据库？

A: Next.js 开发服务器不是 Cloudflare Workers 环境，无法访问 D1 绑定。需要使用 `wrangler pages dev` 或本地 SQLite。

### Q: 如何查看本地数据库内容？

A: 使用 Drizzle Studio:

```bash
npx drizzle-kit studio
```

或直接查询：

```bash
npx wrangler d1 execute ai-exam-db --local --command="SELECT * FROM users"
```

### Q: 开发时数据存在哪里？

A: 本地 D1 数据库存储在：

```
.wrangler/state/v3/d1/miniflare-D1DatabaseObject/db.sqlite
```

## 最佳实践

1. **开发**: 使用 `npm run dev` + 本地 SQLite（方案 3）
2. **测试**: 使用 `npm run preview` 测试 Cloudflare 环境
3. **部署**: 使用 `npm run deploy` 部署到生产环境
4. **数据库**: 开发和生产使用不同的数据库实例
