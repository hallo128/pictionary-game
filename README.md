# AI 你画我猜

一个在线你画我猜游戏，使用 豆包 Doubao 进行图像识别。

## 功能特点

- 🎨 支持鼠标和触摸屏绘画
- 🤖 AI 实时猜测画作内容
- 📝 保存猜测历史记录
- 🎨 可调节画笔颜色和粗细
- 📱 响应式设计，支持移动端

## 技术栈

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- 豆包 Doubao API (火山引擎)

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 API Key

1. 访问 https://console.volcengine.com/ark/apiKey 获取豆包 API Key
2. 复制 `.env.example` 为 `.env.local`
3. 在 `.env.local` 中填入你的 API Key：

```env
DOUBAO_API_KEY=你的_api_key_here
```

### 3. 启动开发服务器

```bash
npm run dev
```

打开 http://localhost:3000 即可使用。

## 游戏规则

1. 在画布上画出你想表达的物体
2. 点击"让 AI 猜测"按钮
3. AI 会告诉你它认为你画的是什么
4. 可以清除画布重新绘画

## 项目结构

```
pictionary-game/
├── app/
│   ├── api/guess/route.ts    # AI 识别 API
│   ├── page.tsx              # 主页面
│   ├── layout.tsx            # 布局
│   └── globals.css           # 全局样式
├── components/
│   └── DrawingCanvas.tsx     # 画布组件
├── lib/
│   └── doubao.ts             # Doubao API 调用
└── .env.local                # 环境变量
```

## 部署

项目可以轻松部署到 Vercel：

```bash
npm run build
```

## 许可证

MIT
