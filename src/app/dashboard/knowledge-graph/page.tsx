'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { BookOpen, TrendingUp, Target } from 'lucide-react';

export default function KnowledgeGraphPage() {
  const [selectedSubject, setSelectedSubject] = useState('数学');
  const [knowledgeData, setKnowledgeData] = useState<any>(null);

  useEffect(() => {
    loadKnowledgeGraph();
  }, [selectedSubject]);

  const loadKnowledgeGraph = async () => {
    // TODO: 从 API 获取知识图谱数据
    // 模拟数据
    const mockData = {
      subject: selectedSubject,
      nodes: [
        { id: '1', name: '数与代数', level: 1, mastery: 85 },
        { id: '2', name: '图形与几何', level: 1, mastery: 78 },
        { id: '3', name: '统计与概率', level: 1, mastery: 92 },
        { id: '1-1', name: '整数运算', level: 2, parent: '1', mastery: 90 },
        { id: '1-2', name: '分数运算', level: 2, parent: '1', mastery: 75 },
        { id: '1-3', name: '方程', level: 2, parent: '1', mastery: 80 },
        { id: '2-1', name: '平面图形', level: 2, parent: '2', mastery: 85 },
        { id: '2-2', name: '立体图形', level: 2, parent: '2', mastery: 70 },
      ],
    };

    setKnowledgeData(mockData);
  };

  const subjects = ['数学', '语文', '英语', '物理', '化学', '生物'];

  const getMasteryColor = (mastery: number) => {
    if (mastery >= 80) return 'var(--success)';
    if (mastery >= 60) return 'var(--warning)';
    return 'var(--error)';
  };

  const getMasteryLabel = (mastery: number) => {
    if (mastery >= 80) return '已掌握';
    if (mastery >= 60) return '进行中';
    return '需加强';
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">知识图谱</h1>
          <p style={{ color: 'var(--text)' }}>可视化展示知识点掌握情况</p>
        </div>

        {/* Subject Selector */}
        <div className="mb-8 flex flex-wrap gap-2">
          {subjects.map((subject) => (
            <Button
              key={subject}
              variant={selectedSubject === subject ? 'primary' : 'outline'}
              onClick={() => setSelectedSubject(subject)}
            >
              {subject}
            </Button>
          ))}
        </div>

        {/* Knowledge Tree */}
        {knowledgeData && (
          <div className="space-y-6">
            {/* Level 1 Nodes */}
            {knowledgeData.nodes
              .filter((node: any) => node.level === 1)
              .map((node: any) => (
                <Card key={node.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <BookOpen className="h-6 w-6" style={{ color: 'var(--primary)' }} />
                        <CardTitle>{node.name}</CardTitle>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className="px-3 py-1 rounded text-sm font-medium"
                          style={{
                            backgroundColor: getMasteryColor(node.mastery),
                            color: 'white',
                          }}
                        >
                          {getMasteryLabel(node.mastery)}
                        </span>
                        <span className="text-2xl font-bold" style={{ color: getMasteryColor(node.mastery) }}>
                          {node.mastery}%
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Level 2 Nodes */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {knowledgeData.nodes
                        .filter((child: any) => child.parent === node.id)
                        .map((child: any) => (
                          <div
                            key={child.id}
                            className="p-4 rounded-lg border-2 transition-all hover:shadow-md cursor-pointer"
                            style={{
                              borderColor: getMasteryColor(child.mastery),
                              backgroundColor: 'var(--card-bg)',
                            }}
                          >
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-semibold">{child.name}</h4>
                              <Target className="h-5 w-5" style={{ color: getMasteryColor(child.mastery) }} />
                            </div>

                            <div className="mb-2">
                              <div className="flex items-center justify-between text-sm mb-1">
                                <span style={{ color: 'var(--text)' }}>掌握度</span>
                                <span className="font-semibold">{child.mastery}%</span>
                              </div>
                              <div className="h-2 rounded-full" style={{ backgroundColor: 'var(--border)' }}>
                                <div
                                  className="h-full rounded-full transition-all"
                                  style={{
                                    width: `${child.mastery}%`,
                                    backgroundColor: getMasteryColor(child.mastery),
                                  }}
                                />
                              </div>
                            </div>

                            <div className="text-xs" style={{ color: 'var(--text)' }}>
                              {getMasteryLabel(child.mastery)}
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        )}

        {/* Legend */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">掌握度说明</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--success)' }} />
                <div>
                  <div className="font-medium">已掌握</div>
                  <div className="text-sm" style={{ color: 'var(--text)' }}>80% 以上</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--warning)' }} />
                <div>
                  <div className="font-medium">进行中</div>
                  <div className="text-sm" style={{ color: 'var(--text)' }}>60% - 80%</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--error)' }} />
                <div>
                  <div className="font-medium">需加强</div>
                  <div className="text-sm" style={{ color: 'var(--text)' }}>60% 以下</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
