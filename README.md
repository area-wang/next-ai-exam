# 智能试题生成和阅卷平台

基于 Next.js 16 开发的智能教育辅助平台，为1-9年级学生提供AI驱动的个性化学习体验。

## 🚀 已完成功能

### 1. 项目基础架构 ✅
- ✅ Next.js 16 + React 19 + TypeScript
- ✅ Tailwind CSS 样式系统
- ✅ 教育主题配色方案
- ✅ Google Fonts (Poppins + Open Sans)
- ✅ 响应式设计（移动端/平板/桌面）
- ✅ 深色模式支持
- ✅ PWA Manifest 配置

### 2. 数据层 ✅
- ✅ Drizzle ORM 配置
- ✅ Cloudflare D1 数据库 Schema
- ✅ TypeScript 类型定义
- ✅ 数据库表结构设计
- ✅ 数据库迁移文件生成
- ✅ 数据库连接配置

### 3. 用户认证 ✅
- ✅ 用户注册页面
- ✅ 用户登录页面
- ✅ 注册 API（含数据库操作）
- ✅ 登录 API（含数据库操作）
- ✅ JWT 令牌生成和验证
- ✅ 密码加密（bcrypt）
- ✅ 用户信息查询 API

### 4. UI 组件 ✅
- ✅ Button 按钮组件
- ✅ Input 输入框组件
- ✅ Card 卡片组件
- ✅ LaTeX 数学公式渲染组件（KaTeX）

### 5. 试卷管理 ✅
- ✅ 试卷生成配置页面（支持多科目、多题型、分值配置）
- ✅ 试卷列表页面
- ✅ 试卷详情页面（题目预览）
- ✅ 试卷生成 API（含数据库操作、虚拟货币扣除）
- ✅ 试卷列表查询 API
- ✅ 试卷详情查询 API
- ✅ 用户权限验证

### 6. 在线答题 ✅
- ✅ 答题界面（支持选择题、填空题、简答题）
- ✅ 倒计时功能（自动提交）
- ✅ 答题进度显示
- ✅ 题目导航
- ✅ 答案保存
- ✅ 提交确认对话框
- ✅ 提交 API（含自动阅卷、错题收集）

### 7. 答题结果 ✅
- ✅ 成绩展示（总分、正确率、用时）
- ✅ 详细答题分析
- ✅ 对错题标记
- ✅ 答案解析展示
- ✅ LaTeX 公式渲染

### 8. 错题本 ✅
- ✅ 错题列表展示
- ✅ 科目筛选
- ✅ 搜索功能
- ✅ 显示/隐藏已掌握题目
- ✅ 标记已掌握（含数据库操作）
- ✅ 删除错题（含数据库操作）
- ✅ 错题查询 API
- ✅ 错题更新 API
- ✅ 举一反三按钮（预留AI接入）
- ✅ 导出功能按钮（预留实现）

### 9. 虚拟货币系统 ✅
- ✅ 虚拟货币余额查询
- ✅ 虚拟货币扣除（生成试卷）
- ✅ 交易记录保存
- ✅ 余额不足验证

### 10. 学习分析 ✅
- ✅ 学习数据统计（试卷数、平均分、学习时长等）
- ✅ 成绩趋势图表
- ✅ 题型正确率分析
- ✅ 知识点掌握度可视化（圆形进度图）
- ✅ 时间范围筛选（周/月/学期）

### 11. 仪表板 ✅
- ✅ 仪表板首页
- ✅ 快速操作入口
- ✅ 学习概况统计
- ✅ 侧边栏导航
- ✅ 响应式布局

### 12. AI 服务接口 ✅
- ✅ AI 服务接口定义
- ✅ 试题生成接口预留
- ✅ 自动阅卷接口预留
- ✅ OCR 识别接口预留
- ✅ AI 对话辅导接口预留
- ✅ 相似题目生成接口预留

## 📋 待开发功能

### 高优先级
1. **AI 服务接入** ⚠️
   - 接入大模型 API
   - 实现试题生成
   - 实现自动阅卷
   - 实现相似题目生成

2. **前端状态管理**
   - 用户登录状态管理
   - Token 存储和刷新
   - API 请求拦截器
   - 错误处理

3. **虚拟货币系统完善**
   - 充值功能
   - 交易记录查询
   - 余额不足提示

### 中优先级
5. **PDF/Word 导出**
   - 试卷 PDF 生成
   - Word 文档导出
   - 学习报告导出

6. **拍照阅卷**
   - 图片上传组件
   - OCR 识别集成
   - 识别结果确认
   - 自动批改

7. **AI 对话辅导**
   - 对话界面
   - 多轮对话
   - 对话历史保存

8. **知识点图谱**
   - React Flow 集成
   - 知识点可视化
   - 节点交互
   - 掌握度显示

### 低优先级
9. **收藏功能**
   - 题目收藏
   - 标签管理
   - 笔记添加

10. **历史记录**
    - 试卷生成历史
    - 答题历史详情
    - 时间筛选

11. **PWA 增强**
    - Service Worker 实现
    - 离线缓存策略
    - 安装提示

12. **Web Push 推送**
    - 推送订阅
    - 通知发送
    - 通知偏好设置

