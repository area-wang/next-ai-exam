import type { 
  ExamConfig, 
  Answer, 
  Question, 
  ChatMessage 
} from '@/types';

/**
 * AI服务接口实现
 * 这是预留的接口，后续需要接入实际的大模型API
 */

/**
 * 生成试卷
 * TODO: 接入大模型API实现试题生成
 */
export async function generateExam(config: ExamConfig): Promise<Question[]> {
  console.log('AI Service: generateExam called with config:', config);
  
  // TODO: 接入实际的大模型API
  // 当前返回模拟数据
  const questions: Question[] = config.questionTypes.flatMap((qt, qtIndex) => 
    Array.from({ length: qt.count }, (_, i) => ({
      id: `q-${qtIndex}-${i}`,
      content: `这是一道${qt.type}示例题目 ${i + 1}`,
      type: qt.type,
      subject: config.subject,
      gradeLevel: config.gradeLevel,
      knowledgePoints: ['示例知识点'],
      score: Math.round(qt.score / qt.count),
      answer: '示例答案',
      explanation: '这是示例解析',
      difficulty: 'medium' as const,
      hasLatex: false,
      options: qt.type === '选择题' ? ['选项A', '选项B', '选项C', '选项D'] : undefined,
    }))
  );
  
  return questions;
  
  // 实际实现示例：
  // const response = await fetch(process.env.AI_API_ENDPOINT + '/generate-exam', {
  //   method: 'POST',
  //   headers: {
  //     'Authorization': `Bearer ${process.env.AI_API_KEY}`,
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify(config),
  // });
  // return await response.json();
}

/**
 * 自动阅卷
 * TODO: 接入大模型API实现自动批改
 */
export async function gradeExam(questions: Question[], answers: Answer[]): Promise<Answer[]> {
  console.log('AI Service: gradeExam called');
  
  // TODO: 接入实际的大模型API进行智能批改
  // 当前使用简单的字符串匹配
  const gradedAnswers = answers.map(answer => {
    const question = questions.find(q => q.id === answer.questionId);
    if (!question) {
      return { ...answer, isCorrect: false, score: 0 };
    }
    
    // 简单的答案匹配（实际应该用AI判断）
    const isCorrect = answer.userAnswer.trim().toLowerCase() === question.answer.trim().toLowerCase();
    
    return {
      ...answer,
      isCorrect,
      score: isCorrect ? question.score : 0,
    };
  });
  
  return gradedAnswers;
  
  // 实际实现示例：
  // const response = await fetch(process.env.AI_API_ENDPOINT + '/grade-exam', {
  //   method: 'POST',
  //   headers: {
  //     'Authorization': `Bearer ${process.env.AI_API_KEY}`,
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({ questions, answers }),
  // });
  // return await response.json();
}

/**
 * 生成相似题目（举一反三）
 * TODO: 接入大模型API实现相似题目生成
 */
export async function generateSimilarQuestions(question: Question, count: number): Promise<Question[]> {
  console.log('AI Service: generateSimilarQuestions called');
  throw new Error('AI服务尚未配置，请先接入大模型API');
  
  // 实际实现示例：
  // const response = await fetch(process.env.AI_API_ENDPOINT + '/similar-questions', {
  //   method: 'POST',
  //   headers: {
  //     'Authorization': `Bearer ${process.env.AI_API_KEY}`,
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({ question, count }),
  // });
  // return await response.json();
}

/**
 * AI对话辅导
 * TODO: 接入大模型API实现对话功能
 */
export async function chatTutor(questionId: string, messages: ChatMessage[]): Promise<string> {
  console.log('AI Service: chatTutor called');
  throw new Error('AI服务尚未配置，请先接入大模型API');
  
  // 实际实现示例：
  // const response = await fetch(process.env.AI_API_ENDPOINT + '/chat', {
  //   method: 'POST',
  //   headers: {
  //     'Authorization': `Bearer ${process.env.AI_API_KEY}`,
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({ questionId, messages }),
  // });
  // const data = await response.json();
  // return data.reply;
}

/**
 * OCR识别
 * TODO: 接入OCR服务API
 */
export async function ocrScan(imageData: string): Promise<{ questions: Question[]; answers: string[] }> {
  console.log('AI Service: ocrScan called');
  throw new Error('AI服务尚未配置，请先接入OCR API');
  
  // 实际实现示例：
  // const response = await fetch(process.env.OCR_API_ENDPOINT + '/scan', {
  //   method: 'POST',
  //   headers: {
  //     'Authorization': `Bearer ${process.env.OCR_API_KEY}`,
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({ image: imageData }),
  // });
  // return await response.json();
}
