'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { TrendingUp, Target, Clock, BookOpen, Award } from 'lucide-react';

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'semester'>('month');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [timeRange]);

  const loadAnalytics = async () => {
    try {
      // TODO: 从API获取分析数据
      setLoading(false);
    } catch (error) {
      console.error('Load analytics error:', error);
      setLoading(false);
    }
  };

  // 模拟数据
  const stats = {
    totalExams: 15,
    averageScore: 85,
    totalStudyTime: 450, // 分钟
    wrongQuestionsCount: 23,
    improvementRate: 12, // 百分比
  };

  const scoresTrend = [
    { date: '1/1', score: 75 },
    { date: '1/5', score: 78 },
    { date: '1/10', score: 82 },
    { date: '1/15', score: 85 },
    { date: '1/20', score: 88 },
  ];

  const knowledgeMastery = [
    { name: '加减法', level: 95 },
    { name: '乘除法', level: 88 },
    { name: '分数', level: 75 },
    { name: '几何', level: 82 },
    { name: '方程', level: 70 },
  ];

  const questionTypeAccuracy = [
    { type: '选择题', accuracy: 92 },
    { type: '填空题', accuracy: 85 },
    { type: '计算题', accuracy: 78 },
    { type: '应用题', accuracy: 72 },
  ];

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
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">学习分析</h1>
            <p style={{ color: 'var(--text)' }}>查看您的学习数据和进步趋势</p>
          </div>

          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-4 py-2 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border)' }}
          >
            <option value="week">最近一周</option>
            <option value="month">最近一月</option>
            <option value="semester">本学期</option>
          </select>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 mb-8">
          <StatCard
            icon={<BookOpen className="h-6 w-6" />}
            label="完成试卷"
            value={stats.totalExams}
            unit="份"
            color="var(--primary)"
          />
          <StatCard
            icon={<Award className="h-6 w-6" />}
            label="平均分"
            value={stats.averageScore}
            unit="分"
            color="var(--primary)"
          />
          <StatCard
            icon={<Clock className="h-6 w-6" />}
            label="学习时长"
            value={Math.floor(stats.totalStudyTime / 60)}
            unit="小时"
            color="var(--primary)"
          />
          <StatCard
            icon={<Target className="h-6 w-6" />}
            label="错题数"
            value={stats.wrongQuestionsCount}
            unit="道"
            color="var(--cta)"
          />
          <StatCard
            icon={<TrendingUp className="h-6 w-6" />}
            label="进步率"
            value={stats.improvementRate}
            unit="%"
            color="var(--primary)"
            trend="up"
          />
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2 mb-6">
          {/* Score Trend */}
          <Card>
            <CardHeader>
              <CardTitle>成绩趋势</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between gap-2">
                {scoresTrend.map((point, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full rounded-t transition-all hover:opacity-80"
                      style={{
                        height: `${(point.score / 100) * 100}%`,
                        backgroundColor: 'var(--primary)',
                      }}
                    />
                    <div className="mt-2 text-xs" style={{ color: 'var(--text)' }}>
                      {point.date}
                    </div>
                    <div className="text-sm font-medium">{point.score}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Question Type Accuracy */}
          <Card>
            <CardHeader>
              <CardTitle>题型正确率</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {questionTypeAccuracy.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{item.type}</span>
                      <span className="text-sm font-medium">{item.accuracy}%</span>
                    </div>
                    <div className="h-2 rounded-full" style={{ backgroundColor: 'var(--border)' }}>
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${item.accuracy}%`,
                          backgroundColor: item.accuracy >= 80 ? 'var(--primary)' : 'var(--cta)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Knowledge Mastery */}
        <Card>
          <CardHeader>
            <CardTitle>知识点掌握度</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {knowledgeMastery.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="relative inline-flex items-center justify-center w-24 h-24 mb-2">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="var(--border)"
                        strokeWidth="8"
                        fill="none"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="var(--primary)"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 40}`}
                        strokeDashoffset={`${2 * Math.PI * 40 * (1 - item.level / 100)}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold">{item.level}%</span>
                    </div>
                  </div>
                  <div className="text-sm font-medium">{item.name}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  unit,
  color,
  trend,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  unit: string;
  color: string;
  trend?: 'up' | 'down';
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-3">
          <div style={{ color }}>{icon}</div>
          {trend && (
            <TrendingUp
              className="h-4 w-4"
              style={{ color: trend === 'up' ? 'var(--primary)' : 'var(--cta)' }}
            />
          )}
        </div>
        <div className="text-2xl font-bold mb-1">
          {value}
          <span className="text-base font-normal ml-1" style={{ color: 'var(--text)' }}>
            {unit}
          </span>
        </div>
        <div className="text-sm" style={{ color: 'var(--text)' }}>
          {label}
        </div>
      </CardContent>
    </Card>
  );
}
