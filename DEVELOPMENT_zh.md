# 开发指南

[English](DEVELOPMENT.md) · 简体中文

## 本地运行

站点由 Astro 生成静态页面。使用 Node.js 22.12 或更高版本，在项目目录运行以下命令。

```sh
npm ci
npm run dev
```

## 构建与部署

用以下命令构建并在本地预览发布版本。

```sh
npm run build
npm run preview
```

部署 `dist/` 中的文件。推荐入口默认指向站点的 Tally 表单。更换表单时，设置 `PUBLIC_STORY_FORM_URL` 并重新构建。[配置示例](.env.example)

## 故事文件

在 [`src/data/stories/`](src/data/stories/) 中为每篇故事添加一个 `<id>.json` 文件。每个条目使用稳定的 `id`，填写 `title`（标题）、`maker`（当事人）、`date`（原文发布日期，格式为 `YYYY-MM-DD`）、`category`（分类）、`summary`（简短的英文推荐语）和 `source`（原文地址）。编辑审核通过后，将 `status` 设为 `published`。可用分类与字段校验规则见[故事数据定义](src/lib/stories.ts)。

发布故事时，用 `addedAt` 记录首次收录的 UTC 时间，精确到秒（例如 `2026-12-24T10:45:01Z`）。草稿可以省略此字段。后续编辑时保留首次收录时间。全部故事和各分类均按收录时间倒序排列。同一时刻收录的故事按原文发布日期倒序排列，日期相同再按 ID 升序排列。页面显示的日期仍为原文发布日期。

投稿、审核与发布流程见[投稿与审核指南](CONTRIBUTING_zh.md)。
