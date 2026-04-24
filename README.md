# 居家养老服务平台

基于React+TypeScript的现代化居家养老服务平台，专为老年人设计的内容管理和社交平台。

## 🚀 功能特性

### 📱 内容管理
- **分类展示**：政策解读、趣味新闻、养生知识
- **智能过滤**：按类型、时间、热度筛选内容
- **互动功能**：点赞、收藏、分享、评论

### 👥 用户中心
- **个性化推荐**：根据偏好推荐相关内容
- **内容发布**：用户可发布和分享经验
- **社区互动**：老年人社交与经验分享

### 🏥 健康服务
- **健康提醒**：用药提醒、复诊提醒
- **健康记录**：血压、血糖等数据跟踪
- **紧急联系**：一键呼叫家人或社区

### 🤖 智能助手
- **AI客服**：24小时智能问答
- **语音交互**：支持语音输入和播报
- **智能推荐**：个性化内容推荐

## 🛠️ 技术栈

- **前端框架**：React 18 + TypeScript
- **UI组件库**：Material-UI (MUI)
- **样式方案**：Emotion + CSS-in-JS
- **构建工具**：Webpack 5 + Babel
- **开发服务器**：webpack-dev-server
- **语言**：TypeScript 5.3+

## 📦 快速开始

### 环境要求
- Node.js 18+
- npm 8+ 或 yarn 1.22+
- Python 3.8+ (备用服务器)

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```
访问：http://localhost:3266

### 备用启动方式
如果Node.js未安装，可以使用Python服务器：
```bash
python -m http.server 3266 --directory dist
```

## 📁 项目结构

```
home-based-elderly-care/
├── src/                    # 源代码
│   ├── App.tsx            # 主应用组件
│   ├── ContentManager.tsx # 内容管理组件
│   ├── Home.tsx           # 首页组件
│   ├── Community.tsx      # 社区组件
│   └── types.ts           # TypeScript类型定义
├── dist/                   # 构建输出目录
├── webpack.config.js      # Webpack配置
├── package.json           # 项目配置
└── README.md              # 项目说明
```

## 🔧 构建与部署

### 生产构建
```bash
npm run build
```
构建产物将生成在 `dist/` 目录。

### 部署选项
1. **GitHub Pages**：静态站点托管
2. **Vercel**：自动部署React应用
3. **Netlify**：免费静态托管
4. **自有服务器**：Nginx/Apache托管

详细部署指南请查看 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

## 👥 贡献指南

1. Fork本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](./LICENSE) 文件了解详情

## 🤝 支持与联系

如有问题或建议，请通过以下方式联系：
- 提交 Issue
- 发送邮件至项目维护者

## 🎯 开发进度

- [x] 基础项目搭建
- [x] 内容管理界面
- [x] 用户交互功能
- [x] 响应式设计
- [ ] 用户认证系统
- [ ] 数据持久化
- [ ] 移动端优化
- [ ] 多语言支持