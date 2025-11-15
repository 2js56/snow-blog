# 雪影白帽 - 清冷白雪系网络安全博客

> ❄️ 冻结世界，纯净技术分享 ❄️

一个具有清冷白雪美学的现代化网络安全博客系统，基于 Next.js 14、TypeScript、Tailwind CSS 和 Three.js 构建。

## ✨ 特性

### 🎨 视觉设计
- **清冷白雪主题** - 独特的雪影白帽美学设计
- **WebGL 雪花动画** - 沉浸式背景效果
- **冰裂纹交互** - 鼠标跟随动态效果
- **玻璃拟态设计** - 现代化的毛玻璃效果
- **响应式布局** - 完美适配各种设备

### 🔊 音效体验
- **交互音效** - 点击、悬停、打字等音效反馈
- **背景音乐** - 环境电子乐《Frozen Terminal》
- **音效管理** - 可静音、可替换的音频系统

### 🛠️ 技术特性
- **Next.js 14** - App Router、Server Components
- **TypeScript** - 类型安全
- **Tailwind CSS** - 原子化CSS框架
- **Three.js** - WebGL 3D图形
- **PostgreSQL** - 关系型数据库
- **Prisma** - 现代化ORM
- **NextAuth.js** - 身份认证
- **MDX支持** - Markdown扩展

### 📱 功能模块
- **文章管理** - MDX编辑器、分类、标签
- **后台管理** - 完整的RBAC权限系统
- **评论系统** - Giscus/Utterance集成
- **媒体库** - 文件上传与管理
- **SEO优化** - 完整的搜索引擎优化
- **PWA支持** - 渐进式Web应用
- **无障碍访问** - ARIA标签支持

## 🚀 快速开始

### 环境要求
- Node.js 18+
- PostgreSQL 15+
- Redis 7+ (可选)
- Docker & Docker Compose (推荐)

### 一键部署

```bash
# 克隆项目
git clone https://github.com/yourusername/snow-blog.git
cd snow-blog

# 使用部署脚本
./deploy.sh
```

### 手动部署

1. **安装依赖**
```bash
npm install
# 或使用 pnpm
pnpm install
```

2. **配置环境变量**
```bash
cp .env.example .env
# 编辑 .env 文件，配置数据库等信息
```

3. **数据库设置**
```bash
# 生成Prisma客户端
npx prisma generate

# 推送数据库schema
npx prisma db push

# 种子数据（可选）
npx prisma db seed
```

4. **启动开发服务器**
```bash
npm run dev
# 或使用 pnpm
pnpm dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看博客。

## 📁 项目结构

```
snow-blog/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (site)/            # 前台页面
│   │   └── admin/             # 后台管理
│   ├── components/            # React组件
│   │   ├── snow/             # 雪影主题组件
│   │   ├── ui/               # UI组件
│   │   └── admin/            # 后台组件
│   ├── hooks/                # 自定义Hooks
│   ├── lib/                  # 工具函数
│   ├── stores/               # Zustand状态管理
│   ├── styles/               # 样式文件
│   └── types/                # TypeScript类型
├── prisma/                   # 数据库Schema
├── public/                   # 静态资源
│   ├── audio/               # 音效文件
│   └── images/              # 图片资源
├── docker-compose.yml        # Docker配置
├── Dockerfile               # Docker镜像
├── nginx.conf              # Nginx配置
└── deploy.sh               # 部署脚本
```

## 🎛️ 管理后台

访问 `/admin` 进入管理后台，支持以下功能：

### 文章管理
- ✅ MDX编辑器，实时预览
- ✅ 分类和标签管理
- ✅ 自动保存和版本历史
- ✅ 文章发布和草稿

### 系统配置
- ✅ 站点基本信息设置
- ✅ 主题和样式自定义
- ✅ SEO和元数据配置
- ✅ 音频和音效管理

### 用户管理
- ✅ 基于角色的权限控制
- ✅ 用户注册和登录
- ✅ 管理员白名单

## 🎨 主题定制

### 颜色系统
- **主背景**: `#F7FBFD` (冷白)
- **辅助层**: `#E6F4F1` (冰蓝)
- **强调色**: `#00D0FF` (电弧青)
- **危险色**: `#FF2A6D` (渗透红)
- **文字色**: `#0B1A2A` (极夜黑)

### 自定义组件
```tsx
// 雪花分隔符
<SnowFlakeDivider size="lg" animated />

// 玻璃卡片
<GlacierCard title="CVE-2024-0001" glow>
  <p>漏洞详情...</p>
</GlacierCard>

// 黑客徽章
<HackerBadge 
  icon={<Shield />} 
  label="SECURE" 
  glow 
  frozen 
/>
```

## 🎵 音效系统

### 内置音效
- **点击音效**: 冰滴声 (8kHz, -15dB)
- **悬停音效**: 雪落声 (2-5kHz, -25dB)
- **成功音效**: 冰碎声 (-18dB)
- **背景音乐**: 《Frozen Terminal》 (80 BPM, -30dB)

### 自定义音效
```typescript
const { playEffect } = useAudio();

// 播放音效
playEffect("click");
playEffect("success");

// 控制背景音乐
playBGM("frozen-terminal");
stopBGM();
toggleMute();
```

## 🔧 开发指南

### 添加新组件
```bash
# 创建新的雪影组件
mkdir -p src/components/snow

# 组件模板
import { SnowComponentProps } from "@/types";

export default function NewComponent({ className }: SnowComponentProps) {
  return <div className={cn("snow-new", className)}>...</div>;
}
```

### 数据库操作
```typescript
// 获取文章
const posts = await getPosts({ 
  published: true, 
  limit: 10,
  category: "security" 
});

// 创建文章
const post = await createPost({
  title: "新文章标题",
  content: "文章内容...",
  authorId: "user-id",
  categoryIds: ["category-id"]
});
```

## 🚀 部署选项

### Docker部署 (推荐)
```bash
# 生产部署
./deploy.sh

# 开发环境
docker-compose up -d
```

### Vercel部署
```bash
# 安装Vercel CLI
npm i -g vercel

# 部署
vercel --prod
```

### Railway部署
```bash
# 安装Railway CLI
npm i -g @railway/cli

# 部署
railway login
railway init
railway up
```

## 📊 性能优化

- **图片优化**: 自动WebP格式，懒加载
- **代码分割**: 基于路由的代码分割
- **缓存策略**: Redis缓存，浏览器缓存
- **CDN支持**: 静态资源CDN加速
- **压缩**: Gzip/Brotli压缩

## 🔒 安全特性

- **HTTPS强制**: SSL/TLS加密
- **安全头**: XSS防护, CSRF防护
- **输入验证**: 严格的输入验证
- **SQL注入防护**: Prisma ORM防护
- **XSS防护**: React自动转义

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📞 联系我们

- 📧 Email: team@snowblog.com
- 🐦 Twitter: @snowblog
- 💬 Discord: [加入社区](https://discord.gg/snowblog)

---

<div align="center">
  <p><strong>雪影白帽</strong> - 清冷白雪系网络安全博客</p>
  <p>❄️ 冻结世界，纯净技术分享 ❄️</p>
</div>