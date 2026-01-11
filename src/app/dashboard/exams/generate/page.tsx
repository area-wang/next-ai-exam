'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Sparkles, Plus, Trash2 } from 'lucide-react';
import type { Subject, GradeLevel, ExamType, QuestionType } from '@/types';

const subjects: Subject[] = ['数学', '语文', '英语', '物理', '化学', '生物', '历史', '地理', '政治'];
const examTypes: ExamType[] = ['单元测试', '专项训练', '期中考试', '期末考试', '小升初', '中考', '模拟考试', '周测', '月考'];

const questionTypesBySubject: Record<Subject, QuestionType[]> = {
  '数学': ['选择题', '填空题', '计算题', '应用题', '证明题'],
  '语文': ['选择题', '填空题', '阅读理解', '作文', '古诗词鉴赏'],
  '英语': ['选择题', '填空题', '阅读理解', '完形填空', '作文', '听力'],
  '物理': ['选择题', '填空题', '实验题', '计算题', '作图题'],
  '化学': ['选择题', '填空题', '实验题', '计算题'],
  '生物': ['选择题', '填空题', '实验题'],
  '历史': ['选择题', '填空题', '材料分析题'],
  '地理': ['选择题', '填空题', '读图题'],
  '政治': ['选择题', '填空题', '材料分析题'],
};

interface QuestionTypeConfig {
  type: QuestionType;
  count: number;
  score: number;
}

export default function GenerateExamPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [subject, setSubject] = useState<Subject>('数学');
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>(5);
  const [examType, setExamType] = useState<ExamType>('单元测试');
  const [timeLimit, setTimeLimit] = useState<number>(60);
  const [questionTypes, setQuestionTypes] = useState<QuestionTypeConfig[]>([
    { type: '选择题', count: 10, score: 20 },
    { type: '填空题', count: 10, score: 30 },
  ]);

  const availableQuestionTypes = questionTypesBySubject[subject];
  const totalScore = questionTypes.reduce((sum, qt) => sum + qt.score, 0);

  const addQuestionType = () => {
    const unusedTypes = availableQuestionTypes.filter(
      type => !questionTypes.some(qt => qt.type === type)
    );
    if (unusedTypes.length > 0) {
      setQuestionTypes([...questionTypes, { type: unusedTypes[0], count: 5, score: 10 }]);
    }
  };

  const removeQuestionType = (index: number) => {
    setQuestionTypes(questionTypes.filter((_, i) => i !== index));
  };

  const updateQuestionType = (index: number, field: keyof QuestionTypeConfig, value: any) => {
    const updated = [...questionTypes];
    updated[index] = { ...updated[index], [field]: value };
    setQuestionTypes(updated);
  };

  const handleSubjectChange = (newSubject: Subject) => {
    setSubject(newSubject);
    // 重置题型配置
    const defaultTypes = questionTypesBySubject[newSubject].slice(0, 2);
    setQuestionTypes(
      defaultTypes.map(type => ({ type, count: 10, score: 25 }))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (questionTypes.length === 0) {
      setError('请至少添加一种题型');
      return;
    }

    if (totalScore !== 100) {
      setError(`总分必须为100分，当前为${totalScore}分`);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/exams/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          gradeLevel,
          examType,
          timeLimit,
          questionTypes,
        }),
      });

      if (!response.ok) {
        const data = await response.json() as { error?: string };
        throw new Error(data.error || '生成失败');
      }

      const data = await response.json() as { examId: string };
      router.push(`/dashboard/exams/${data.examId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : '生成失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">生成试卷</h1>
          <p style={{ color: 'var(--text)' }}>配置试卷参数，AI将为您生成高质量试题</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-6 w-6" style={{ color: 'var(--primary)' }} />
              试卷配置
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 基础信息 */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">科目</label>
                  <select
                    value={subject}
                    onChange={(e) => handleSubjectChange(e.target.value as Subject)}
                    className="w-full rounded-lg border px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                    style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border)' }}
                  >
                    {subjects.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">年级</label>
                  <select
                    value={gradeLevel}
                    onChange={(e) => setGradeLevel(Number(e.target.value) as GradeLevel)}
                    className="w-full rounded-lg border px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                    style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border)' }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(grade => (
                      <option key={grade} value={grade}>{grade}年级</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">试卷类型</label>
                  <select
                    value={examType}
                    onChange={(e) => setExamType(e.target.value as ExamType)}
                    className="w-full rounded-lg border px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                    style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border)' }}
                  >
                    {examTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">答题时长（分钟）</label>
                  <input
                    type="number"
                    value={timeLimit}
                    onChange={(e) => setTimeLimit(Number(e.target.value))}
                    min="10"
                    max="180"
                    className="w-full rounded-lg border px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                    style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border)' }}
                  />
                </div>
              </div>

              {/* 题型配置 */}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <label className="text-sm font-medium">题型配置</label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addQuestionType}
                    disabled={questionTypes.length >= availableQuestionTypes.length}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    添加题型
                  </Button>
                </div>

                <div className="space-y-3">
                  {questionTypes.map((qt, index) => (
                    <div key={index} className="flex gap-3 items-end">
                      <div className="flex-1">
                        <label className="mb-1 block text-xs">题型</label>
                        <select
                          value={qt.type}
                          onChange={(e) => updateQuestionType(index, 'type', e.target.value)}
                          className="w-full rounded-lg border px-3 py-2 text-sm"
                          style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border)' }}
                        >
                          {availableQuestionTypes.map(type => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                      <div className="w-24">
                        <label className="mb-1 block text-xs">数量</label>
                        <input
                          type="number"
                          value={qt.count}
                          onChange={(e) => updateQuestionType(index, 'count', Number(e.target.value))}
                          min="1"
                          max="50"
                          className="w-full rounded-lg border px-3 py-2 text-sm"
                          style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border)' }}
                        />
                      </div>
                      <div className="w-24">
                        <label className="mb-1 block text-xs">分值</label>
                        <input
                          type="number"
                          value={qt.score}
                          onChange={(e) => updateQuestionType(index, 'score', Number(e.target.value))}
                          min="1"
                          max="100"
                          className="w-full rounded-lg border px-3 py-2 text-sm"
                          style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border)' }}
                        />
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeQuestionType(index)}
                        disabled={questionTypes.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: totalScore === 100 ? 'rgba(13, 148, 136, 0.1)' : 'rgba(234, 88, 12, 0.1)' }}>
                  <p className="text-sm font-medium">
                    总分：{totalScore} 分
                    {totalScore !== 100 && (
                      <span className="ml-2 text-xs" style={{ color: 'var(--cta)' }}>
                        （需要调整为100分）
                      </span>
                    )}
                  </p>
                </div>
              </div>

              {error && (
                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <div className="flex gap-4">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  disabled={loading || totalScore !== 100}
                >
                  {loading ? '生成中...' : '生成试卷'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => router.back()}
                >
                  取消
                </Button>
              </div>

              <p className="text-xs text-center" style={{ color: 'var(--text)' }}>
                生成试卷将消耗 10 虚拟币
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
