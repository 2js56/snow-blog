#!/bin/bash

# Snow Blog Deployment Script
# 一键部署雪影白帽博客系统

set -e

echo "🎋 开始部署雪影白帽博客系统..."
echo "=================================="

# 检查环境
if ! command -v docker &> /dev/null; then
    echo "❌ 错误: Docker 未安装"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ 错误: Docker Compose 未安装"
    exit 1
fi

# 设置环境变量
if [ ! -f .env ]; then
    echo "⚠️  未找到 .env 文件，使用默认配置"
    cp .env.example .env
fi

# 加载环境变量
export $(cat .env | xargs)

# 检查端口占用
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo "❌ 错误: 端口 3000 已被占用"
    echo "请先停止占用该端口的服务"
    exit 1
fi

if lsof -Pi :5432 -sTCP:LISTEN -t >/dev/null ; then
    echo "❌ 错误: 端口 5432 已被占用"
    echo "请先停止 PostgreSQL 服务"
    exit 1
fi

# 构建镜像
echo "🔨 构建 Docker 镜像..."
docker-compose build --no-cache

# 启动服务
echo "🚀 启动服务..."
docker-compose up -d

# 等待服务启动
echo "⏳ 等待服务启动..."
sleep 10

# 检查服务状态
echo "🔍 检查服务状态..."
if docker-compose ps | grep -q "unhealthy\|Exit"; then
    echo "❌ 某些服务启动失败"
    docker-compose logs
    exit 1
fi

# 数据库初始化
echo "🗄️  初始化数据库..."
docker-compose exec -T app npx prisma generate
docker-compose exec -T app npx prisma db push

# 应用基本配置
echo "⚙️  配置应用..."
if [ -f "prisma/seed.ts" ]; then
    docker-compose exec -T app npx prisma db seed
fi

# 显示访问信息
echo ""
echo "✅ 部署成功！"
echo "=================================="
echo "🌐 博客地址: http://localhost:3000"
echo "📝 API 文档: http://localhost:3000/api/docs"
echo "📊 数据库: localhost:5432"
echo "🔄 Redis: localhost:6379"
echo ""
echo "🔧 管理命令:"
echo "  查看日志: docker-compose logs -f"
echo "  停止服务: docker-compose down"
echo "  重启服务: docker-compose restart"
echo "  更新镜像: docker-compose pull && docker-compose up -d"
echo ""
echo "🎋 雪影白帽博客系统已成功部署！"
echo "   让冰雪般纯净的技术分享开始吧 ❄️"