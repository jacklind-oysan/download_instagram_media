# Instagram Media Downloader

一个简洁的 Web 工具，用于从 Instagram 分享链接中提取并下载图文或视频内容。

## 功能特性

- 粘贴 Instagram 分享链接即可预览内容
- 支持 Reel（视频）下载
- 支持图文帖子（多图）下载
- 简洁的 Vue 3 前端界面
- Node.js 后端使用 Playwright 抓取内容

## 技术栈

**前端**
- Vue 3 (Composition API)
- Vite
- Axios

**后端**
- Node.js
- Express
- Playwright

**测试**
- Vitest (前端)
- Jest (后端)
- Playwright (E2E)

## 项目结构

```
├── client/                 # Vue 3 前端
│   ├── src/
│   │   ├── App.vue        # 主页面
│   │   ├── components/
│   │   │   ├── LinkInput.vue     # 链接输入
│   │   │   ├── MediaPreview.vue # 媒体预览
│   │   │   └── DownloadBtn.vue  # 下载按钮
│   │   └── services/
│   │       └── api.js     # API 服务
│   └── package.json
├── server/                # Node.js 后端
│   ├── routes/
│   │   └── instagram.js   # API 路由
│   ├── services/
│   │   ├── instagram.js   # URL 解析 + 媒体提取
│   │   └── playwright.js  # 浏览器管理
│   └── package.json
├── e2e/                   # E2E 测试
│   └── download.spec.js
└── docs/                  # 设计文档
```

## 快速开始

### 1. 安装依赖

```bash
# 后端依赖
cd server
npm install

# 安装 Playwright 浏览器
npx playwright install chromium

# 前端依赖
cd ../client
npm install
```

### 2. 启动服务

```bash
# 终端 1: 启动后端 (端口 8080)
cd server
npm run dev

# 终端 2: 启动前端 (端口 5173)
cd client
npm run dev
```

### 3. 使用

1. 打开浏览器访问 http://localhost:5173
2. 粘贴 Instagram 分享链接
3. 点击 **Fetch** 获取预览
4. 点击 **Download** 下载

## API

### POST /api/instagram

**请求：**
```json
{
  "url": "https://www.instagram.com/reel/DXfH4rAkor_/"
}
```

**响应（成功）：**
```json
{
  "type": "video",
  "mediaUrl": "https://cdn.example.com/video.mp4",
  "thumbnail": "https://cdn.example.com/thumb.jpg",
  "caption": "帖子文案..."
}
```

或

```json
{
  "type": "image",
  "mediaUrls": ["https://cdn.example.com/img1.jpg", "https://cdn.example.com/img2.jpg"],
  "caption": "帖子文案..."
}
```

**响应（错误）：**
```json
{
  "error": "Invalid URL"
}
```

## 测试

```bash
# 后端测试
cd server
npm test

# 前端测试
cd client
npm test

# E2E 测试 (需要同时运行前后端)
npx playwright test
```

## 注意事项

- Instagram 可能限制频繁请求，建议间隔使用
- 部分私密账号内容无法获取
- 下载的内容仅供个人学习使用
