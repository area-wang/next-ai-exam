# 快速开始指南

本指南将帮助你在 5 分钟内启动智能试题生成平台。

## 前置要求

- ✅ Node.js 20+ 已安装
- ✅ npm 或 yarn 已安装
- ✅ Cloudflare 账号（免费）

## 步骤 1: 克隆项目

```bash
cd next-ai-exam
```

## 步骤 2: 安装依赖

```bash
npm install
```

## 步骤 3: 配置 Cloudflare D1 数据库

### 3.1 登录 Cloudflare

```bash
npx wrangler login
```

这会打开浏览器进行 OAuth 认证。

### 3.2 创建 D1 数据库

```bash
npx wrangler d1 create ai-exam-db
```

你会看到类似这样的输出：

```
✅ Successfully created DB 'ai-exam-db'

[[d1_databases]]
binding = "DB"
database_name = "ai-exam-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

### 3.3 更新配置文件

复制上面输出的 `database_id`，打开 `wrangler.jsonc` 文件，找到 `d1_databases` 部分，替换 `your-database-id`:

```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "ai-exam-db",
      "database_id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"  // 粘贴你的 database_id
    }
  ]
}
```

### 3.4 执行数据库迁移

```bash
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/0000_slippery_marrow.sql
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/0001_next_madrox.sql
```

看到 `✅ Success` 表示迁移成功！

## 步骤 4: 配置环境变量

```bash
cp .dev.vars.example .dev.vars
```

编辑 `.dev.vars` 文件，设置 JWT 密钥（可以使用任意强密码）：

```
JWT_SECRET=my-super-secret-key-change-this-in-production
```

## 步骤 5: 启动开发服务器

```bash
npm run dev
```

看到以下输出表示启动成功：

```
✓ Ready in 2.5s
○ Local:        http://localhost:3000
```

## 步骤 6: 访问应用

打开浏览器访问 http://localhost:3000

你会看到首页，点击"开始使用"进行注册！

## 🎉 完成！

现在你可以：

1. **注册账号** - 获得 100 虚拟币
2. **生成试卷** - 配置科目、年级、题型
3. **在线答题** - 模拟考试环境
4. **查看成绩** - 自动阅卷和分析
5. **错题本** - 收集和复习错题

## 下一步

### 接入 AI 服务

当前 AI 服务返回模拟数据，要接入真实的大模型：

1. 编辑 `src/lib/ai-service.ts`
2. 实现 `generateExam()` 和 `gradeExam()` 函数
3. 配置你的 AI API 密钥

详见 [AI 服务集成指南](./AI_INTEGRATION.md)（待创建）

### 部署到生产环境

```bash
# 1. 执行生产环境数据库迁移
npx wrangler d1 execute ai-exam-db --remote --file=./drizzle/0000_slippery_marrow.sql
npx wrangler d1 execute ai-exam-db --remote --file=./drizzle/0001_next_madrox.sql

# 2. 在 Cloudflare Dashboard 设置环境变量
# Workers & Pages > 你的项目 > Settings > Variables
# 添加: JWT_SECRET=your-production-secret

# 3. 部署
npm run deploy
```

## 常见问题

### Q: 启动时报错 "数据库未配置"

A: 检查以下几点：
1. `wrangler.jsonc` 中的 `database_id` 是否正确
2. 是否执行了数据库迁移
3. 是否创建了 `.dev.vars` 文件

### Q: 登录后提示 "未登录"

A: 检查：
1. `.dev.vars` 中的 `JWT_SECRET` 是否设置
2. 浏览器是否保存了 Token（检查 localStorage）
3. Token 是否过期（有效期 7 天）

### Q: 生成试卷失败

A: 当前 AI 服务返回模拟数据，如果失败：
1. 检查虚拟货币余额是否充足（需要 10 币）
2. 检查题型配置总分是否为 100 分
3. 查看浏览器控制台错误信息

### Q: 如何重置数据库

A: 删除本地数据库文件：

```bash
rm -rf .wrangler/state/v3/d1/
```

然后重新执行迁移：

```bash
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/0000_slippery_marrow.sql
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/0001_next_madrox.sql
```

## 获取帮助

- 📖 [完整文档](../README.md)
- 🗄️ [数据库配置](./DATABASE.md)
- 🔌 [API 文档](./API.md)
- 🐛 [提交 Issue](https://github.com/your-repo/issues)

## 项目结构

```
next-ai-exam/
├── src/
│   ├── app/                    # Next.js 页面和 API
│   │   ├── (auth)/            # 登录/注册页面
│   │   ├── dashboard/         # 仪表板页面
│   │   └── api/               # API 路由
│   ├── components/            # React 组件
│   ├── lib/                   # 工具库
│   ├── db/                    # 数据库 Schema
│   └── types/                 # TypeScript 类型
├── drizzle/                   # 数据库迁移文件
├── docs/                      # 文档
├── public/                    # 静态资源
├── wrangler.jsonc            # Cloudflare 配置
└── package.json              # 项目依赖
```

## 开发技巧

### 查看数据库内容

```bash
# 启动 Drizzle Studio
npx drizzle-kit studio
```

访问 https://local.drizzle.studio 查看数据库。

### 查询数据库

```bash
# 查看所有用户
npx wrangler d1 execute ai-exam-db --local --command="SELECT * FROM users"

# 查看所有试卷
npx wrangler d1 execute ai-exam-db --local --command="SELECT id, title, subject FROM exam_papers"
```

### 热重载

修改代码后，开发服务器会自动重新加载。如果没有生效，尝试：

1. 刷新浏览器（Cmd/Ctrl + R）
2. 清除缓存（Cmd/Ctrl + Shift + R）
3. 重启开发服务器

## 功能演示

### 1. 注册新用户

访问 http://localhost:3000/register

- 输入姓名、邮箱、密码
- 点击"注册"
- 自动获得 100 虚拟币

### 2. 生成试卷

访问 http://localhost:3000/dashboard/exams/generate

- 选择科目（数学、语文、英语等）
- 选择年级（1-9年级）
- 选择试卷类型（单元测试、期中考试等）
- 配置题型和分值
- 点击"生成试卷"（消耗 10 虚拟币）

### 3. 在线答题

在试卷列表中点击"开始答题"

- 倒计时自动开始
- 选择答案
- 点击题号快速跳转
- 提交前确认

### 4. 查看成绩

提交后自动跳转到成绩页面

- 查看总分和正确率
- 查看每道题的对错
- 阅读详细解析

### 5. 错题本

访问 http://localhost:3000/dashboard/wrong-questions

- 查看所有错题
- 按科目筛选
- 标记已掌握
- 删除错题

## 性能优化建议

1. **使用生产构建**: `npm run build` 比开发模式快 10 倍
2. **启用缓存**: 配置 Cloudflare 缓存策略
3. **图片优化**: 使用 Next.js Image 组件
4. **代码分割**: 使用动态导入 `import()`
5. **数据库索引**: 为常用查询添加索引

## 安全建议

1. ✅ 使用强密码作为 `JWT_SECRET`
2. ✅ 生产环境使用 HTTPS
3. ✅ 定期备份数据库
4. ✅ 限制 API 请求频率
5. ✅ 验证所有用户输入

---

**祝你使用愉快！** 🚀

如有问题，欢迎提交 Issue 或 PR。
