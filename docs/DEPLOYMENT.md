# 部署指南

本指南介绍如何将智能试题生成平台部署到 Cloudflare Pages。

## 部署前准备

### 1. 确保本地开发正常

```bash
# 测试本地开发环境
npm run dev
```

访问 http://localhost:3000 确保一切正常。

### 2. 构建测试

```bash
# 测试生产构建
npm run build
```

确保构建成功，没有错误。

## 部署到 Cloudflare Pages

### 方法一：使用 Wrangler CLI（推荐）

#### 1. 登录 Cloudflare

```bash
npx wrangler login
```

#### 2. 创建生产数据库

```bash
npx wrangler d1 create ai-exam-db-production
```

记录返回的 `database_id`。

#### 3. 更新 wrangler.jsonc

为生产环境添加数据库配置：

```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "ai-exam-db",
      "database_id": "your-production-database-id"  // 替换为生产数据库 ID
    }
  ]
}
```

或者创建 `wrangler.production.jsonc`:

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "next-ai-exam-production",
  "main": ".open-next/worker.js",
  "compatibility_date": "2025-10-08",
  "compatibility_flags": ["nodejs_compat", "global_fetch_strictly_public"],
  "assets": {
    "binding": "ASSETS",
    "directory": ".open-next/assets"
  },
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "ai-exam-db-production",
      "database_id": "your-production-database-id"
    }
  ],
  "observability": {
    "enabled": true
  },
  "upload_source_maps": true
}
```

#### 4. 执行生产数据库迁移

```bash
npx wrangler d1 execute ai-exam-db-production --remote --file=./drizzle/0000_slippery_marrow.sql
npx wrangler d1 execute ai-exam-db-production --remote --file=./drizzle/0001_next_madrox.sql
```

#### 5. 设置环境变量

在 Cloudflare Dashboard 中设置环境变量：

1. 访问 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 **Workers & Pages**
3. 选择你的项目（如果还没有，先部署一次）
4. 进入 **Settings** > **Variables**
5. 添加以下变量：

| 变量名 | 值 | 说明 |
|--------|-----|------|
| `JWT_SECRET` | `your-strong-secret-key` | JWT 密钥（必须） |

点击 **Save** 保存。

#### 6. 部署

```bash
npm run deploy
```

或使用自定义配置：

```bash
npx opennextjs-cloudflare build
npx wrangler deploy --config wrangler.production.jsonc
```

#### 7. 验证部署

部署成功后，你会看到类似输出：

```
✨ Deployment complete!
🌍 https://next-ai-exam.pages.dev
```

访问该 URL 验证部署是否成功。

### 方法二：通过 GitHub 自动部署

#### 1. 推送代码到 GitHub

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

#### 2. 连接 Cloudflare Pages

1. 访问 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 **Workers & Pages**
3. 点击 **Create application**
4. 选择 **Pages** > **Connect to Git**
5. 选择你的 GitHub 仓库
6. 配置构建设置：

| 设置 | 值 |
|------|-----|
| Framework preset | Next.js |
| Build command | `npm run build` |
| Build output directory | `.next` |

7. 点击 **Save and Deploy**

#### 3. 配置数据库和环境变量

按照"方法一"的步骤 2-5 配置数据库和环境变量。

#### 4. 重新部署

在 Cloudflare Dashboard 中点击 **Retry deployment**。

## 自定义域名

### 1. 添加自定义域名

1. 在 Cloudflare Dashboard 中进入你的项目
2. 进入 **Custom domains**
3. 点击 **Set up a custom domain**
4. 输入你的域名（如 `exam.yourdomain.com`）
5. 按照提示配置 DNS 记录

### 2. 配置 SSL/TLS

Cloudflare 自动为自定义域名提供免费 SSL 证书。

1. 进入 **SSL/TLS** 设置
2. 选择 **Full (strict)** 模式
3. 等待证书激活（通常几分钟）

## 环境变量管理

### 开发环境

使用 `.dev.vars` 文件（不要提交到 Git）：

```
JWT_SECRET=dev-secret-key
```

### 生产环境

在 Cloudflare Dashboard 中设置：

1. **Workers & Pages** > 你的项目
2. **Settings** > **Variables**
3. 添加变量并保存

### 预览环境

为预览部署设置不同的变量：

1. 在 **Variables** 页面
2. 选择 **Preview** 标签
3. 添加预览环境专用的变量

## 数据库管理

### 查看生产数据库

```bash
npx wrangler d1 execute ai-exam-db-production --remote --command="SELECT COUNT(*) FROM users"
```

### 备份生产数据库

```bash
npx wrangler d1 export ai-exam-db-production --remote --output=backup-$(date +%Y%m%d).sql
```

### 恢复数据库

```bash
npx wrangler d1 execute ai-exam-db-production --remote --file=backup-20250111.sql
```

## 监控和日志

### 查看实时日志

```bash
npx wrangler tail
```

### 查看部署日志

在 Cloudflare Dashboard 中：

1. 进入你的项目
2. 点击 **Deployments**
3. 选择一个部署查看详细日志

### 配置告警

1. 进入 **Notifications**
2. 创建新的告警规则
3. 选择触发条件（如错误率、响应时间）
4. 配置通知方式（邮件、Webhook）

## 性能优化

### 1. 启用缓存

在 `next.config.ts` 中配置缓存策略：

```typescript
const nextConfig = {
  headers: async () => [
    {
      source: '/api/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=60, s-maxage=60',
        },
      ],
    },
  ],
};
```

### 2. 图片优化

使用 Next.js Image 组件：

```tsx
import Image from 'next/image';