## 🛠️ 技术栈

- **前端框架**: Next.js 16 (App Router)
- **UI 框架**: React 19
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **LaTeX 渲染**: KaTeX
- **数据库**: Cloudflare D1 (SQLite)
- **ORM**: Drizzle ORM
- **图标**: Lucide React
- **图表**: Recharts (待集成)

## 📦 安装和运行

### 前置要求
- Node.js 20+
- npm 或 yarn
- Cloudflare 账号（用于 D1 数据库）

### 1. 安装依赖
```bash
npm install
```

### 2. 配置 Cloudflare D1 数据库

#### 2.1 登录 Cloudflare
```bash
npx wrangler login
```

#### 2.2 创建 D1 数据库
```bash
npx wrangler d1 create ai-exam-db
```

#### 2.3 配置数据库绑定
将创建数据库后返回的 `database_id` 复制到 `wrangler.jsonc` 中：

```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "ai-exam-db",
      "database_id": "your-database-id-here"  // 替换为实际的 database_id
    }
  ]
}
```

#### 2.4 执行数据库迁移

**本地数据库:**
```bash
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/0000_slippery_marrow.sql
npx wrangler d1 execute ai-exam-db --local --file=./drizzle/0001_next_madrox.sql
```

**生产数据库:**
```bash
npx wrangler d1 execute ai-exam-db --remote --file=./drizzle/0000_slippery_marrow.sql
npx wrangler d1 execute ai-exam-db --remote --file=./drizzle/0001_next_madrox.sql
```

### 3. 配置环境变量

复制 `.dev.vars.example` 为 `.dev.vars`:
```bash
cp .dev.vars.example .dev.vars
```

编辑 `.dev.vars` 文件，JWT 密钥已自动生成。

### 4. 开发和预览

⚠️ **重要**: `npm run dev` 无法连接 D1 数据库（Next.js 限制）

**推荐方式 - 使用 Cloudflare Pages 预览:**
```bash
npm run preview
```

这会构建项目并在本地运行 Cloudflare Workers 环境，可以正常访问 D1 数据库。

访问 http://localhost:8788

### 5. 部署到 Cloudflare
```bash
npm run deploy
```

## 🗄️ 数据库管理

### 查看数据库列表
```bash
npx wrangler d1 list
```

### 查询数据库
```bash
# 本地
npx wrangler d1 execute ai-exam-db --local --command="SELECT * FROM users LIMIT 10"

# 生产
npx wrangler d1 execute ai-exam-db --remote --command="SELECT * FROM users LIMIT 10"
```

### 生成新的迁移（当修改 schema.ts 时）
```bash
npx drizzle-kit generate
```

### 查看数据库 Schema
```bash
npx drizzle-kit studio
```

## 🔧 环境变量配置

创建 `.env.local` 文件：

```env
# 数据库
DATABASE_URL=your_d1_database_url

# AI 服务
AI_API_KEY=your_ai_api_key
AI_API_ENDPOINT=your_ai_api_endpoint

# 认证
JWT_SECRET=your_jwt_secret
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000

# OCR 服务
OCR_API_KEY=your_ocr_api_key
OCR_API_ENDPOINT=your_ocr_api_endpoint
```

## 📁 项目结构

```
next-ai-exam/
├── src/
│   ├── app/                    # Next.js App Router 页面
│   │   ├── (auth)/            # 认证相关页面
│   │   ├── dashboard/         # 仪表板页面
│   │   ├── api/               # API 路由
│   │   └── page.tsx           # 首页
│   ├── components/            # React 组件
│   │   └── ui/                # UI 基础组件
│   ├── lib/                   # 工具库
│   │   ├── ai-service.ts      # AI 服务接口
│   │   └── utils.ts           # 工具函数
│   ├── db/                    # 数据库
│   │   ├── schema.ts          # 数据库 Schema
│   │   └── index.ts           # 数据库连接
│   └── types/                 # TypeScript 类型定义
├── public/                    # 静态资源
└── package.json
```

## 🎨 设计规范

### 配色方案
- **主色**: #0D9488 (Teal)
- **辅助色**: #2DD4BF (Cyan)
- **CTA**: #EA580C (Orange)
- **背景**: #F0FDFA (Light Teal)
- **文本**: #134E4A (Dark Teal)
- **边框**: #5EEAD4 (Light Cyan)

### 字体
- **标题**: Poppins (Google Fonts)
- **正文**: Open Sans (Google Fonts)

## 📝 开发注意事项

1. **AI 服务接口**: 所有 AI 相关功能都已预留接口，需要接入实际的大模型 API
2. **数据库操作**: 数据库 Schema 已定义，需要实现具体的 CRUD 操作
3. **用户认证**: 认证逻辑已预留，需要实现 JWT 和会话管理
4. **虚拟货币**: 虚拟货币系统需要实现扣费和充值逻辑
5. **LaTeX 渲染**: 已集成 KaTeX，支持数学公式渲染

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

MIT License

## 👥 作者

智能试题生成平台开发团队

---

**注意**: 这是一个开发中的项目，部分功能仍在实现中。AI 服务接口需要接入实际的大模型 API 才能正常工作。
