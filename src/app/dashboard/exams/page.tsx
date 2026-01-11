'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, FileText, Clock, Calendar } from 'lucide-react';
import type { ExamPaper } from '@/types';

export default function ExamsPage() {
  const router = useRouter();
  const [exams, setExams] = useState<ExamPaper[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExams();
  }, []);

  const loadExams = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await fetch('/api/exams', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('获取试卷列表失败');
      }

      const data = await response.json() as { exams: ExamPaper[] };
      setExams(data.exams);
    } catch (error) {
      console.error('Load exams error:', error);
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
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">试卷管理</h1>
            <p style={{ color: 'var(--text)' }}>查看和管理您的试卷</p>
          </div>
          <Link href="/dashboard/exams/generate">
            <Button variant="primary">
              <Plus className="h-5 w-5 mr-2" />
              生成试卷
            </Button>
          </Link>
        </div>

        {exams.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <FileText className="h-16 w-16 mx-auto mb-4" style={{ color: 'var(--border)' }} />
              <h3 className="text-xl font-semibold mb-2">暂无试卷</h3>
              <p className="mb-6" style={{ color: 'var(--text)' }}>
                开始生成您的第一份试卷
              </p>
              <Link href="/dashboard/exams/generate">
                <Button variant="primary">
                  <Plus className="h-5 w-5 mr-2" />
                  生成试卷
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {exams.map((exam) => (
              <ExamCard key={exam.id} exam={exam} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ExamCard({ exam }: { exam: ExamPaper }) {
  return (
    <Link href={`/dashboard/exams/${exam.id}`}>
      <Card className="h-full transition-all hover:scale-105 cursor-pointer">
        <CardContent className="p-6">
          <div className="mb-4">
            <h3 className="font-semibold text-lg mb-2">{exam.title}</h3>
            <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text)' }}>
              <span className="px-2 py-1 rounded" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                {exam.subject}
              </span>
              <span>{exam.gradeLevel}年级</span>
              <span>·</span>
              <span>{exam.examType}</span>
            </div>
          </div>
          
          <div className="space-y-2 text-sm" style={{ color: 'var(--text)' }}>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>{exam.questions?.length || 0} 道题</span>
              <span>·</span>
              <span>{exam.totalScore} 分</span>
            </div>
            {exam.timeLimit && (
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{exam.timeLimit} 分钟</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{new Date(exam.createdAt).toLocaleDateString('zh-CN')}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