<Image
  src="/logo.png"
  alt="Logo"
  width={200}
  height={50}
  priority
/>
```

### 3. 代码分割

使用动态导入：

```tsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
});
```

### 4. 数据库索引

为常用查询添加索引（在迁移文件中）：

```sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_exam_papers_user_id ON exam_papers(user_id);
CREATE INDEX idx_wrong_questions_user_id ON wrong_questions(user_id);
```

## 回滚部署

### 方法一：通过 Dashboard

1. 进入 **Deployments**
2. 找到之前的成功部署
3. 点击 **Rollback to this deployment**

### 方法二：通过 Git

```bash
# 回滚到上一个提交
git revert HEAD
git push origin main

# 或回滚到特定提交
git revert <commit-hash>
git push origin main
```

## 故障排查

### 部署失败

1. 检查构建日志
2. 确保所有依赖已安装
3. 验证 `wrangler.jsonc` 配置正确
4. 检查环境变量是否设置

### 数据库连接失败

1. 验证 `database_id` 正确
2. 确保数据库迁移已执行
3. 检查 D1 数据库绑定配置

### API 返回 500 错误

1. 查看实时日志：`npx wrangler tail`
2. 检查环境变量是否设置
3. 验证数据库连接
4. 检查 JWT_SECRET 是否配置

### 页面加载缓慢

1. 启用 Cloudflare 缓存
2. 优化图片大小
3. 使用代码分割
4. 检查数据库查询性能

## 安全检查清单

部署前确保：

- ✅ `JWT_SECRET` 使用强密码
- ✅ `.dev.vars` 已添加到 `.gitignore`
- ✅ 生产环境使用 HTTPS
- ✅ API 路由有权限验证
- ✅ 用户输入已验证
- ✅ 数据库定期备份
- ✅ 错误信息不暴露敏感数据
- ✅ 依赖包已更新到最新版本

## 成本估算

Cloudflare Pages 免费套餐包括：

- ✅ 无限请求
- ✅ 无限带宽
- ✅ 500 次构建/月
- ✅ 1 个并发构建
- ✅ D1 数据库：5GB 存储，500 万次读取/天

超出免费额度后的定价：

- **Workers**: $5/月（1000 万次请求）
- **D1**: $0.75/GB 存储，$0.001/百万次读取

对于小型项目，免费套餐完全够用。

## 持续集成/持续部署 (CI/CD)

### GitHub Actions 示例

创建 `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Cloudflare
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
```

在 GitHub 仓库设置中添加 Secrets：

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

## 多环境部署

### 开发环境

```bash
npm run dev
```

### 预览环境

```bash
npm run preview
```

### 生产环境

```bash
npm run deploy
```

### 配置不同环境的数据库

创建多个 wrangler 配置文件：

- `wrangler.dev.jsonc` - 开发环境
- `wrangler.staging.jsonc` - 预览环境
- `wrangler.production.jsonc` - 生产环境

部署时指定配置：

```bash
npx wrangler deploy --config wrangler.staging.jsonc
```

## 参考资料

- [Cloudflare Pages 文档](https://developers.cloudflare.com/pages/)
- [Cloudflare D1 文档](https://developers.cloudflare.com/d1/)
- [Next.js 部署文档](https://nextjs.org/docs/deployment)
- [Wrangler CLI 文档](https://developers.cloudflare.com/workers/wrangler/)

---

**祝部署顺利！** 🚀

如有问题，欢迎查看 [故障排查](#故障排查) 部分或提交 Issue。
