import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

// 用户表
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  passwordHash: text('password_hash').notNull(),
  virtualCurrency: real('virtual_currency').notNull().default(100),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
});

// 试卷表
export const examPapers = sqliteTable('exam_papers', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  title: text('title').notNull(),
  subject: text('subject').notNull(),
  gradeLevel: integer('grade_level').notNull(),
  examType: text('exam_type').notNull(),
  questionsJson: text('questions_json').notNull(), // JSON string
  totalScore: integer('total_score').notNull(),
  timeLimit: integer('time_limit'), // 分钟
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

// 答题记录表
export const examSubmissions = sqliteTable('exam_submissions', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  examPaperId: text('exam_paper_id').notNull().references(() => examPapers.id),
  answersJson: text('answers_json').notNull(), // JSON string
  totalScore: real('total_score').notNull(),
  correctCount: integer('correct_count').notNull(),
  timeSpent: integer('time_spent').notNull(), // 秒
  submittedAt: integer('submitted_at', { mode: 'timestamp' }).notNull(),
});

// 错题本表
export const wrongQuestions = sqliteTable('wrong_questions', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  questionId: text('question_id').notNull(), // 题目ID用于去重
  questionJson: text('question_json').notNull(), // JSON string
  userAnswer: text('user_answer').notNull(),
  correctAnswer: text('correct_answer').notNull(),
  wrongCount: integer('wrong_count').notNull().default(1),
  isMastered: integer('is_mastered', { mode: 'boolean' }).notNull().default(false),
  addedAt: integer('added_at', { mode: 'timestamp' }).notNull(),
  lastReviewedAt: integer('last_reviewed_at', { mode: 'timestamp' }),
});

// 收藏题目表
export const favorites = sqliteTable('favorites', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  questionId: text('question_id').notNull(),
  questionJson: text('question_json').notNull(), // JSON string
  tags: text('tags'), // JSON array string
  notes: text('notes'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

// 虚拟货币交易记录表
export const transactions = sqliteTable('transactions', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  amount: real('amount').notNull(),
  type: text('type').notNull(),
  description: text('description').notNull(),
  balanceAfter: real('balance_after').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

// 知识点表
export const knowledgePoints = sqliteTable('knowledge_points', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  subject: text('subject').notNull(),
  gradeLevel: integer('grade_level').notNull(),
  parentId: text('parent_id'),
  masteryLevel: integer('mastery_level').notNull().default(0), // 0-100
  userId: text('user_id').notNull().references(() => users.id),
});

// AI对话历史表
export const chatHistory = sqliteTable('chat_history', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  questionId: text('question_id').notNull(),
  messagesJson: text('messages_json').notNull(), // JSON string
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
});
