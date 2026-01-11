'use client';

import { useEffect, useRef } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface LatexRendererProps {
  content: string;
  displayMode?: boolean;
  className?: string;
}

export function LatexRenderer({ content, displayMode = false, className = '' }: LatexRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    try {
      // 检测内容中是否包含LaTeX公式
      const latexPattern = /\$\$(.+?)\$\$|\$(.+?)\$/g;
      
      if (latexPattern.test(content)) {
        // 替换LaTeX公式
        let html = content;
        
        // 处理块级公式 $$...$$
        html = html.replace(/\$\$(.+?)\$\$/g, (match, formula) => {
          try {
            return katex.renderToString(formula, {
              displayMode: true,
              throwOnError: false,
            });
          } catch (e) {
            console.error('LaTeX render error:', e);
            return match;
          }
        });
        
        // 处理行内公式 $...$
        html = html.replace(/\$(.+?)\$/g, (match, formula) => {
          try {
            return katex.renderToString(formula, {
              displayMode: false,
              throwOnError: false,
            });
          } catch (e) {
            console.error('LaTeX render error:', e);
            return match;
          }
        });
        
        containerRef.current.innerHTML = html;
      } else {
        // 没有LaTeX公式，直接显示文本
        containerRef.current.textContent = content;
      }
    } catch (error) {
      console.error('LaTeX rendering error:', error);
      containerRef.current.textContent = content;
    }
  }, [content, displayMode]);

  return <div ref={containerRef} className={className} />;
}

// 简单的LaTeX公式渲染组件（用于单个公式）
export function InlineMath({ formula, className = '' }: { formula: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    try {
      katex.render(formula, ref.current, {
        displayMode: false,
        throwOnError: false,
      });
    } catch (error) {
      console.error('LaTeX rendering error:', error);
      if (ref.current) {
        ref.current.textContent = formula;
      }
    }
  }, [formula]);

  return <span ref={ref} className={className} />;
}

// 块级LaTeX公式渲染组件
export function BlockMath({ formula, className = '' }: { formula: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    try {
      katex.render(formula, ref.current, {
        displayMode: true,
        throwOnError: false,
      });
    } catch (error) {
      console.error('LaTeX rendering error:', error);
      if (ref.current) {
        ref.current.textContent = formula;
      }
    }
  }, [formula]);

  return <div ref={ref} className={className} />;
}
