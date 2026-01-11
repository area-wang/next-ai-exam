'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { History, FileText, Calendar, Clock, TrendingUp } from 'lucide-react';

export default function HistoryPage() {
  const router = useRouter();
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'exams' | 'practice'>('all');

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      // TODO: 从 API 获取历史记录
      // 模拟数据
      const mockHistory = [
        {
          id: '1',
          type: 'exam',
          title: '数学 期中考试',
          score: 85,
          totalScore: 100,
          date: new Date('2024-01-15'),
          duration: 45,
        },
        {
          id: '2',
          type: 'exam',
          title: '语文 单元测试',
          score: 92,
          totalScore: 100,
          date: new Date('2024-01-10'),
          duration: 30,
        },
        {
          id: '3',
          type: 'practice',
          title: '错题专练',
          score: 78,
          totalScore: 100,
          date: new Date('2024-01-08'),
          duration: 20,
        },
      ];

      setHistory(mockHistory);
    } catch (error) {
      console.error('Load history error:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredHistory = history.filter(item => {
    if (filter === 'all') return true;
    return item.type === filter.replace('s', '');
  });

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
          <h1 className="text-3xl font-bold mb-2">历史记录</h1>
          <p style={{ color: 'var(--text)' }}>查看您的答题历史和学习轨迹</p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex gap-2">
          <Button
            variant={filter === 'all' ? 'primary' : 'outline'}
            onClick={() => setFilter('all')}
          >
            全部
          </Button>
          <Button
            variant={filter === 'exams' ? 'primary' : 'outline'}
            onClick={() => setFilter('exams')}
          >
            试卷
          </Button>
          <Button
            variant={filter === 'practice' ? 'primary' : 'outline'}
            onClick={() => setFilter('practice')}
          >
            练习
          </Button>
        </div>

        {/* History List */}
        {filteredHistory.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <History className="h-16 w-16 mx-auto mb-4" style={{ color: 'var(--border)' }} />
              <h3 className="text-xl font-semibold mb-2">暂无历史记录</h3>
              <p className="mb-6" style={{ color: 'var(--text)' }}>
                开始答题来记录您的学习历程
              </p>
              <Link href="/dashboard/exams/generate">
                <Button variant="primary">生成试卷</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredHistory.map((item) => (
              <Card key={item.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <FileText className="h-5 w-5" style={{ color: 'var(--primary)' }} />
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <span
                          className="px-2 py-1 rounded text-xs"
                          style={{
                            backgroundColor: item.type === 'exam' ? 'var(--primary)' : 'var(--secondary)',
                            color: 'white',
                          }}
                        >
                          {item.type === 'exam' ? '试卷' : '练习'}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm" style={{ color: 'var(--text)' }}>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4" />
                          <span>
                            得分：
                            <span className="font-semibold" style={{ color: 'var(--primary)' }}>
                              {item.score}
                            </span>
                            /{item.totalScore}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{item.date.toLocaleDateString('zh-CN')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{item.duration} 分钟</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div
                        className="text-3xl font-bold"
                        style={{
                          color: item.score / item.totalScore >= 0.6 ? 'var(--success)' : 'var(--error)',
                        }}
                      >
                        {Math.round((item.score / item.totalScore) * 100)}%
                      </div>
                      <Link href={`/dashboard/exams/${item.id}`}>
                        <Button variant="outline" size="sm">
                          查看详情
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
