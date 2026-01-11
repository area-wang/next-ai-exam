# API 接口文档

本文档描述了智能试题生成平台的所有 API 接口。

## 基础信息

- **Base URL**: `http://localhost:3000/api` (开发环境)
- **认证方式**: JWT Bearer Token
- **Content-Type**: `application/json`

## 认证

大部分 API 需要在请求头中携带 JWT Token：

```
Authorization: Bearer <your-jwt-token>
```

## API 列表

### 1. 用户认证

#### 1.1 用户注册

**POST** `/api/auth/register`

注册新用户，成功后返回 JWT Token。

**请求体**:
```json
{
  "name": "张三",
  "email": "zhangsan@example.com",
  "password": "password123"
}
```

**响应**:
```json
{
  "success": true,
  "message": "注册成功",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "1234567890-abc",
    "name": "张三",
    "email": "zhangsan@example.com",
    "virtualCurrency": 100
  }
}
```

**错误响应**:
- `400`: 请求参数错误
- `409`: 邮箱已被注册
- `500`: 服务器错误

#### 1.2 用户登录

**POST** `/api/auth/login`

用户登录，成功后返回 JWT Token。

**请求体**:
```json
{
  "email": "zhangsan@example.com",
  "password": "password123"
}
```

**响应**:
```json
{
  "success": true,
  "message": "登录成功",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "1234567890-abc",
    "name": "张三",
    "email": "zhangsan@example.com",
    "virtualCurrency": 90
  }
}
```

**错误响应**:
- `400`: 请求参数错误
- `401`: 邮箱或密码错误
- `500`: 服务器错误

### 2. 用户信息

#### 2.1 获取当前用户信息

**GET** `/api/user/me`

获取当前登录用户的信息。

**请求头**:
```
Authorization: Bearer <token>
```

**响应**:
```json
{
  "success": true,
  "user": {
    "id": "1234567890-abc",
    "name": "张三",
    "email": "zhangsan@example.com",
    "virtualCurrency": 90,
    "createdAt": "2025-01-11T10:00:00.000Z"
  }
}
```

**错误响应**:
- `401`: 未登录
- `404`: 用户不存在
- `500`: 服务器错误

### 3. 试卷管理

#### 3.1 生成试卷

**POST** `/api/exams/generate`

根据配置生成新试卷，消耗 10 虚拟币。

**请求头**:
```
Authorization: Bearer <token>
```

**请求体**:
```json
{
  "subject": "数学",
  "gradeLevel": 5,
  "examType": "单元测试",
  "timeLimit": 60,
  "questionTypes": [
    {
      "type": "选择题",
      "count": 10,
      "score": 40
    },
    {
      "type": "填空题",
      "count": 5,
      "score": 30
    },
    {
      "type": "解答题",
      "count": 3,
      "score": 30
    }
  ]
}
```

**响应**:
```json
{
  "success": true,
  "examId": "exam-1234567890-abc",
  "exam": {
    "id": "exam-1234567890-abc",
    "userId": "user-123",
    "title": "数学 单元测试",
    "subject": "数学",
    "gradeLevel": 5,
    "examType": "单元测试",
    "totalScore": 100,
    "timeLimit": 60,
    "questions": [
      {
        "id": "q-0-0",
        "content": "题目内容...",
        "type": "选择题",
        "subject": "数学",
        "gradeLevel": 5,
        "knowledgePoints": ["加减法"],
        "score": 4,
        "answer": "A",
        "explanation": "解析内容...",
        "difficulty": "medium",
        "hasLatex": false,
        "options": ["选项A", "选项B", "选项C", "选项D"]
      }
    ],
    "createdAt": "2025-01-11T10:00:00.000Z"
  },
  "newBalance": 90
}
```

**错误响应**:
- `400`: 请求参数错误或虚拟货币不足
- `401`: 未登录
- `500`: 服务器错误

#### 3.2 获取试卷列表

**GET** `/api/exams`

获取当前用户的所有试卷列表。

**请求头**:
```
Authorization: Bearer <token>
```

**响应**:
```json
{
  "success": true,
  "exams": [
    {
      "id": "exam-1234567890-abc",
      "title": "数学 单元测试",
      "subject": "数学",
      "gradeLevel": 5,
      "examType": "单元测试",
      "totalScore": 100,
      "timeLimit": 60,
      "questionCount": 18,
      "createdAt": "2025-01-11T10:00:00.000Z"
    }
  ]
}
```

**错误响应**:
- `401`: 未登录
- `500`: 服务器错误

#### 3.3 获取试卷详情

**GET** `/api/exams/[id]`

获取指定试卷的详细信息和题目。

**请求头**:
```
Authorization: Bearer <token>
```

**响应**:
```json
{
  "success": true,
  "exam": {
    "id": "exam-1234567890-abc",
    "title": "数学 单元测试",
    "subject": "数学",
    "gradeLevel": 5,
    "examType": "单元测试",
    "totalScore": 100,
    "timeLimit": 60,
    "questions": [...],
    "createdAt": "2025-01-11T10:00:00.000Z"
  }
}
```

**错误响应**:
- `401`: 未登录
- `403`: 无权访问
- `404`: 试卷不存在
- `500`: 服务器错误

#### 3.4 提交试卷答案

**POST** `/api/exams/[id]/submit`

提交试卷答案，进行自动阅卷。

**请求头**:
```
Authorization: Bearer <token>
```

**请求体**:
```json
{
  "answers": [
    {
      "questionId": "q-0-0",
      "answer": "A"
    },
    {
      "questionId": "q-0-1",
      "answer": "B"
    }
  ],
  "timeSpent": 1800
}
```

