# 在线简历示例（Online Resume）

基于 React + TypeScript + Vite 构建的双语在线简历页面，包含深色 / 浅色主题、技能分类筛选、项目折叠详情与 AI 摘要弹窗等交互。

> **示例数据说明**：仓库中的姓名、公司、项目、邮箱等信息均为虚构示例，仅用于演示页面效果。替换 `src/data/resume.ts` 中的 `RESUME_DATA` 与 `CONTACT_INFO` 即可换成你自己的内容。

## 本地运行

```bash
npm install
npm run dev
```

## 构建与预览

```bash
npm run build
npm run preview
```

## 项目结构

- `src/data/resume.ts` — 简历内容与联系信息（中英双语）
- `src/components/` — 页面区块组件
- `src/index.css` — 全局样式与主题变量
- `public/images/` — 示例项目配图

## 部署

- `.github/workflows/deploy.yml` — 推送 `main` 分支后自动部署到 GitHub Pages
- `wrangler.jsonc` — 支持通过 Wrangler 部署到 Cloudflare Workers
