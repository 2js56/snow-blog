import { SiteConfig } from "@/types";
import { prisma } from "./prisma";

// 默认站点配置
export const defaultConfig: SiteConfig = {
  siteName: "雪影白帽",
  siteDescription: "清冷白雪系网络安全博客 - 探索数字世界的冰封秘境，守护网络安全的纯净之境",
  siteUrl: process.env.NODE_ENV === "production" 
    ? "https://snowblog.example.com" 
    : "http://localhost:3000",
  heroTitle: "雪影白帽",
  heroSubtitle: "清冷白雪系网络安全博客",
  aboutContent: `
# 关于雪影白帽

雪影白帽是一个专注于网络安全技术分享的平台，我们致力于：

## 🎯 我们的使命
- 分享前沿的安全研究和技术见解
- 提供实用的渗透测试和漏洞分析经验
- 构建纯净的技术交流社区
- 推动网络安全意识的普及

## 🔍 内容方向
- **Web安全**: XSS、SQL注入、CSRF等常见漏洞分析
- **渗透测试**: 实战技巧、工具使用、方法论
- **漏洞研究**: CVE分析、0day研究、安全公告
- **CTF题解**: 比赛writeup、解题思路分享
- **安全工具**: 工具开发、使用技巧、评测

## 👥 团队介绍
我们是一群热爱网络安全的技术爱好者，来自不同的安全领域，包括但不限于：
- 渗透测试工程师
- 安全研究员
- 漏洞分析专家
- CTF竞赛选手

## 📫 联系我们
- 📧 Email: team@snowblog.com
- 🐦 Twitter: @snowblog
- 💬 Discord: [加入社区](https://discord.gg/snowblog)

---

*雪影白帽团队敬上*
`,
  footerCopyright: "© 2024 雪影白帽团队. 保留所有权利.",
  defaultBgmVolume: 30,
  enableAudioEffects: true
};

// 获取站点配置
export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const config = await prisma.siteConfig.findFirst();
    
    if (!config) {
      // 如果不存在配置，创建默认配置
      const newConfig = await prisma.siteConfig.create({
        data: {
          id: "default",
          ...defaultConfig
        }
      });
      return newConfig as SiteConfig;
    }
    
    return config as SiteConfig;
  } catch (error) {
    console.error("Failed to fetch site config:", error);
    return defaultConfig;
  }
}

// 更新站点配置
export async function updateSiteConfig(
  data: Partial<SiteConfig>
): Promise<SiteConfig | null> {
  try {
    const config = await prisma.siteConfig.upsert({
      where: { id: "default" },
      update: data,
      create: { id: "default", ...defaultConfig, ...data }
    });
    
    return config as SiteConfig;
  } catch (error) {
    console.error("Failed to update site config:", error);
    return null;
  }
}

// 获取站点基本信息（用于元数据）
export async function getSiteMeta() {
  const config = await getSiteConfig();
  
  return {
    title: config.siteName,
    description: config.siteDescription,
    url: config.siteUrl,
    author: "雪影白帽团队",
    keywords: [
      "网络安全", "白帽黑客", "渗透测试", "漏洞分析",
      "信息安全", "CTF", "雪影白帽", "cybersecurity"
    ]
  };
}