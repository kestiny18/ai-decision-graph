# 投稿与审核指南

[English](CONTRIBUTING.md) · 简体中文

## 推荐故事

可以通过[推荐表单](https://tally.so/r/Arv8Qe)填写原文链接和联系邮箱，也可以在本仓库发起拉取请求（PR），附上原文链接。两种方式都欢迎附上一句推荐理由。表单中的联系信息留在 Tally，供编辑跟进。

通过 PR 推荐时，分支名自定，标题写成 `Add story: <文章英文标题>`，例如 `Add story: Finding the source of a mysterious beep`。如果同时提交故事文件，请参阅[开发指南中的故事文件说明](DEVELOPMENT_zh.md#故事文件)。

## 编辑审核与发布

编辑通过邮件收到表单推荐，在原 PR 中查看 GitHub 推荐。两种渠道使用同一套[收录标准](https://aidecisiongraph.com/about/)。编辑会阅读原文，核对作者和发布日期。

审核通过前，推荐内容留在 Tally 或原 PR 中。表单推荐通过后，编辑新建 PR 加入条目。通过 PR 推荐的故事由编辑在原 PR 中完善。两种渠道的条目都由编辑审核后合并到 `main`，自动部署完成后即可在网站上读到。

如果决定暂不收录，编辑会尽量说明原因。表单推荐通过邮件回复，GitHub 推荐在原 PR 中回复，视编辑精力而定。

## PR 自动检查

**Story submission check** 会检查 PR 标题、JSON 语法、必填字段和故事 ID。修改 PR 标题或推送修正后，检查会自动重新运行。
