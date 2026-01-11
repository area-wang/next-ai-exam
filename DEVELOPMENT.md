# 开发指南

## 重要说明

由于 Next.js 开发服务器（`npm run dev`）的限制，**无法直接访问 Cloudflare D1 数据库**。

## 推荐开发流程

### 方式 1: 使用 Cloudflare Pages 预览（推荐）

```bash
# 1. 构建并预览
npm run preview

# 2. 访问
# http://localhost:8788
```

这会在本地运行完整的 Cloudflare Workers 环境，包括 D1 数据库绑定。

### 方式 2: 直接部署测试

```bash
# 部署到 Cloudflare Pages
npm run deploy
```

部署后访问生产 URL 进行测试。

## 为什么 `npm run dev` 不能用？

Next.js 开发服务器运行在 Node.js 环境中，而 Cloudflare D1 数据库绑定只在以下环境可用：

1. **Cloudflare Workers 运行时**（生产环境）
2. **Wrangler 预览模式**（`npm run preview`）

## 数据库操作

### 查看本地数据库

```bash
# 查询数据
npx wrangler d1 execute ai-exam-db --local --command="SELECT * FROM users"

# 使用 Drizzle Studio
npx drizzle-kit studio
```

### 查看生产数据库

```bash
npx wrangler d1 execute ai-exam-db --remote --command="SELECT * FROM users LIMIT 10"
```

## 常见问题

### Q: 注册时报错"数据库未配置"

A: 使用 `npm run preview` 而不是 `npm run dev`

### Q: 如何快速测试功能？

A: 
1. 修改代码
2. 运行 `npm run preview`
3. 访问 http://localhost:8788 测试

### Q: 预览模式会影响生产数据吗？

A: 不会。预览模式使用本地 D1 数据库（`--local`），与生产数据库完全隔离。

## 开发工作流

```bash
# 1. 修改代码
# 编辑 src/ 目录下的文件

# 2. 预览测试
npm run preview

# 3. 满意后部署
npm run deploy
```

## 数据库迁移

### 修改 Schema 后

```bash
# 1. 生成迁移文件
npx drizzle-kit generate

# 2. 执行本地迁移
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/XXXX_new_migration.sql

# 3. 执行生产迁移
npx wrangler d1 execute ai-exam-db --remote --file=./drizzle/XXXX_new_migration.sql
```

## 性能提示

- `npm run preview` 每次都会重新构建，比较慢（~30秒）
- 建议一次性完成多个修改后再预览
- 小的 UI 调整可以先用 `npm run dev` 查看样式，功能测试用 `npm run preview`
