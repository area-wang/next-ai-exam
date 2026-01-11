// 核心类型定义

export type GradeLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type Subject = 
  | '数学' 
  | '语文' 
  | '英语' 
  | '物理' 
  | '化学' 
  | '生物' 
  | '历史' 
  | '地理' 
  | '政治';

export type ExamType = 
  | '单元测试' 
  | '专项训练' 
  | '期中考试' 
  | '期末考试' 
  | '小升初' 
  | '中考' 
  | '模拟考试' 
  | '周测' 
  | '月考';

export type QuestionType = 
  | '选择题' 
  | '填空题' 
  | '计算题' 
  | '应用题' 
  | '证明题' 
  | '阅读理解' 
  | '作文' 
  | '古诗词鉴赏' 
  | '完形填空' 
  | '听力' 
  | '实验题' 
  | '作图题'
  | '材料分析题'
  | '读图题'
  | '简答题'
  | '解答题';

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  virtualCurrency: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Question {
  id: string;
  content: string;
  type: QuestionType;
  subject: Subject;
  gradeLevel: GradeLevel;
  knowledgePoints: string[];
  score: number;
  answer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  hasLatex: boolean;
  options?: string[]; // 选择题选项
}

export interface ExamPaper {
  id: string;
  userId: string;
  title: string;
  subject: Subject;
  gradeLevel: GradeLevel;
  examType: ExamType;
  questions: Question[];
  totalScore: number;
  timeLimit?: number; // 分钟
  createdAt: Date;
}

export interface ExamConfig {
  subject: Subject;
  gradeLevel: GradeLevel;
  examType: ExamType;
  knowledgePoints: string[];
  questionTypes: {
    type: QuestionType;
    count: number;
    score: number;
  }[];
  totalScore: number;
  timeLimit?: number;
}

export interface Answer {
  questionId: string;
  userAnswer: string;
  isCorrect?: boolean;
  score?: number;
}

export interface ExamSubmission {
  id: string;
  userId: string;
  examPaperId: string;
  answers: Answer[];
  totalScore: number;
  correctCount: number;
  timeSpent: number; // 秒
  submittedAt: Date;
}

export interface WrongQuestion {
  id: string;
  userId: string;
  question: Question;
  userAnswer: string;
  correctAnswer: string;
  wrongCount: number;
  isMastered: boolean;
  addedAt: Date;
  lastReviewedAt?: Date;
}

export interface KnowledgePoint {
  id: string;
  name: string;
  subject: Subject;
  gradeLevel: GradeLevel;
  parentId?: string;
  children?: KnowledgePoint[];
  masteryLevel: number; // 0-100
}

export interface LearningReport {
  userId: string;
  subject: Subject;
  period: 'week' | 'month' | 'semester';
  totalExams: number;
  averageScore: number;
  studyTime: number; // 分钟
  weakKnowledgePoints: {
    name: string;
    errorRate: number;
  }[];
  scoresTrend: {
    date: string;
    score: number;
  }[];
  knowledgeMastery: {
    name: string;
    level: number;
  }[];
}

export interface VirtualCurrencyTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'generate_exam' | 'auto_grade' | 'ocr_scan' | 'ai_tutor' | 'recharge';
  description: string;
  balanceAfter: number;
  createdAt: Date;
}

// AI服务接口
export interface AIService {
  generateExam(config: ExamConfig): Promise<ExamPaper>;
  gradeExam(examPaper: ExamPaper, answers: Answer[]): Promise<ExamSubmission>;
  generateSimilarQuestions(question: Question, count: number): Promise<Question[]>;
  chatTutor(questionId: string, messages: ChatMessage[]): Promise<string>;
  ocrScan(imageData: string): Promise<{
    questions: Question[];
    answers: string[];
  }>;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Favorite {
  id: string;
  userId: string;
  questionId: string;
  tags: string[];
  notes: string;
  createdAt: Date;
}
