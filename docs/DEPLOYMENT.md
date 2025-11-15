# 雪影白帽博客部署指南

本文档提供了三种部署方案，确保您能够在5分钟内上线您的雪影白帽博客。

## 🚀 方案一：Docker一键部署（推荐）

### 前置要求
- Docker 20.10+
- Docker Compose 2.0+
- 2GB+ RAM
- 10GB+ 磁盘空间

### 部署步骤

1. **克隆项目**
```bash
git clone https://github.com/yourusername/snow-blog.git
cd snow-blog
```

2. **配置环境变量**
```bash
cp .env.example .env
# 编辑 .env 文件，配置数据库密码等信息
```

3. **一键部署**
```bash
chmod +x deploy.sh
./deploy.sh
```

4. **访问博客**
- 博客地址：http://localhost:3000
- 管理后台：http://localhost:3000/admin

### 管理命令
```bash
# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down

# 重启服务
docker-compose restart

# 更新镜像
docker-compose pull && docker-compose up -d
```

## 🌐 方案二：Vercel部署

### 前置要求
- Vercel账号
- GitHub/GitLab/Bitbucket账号

### 部署步骤

1. **Fork项目**
   - 在GitHub上Fork本项目

2. **连接Vercel**
   - 登录 [Vercel](https://vercel.com)
   - 点击 "New Project"
   - 选择你的GitHub仓库

3. **配置环境变量**
   在Vercel项目设置中添加以下环境变量：
   ```
   DATABASE_URL=postgresql://...
   NEXTAUTH_SECRET=your-secret-key
   NEXTAUTH_URL=https://your-domain.vercel.app
   ```

4. **部署**
   - Vercel会自动部署并生成访问地址

### 数据库配置
Vercel推荐使用以下数据库服务：
- [Vercel Postgres](https://vercel.com/storage/postgres)
- [Neon](https://neon.tech)
- [Railway](https://railway.app)

## 🚂 方案三：Railway部署

### 前置要求
- Railway账号
- GitHub账号

### 部署步骤

1. **安装Railway CLI**
```bash
npm i -g @railway/cli
```

2. **登录Railway**
```bash
railway login
```

3. **初始化项目**
```bash
railway init
```

4. **配置服务**
```bash
# 添加PostgreSQL数据库
railway add
# 选择 PostgreSQL

# 添加Redis（可选）
railway add
# 选择 Redis
```

5. **部署**
```bash
railway up
```

## 🔧 生产环境配置

### SSL证书配置

#### 使用Certbot（推荐）
```bash
# 安装Certbot
docker run -it --rm --name certbot \
  -v "$(pwd)/ssl:/etc/letsencrypt" \
  -v "$(pwd)/certbot:/var/www/certbot" \
  certbot/certbot certonly --webroot \
  --webroot-path=/var/www/certbot \
  --email your-email@example.com \
  --agree-tos --no-eff-email \
  -d your-domain.com -d www.your-domain.com
```

#### 使用Cloudflare
1. 在Cloudflare中配置DNS
2. 启用 "Always Use HTTPS"
3. 配置SSL/TLS模式为 "Full"

### 性能优化

#### CDN配置
推荐使用以下CDN服务：
- [Cloudflare](https://cloudflare.com)
- [AWS CloudFront](https://aws.amazon.com/cloudfront/)
- [阿里云CDN](https://www.aliyun.com/product/cdn)

#### 缓存策略
```nginx
# 静态资源缓存
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

# HTML文件缓存
location ~* \.html$ {
    expires 1h;
    add_header Cache-Control "public";
}
```

### 监控配置

#### 健康检查
```bash
# 检查服务状态
curl -f http://localhost:3000/api/health

# 数据库连接检查
docker-compose exec database pg_isready -U snowblog
```

#### 日志监控
```bash
# 查看应用日志
docker-compose logs -f app

# 查看数据库日志
docker-compose logs -f database

# 查看Nginx日志
docker-compose logs -f nginx
```

## 🛡️ 安全配置

### 基础安全
1. **修改默认密码**
   ```bash
   # 修改数据库密码
   docker-compose exec database psql -U snowblog -c "ALTER USER snowblog WITH PASSWORD 'new-password';"
   ```

2. **配置防火墙**
   ```bash
   # UFW (Ubuntu)
   sudo ufw allow 80/tcp
   sudo ufw allow 443/tcp
   sudo ufw enable
   ```

3. **禁用不必要的服务**
   ```bash
   # 禁用root登录
   sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config
   sudo systemctl restart sshd
   ```

### 高级安全
1. **Fail2ban配置**
   ```bash
   # 安装Fail2ban
   sudo apt-get install fail2ban
   
   # 配置Nginx防护
   sudo tee /etc/fail2ban/jail.local << EOF
   [nginx-http-auth]
   enabled = true
   filter = nginx-http-auth
   action = iptables-multiport[name=NoAuthFailures, port="http,https"]
   logpath = /var/log/nginx/error.log
   maxretry = 3
   bantime = 600
   EOF
   
   sudo systemctl restart fail2ban
   ```

2. **Rate Limiting**
   ```nginx
   # 在nginx.conf中配置
   limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
   limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;
   ```

## 📊 备份策略

### 数据库备份
```bash
# 自动备份脚本
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/snow-blog"

# 创建备份目录
mkdir -p $BACKUP_DIR

# 备份数据库
docker-compose exec -T database pg_dump -U snowblog snowblog > $BACKUP_DIR/db_backup_$DATE.sql

# 压缩备份
gzip $BACKUP_DIR/db_backup_$DATE.sql

# 删除30天前的备份
find $BACKUP_DIR -name "db_backup_*.sql.gz" -mtime +30 -delete

# 上传到云存储（可选）
aws s3 cp $BACKUP_DIR/db_backup_$DATE.sql.gz s3://your-backup-bucket/
```

### 文件备份
```bash
# 备份上传文件
tar -czf uploads_backup_$DATE.tar.gz ./uploads

# 备份配置文件
tar -czf config_backup_$DATE.tar.gz .env docker-compose.yml nginx.conf
```

## 🚨 故障排查

### 常见问题

1. **端口被占用**
   ```bash
   # 查看端口占用
   lsof -i :3000
   lsof -i :5432
   
   # 终止占用进程
   kill -9 <PID>
   ```

2. **数据库连接失败**
   ```bash
   # 检查数据库状态
   docker-compose ps database
   
   # 查看数据库日志
   docker-compose logs database
   
   # 测试连接
   docker-compose exec database pg_isready -U snowblog
   ```

3. **应用启动失败**
   ```bash
   # 查看应用日志
   docker-compose logs app
   
   # 重新构建
   docker-compose build --no-cache
   
   # 重新部署
   docker-compose up -d
   ```

### 性能问题

1. **内存不足**
   ```bash
   # 查看内存使用
   free -h
   
   # 添加swap空间
   sudo fallocate -l 2G /swapfile
   sudo chmod 600 /swapfile
   sudo mkswap /swapfile
   sudo swapon /swapfile
   ```

2. **数据库性能**
   ```sql
   -- 优化PostgreSQL配置
   ALTER SYSTEM SET shared_buffers = '256MB';
   ALTER SYSTEM SET effective_cache_size = '1GB';
   ALTER SYSTEM SET maintenance_work_mem = '64MB';
   SELECT pg_reload_conf();
   ```

## 📞 技术支持

- 📧 Email: support@snowblog.com
- 💬 Discord: [技术支持频道](https://discord.gg/snowblog-support)
- 📖 文档: [官方文档](https://docs.snowblog.com)
- 🐛 Issue: [GitHub Issues](https://github.com/yourusername/snow-blog/issues)

---

**恭喜！** 您已经成功部署了雪影白帽博客系统。现在可以开始您的技术分享之旅了！❄️