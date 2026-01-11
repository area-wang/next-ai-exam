'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LatexRenderer } from '@/components/LatexRenderer';
import { Clock, FileText, Download, Play } from 'lucide-react';
import type { ExamPaper } from '@/types';

export default function ExamDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [exam, setExam] = useState<ExamPaper | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExam();
  }, [params.id]);

  const loadExam = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await fetch(`/api/exams/${params.id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('获取试卷失败');
      }

      const data = await response.json() as { exam: ExamPaper };
      setExam(data.exam);
    } catch (error) {
      console.error('Load exam error:', error);
      alert('加载试卷失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleStartExam = () => {
    router.push(`/dashboard/exams/${params.id}/take`);
  };

  const handleExportPDF = async () => {
    // TODO: 实现PDF导出
    alert('PDF导出功能开发中');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>加载中...</p>
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>试卷不存在</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">{exam.title}</h1>
          <div className="flex flex-wrap gap-4 items-center text-sm" style={{ color: 'var(--text)' }}>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                {exam.subject}
              </span>
              <span>{exam.gradeLevel}</span>
              <span>·</span>
              <span>{exam.examType}</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>{exam.questions.length} 道题</span>
            </div>
            <div className="flex items-center gap-2">
              <span>总分：{exam.totalScore} 分</span>
            </div>
            {exam.timeLimit && (
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{exam.timeLimit} 分钟</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mb-8 flex gap-4">
          <Button variant="primary" size="lg" onClick={handleStartExam}>
            <Play className="h-5 w-5 mr-2" />
            开始答题
          </Button>
          <Button variant="outline" size="lg" onClick={handleExportPDF}>
            <Download className="h-5 w-5 mr-2" />
            导出PDF
          </Button>
        </div>

        {/* Questions Preview */}
        <div>
          <h2 className="text-2xl font-bold mb-4">题目预览</h2>
          <div className="space-y-6">
            {exam.questions.map((question, index) => (
              <Card key={question.id}>
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="flex items-start justify-between mb-2">
                      <span className="font-semibold">
                        {index + 1}. {question.type}
                      </span>
                      <span className="text-sm px-2 py-1 rounded" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                        {question.score} 分
                      </span>
                    </div>
                    <LatexRenderer content={question.content} className="text-base leading-relaxed" />
                  </div>
                  
                  {question.options && (
                    <div className="mb-4 space-y-2">
                      {question.options.map((option, idx) => (
                        <div key={idx} className="p-3 rounded border" style={{ borderColor: 'var(--border)' }}>
                          {String.fromCharCode(65 + idx)}. {option}
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="text-sm" style={{ color: 'var(--text)' }}>
                    <p className="mb-1">
                      <span className="font-medium">知识点：</span>
                      {question.knowledgePoints.join('、')}
                    </p>
                    <p>
                      <span className="font-medium">难度：</span>
                      {question.difficulty === 'easy' ? '简单' : question.difficulty === 'medium' ? '中等' : '困难'}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
