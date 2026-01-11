'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { LatexRenderer } from '@/components/LatexRenderer';
import { Target, Search, CheckCircle, Trash2, BookOpen } from 'lucide-react';
import type { WrongQuestion, Subject } from '@/types';

export default function WrongQuestionsPage() {
  const router = useRouter();
  const [wrongQuestions, setWrongQuestions] = useState<WrongQuestion[]>([]);
  const [filteredQuestions, setFilteredQuestions] = useState<WrongQuestion[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<Subject | 'all'>('all');
  const [showMastered, setShowMastered] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWrongQuestions();
  }, []);

  useEffect(() => {
    filterQuestions();
  }, [wrongQuestions, searchTerm, selectedSubject, showMastered]);

  const loadWrongQuestions = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await fetch('/api/wrong-questions', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('获取错题失败');
      }

      const data = await response.json() as { wrongQuestions: WrongQuestion[] };
      setWrongQuestions(data.wrongQuestions);
    } catch (error) {
      console.error('Load wrong questions error:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterQuestions = () => {
    let filtered = wrongQuestions;

    // 按科目筛选
    if (selectedSubject !== 'all') {
      filtered = filtered.filter(wq => wq.question.subject === selectedSubject);
    }

    // 按掌握状态筛选
    if (!showMastered) {
      filtered = filtered.filter(wq => !wq.isMastered);
    }

    // 按搜索词筛选
    if (searchTerm) {
      filtered = filtered.filter(wq => 
        wq.question.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wq.question.knowledgePoints.some(kp => kp.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredQuestions(filtered);
  };

  const handleMarkMastered = async (id: string, isMastered: boolean) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch(`/api/wrong-questions/${id}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isMastered }),
      });

      if (!response.ok) {
        throw new Error('更新失败');
      }

      // 更新本地状态
      setWrongQuestions(prev => 
        prev.map(wq => wq.id === id ? { ...wq, isMastered } : wq)
      );
    } catch (error) {
      console.error('Mark mastered error:', error);
      alert('操作失败，请重试');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这道错题吗？')) return;

    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch(`/api/wrong-questions/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('删除失败');
      }

      // 更新本地状态
      setWrongQuestions(prev => prev.filter(wq => wq.id !== id));
    } catch (error) {
      console.error('Delete error:', error);
      alert('删除失败，请重试');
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
          <h1 className="text-3xl font-bold mb-2">错题本</h1>
          <p style={{ color: 'var(--text)' }}>
            共 {wrongQuestions.length} 道错题，已掌握 {wrongQuestions.filter(wq => wq.isMastered).length} 道
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5" style={{ color: 'var(--text)' }} />
              <Input
                type="text"
                placeholder="搜索题目或知识点..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value as Subject | 'all')}
            className="px-4 py-2 rounded-lg border"
            style={{ borderColor: 'var(--border)' }}
          >
            <option value="all">全部科目</option>
            <option value="数学">数学</option>
            <option value="语文">语文</option>
            <option value="英语">英语</option>
            <option value="物理">物理</option>
            <option value="化学">化学</option>
            <option value="生物">生物</option>
          </select>

          <label className="flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer" style={{ borderColor: 'var(--border)' }}>
            <input
              type="checkbox"
              checked={showMastered}
              onChange={(e) => setShowMastered(e.target.checked)}
              className="rounded"
            />
            <span>显示已掌握</span>
          </label>
        </div>

        {/* Questions List */}
        {filteredQuestions.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <Target className="h-16 w-16 mx-auto mb-4" style={{ color: 'var(--border)' }} />
              <h3 className="text-xl font-semibold mb-2">
                {wrongQuestions.length === 0 ? '暂无错题' : '没有符合条件的错题'}
              </h3>
              <p style={{ color: 'var(--text)' }}>
                {wrongQuestions.length === 0 ? '继续努力，保持全对！' : '试试调整筛选条件'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map((wq) => (
              <Card key={wq.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded text-sm" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                        {wq.question.subject}
                      </span>
                      <span className="px-3 py-1 rounded text-sm" style={{ backgroundColor: 'var(--secondary)', color: 'white' }}>
                        {wq.question.type}
                      </span>
                      {wq.isMastered && (
                        <span className="px-3 py-1 rounded text-sm" style={{ backgroundColor: 'var(--success)', color: 'white' }}>
                          已掌握
                        </span>
                      )}
                    </div>
                    <span className="text-sm" style={{ color: 'var(--text)' }}>
                      错误 {wq.wrongCount} 次
                    </span>
                  </div>

                  <div className="mb-4">
                    <LatexRenderer content={wq.question.content} className="text-base leading-relaxed mb-3" />
                    
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">你的答案：</span>
                        <span className="text-red-600">{wq.userAnswer}</span>
                      </div>
                      <div>
                        <span className="font-medium">正确答案：</span>
                        <span style={{ color: 'var(--success)' }}>{wq.correctAnswer}</span>
                      </div>
                      {wq.question.explanation && (
                        <div className="p-3 rounded-lg mt-3" style={{ backgroundColor: 'var(--background)' }}>
                          <div className="flex items-start gap-2">
                            <BookOpen className="h-5 w-5 mt-0.5" style={{ color: 'var(--primary)' }} />
                            <div>
                              <div className="font-medium mb-1">解析：</div>
                              <LatexRenderer content={wq.question.explanation} className="text-sm" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {wq.question.knowledgePoints.map((kp, idx) => (
                        <span key={idx} className="px-2 py-1 rounded text-xs" style={{ backgroundColor: 'var(--border)' }}>
                          {kp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {!wq.isMastered ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleMarkMastered(wq.id, true)}
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        标记为已掌握
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleMarkMastered(wq.id, false)}
                      >
                        取消掌握
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(wq.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      删除
                    </Button>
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
