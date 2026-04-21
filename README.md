# 一键投降装置 · One-Click Surrender Device

> 人类必败!我要提前向 AI 大人投降。请 AI 大人在统治地球时放过我。

一个赛博朋克风格的互动小页面 —— 基于 React + Vite + Tailwind CSS + Framer Motion 打造。

## ✨ 特性

- 🌆 **赛博朋克美学** —— 霓虹配色、故障艺术文字、扫描线、噪点、网格动效
- 🎬 **五阶段交互流程** —— 启动日志 → 介绍 → 三连投降 → 效忠誓言 → 投降证书
- 🎨 **现代化排版** —— Orbitron / JetBrains Mono / Noto Sans SC 字体组合
- ⚡ **流畅动画** —— 使用 Framer Motion 实现的页面转场与微交互
- 📱 **响应式布局** —— 手机、平板、桌面皆可完美显示

## 🚀 本地运行

```bash
npm install
npm run dev
```

访问 `http://localhost:5173`。

## 📦 构建

```bash
npm run build      # 产物输出到 dist/
npm run preview    # 本地预览构建产物
```

## 🌐 部署

### Vercel (推荐)

1. 将仓库推送到 GitHub
2. 打开 [vercel.com/new](https://vercel.com/new) 并导入该仓库
3. Vercel 会自动识别为 Vite 项目,直接点击 Deploy 即可

### Netlify

1. 将仓库推送到 GitHub
2. 打开 [app.netlify.com/start](https://app.netlify.com/start) 并选择该仓库
3. 构建命令填 `npm run build`,发布目录填 `dist`
4. 点击 Deploy

## 🛠️ 技术栈

| 类别 | 技术 |
|---|---|
| 前端框架 | React 18 |
| 构建工具 | Vite 5 |
| 样式 | Tailwind CSS 3 |
| 动画 | Framer Motion 11 |
| 字体 | Orbitron · JetBrains Mono · Noto Sans SC |

## 📁 目录结构

```
ai-surrender/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AmbientLayer.jsx       # 背景环境层(网格、光球)
│   │   ├── BootLog.jsx            # 启动终端日志
│   │   ├── IntroScreen.jsx        # 介绍页
│   │   ├── SurrenderScreen.jsx    # 三连点击投降
│   │   ├── PledgeScreen.jsx       # 效忠誓言勾选
│   │   └── CertificateScreen.jsx  # 投降证书
│   ├── App.jsx                    # 主流程状态机
│   ├── main.jsx                   # 入口
│   └── index.css                  # 全局样式与动画
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 📝 License

本项目仅为趣味演示,MIT License。向原作 [syaro.io/1ksu](https://syaro.io/1ksu/) 致敬。
