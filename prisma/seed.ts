import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌨️  开始初始化数据库...");

  // 创建默认管理员用户
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@snowblog.com" },
    update: {},
    create: {
      email: "admin@snowblog.com",
      name: "雪影管理员",
      role: "ADMIN",
      image: "https://avatars.githubusercontent.com/u/12345678?v=4"
    }
  });

  console.log("👤 管理员用户创建完成");

  // 创建默认分类
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "web-security" },
      update: {},
      create: {
        name: "Web安全",
        slug: "web-security",
        description: "Web应用安全、漏洞分析、渗透测试",
        color: "#00D0FF",
        order: 1
      }
    }),
    prisma.category.upsert({
      where: { slug: "ctf-writeups" },
      update: {},
      create: {
        name: "CTF题解",
        slug: "ctf-writeups",
        description: "CTF比赛writeup、解题思路分享",
        color: "#38BDF8",
        order: 2
      }
    }),
    prisma.category.upsert({
      where: { slug: "vulnerability-analysis" },
      update: {},
      create: {
        name: "漏洞分析",
        slug: "vulnerability-analysis",
        description: "CVE分析、漏洞研究、安全公告",
        color: "#7DD3FC",
        order: 3
      }
    }),
    prisma.category.upsert({
      where: { slug: "security-tools" },
      update: {},
      create: {
        name: "安全工具",
        slug: "security-tools",
        description: "安全工具使用、开发、评测",
        color: "#BAE6FD",
        order: 4
      }
    })
  ]);

  console.log("📂 分类创建完成");

  // 创建示例文章
  const samplePosts = [
    {
      title: "XSS漏洞原理与防御实战",
      slug: "xss-vulnerability-practice",
      excerpt: "深入探讨跨站脚本攻击的原理、分类、利用方式以及完整的防御策略。",
      content: `# XSS漏洞原理与防御实战

## 什么是XSS

跨站脚本攻击（Cross-Site Scripting）是一种常见的Web安全漏洞...

## XSS分类

### 1. 反射型XSS
反射型XSS是指恶意脚本通过URL参数等方式注入...

### 2. 存储型XSS  
存储型XSS是指恶意脚本被永久存储在服务器上...

### 3. DOM型XSS
DOM型XSS是指恶意脚本通过修改页面的DOM结构来执行...

## 防御策略

1. **输入验证**
   - 对用户输入进行严格验证
   - 使用白名单机制

2. **输出编码**  
   - HTML实体编码
   - JavaScript编码
   - URL编码

3. **Content Security Policy**
   - 配置CSP策略
   - 限制脚本来源

## 实战案例

\\\"\\\\