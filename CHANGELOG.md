# 更新日志

本文档记录项目的所有重要更改。

## [0.2.0] - 2025-01-11

### ✨ 新增功能

#### 数据库集成
- ✅ 集成 Cloudflare D1 数据库
- ✅ 配置 Drizzle ORM
- ✅ 生成数据库迁移文件
- ✅ 创建 8 个数据库表（users, exam_papers, exam_submissions, wrong_questions, favorites, transactions, knowledge_points, chat_history）

#### 用户认证系统
- ✅ 实现用户注册 API（含数据库操作）
- ✅ 实现用户登录 API（含数据库操作）
- ✅ JWT Token 生成和验证
- ✅ 密码加密（bcryptjs）
- ✅ 用户信息查询 API
- ✅ 注册赠送 100 虚拟币

#### 试卷管理系统
- ✅ 实现试卷生成 API（含数据库操作）
- ✅ 实现试卷列表查询 API
- ✅ 实现试卷详情查询 API
- ✅ 虚拟货币扣除逻辑（生成试卷消耗 10 币）
- ✅ 交易记录保存
- ✅ 用户权限验证

#### 答题和阅卷系统
- ✅ 实现答题提交 API（含自动阅卷）
- ✅ 答题记录保存
- ✅ 自动收集错题到错题本
- ✅ 错题去重逻辑（同一题目多次错误累计次数）

#### 错题本系统
- ✅ 实现错题列表查询 API
- ✅ 支持科目筛选
- ✅ 支持已掌握/未掌握筛选
- ✅ 实现错题状态更新 API（标记已掌握）
- ✅ 实现错题删除 API

#### 辅助工具
- ✅ 创建数据库连接辅助函数
- ✅ 创建 ID 生成函数
- ✅ 创建时间戳生成函数
- ✅ 创建认证中间件函数

#### 文档
- ✅ 创建数据库配置指南（DATABASE.md）
- ✅ 创建 API 接口文档（API.md）
- ✅ 创建快速开始指南（QUICKSTART.md）
- ✅ 更新 README.md
- ✅ 创建数据库初始化脚本

### 🔧 配置文件
- ✅ 创建 `drizzle.config.ts`
- ✅ 更新 `wrangler.jsonc` 添加 D1 数据库绑定
- ✅ 创建 `.dev.vars.example` 环境变量模板
- ✅ 更新 `env.d.ts` 类型定义

### 📝 数据库 Schema
- ✅ 添加 `questionId` 字段到 `wrong_questions` 表（用于去重）
- ✅ 生成两个迁移文件：
  - `0000_slippery_marrow.sql` - 初始表结构
  - `0001_next_madrox.sql` - 添加 questionId 字段

### 🔒 安全性
- ✅ 密码使用 bcrypt 加密存储
- ✅ JWT Token 有效期 7 天
- ✅ API 路由权限验证
- ✅ 用户数据隔离

### 📊 虚拟货币系统
- ✅ 注册赠送 100 虚拟币
- ✅ 生成试卷消耗 10 虚拟币
- ✅ 余额不足验证
- ✅ 交易记录保存

## [0.1.0] - 2025-01-10

### ✨ 新增功能

#### 项目基础
- ✅ 初始化 Next.js 16 项目
- ✅ 配置 TypeScript
- ✅ 配置 Tailwind CSS
- ✅ 配置教育主题配色
- ✅ 集成 Google Fonts（Poppins + Open Sans）
- ✅ 配置 PWA Manifest

#### UI 组件
- ✅ Button 按钮组件
- ✅ Input 输入框组件
- ✅ Card 卡片组件
- ✅ LaTeX 数学公式渲染组件（KaTeX）

#### 页面
- ✅ 首页（Hero + Features）
- ✅ 用户注册页面
- ✅ 用户登录页面
- ✅ 仪表板首页
- ✅ 试卷生成配置页面
- ✅ 试卷列表页面
- ✅ 试卷详情页面
- ✅ 在线答题页面（含倒计时、题目导航）
- ✅ 答题结果页面（含成绩分析）
- ✅ 错题本页面（含筛选、搜索）
- ✅ 学习分析页面（含图表）

#### 数据层
- ✅ 定义 TypeScript 类型
- ✅ 定义 Drizzle ORM Schema
- ✅ 创建 AI 服务接口（预留实现）

#### API 路由（模拟数据）
- ✅ 用户注册 API
- ✅ 用户登录 API
- ✅ 试卷生成 API
- ✅ 答题提交 API

## 待开发功能

### 高优先级
- ⏳ AI 服务接入（大模型 API）
- ⏳ 前端状态管理（用户登录状态）
- ⏳ Token 存储和刷新
- ⏳ API 请求拦截器

### 中优先级
- ⏳ PDF/Word 导出
- ⏳ 拍照阅卷（OCR）
- ⏳ AI 对话辅导
- ⏳ 知识点图谱可视化
- ⏳ 虚拟货币充值功能

### 低优先级
- ⏳ 收藏功能
- ⏳ 历史记录详情
- ⏳ PWA Service Worker
- ⏳ Web Push 推送
- ⏳ 学习报告导出

## 技术栈

- **前端**: Next.js 16, React 19, TypeScript
- **样式**: Tailwind CSS
- **数据库**: Cloudflare D1 (SQLite)
- **ORM**: Drizzle ORM
- **认证**: JWT + bcryptjs
- **LaTeX**: KaTeX
- **图标**: Lucide React
- **图表**: Recharts

## 版本说明

- **0.1.0**: 初始版本，完成前端页面和 UI 组件
- **0.2.0**: 集成数据库，实现核心 API 功能

---

**下一个版本计划**: v0.3.0 - AI 服务集成
