# 数据库配置指南

本项目使用 Cloudflare D1 数据库（基于 SQLite）和 Drizzle ORM。

## 数据库架构

### 表结构

#### 1. users - 用户表
存储用户基本信息和虚拟货币余额。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT | 主键 |
| email | TEXT | 邮箱（唯一） |
| name | TEXT | 用户名 |
| password_hash | TEXT | 密码哈希 |
| virtual_currency | REAL | 虚拟货币余额 |
| created_at | INTEGER | 创建时间 |
| updated_at | INTEGER | 更新时间 |

#### 2. exam_papers - 试卷表
存储生成的试卷信息。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT | 主键 |
| user_id | TEXT | 用户ID（外键） |
| title | TEXT | 试卷标题 |
| subject | TEXT | 科目 |
| grade_level | INTEGER | 年级 |
| exam_type | TEXT | 试卷类型 |
| questions_json | TEXT | 题目JSON |
| total_score | INTEGER | 总分 |
| time_limit | INTEGER | 时间限制（分钟） |
| created_at | INTEGER | 创建时间 |

#### 3. exam_submissions - 答题记录表
存储用户的答题记录和成绩。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT | 主键 |
| user_id | TEXT | 用户ID（外键） |
| exam_paper_id | TEXT | 试卷ID（外键） |
| answers_json | TEXT | 答案JSON |
| total_score | REAL | 总分 |
| correct_count | INTEGER | 正确题数 |
| time_spent | INTEGER | 用时（秒） |
| submitted_at | INTEGER | 提交时间 |

#### 4. wrong_questions - 错题本表
存储用户的错题记录。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT | 主键 |
| user_id | TEXT | 用户ID（外键） |
| question_id | TEXT | 题目ID（用于去重） |
| question_json | TEXT | 题目JSON |
| user_answer | TEXT | 用户答案 |
| correct_answer | TEXT | 正确答案 |
| wrong_count | INTEGER | 错误次数 |
| is_mastered | INTEGER | 是否已掌握 |
| added_at | INTEGER | 添加时间 |
| last_reviewed_at | INTEGER | 最后复习时间 |

#### 5. favorites - 收藏题目表
存储用户收藏的题目。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT | 主键 |
| user_id | TEXT | 用户ID（外键） |
| question_id | TEXT | 题目ID |
| question_json | TEXT | 题目JSON |
| tags | TEXT | 标签JSON |
| notes | TEXT | 笔记 |
| created_at | INTEGER | 创建时间 |

#### 6. transactions - 交易记录表
存储虚拟货币交易记录。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT | 主键 |
| user_id | TEXT | 用户ID（外键） |
| amount | REAL | 金额（正数为充值，负数为消费） |
| type | TEXT | 交易类型 |
| description | TEXT | 交易描述 |
| balance_after | REAL | 交易后余额 |
| created_at | INTEGER | 创建时间 |

#### 7. knowledge_points - 知识点表
存储知识点和掌握度。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT | 主键 |
| name | TEXT | 知识点名称 |
| subject | TEXT | 科目 |
| grade_level | INTEGER | 年级 |
| parent_id | TEXT | 父知识点ID |
| mastery_level | INTEGER | 掌握度（0-100） |
| user_id | TEXT | 用户ID（外键） |

#### 8. chat_history - AI对话历史表
存储AI辅导对话记录。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT | 主键 |
| user_id | TEXT | 用户ID（外键） |
| question_id | TEXT | 题目ID |
| messages_json | TEXT | 消息JSON |
| created_at | INTEGER | 创建时间 |
| updated_at | INTEGER | 更新时间 |

## 配置步骤

### 1. 安装 Wrangler CLI

```bash
npm install -g wrangler
# 或使用项目本地的
npx wrangler --version
```

### 2. 登录 Cloudflare

```bash
npx wrangler login
```

这会打开浏览器进行 OAuth 认证。

### 3. 创建 D1 数据库

```bash
npx wrangler d1 create ai-exam-db
```

输出示例：
```
✅ Successfully created DB 'ai-exam-db'

[[d1_databases]]
binding = "DB"
database_name = "ai-exam-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

### 4. 更新 wrangler.jsonc

将上面输出的 `database_id` 复制到 `wrangler.jsonc`:

```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "ai-exam-db",
      "database_id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
    }
  ]
}
```

### 5. 执行数据库迁移

#### 本地开发环境

```bash
# 执行第一个迁移
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/0000_slippery_marrow.sql

# 执行第二个迁移
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/0001_next_madrox.sql
```

#### 生产环境

```bash
# 执行第一个迁移
npx wrangler d1 execute ai-exam-db --remote --file=./drizzle/0000_slippery_marrow.sql

