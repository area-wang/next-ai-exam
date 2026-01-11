'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { LatexRenderer } from '@/components/LatexRenderer';
import { Star, Search, Trash2, BookOpen } from 'lucide-react';

export default function FavoritesPage() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<any[]>([]);
  const [filteredFavorites, setFilteredFavorites] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  useEffect(() => {
    filterFavorites();
  }, [favorites, searchTerm]);

  const loadFavorites = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      // TODO: 从 API 获取收藏题目
      // 模拟数据
      const mockFavorites: any[] = [];
      setFavorites(mockFavorites);
    } catch (error) {
      console.error('Load favorites error:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterFavorites = () => {
    if (!searchTerm) {
      setFilteredFavorites(favorites);
      return;
    }

    const filtered = favorites.filter(fav =>
      fav.question.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fav.question.knowledgePoints.some((kp: string) => kp.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    setFilteredFavorites(filtered);
  };

  const handleRemoveFavorite = async (id: string) => {
    if (!confirm('确定要取消收藏吗？')) return;

    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      // TODO: 调用 API 删除收藏
      setFavorites(prev => prev.filter(fav => fav.id !== id));
    } catch (error) {
      console.error('Remove favorite error:', error);
      alert('操作失败，请重试');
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
          <h1 className="text-3xl font-bold mb-2">收藏题目</h1>
          <p style={{ color: 'var(--text)' }}>
            共收藏 {favorites.length} 道经典题目
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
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

        {/* Favorites List */}
        {filteredFavorites.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <Star className="h-16 w-16 mx-auto mb-4" style={{ color: 'var(--border)' }} />
              <h3 className="text-xl font-semibold mb-2">
                {favorites.length === 0 ? '暂无收藏' : '没有符合条件的题目'}
              </h3>
              <p style={{ color: 'var(--text)' }}>
                {favorites.length === 0 ? '遇到经典题目时可以收藏起来' : '试试调整搜索条件'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredFavorites.map((fav) => (
              <Card key={fav.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded text-sm" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                        {fav.question.subject}
                      </span>
                      <span className="px-3 py-1 rounded text-sm" style={{ backgroundColor: 'var(--secondary)', color: 'white' }}>
                        {fav.question.type}
                      </span>
                    </div>
                    <span className="text-sm" style={{ color: 'var(--text)' }}>
                      {new Date(fav.createdAt).toLocaleDateString('zh-CN')}
                    </span>
                  </div>

                  <div className="mb-4">
                    <LatexRenderer content={fav.question.content} className="text-base leading-relaxed mb-3" />
                    
                    {fav.question.explanation && (
                      <div className="p-3 rounded-lg mt-3" style={{ backgroundColor: 'var(--background)' }}>
                        <div className="flex items-start gap-2">
                          <BookOpen className="h-5 w-5 mt-0.5" style={{ color: 'var(--primary)' }} />
                          <div>
                            <div className="font-medium mb-1">解析：</div>
                            <LatexRenderer content={fav.question.explanation} className="text-sm" />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="mt-3 flex flex-wrap gap-2">
                      {fav.question.knowledgePoints.map((kp: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 rounded text-xs" style={{ backgroundColor: 'var(--border)' }}>
                          {kp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveFavorite(fav.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      取消收藏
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
