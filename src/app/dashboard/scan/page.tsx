'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Camera, Upload, X, CheckCircle, AlertCircle } from 'lucide-react';

export default function ScanPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 检查文件类型
    if (!file.type.startsWith('image/')) {
      alert('请选择图片文件');
      return;
    }

    // 检查文件大小（限制10MB）
    if (file.size > 10 * 1024 * 1024) {
      alert('图片大小不能超过10MB');
      return;
    }

    // 读取图片
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleScan = async () => {
    if (!selectedImage) return;

    setIsScanning(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      // TODO: 调用 OCR API
      // const response = await fetch('/api/scan', {
      //   method: 'POST',
      //   headers: {
      //     'Authorization': `Bearer ${token}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({ image: selectedImage }),
      // });

      // 模拟 OCR 结果
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockResult = {
        questions: [
          {
            id: 'scanned-q1',
            content: '计算：25 × 4 = ?',
            type: '计算题',
            answer: '100',
          },
          {
            id: 'scanned-q2',
            content: '填空：一个长方形的长是8cm，宽是5cm，它的周长是____cm。',
            type: '填空题',
            answer: '26',
          },
        ],
        answers: ['100', '26'],
      };

      setScanResult(mockResult);
    } catch (error) {
      console.error('Scan error:', error);
      alert('识别失败，请重试');
    } finally {
      setIsScanning(false);
    }
  };

  const handleSubmitForGrading = async () => {
    if (!scanResult) return;

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      // TODO: 提交到批改 API
      alert('批改功能开发中，将自动批改并收集错题');
      
      // 重置状态
      setSelectedImage(null);
      setScanResult(null);
    } catch (error) {
      console.error('Submit error:', error);
      alert('提交失败，请重试');
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setScanResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">拍照阅卷</h1>
          <p style={{ color: 'var(--text)' }}>
            上传试卷照片，AI 自动识别题目和答案，智能批改并收集错题
          </p>
        </div>

        {!selectedImage ? (
          /* Upload Area */
          <Card>
            <CardContent className="p-12">
              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <div 
                    className="w-32 h-32 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--primary-light)' }}
                  >
                    <Camera className="h-16 w-16" style={{ color: 'var(--primary)' }} />
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-2">上传试卷照片</h3>
                <p className="mb-6" style={{ color: 'var(--text)' }}>
                  支持 JPG、PNG 格式，文件大小不超过 10MB
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-5 w-5 mr-2" />
                    选择图片
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => {
                      // TODO: 实现相机拍照功能
                      alert('相机功能开发中');
                    }}
                  >
                    <Camera className="h-5 w-5 mr-2" />
                    拍照
                  </Button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                <div className="mt-8 p-4 rounded-lg" style={{ backgroundColor: 'var(--background)' }}>
                  <h4 className="font-semibold mb-2">拍照提示：</h4>
                  <ul className="text-sm text-left space-y-1" style={{ color: 'var(--text)' }}>
                    <li>• 确保光线充足，避免阴影和反光</li>
                    <li>• 保持试卷平整，避免折痕和褶皱</li>
                    <li>• 拍摄角度尽量垂直，避免倾斜</li>
                    <li>• 确保题目和答案清晰可见</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : !scanResult ? (
          /* Preview and Scan */
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">图片预览</h3>
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    <X className="h-4 w-4 mr-2" />
                    重新选择
                  </Button>
                </div>

                <div className="relative rounded-lg overflow-hidden" style={{ backgroundColor: 'var(--background)' }}>
                  <img
                    src={selectedImage}
                    alt="试卷预览"
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <Button
                variant="primary"
                size="lg"
                onClick={handleScan}
                disabled={isScanning}
              >
                {isScanning ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                    识别中...
                  </>
                ) : (
                  <>
                    <Camera className="h-5 w-5 mr-2" />
                    开始识别
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          /* Scan Result */
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" style={{ color: 'var(--success)' }} />
                    <h3 className="text-lg font-semibold">识别完成</h3>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    <X className="h-4 w-4 mr-2" />
                    重新识别
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Original Image */}
                  <div>
                    <h4 className="font-medium mb-3">原始图片</h4>
                    <div className="rounded-lg overflow-hidden" style={{ backgroundColor: 'var(--background)' }}>
                      <img
                        src={selectedImage}
                        alt="原始图片"
                        className="w-full h-auto"
                      />
                    </div>
                  </div>

                  {/* Recognized Content */}
                  <div>
                    <h4 className="font-medium mb-3">识别结果</h4>
                    <div className="space-y-4">
                      {scanResult.questions.map((q: any, index: number) => (
                        <div
                          key={q.id}
                          className="p-4 rounded-lg"
                          style={{ backgroundColor: 'var(--background)' }}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <span className="font-medium">第 {index + 1} 题</span>
                            <span className="text-sm px-2 py-1 rounded" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                              {q.type}
                            </span>
                          </div>
                          <p className="mb-2">{q.content}</p>
                          <div className="text-sm">
                            <span className="font-medium">识别答案：</span>
                            <span style={{ color: 'var(--primary)' }}>{scanResult.answers[index]}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center gap-4">
              <Button variant="outline" size="lg" onClick={handleReset}>
                重新上传
              </Button>
              <Button variant="primary" size="lg" onClick={handleSubmitForGrading}>
                <CheckCircle className="h-5 w-5 mr-2" />
                提交批改
              </Button>
            </div>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 mt-0.5" style={{ color: 'var(--warning)' }} />
                  <div className="text-sm" style={{ color: 'var(--text)' }}>
                    <p className="font-medium mb-1">温馨提示：</p>
                    <p>请仔细核对识别结果，如有错误可以重新上传。提交后系统将自动批改并将错题加入错题本。</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
