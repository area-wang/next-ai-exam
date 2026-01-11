'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { LatexRenderer } from '@/components/LatexRenderer';
import { Send, Bot, User, Lightbulb } from 'lucide-react';
import type { ChatMessage } from '@/types';

export default function ChatTutorPage() {
  const params = useParams();
  const router = useRouter();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [question, setQuestion] = useState<any>(null);

  useEffect(() => {
    loadQuestion();
    // 添加欢迎消息
    setMessages([
      {
        role: 'assistant',
        content: '你好！我是你的AI学习助手。有什么问题我可以帮你解答吗？',
        timestamp: new Date(),
      },
    ]);
  }, [params.questionId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadQuestion = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      // TODO: 从 API 获取题目信息
      // 模拟数据
      setQuestion({
        id: params.questionId,
        content: '计算：$x^2 + 2x + 1 = 0$',
        answer: 'x = -1',
        explanation: '这是一个完全平方公式',
      });
    } catch (error) {
      console.error('Load question error:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isSending) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsSending(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          questionId: params.questionId,
          messages: [...messages, userMessage],
        }),
      });

      if (!response.ok) {
        throw new Error('发送失败');
      }

      const data = await response.json() as { reply: string };

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: data.reply,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Send message error:', error);
      alert('发送失败，请重试');
    } finally {
      setIsSending(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  const quickQuestions = [
    '这道题的解题思路是什么？',
    '为什么要这样做？',
    '有没有其他解法？',
    '这个知识点还有什么应用？',
  ];

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl h-[calc(100vh-8rem)] flex flex-col">
        {/* Header */}
        <div className="mb-4">
          <h1 className="text-2xl font-bold mb-2">AI 学习助手</h1>
          {question && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 mt-1" style={{ color: 'var(--primary)' }} />
                  <div className="flex-1">
                    <div className="font-medium mb-2">当前题目：</div>
                    <LatexRenderer content={question.content} className="text-sm" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Messages */}
        <Card className="flex-1 mb-4 overflow-hidden">
          <CardContent className="p-4 h-full overflow-y-auto">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: message.role === 'user' ? 'var(--primary)' : 'var(--secondary)',
                      color: 'white',
                    }}
                  >
                    {message.role === 'user' ? (
                      <User className="h-5 w-5" />
                    ) : (
                      <Bot className="h-5 w-5" />
                    )}
                  </div>

                  <div
                    className={`flex-1 p-3 rounded-lg ${
                      message.role === 'user' ? 'text-right' : ''
                    }`}
                    style={{
                      backgroundColor: message.role === 'user' ? 'var(--primary-light)' : 'var(--background)',
                    }}
                  >
                    <LatexRenderer content={message.content} className="text-sm" />
                    <div className="text-xs mt-1" style={{ color: 'var(--text)', opacity: 0.7 }}>
                      {message.timestamp.toLocaleTimeString('zh-CN', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>
              ))}
              {isSending && (
                <div className="flex gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--secondary)', color: 'white' }}
                  >
                    <Bot className="h-5 w-5" />
                  </div>
                  <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--background)' }}>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: 'var(--text)', animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: 'var(--text)', animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: 'var(--text)', animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </CardContent>
        </Card>

        {/* Quick Questions */}
        {messages.length <= 1 && (
          <div className="mb-4">
            <div className="text-sm mb-2" style={{ color: 'var(--text)' }}>快速提问：</div>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((q, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(q)}
                  className="px-3 py-2 rounded-lg text-sm transition-colors"
                  style={{
                    backgroundColor: 'var(--background)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="flex gap-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="输入你的问题..."
            disabled={isSending}
            className="flex-1"
          />
          <Button
            variant="primary"
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isSending}
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
