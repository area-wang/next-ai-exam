import Link from 'next/link';
import { BookOpen, Brain, FileText, TrendingUp, Target, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              <span className="block">智能试题生成</span>
              <span className="block" style={{ color: 'var(--primary)' }}>
                AI驱动的个性化学习
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl" style={{ color: 'var(--text)' }}>
              为1-9年级学生提供专业的试题生成、智能阅卷、错题管理和学习分析服务
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Link
                href="/register"
                className="rounded-full px-8 py-3 text-base font-medium text-white transition-all hover:opacity-90 cursor-pointer"
                style={{ backgroundColor: 'var(--cta)' }}
              >
                立即开始
              </Link>
              <Link
                href="/login"
                className="rounded-full border-2 px-8 py-3 text-base font-medium transition-all hover:bg-white/10 cursor-pointer"
                style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}
              >
                登录账户
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold sm:text-4xl mb-12">
            核心功能
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Sparkles className="h-8 w-8" />}
              title="AI智能生成试题"
              description="支持多种试卷类型，自动生成符合年级和知识点的高质量试题"
            />
            <FeatureCard
              icon={<Brain className="h-8 w-8" />}
              title="自动阅卷批改"
              description="AI自动批改客观题和主观题，提供详细的答案解析和评分"
            />
            <FeatureCard
              icon={<FileText className="h-8 w-8" />}
              title="在线答题考试"
              description="模拟真实考试环境，支持倒计时、自动提交和成绩统计"
            />
            <FeatureCard
              icon={<Target className="h-8 w-8" />}
              title="错题本管理"
              description="自动收集错题，支持筛选、导出和举一反三练习"
            />
            <FeatureCard
              icon={<TrendingUp className="h-8 w-8" />}
              title="学习进度追踪"
              description="可视化学习数据，生成个性化学习报告和知识点图谱"
            />
            <FeatureCard
              icon={<BookOpen className="h-8 w-8" />}
              title="AI对话辅导"
              description="针对错题进行多轮对话辅导，深入理解知识点"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-2xl p-12 text-center" style={{ backgroundColor: 'var(--card-bg)' }}>
          <h2 className="text-3xl font-bold sm:text-4xl mb-4">
            开始您的智能学习之旅
          </h2>
          <p className="text-lg mb-8" style={{ color: 'var(--text)' }}>
            注册即送100虚拟币，立即体验AI驱动的个性化学习
          </p>
          <Link
            href="/register"
            className="inline-block rounded-full px-8 py-3 text-base font-medium text-white transition-all hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: 'var(--cta)' }}
          >
            免费注册
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm" style={{ color: 'var(--text)' }}>
            © 2025 智能试题生成平台. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div
      className="rounded-xl p-6 transition-all hover:shadow-lg cursor-pointer"
      style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border)' }}
    >
      <div className="mb-4" style={{ color: 'var(--primary)' }}>
        {icon}
      </div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p style={{ color: 'var(--text)' }}>{description}</p>
    </div>
  );
}
