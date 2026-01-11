'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { LatexRenderer } from '@/components/LatexRenderer';
import { Clock, AlertCircle, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ExamPaper, Answer } from '@/types';

export default function TakeExamPage() {
  const params = useParams();
  const router = useRouter();
  
  const [exam, setExam] = useState<ExamPaper | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0); // 秒
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExam();
  }, [params.id]);

  useEffect(() => {
    if (timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining]);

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
      
      if (data.exam.timeLimit) {
        setTimeRemaining(data.exam.timeLimit * 60); // 转换为秒
      }
    } catch (error) {
      console.error('Load exam error:', error);
      alert('加载试卷失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleAutoSubmit = async () => {
    alert('时间到！试卷将自动提交');
    await handleSubmit();
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const answersList: Answer[] = exam!.questions.map(q => ({
        questionId: q.id,
        userAnswer: answers[q.id] || '',
        isCorrect: false,
        score: 0,
      }));

      const response = await fetch(`/api/exams/${params.id}/submit`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ answers: answersList }),
      });

      if (!response.ok) {
        throw new Error('提交失败');
      }

      const data = await response.json() as { submissionId: string };
      router.push(`/dashboard/exams/${params.id}/result/${data.submissionId}`);
    } catch (error) {
      console.error('Submit error:', error);
      alert('提交失败，请重试');
    } finally {
      setIsSubmitting(false);
      setShowConfirmDialog(false);
    }
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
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

  const currentQuestion = exam.questions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).filter(k => answers[k]).length;
  const progress = (answeredCount / exam.questions.length) * 100;

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-6 sticky top-0 z-10 p-4 rounded-lg" style={{ backgroundColor: 'var(--background)' }}>
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">{exam.title}</h1>
            {exam.timeLimit && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ 
                backgroundColor: timeRemaining < 300 ? 'var(--error)' : 'var(--primary)',
                color: 'white'
              }}>
                <Clock className="h-5 w-5" />
                <span className="text-lg font-mono">{formatTime(timeRemaining)}</span>
              </div>
            )}
          </div>
          
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>答题进度: {answeredCount} / {exam.questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
              <div 
                className="h-full transition-all duration-300" 
                style={{ 
                  width: `${progress}%`,
                  backgroundColor: 'var(--primary)'
                }}
              />
            </div>
          </div>
        </div>

        {/* Question */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-lg font-semibold">
                    第 {currentQuestionIndex + 1} 题 / {exam.questions.length}
                  </span>
                  <span className="ml-4 px-3 py-1 rounded text-sm" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                    {currentQuestion.type}
                  </span>
                </div>
                <span className="text-lg font-semibold">{currentQuestion.score} 分</span>
              </div>
              
              <LatexRenderer 
                content={currentQuestion.content} 
                className="text-lg leading-relaxed mb-6"
              />

              {/* Answer Input */}
              {currentQuestion.type === '选择题' && currentQuestion.options && (
                <div className="space-y-3">
                  {currentQuestion.options.map((option, idx) => {
                    const optionKey = String.fromCharCode(65 + idx);
                    const isSelected = answers[currentQuestion.id] === optionKey;
                    
                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswerChange(currentQuestion.id, optionKey)}
                        className="w-full p-4 rounded-lg border-2 text-left transition-all"
                        style={{
                          borderColor: isSelected ? 'var(--primary)' : 'var(--border)',
                          backgroundColor: isSelected ? 'var(--primary-light)' : 'transparent',
                        }}
                      >
                        <span className="font-semibold mr-3">{optionKey}.</span>
                        {option}
                      </button>
                    );
                  })}
                </div>
              )}

              {(currentQuestion.type === '填空题' || currentQuestion.type === '简答题' || currentQuestion.type === '解答题') && (
                <textarea
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                  placeholder="请输入答案..."
                  className="w-full p-4 rounded-lg border-2 min-h-[120px]"
                  style={{ borderColor: 'var(--border)' }}
                />
              )}
            </div>

            {/* Answer Status */}
            <div className="flex items-center gap-2 text-sm">
              {answers[currentQuestion.id] ? (
                <>
                  <CheckCircle className="h-5 w-5" style={{ color: 'var(--success)' }} />
                  <span style={{ color: 'var(--success)' }}>已作答</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-5 w-5" style={{ color: 'var(--warning)' }} />
                  <span style={{ color: 'var(--warning)' }}>未作答</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
            disabled={currentQuestionIndex === 0}
          >
            <ChevronLeft className="h-5 w-5 mr-2" />
            上一题
          </Button>

          {currentQuestionIndex === exam.questions.length - 1 ? (
            <Button
              variant="primary"
              size="lg"
              onClick={() => setShowConfirmDialog(true)}
            >
              提交试卷
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={() => setCurrentQuestionIndex(prev => Math.min(exam.questions.length - 1, prev + 1))}
            >
              下一题
              <ChevronRight className="h-5 w-5 ml-2" />
            </Button>
          )}
        </div>

        {/* Question Navigator */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">答题卡</h3>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {exam.questions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className="aspect-square rounded-lg font-semibold transition-all"
                  style={{
                    backgroundColor: idx === currentQuestionIndex 
                      ? 'var(--primary)' 
                      : answers[q.id] 
                        ? 'var(--success)' 
                        : 'var(--border)',
                    color: idx === currentQuestionIndex || answers[q.id] ? 'white' : 'var(--text)',
                  }}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Confirm Dialog */}
        {showConfirmDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-md w-full">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">确认提交</h3>
                <p className="mb-6" style={{ color: 'var(--text)' }}>
                  您已完成 {answeredCount} / {exam.questions.length} 道题目。
                  {answeredCount < exam.questions.length && (
                    <span className="block mt-2" style={{ color: 'var(--warning)' }}>
                      还有 {exam.questions.length - answeredCount} 道题未作答，确定要提交吗？
                    </span>
                  )}
                </p>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowConfirmDialog(false)}
                  >
                    继续答题
                  </Button>
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? '提交中...' : '确认提交'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
