#!/bin/bash

# Cloudflare D1 数据库初始化脚本

echo "🚀 开始初始化 Cloudflare D1 数据库..."

# 1. 创建 D1 数据库
echo "📦 创建 D1 数据库..."
wrangler d1 create ai-exam-db

echo ""
echo "⚠️  请将上面输出的 database_id 复制到 wrangler.jsonc 的 d1_databases 配置中"
echo ""
read -p "已完成配置？按回车继续..."

# 2. 执行数据库迁移
echo "📝 执行数据库迁移..."
wrangler d1 execute ai-exam-db --local --file=./drizzle/0000_slippery_marrow.sql
wrangler d1 execute ai-exam-db --local --file=./drizzle/0001_next_madrox.sql

echo ""
echo "🎉 本地数据库初始化完成！"
echo ""
echo "📤 部署到生产环境，请运行："
echo "wrangler d1 execute ai-exam-db --remote --file=./drizzle/0000_slippery_marrow.sql"
echo "wrangler d1 execute ai-exam-db --remote --file=./drizzle/0001_next_madrox.sql"
