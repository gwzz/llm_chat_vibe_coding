# LLM Chat System

一个功能完整的LLM对话系统，支持对话会话管理、LLM配置管理和知识库功能。

## 目录
- [功能特性](#功能特性)
- [技术栈](#技术栈)
- [系统架构](#系统架构)
- [快速开始](#快速开始)
- [项目结构](#项目结构)
- [API文档](#api文档)
- [开发指南](#开发指南)
- [测试](#测试)
- [部署](#部署)
- [许可证](#许可证)

## 功能特性

### 1. 对话交互界面
- 实时聊天界面，支持用户与LLM进行对话
- 对话会话管理（新建、删除、加载历史对话）
- 多个独立的对话会话，可按主题分类

### 2. LLM配置管理
- 用户可以配置自己的LLM连接信息
- 支持多种LLM提供商（OpenAI, Anthropic等）
- 模型名称、API端点、API密钥配置
- 配置验证功能

### 3. 知识库管理
- PDF文档上传和解析
- 创建个人知识库用于对话上下文
- 在对话中选择不同的知识库

## 技术栈

### 前端
- **Next.js 14+** - React框架，支持服务器端渲染
- **TypeScript** - 类型安全的JavaScript超集
- **Tailwind CSS** - 实用优先的CSS框架
- **shadcn/ui** - 基于Radix UI和Tailwind CSS的组件库

### 后端
- **Python 3.11+** - 编程语言
- **FastAPI** - 现代、快速（高性能）的Web框架
- **SQLAlchemy** - SQL工具包和ORM
- **LlamaIndex** - 用于构建LLM应用程序的数据框架

### 数据库
- **MySQL 8.0+** - 主要数据存储
- **Redis 7.0+** - 缓存和会话管理
- **Qdrant** - 向量数据库，用于知识库存储

## 系统架构

```
┌─────────────┐    HTTP/WebSocket    ┌─────────────┐
│   前端      │◄────────────────────►│   后端      │
│  (Next.js)  │                      │ (FastAPI)   │
└─────────────┘                      └─────────────┘
                                            │
                                    ┌───────▼───────┐
                                    │ 数据库层       │
                                    │ MySQL, Redis, │
                                    │ Qdrant        │
                                    └───────────────┘
```

## 快速开始

### 环境要求
- Node.js 18+
- Python 3.11+
- Docker (用于Qdrant向量数据库)
- MySQL 8.0+ (可选，开发环境使用SQLite)

### 安装步骤

1. 克隆仓库
```bash
git clone <repository-url>
cd llm-chat-system
```

2. 设置后端
```bash
cd backend
pip install -e .
```

创建 `.env` 文件:
```env
DATABASE_URL=sqlite:///./llm_chat.db
REDIS_URL=redis://localhost:6379
QDRANT_URL=http://localhost:6333
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

3. 设置前端
```bash
cd frontend
npm install
```

创建 `.env.local` 文件:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000
```

### 启动服务

1. 启动Qdrant向量数据库
```bash
docker run -d --name qdrant-container -p 6333:6333 -v $(pwd)/qdrant_storage:/qdrant/storage qdrant/qdrant
```

2. 启动后端服务
```bash
cd backend
python -m src.main
```

3. 启动前端开发服务器
```bash
cd frontend
npm run dev
```

访问 `http://localhost:3000` 使用应用程序。

## 项目结构

```
.
├── backend/                    # 后端服务
│   ├── src/                    # 源代码
│   │   ├── api/                # API路由
│   │   ├── core/               # 核心配置和安全
│   │   ├── models/             # 数据模型
│   │   ├── services/           # 业务逻辑
│   │   └── utils/              # 工具函数
│   ├── tests/                  # 测试代码
│   ├── main.py                 # 应用入口
│   └── pyproject.toml          # 项目配置
├── frontend/                   # 前端应用
│   ├── app/                    # 页面路由
│   ├── src/                    # 源代码
│   │   ├── components/         # UI组件
│   │   ├── hooks/              # 自定义Hooks
│   │   ├── services/           # API服务
│   │   └── types/              # TypeScript类型定义
│   ├── public/                 # 静态资源
│   └── package.json            # 项目依赖
└── specs/                      # 规格文档
    └── 001-llm-1-session/      # 功能规格
```

## API文档

后端API文档可通过以下URL访问：
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

主要API端点：

### 认证
- `POST /auth/register` - 用户注册
- `POST /auth/login` - 用户登录
- `POST /auth/logout` - 用户登出
- `GET /auth/me` - 获取当前用户信息

### 对话管理
- `GET /conversations/` - 获取所有对话会话
- `POST /conversations/` - 创建新对话会话
- `DELETE /conversations/{conversation_id}` - 删除对话会话
- `GET /conversations/{conversation_id}/messages` - 获取对话消息
- `POST /conversations/{conversation_id}/messages` - 发送消息

### LLM配置
- `GET /llm-configurations/` - 获取所有LLM配置
- `POST /llm-configurations/` - 创建新LLM配置
- `PUT /llm-configurations/{config_id}` - 更新LLM配置
- `DELETE /llm-configurations/{config_id}` - 删除LLM配置
- `POST /llm-configurations/{config_id}/validate` - 验证LLM配置
- `POST /llm-configurations/{config_id}/set-default` - 设置默认配置

## 开发指南

### 后端开发
1. 使用FastAPI的自动验证和类型提示
2. 服务层组织在 `services` 目录中
3. 模型遵循Pydantic验证模式
4. 数据库迁移通过Alembic管理

### 前端开发
1. 使用Next.js App Router进行路由
2. 组件基于shadcn/ui构建
3. API调用通过 `services` 目录处理
4. 状态管理使用React Hooks和Context

### 代码质量
- 遵循LLM Chat宪法原则
- 所有代码必须通过代码审查
- 使用静态分析工具（black, flake8, mypy, ESLint, Prettier）
- 保持一致的代码风格和文档

## 测试

### 后端测试
```bash
cd backend
pytest
```

测试类型：
- 单元测试：针对模型和服务
- 集成测试：针对API端点
- 合同测试：验证API契约

### 前端测试
```bash
cd frontend
npm test
# 或运行E2E测试
npx playwright test
```

测试类型：
- 单元测试：针对组件和服务
- 集成测试：针对页面流
- E2E测试：完整用户流程

## 部署

### 生产环境配置
1. 更新环境变量以使用生产数据库
2. 配置HTTPS证书
3. 设置适当的CORS策略
4. 配置负载均衡和反向代理

### Docker部署
项目包含Docker配置文件，可用于容器化部署：
```bash
# 构建并启动所有服务
docker-compose up -d
```

### 性能优化
- 使用Redis缓存频繁访问的数据
- 实施数据库索引优化查询性能
- 使用CDN提供静态资源
- 启用Gzip压缩减少响应大小

## 许可证

本项目采用MIT许可证。

## 贡献

欢迎贡献！请遵循标准的GitHub工作流程提交拉取请求。

## 联系我们

如有问题或建议，请创建GitHub Issue或联系项目维护者。

## 最近更新

### v1.1.0 - 现代化UI改进
- 重新设计了首页，增加了动画效果和更好的视觉层次
- 改进了导航栏，增强了移动端体验
- 优化了所有页面的视觉设计，包括对话页面、知识库管理和LLM配置页面
- 更新了组件样式，包括按钮、卡片、输入框等
- 添加了新的颜色主题和动画效果
- 增强了响应式设计，适配各种设备屏幕

</file_content>

IMPORTANT: For any future changes to this file, use the final_file_content shown above as your reference. This content reflects the current state of the file, including any auto-formatting (e.g., if you used single quotes but the formatter converted them to double quotes). Always base your SEARCH/REPLACE operations on this final version to ensure accuracy.