**响应**:
```json
{
  "success": true,
  "submissionId": "sub-1234567890-abc",
  "result": {
    "id": "sub-1234567890-abc",
    "userId": "user-123",
    "examPaperId": "exam-1234567890-abc",
    "answers": [
      {
        "questionId": "q-0-0",
        "answer": "A",
        "isCorrect": true,
        "score": 4
      },
      {
        "questionId": "q-0-1",
        "answer": "B",
        "isCorrect": false,
        "score": 0
      }
    ],
    "totalScore": 85,
    "correctCount": 15,
    "timeSpent": 1800,
    "submittedAt": "2025-01-11T11:00:00.000Z"
  }
}
```

**错误响应**:
- `400`: 请求参数错误
- `401`: 未登录
- `404`: 试卷不存在
- `500`: 服务器错误

### 4. 错题本

#### 4.1 获取错题列表

**GET** `/api/wrong-questions`

获取当前用户的错题列表。

**请求头**:
```
Authorization: Bearer <token>
```

**查询参数**:
- `subject` (可选): 科目筛选
- `isMastered` (可选): 是否已掌握 (`true` / `false`)

**示例**:
```
GET /api/wrong-questions?subject=数学&isMastered=false
```

**响应**:
```json
{
  "success": true,
  "questions": [
    {
      "id": "wq-1234567890-abc",
      "questionId": "q-0-0",
      "question": {
        "id": "q-0-0",
        "content": "题目内容...",
        "type": "选择题",
        "subject": "数学",
        "gradeLevel": 5,
        "knowledgePoints": ["加减法"],
        "score": 4,
        "answer": "A",
        "explanation": "解析内容...",
        "difficulty": "medium",
        "hasLatex": false,
        "options": ["选项A", "选项B", "选项C", "选项D"]
      },
      "userAnswer": "B",
      "correctAnswer": "A",
      "wrongCount": 2,
      "isMastered": false,
      "addedAt": "2025-01-11T11:00:00.000Z",
      "lastReviewedAt": "2025-01-11T12:00:00.000Z"
    }
  ]
}
```

**错误响应**:
- `401`: 未登录
- `500`: 服务器错误

#### 4.2 更新错题状态

**PATCH** `/api/wrong-questions/[id]`

标记错题为已掌握或未掌握。

**请求头**:
```
Authorization: Bearer <token>
```

**请求体**:
```json
{
  "isMastered": true
}
```

**响应**:
```json
{
  "success": true,
  "message": "更新成功"
}
```

**错误响应**:
- `401`: 未登录
- `500`: 服务器错误

#### 4.3 删除错题

**DELETE** `/api/wrong-questions/[id]`

删除指定的错题。

**请求头**:
```
Authorization: Bearer <token>
```

**响应**:
```json
{
  "success": true,
  "message": "删除成功"
}
```

**错误响应**:
- `401`: 未登录
- `500`: 服务器错误

## 错误码说明

| 状态码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 400 | 请求参数错误 |
| 401 | 未登录或 Token 无效 |
| 403 | 无权访问 |
| 404 | 资源不存在 |
| 409 | 资源冲突（如邮箱已存在） |
| 500 | 服务器内部错误 |

## 使用示例

### JavaScript/TypeScript

```typescript
// 注册
const register = async (name: string, email: string, password: string) => {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password }),
  });
  
  const data = await response.json();
  
  if (data.success) {
    // 保存 token
    localStorage.setItem('token', data.token);
    return data.user;
  } else {
    throw new Error(data.error);
  }
};

// 获取用户信息
const getUserInfo = async () => {
  const token = localStorage.getItem('token');
  
  const response = await fetch('/api/user/me', {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  
  const data = await response.json();
  
  if (data.success) {
    return data.user;
  } else {
    throw new Error(data.error);
  }
};

// 生成试卷
const generateExam = async (config: ExamConfig) => {
  const token = localStorage.getItem('token');
  
  const response = await fetch('/api/exams/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(config),
  });
  
  const data = await response.json();
  
  if (data.success) {
    return data.exam;
  } else {
    throw new Error(data.error);
  }
};
```

### cURL

```bash
# 注册
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"张三","email":"zhangsan@example.com","password":"password123"}'

# 登录
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"zhangsan@example.com","password":"password123"}'

# 获取用户信息
curl http://localhost:3000/api/user/me \
  -H "Authorization: Bearer YOUR_TOKEN"

# 生成试卷
curl -X POST http://localhost:3000/api/exams/generate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "subject": "数学",
    "gradeLevel": 5,
    "examType": "单元测试",
    "timeLimit": 60,
    "questionTypes": [
      {"type": "选择题", "count": 10, "score": 40}
    ]
  }'
```

## 注意事项

1. **Token 过期**: JWT Token 有效期为 7 天，过期后需要重新登录
2. **虚拟货币**: 生成试卷消耗 10 虚拟币，注册赠送 100 虚拟币
3. **并发限制**: Cloudflare Workers 有并发限制，请合理控制请求频率
4. **数据大小**: 单个请求体不应超过 100MB
5. **AI 服务**: 当前 AI 服务接口返回模拟数据，需要接入实际的大模型 API

## 待实现的 API

以下 API 接口尚未实现，预留给后续开发：

- `POST /api/exams/[id]/export` - 导出试卷为 PDF/Word
- `POST /api/ocr/scan` - OCR 识别试卷
- `POST /api/wrong-questions/similar` - 生成相似题目
- `POST /api/chat/tutor` - AI 对话辅导
- `GET /api/analytics/stats` - 学习数据统计
- `GET /api/knowledge-points` - 知识点图谱
- `POST /api/favorites` - 收藏题目
- `GET /api/transactions` - 交易记录
- `POST /api/transactions/recharge` - 充值虚拟货币