# 执行第二个迁移
npx wrangler d1 execute ai-exam-db --remote --file=./drizzle/0001_next_madrox.sql
```

### 6. 配置环境变量

创建 `.dev.vars` 文件（本地开发）：

```bash
cp .dev.vars.example .dev.vars
```

编辑 `.dev.vars`:

```
JWT_SECRET=your-strong-secret-key-here
```

对于生产环境，在 Cloudflare Dashboard 中设置环境变量：

1. 进入 Workers & Pages
2. 选择你的项目
3. 进入 Settings > Variables
4. 添加 `JWT_SECRET` 变量

## 数据库操作

### 查询数据

```bash
# 本地
npx wrangler d1 execute ai-exam-db --local --command="SELECT * FROM users LIMIT 10"

# 生产
npx wrangler d1 execute ai-exam-db --remote --command="SELECT * FROM users LIMIT 10"
```

### 查看所有表

```bash
npx wrangler d1 execute ai-exam-db --local --command="SELECT name FROM sqlite_master WHERE type='table'"
```

### 查看表结构

```bash
npx wrangler d1 execute ai-exam-db --local --command="PRAGMA table_info(users)"
```

### 删除数据库（谨慎使用）

```bash
npx wrangler d1 delete ai-exam-db
```

## Schema 修改流程

当需要修改数据库结构时：

### 1. 修改 Schema 文件

编辑 `src/db/schema.ts`，添加或修改表结构。

### 2. 生成迁移文件

```bash
npx drizzle-kit generate
```

这会在 `drizzle/` 目录下生成新的迁移 SQL 文件。

### 3. 执行迁移

```bash
# 本地
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/XXXX_migration_name.sql

# 生产
npx wrangler d1 execute ai-exam-db --remote --file=./drizzle/XXXX_migration_name.sql
```

## Drizzle Studio

Drizzle Kit 提供了可视化数据库管理工具：

```bash
npx drizzle-kit studio
```

这会启动一个 Web 界面，可以查看和编辑数据库内容。

## 常见问题

### Q: 如何重置数据库？

A: 删除并重新创建数据库，然后重新执行迁移：

```bash
npx wrangler d1 delete ai-exam-db
npx wrangler d1 create ai-exam-db
# 更新 wrangler.jsonc 中的 database_id
# 重新执行所有迁移
```

### Q: 本地开发时数据在哪里？

A: 本地 D1 数据库存储在 `.wrangler/state/v3/d1/` 目录下。

### Q: 如何备份生产数据库？

A: 使用 `wrangler d1 export` 命令：

```bash
npx wrangler d1 export ai-exam-db --remote --output=backup.sql
```

### Q: 如何导入数据？

A: 使用 `wrangler d1 execute` 命令：

```bash
npx wrangler d1 execute ai-exam-db --remote --file=backup.sql
```

## API 使用示例

### 在 API 路由中使用数据库

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDbFromEnv } from '@/lib/db-helpers';
import { users } from '@/db/schema';

export async function GET(request: NextRequest) {
  const db = getDbFromEnv();
  
  const allUsers = await db.query.users.findMany({
    orderBy: [desc(users.createdAt)],
  });
  
  return NextResponse.json({ users: allUsers });
}
```

### 插入数据

```typescript
import { generateId, getCurrentTimestamp } from '@/lib/db-helpers';

await db.insert(users).values({
  id: generateId(),
  email: 'user@example.com',
  name: 'Test User',
  passwordHash: 'hashed_password',
  virtualCurrency: 100,
  createdAt: getCurrentTimestamp(),
  updatedAt: getCurrentTimestamp(),
});
```

### 更新数据

```typescript
await db.update(users)
  .set({ 
    virtualCurrency: 200,
    updatedAt: getCurrentTimestamp(),
  })
  .where(eq(users.id, userId));
```

### 删除数据

```typescript
await db.delete(users)
  .where(eq(users.id, userId));
```

## 性能优化建议

1. **使用索引**: 为常用查询字段添加索引
2. **批量操作**: 使用事务处理批量插入/更新
3. **查询优化**: 只查询需要的字段，避免 `SELECT *`
4. **连接池**: Cloudflare Workers 自动管理连接
5. **缓存**: 对不常变化的数据使用缓存

## 安全建议

1. **永远不要在客户端暴露数据库凭证**
2. **使用参数化查询防止 SQL 注入**（Drizzle ORM 自动处理）
3. **验证所有用户输入**
4. **使用 JWT 保护 API 路由**
5. **定期备份生产数据库**
6. **使用强密码作为 JWT_SECRET**

## 参考资料

- [Cloudflare D1 文档](https://developers.cloudflare.com/d1/)
- [Drizzle ORM 文档](https://orm.drizzle.team/)
- [Wrangler CLI 文档](https://developers.cloudflare.com/workers/wrangler/)
