# AI Decision Graph

[English](README.md) · 简体中文

[浏览案例](https://aidecisiongraph.com/) · [了解收录标准](https://aidecisiongraph.com/about/) · [推荐故事](https://tally.so/r/Arv8Qe)

*What can humans do with AI?* 这里记录人们怎样用 AI 做成以前难以做到的事。我们关心一个人遇到了什么问题，哪些判断由人作出，AI 帮上了什么忙，最后发生了什么。一次能从原文核实的失败，也值得收录。

读者可以按生活、创作、学习或工作等场景浏览案例。每篇用一段简短的英文推荐语介绍实践，点标题在新标签页读作者原文，复制按钮分享同一个地址。首页按原文日期倒序排列，数量随收录和筛选自动更新。

## 推荐与收录

1. **提交推荐。** 可以通过 Tally 表单填写原文链接和联系邮箱，也可以直接在本仓库发起拉取请求（PR），附上原文链接。两种方式都欢迎附上一句推荐理由。[Tally 投稿表单](https://tally.so/r/Arv8Qe)
2. **编辑审核。** 编辑通过邮件接收表单投稿，在 PR 中查看直接投稿。两种渠道使用同一套标准。编辑核对原文作者和发布日期，再看原文能否说明谁想做什么、为什么用 AI、哪些判断由人作出，以及最后发生了什么。能从原文核实过程和结果的失败实验也可以收录。
3. **通过后合并。** 表单投稿通过后，由编辑新建 PR 加入案例。通过 PR 投稿的案例就在原 PR 中完善。两种方式都由编辑将审核后的条目合并到主干。
4. **自动发布。** 合并到主干后触发自动部署，部署完成后案例上线。

如果决定暂不收录，编辑会尽量说明原因。表单投稿通过邮件回复，PR 投稿在原 PR 中回复，视精力而定。

故事 PR 的标题统一写为 `Add story: <文章英文标题>`，例如 `Add story: Finding the source of a mysterious beep`。分支名自定。**Story submission check** 会检查标题、JSON 语法、必填字段和故事 ID。修改 PR 标题或推送修正后会自动重新检查。

在 [`src/data/stories/`](src/data/stories/) 中为每条案例添加一个 `<id>.json` 文件。每条案例使用稳定的 `id`，填写 `title`、`maker`、`date`（`YYYY-MM-DD`）、`category`、`summary` 和原文地址 `source`。审核通过后将 `status` 设为 `published`。投稿人的联系信息留在 Tally 中，供编辑跟进。[可用分类和字段校验](src/lib/stories.ts)

## 本地运行

站点由 Astro 生成静态页面。使用 Node.js 22.12 或更高版本，在项目目录运行以下命令。

```sh
npm ci
npm run dev
```

用以下命令构建并预览发布版本。

```sh
npm run build
npm run preview
```

部署目录为 `dist/`。默认推荐入口已配置。更换 Tally 表单时可设置 `PUBLIC_STORY_FORM_URL` 并重新构建。[配置示例](.env.example)
