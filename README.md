# OpenClaw CLI 文档网站

OpenClaw CLI 命令文档网站，提供完整的中英文双语命令参考。

---

## 下载到本地

### 使用 HTTPS 克隆
```bash
git clone https://github.com/xiaoamo22333/openclaw-docs-CLI-Guide.git
cd openclaw-docs-CLI-Guide
```

### 使用 SSH 克隆
```bash
git clone git@github.com:xiaoamo22333/openclaw-docs-CLI-Guide.git
cd openclaw-docs-CLI-Guide
```

### 安装依赖
```bash
bun install
```

---

## 技术栈

| 技术 | 说明 |
|------|------|
| [Bun](https://bun.sh/) | 运行时和包管理器 |
| [React](https://react.dev/) | 前端框架 |
| [TypeScript](https://www.typescriptlang.org/) | 类型安全 |
| [Vite](https://vitejs.dev/) | 构建工具 |
| [Tailwind CSS](https://tailwindcss.com/) | 样式框架 |
| [Framer Motion](https://www.framer.com/motion/) | 动画效果 |
| [Lucide React](https://lucide.dev/) | 图标库 |

---

## 项目结构

```
openclaw-docs/
├── server.ts                 # Bun 服务器
├── src/
│   ├── main.tsx             # 应用入口
│   ├── App.tsx              # 路由配置
│   ├── index.css            # 全局样式
│   ├── data/
│   │   └── commands.ts      # 命令数据（40+ 命令，中英双语）
│   ├── components/
│   │   ├── Search.tsx       # 搜索组件
│   │   ├── Sidebar.tsx      # 侧边栏导航
│   │   ├── CommandDetail.tsx    # 命令详情页
│   │   ├── ThemeToggle.tsx      # 主题切换
│   │   └── LanguageToggle.tsx   # 语言切换
│   ├── pages/
│   │   └── Home.tsx         # 首页
│   ├── layouts/
│   │   └── Layout.tsx       # 页面布局
│   └── hooks/
│       └── useLanguage.tsx  # 语言上下文
├── dist/                    # 构建输出目录
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

---

## 运行命令

### 开发模式
```bash
bun dev
```
启动开发服务器，支持热重载，访问 http://localhost:5173

### 生产模式
```bash
bun run server.ts
```
使用 Bun 运行生产服务器，默认端口 3000

### 指定端口运行
```bash
PORT=3456 bun run server.ts
```
在指定端口（如 3456）运行服务器

---

## 构建命令

### 构建项目
```bash
bun run build
```
执行 TypeScript 编译和 Vite 构建，输出到 `dist/` 目录

### 预览构建结果
```bash
bun run preview
```
在本地预览生产构建结果

---

## 功能特性

- 📚 **40+ 完整命令** - 涵盖 System、Gateway、Agent、Skill、Config 等所有类别
- 🌏 **中英双语** - 一键切换界面语言，命令描述双语显示
- 🌓 **暗黑/亮色主题** - 自动保存用户偏好
- 🔍 **实时搜索** - 支持命令名和描述模糊匹配
- 📱 **响应式设计** - 完美适配移动端和桌面端
- ✨ **流畅动画** - 使用 Framer Motion 实现优雅过渡效果

---

## 许可证

MIT
