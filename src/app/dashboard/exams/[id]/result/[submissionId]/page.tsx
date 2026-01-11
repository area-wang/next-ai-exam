'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LatexRenderer } from '@/components/LatexRenderer';
import { CheckCircle, XCircle, TrendingUp, Clock, Target, Home, BookOpen } from 'lucide-react';
import type { ExamSubmission } from '@/types';

export default function ExamResultPage() {
  const params = useParams();
  const router = useRouter();
  
  const [result, setResult] = useState<ExamSubmission | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResult();
  }, [params.submissionId]);

  const loadResult = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      // TODO: 创建获取提交结果的 API
      // 暂时使用模拟数据
      const mockResult: ExamSubmission = {
        id: params.submissionId as string,
        examPaperId: params.id as string,
        userId: 'mock-user',
        answers: [],
        totalScore: 85,
        correctCount: 0,
        timeSpent: 45,
        submittedAt: new Date(),
      };
      
      setResult(mockResult);
    } catch (error) {
      console.error('Load result error:', error);
      alert('加载结果失败，请重试');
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

  if (!result) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>结果不存在</p>
      </div>
    );
  }

  const scorePercentage = (result.totalScore / 100) * 100; // 假设满分100
  const correctCount = result.correctCount;
  const wrongCount = result.answers.length - correctCount;

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Score Card */}
        <Card className="mb-8">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <div className="text-6xl font-bold mb-2" style={{ 
                color: scorePercentage >= 60 ? 'var(--success)' : 'var(--error)'
              }}>
                {result.totalScore}
              </div>
              <div className="text-2xl" style={{ color: 'var(--text)' }}>
                / 100 分
              </div>
            </div>

            <div className="mb-6">
              <div className="text-xl font-semibold mb-2">
                {scorePercentage >= 90 ? '优秀！' : 
                 scorePercentage >= 80 ? '良好！' : 
                 scorePercentage >= 60 ? '及格' : '需要加油'}
              </div>
              <p style={{ color: 'var(--text)' }}>
                {scorePercentage >= 90 ? '你的表现非常出色！' : 
                 scorePercentage >= 80 ? '继续保持，你做得很好！' : 
                 scorePercentage >= 60 ? '还有提升空间，继续努力！' : '多加练习，你一定能进步！'}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
              <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--background)' }}>
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle className="h-6 w-6" style={{ color: 'var(--success)' }} />
                </div>
                <div className="text-2xl font-bold mb-1">{correctCount}</div>
                <div className="text-sm" style={{ color: 'var(--text)' }}>答对</div>
              </div>
              
              <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--background)' }}>
                <div className="flex items-center justify-center mb-2">
                  <XCircle className="h-6 w-6" style={{ color: 'var(--error)' }} />
                </div>
                <div className="text-2xl font-bold mb-1">{wrongCount}</div>
                <div className="text-sm" style={{ color: 'var(--text)' }}>答错</div>
              </div>
              
              <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--background)' }}>
                <div className="flex items-center justify-center mb-2">
                  <Clock className="h-6 w-6" style={{ color: 'var(--primary)' }} />
                </div>
                <div className="text-2xl font-bold mb-1">{result.timeSpent}</div>
                <div className="text-sm" style={{ color: 'var(--text)' }}>分钟</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="mb-8 flex flex-wrap gap-4 justify-center">
          <Link href="/dashboard">
            <Button variant="outline">
              <Home className="h-5 w-5 mr-2" />
              返回首页
            </Button>
          </Link>
          <Link href="/dashboard/wrong-questions">
            <Button variant="outline">
              <Target className="h-5 w-5 mr-2" />
              查看错题
            </Button>
          </Link>
          <Link href="/dashboard/analytics">
            <Button variant="outline">
              <TrendingUp className="h-5 w-5 mr-2" />
              学习分析
            </Button>
          </Link>
          <Link href={`/dashboard/exams/${params.id}`}>
            <Button variant="primary">
              <BookOpen className="h-5 w-5 mr-2" />
              查看解析
            </Button>
          </Link>
        </div>

        {/* Detailed Results */}
        {result.answers.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">答题详情</h2>
            <div className="space-y-4">
              {result.answers.map((answer, index) => (
                <Card key={answer.questionId}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-semibold">第 {index + 1} 题</span>
                        {answer.isCorrect ? (
                          <CheckCircle className="h-6 w-6" style={{ color: 'var(--success)' }} />
                        ) : (
                          <XCircle className="h-6 w-6" style={{ color: 'var(--error)' }} />
                        )}
                      </div>
                      <span className="font-semibold">
                        {answer.score} 分
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="font-medium">你的答案：</span>
                        <span className={answer.isCorrect ? '' : 'text-red-600'}>
                          {answer.userAnswer || '未作答'}
                        </span>
                      </div>
                      
                      {!answer.isCorrect && (
                        <div>
                          <span className="font-medium">正确答案：</span>
                          <span style={{ color: 'var(--success)' }}>
                            {/* TODO: 从题目中获取正确答案 */}
                            [正确答案]
                          </span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
