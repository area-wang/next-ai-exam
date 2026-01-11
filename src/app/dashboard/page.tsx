'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, FileText, Target, TrendingUp, Coins, Plus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const [userData, setUserData] = useState({
    name: '学生',
    virtualCurrency: 0,
    stats: {
      totalExams: 0,
      wrongQuestions: 0,
      averageScore: 0,
      studyTime: 0,
    },
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await fetch('/api/user/me', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        // 如果是 401 未授权,说明 token 无效,需要重新登录
        if (response.status === 401) {
          localStorage.removeItem('token');
          router.push('/login');
          return;
        }
        throw new Error('获取用户信息失败');
      }

      const data = await response.json() as { user: { name: string; virtualCurrency: number } };
      setUserData({
        name: data.user.name,
        virtualCurrency: data.user.virtualCurrency,
        stats: {
          totalExams: 0, // TODO: 从统计API获取
          wrongQuestions: 0,
          averageScore: 0,
          studyTime: 0,
        },
      });
    } catch (error) {
      console.error('Load user data error:', error);
      // 其他错误不重定向,只是显示错误
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>加载中...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">欢迎回来，{userData.name}！</h1>
          <div className="flex items-center gap-2">
            <Coins className="h-5 w-5" style={{ color: 'var(--cta)' }} />
            <span className="text-lg font-medium">虚拟币余额: {userData.virtualCurrency}</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <QuickActionCard
            href="/dashboard/exams/generate"
            icon={<Plus className="h-6 w-6" />}
            title="生成试卷"
            description="AI智能生成试题"
          />
          <QuickActionCard
            href="/dashboard/wrong-questions"
            icon={<Target className="h-6 w-6" />}
            title="错题本"
            description="查看和管理错题"
          />
          <QuickActionCard
            href="/dashboard/analytics"
            icon={<TrendingUp className="h-6 w-6" />}
            title="学习分析"
            description="查看学习数据"
          />
          <QuickActionCard
            href="/dashboard/history"
            icon={<FileText className="h-6 w-6" />}
            title="历史记录"
            description="查看答题历史"
          />
        </div>

        {/* Stats Overview */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">学习概况</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="完成试卷"
              value={userData.stats.totalExams}
              unit="份"
              icon={<FileText className="h-5 w-5" />}
            />
            <StatCard
              label="错题数量"
              value={userData.stats.wrongQuestions}
              unit="道"
              icon={<Target className="h-5 w-5" />}
            />
            <StatCard
              label="平均分"
              value={userData.stats.averageScore}
              unit="分"
              icon={<TrendingUp className="h-5 w-5" />}
            />
            <StatCard
              label="学习时长"
              value={userData.stats.studyTime}
              unit="分钟"
              icon={<BookOpen className="h-5 w-5" />}
            />
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-2xl font-bold mb-4">最近活动</h2>
          <Card>
            <CardContent className="py-8 text-center" style={{ color: 'var(--text)' }}>
              <p>暂无活动记录</p>
              <p className="mt-2 text-sm">开始生成试卷来记录您的学习进度</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function QuickActionCard({
  href,
  icon,
  title,
  description,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Link href={href}>
      <Card className="h-full transition-all hover:scale-105 cursor-pointer">
        <CardContent className="flex flex-col items-center text-center p-6">
          <div className="mb-3" style={{ color: 'var(--primary)' }}>
            {icon}
          </div>
          <h3 className="font-semibold mb-1">{title}</h3>
          <p className="text-sm" style={{ color: 'var(--text)' }}>
            {description}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}

function StatCard({
  label,
  value,
  unit,
  icon,
}: {
  label: string;
  value: number;
  unit: string;
  icon: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm" style={{ color: 'var(--text)' }}>
            {label}
          </span>
          <div style={{ color: 'var(--primary)' }}>{icon}</div>
        </div>
        <div className="text-2xl font-bold">
          {value}
          <span className="text-base font-normal ml-1" style={{ color: 'var(--text)' }}>
            {unit}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
