import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";
import "@/styles/globals.css";
import WebGLSnow from "@/components/snow/WebGLSnow";
import IceCrackEffect from "@/components/snow/IceCrackEffect";
import { AudioProvider } from "@/components/AudioProvider";
import { CursorProvider } from "@/components/CursorProvider";
import { ProgressBar } from "@/components/ProgressBar";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSiteConfig } from "@/lib/config";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: "swap"
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono",
  display: "swap"
});

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig();
  
  return {
    title: {
      default: config.siteName,
      template: `%s | ${config.siteName}`
    },
    description: config.siteDescription,
    keywords: [
      "网络安全", "白帽黑客", "渗透测试", "漏洞分析", 
      "信息安全", "CTF", "雪影白帽", "cybersecurity"
    ],
    authors: [{ name: "雪影白帽团队" }],
    creator: "雪影白帽",
    publisher: "雪影白帽",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(config.siteUrl),
    alternates: {
      canonical: "/",
      types: {
        "application/rss+xml": "/feed.xml",
      },
    },
    openGraph: {
      title: config.siteName,
      description: config.siteDescription,
      url: config.siteUrl,
      siteName: config.siteName,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: config.siteName,
        },
      ],
      locale: "zh_CN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: config.siteName,
      description: config.siteDescription,
      images: ["/twitter-image.png"],
      creator: "@snowblog",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "your-google-verification-code",
      yandex: "your-yandex-verification-code",
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="zh-CN" 
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#00D0FF" />
        <meta name="msapplication-TileColor" content="#00D0FF" />
        <meta name="theme-color" content="#F7FBFD" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="雪影白帽" />
      </head>
      
      <body className="min-h-screen bg-snow-50 font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AudioProvider>
            <CursorProvider>
              <ProgressBar />
              <WebGLSnow />
              <IceCrackEffect />
              
              <div className="relative flex min-h-screen flex-col">
                <SiteHeader />
                <main className="flex-1">{children}</main>
                <SiteFooter />
              </div>
              
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: "rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    color: "#0B1A2A",
                  },
                  success: {
                    iconTheme: {
                      primary: "#00D0FF",
                      secondary: "#F7FBFD",
                    },
                  },
                  error: {
                    iconTheme: {
                      primary: "#FF2A6D",
                      secondary: "#F7FBFD",
                    },
                  },
                }}
              />
            </CursorProvider>
          </AudioProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}