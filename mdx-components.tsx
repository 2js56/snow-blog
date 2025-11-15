import type { MDXComponents } from "mdx/types";
import SnowFlakeDivider from "@/components/snow/SnowFlakeDivider";
import { CVECard } from "@/components/snow/GlacierCard";
import { HackerBadge } from "@/components/snow/HackerBadge";
import Image from "next/image";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // 自定义组件
    SnowFlakeDivider,
    CVECard,
    HackerBadge,
    
    // 图片组件优化
    img: (props) => (
      <Image
        {...props}
        src={props.src || ""}
        alt={props.alt || ""}
        width={props.width ? parseInt(props.width as string) : 800}
        height={props.height ? parseInt(props.height as string) : 400}
        className="rounded-lg shadow-lg my-4"
      />
    ),
    
    // 代码块样式
    pre: ({ children }) => (
      <pre className="bg-snow-100 dark:bg-night-800 p-4 rounded-lg overflow-x-auto my-4">
        {children}
      </pre>
    ),
    
    // 行内代码
    code: ({ children }) => (
      <code className="bg-snow-200 dark:bg-night-700 px-2 py-1 rounded text-sm font-mono">
        {children}
      </code>
    ),
    
    // 标题样式
    h1: ({ children }) => (
      <h1 className="text-3xl font-bold text-gradient mb-6">
        {children}
      </h1>
    ),
    
    h2: ({ children }) => (
      <h2 className="text-2xl font-semibold text-snow-800 dark:text-snow-200 mb-4 mt-8">
        {children}
      </h2>
    ),
    
    h3: ({ children }) => (
      <h3 className="text-xl font-medium text-snow-700 dark:text-snow-300 mb-3 mt-6">
        {children}
      </h3>
    ),
    
    // 段落样式
    p: ({ children }) => (
      <p className="text-snow-700 dark:text-snow-300 leading-relaxed mb-4">
        {children}
      </p>
    ),
    
    // 列表样式
    ul: ({ children }) => (
      <ul className="list-disc list-inside text-snow-700 dark:text-snow-300 mb-4 space-y-2">
        {children}
      </ul>
    ),
    
    ol: ({ children }) => (
      <ol className="list-decimal list-inside text-snow-700 dark:text-snow-300 mb-4 space-y-2">
        {children}
      </ol>
    ),
    
    // 引用样式
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-ice-400 pl-4 italic text-snow-600 dark:text-snow-400 my-4">
        {children}
      </blockquote>
    ),
    
    // 表格样式
    table: ({ children }) => (
      <div className="overflow-x-auto my-4">
        <table className="min-w-full bg-snow-50 dark:bg-night-800 rounded-lg">
          {children}
        </table>
      </div>
    ),
    
    th: ({ children }) => (
      <th className="px-6 py-3 bg-snow-100 dark:bg-night-700 text-left text-xs font-medium text-snow-700 dark:text-snow-300 uppercase tracking-wider">
        {children}
      </th>
    ),
    
    td: ({ children }) => (
      <td className="px-6 py-4 whitespace-nowrap text-sm text-snow-700 dark:text-snow-300">
        {children}
      </td>
    ),
    
    // 链接样式
    a: ({ children, href }) => (
      <a 
        href={href}
        className="text-ice-500 hover:text-ice-600 underline transition-colors"
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
    
    ...components,
  };
}