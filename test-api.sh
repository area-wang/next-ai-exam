#!/bin/bash

# 测试 API 脚本
BASE_URL="http://localhost:8788"

echo "=== 测试用户注册 ==="
REGISTER_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "测试用户",
    "email": "test@example.com",
    "password": "test123456"
  }')

echo "$REGISTER_RESPONSE" | jq .

# 提取 token
TOKEN=$(echo "$REGISTER_RESPONSE" | jq -r '.token')

if [ "$TOKEN" != "null" ] && [ -n "$TOKEN" ]; then
  echo -e "\n✅ 注册成功！Token: ${TOKEN:0:20}..."
  
  echo -e "\n=== 测试获取用户信息 ==="
  curl -s -X GET "$BASE_URL/api/user/me" \
    -H "Authorization: Bearer $TOKEN" | jq .
  
  echo -e "\n=== 测试生成试卷 ==="
  EXAM_RESPONSE=$(curl -s -X POST "$BASE_URL/api/exams/generate" \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "subject": "数学",
      "gradeLevel": "高中",
      "examType": "期中考试",
      "timeLimit": 120,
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
    }')
  
  echo "$EXAM_RESPONSE" | jq .
  
  EXAM_ID=$(echo "$EXAM_RESPONSE" | jq -r '.examId')
  
  if [ "$EXAM_ID" != "null" ] && [ -n "$EXAM_ID" ]; then
    echo -e "\n✅ 试卷生成成功！ID: $EXAM_ID"
    
    echo -e "\n=== 测试获取试卷列表 ==="
    curl -s -X GET "$BASE_URL/api/exams" \
      -H "Authorization: Bearer $TOKEN" | jq .
    
    echo -e "\n=== 测试获取试卷详情 ==="
    curl -s -X GET "$BASE_URL/api/exams/$EXAM_ID" \
      -H "Authorization: Bearer $TOKEN" | jq .
  else
    echo -e "\n❌ 试卷生成失败"
  fi
else
  echo -e "\n❌ 注册失败"
fi

echo -e "\n=== 测试登录 ==="
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123456"
  }')

echo "$LOGIN_RESPONSE" | jq .
