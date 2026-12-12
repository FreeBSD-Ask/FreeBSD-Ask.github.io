+++
title = "编辑日志"
template = "page.html"
weight = 2
date = 2026-12-11T22:50:30+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dev-model/edit/main/CHANGELOG.md"
nav_key = "dev-model/CHANGELOG"
edit_path = "CHANGELOG.md"
updated = "2026-12-11T22:50:30+08:00"
prev = { title = "FreeBSD 项目模型：开发模式", path = "@/dev-model/_index.md" }
next = { title = "译者说明", path = "@/dev-model/yi-zhe-shuo-ming.md" }
+++
# 编辑日志 {#编辑日志}

- 2026.12.11 图片本地化：将 9 张插图从 `docs.freebsd.org` 下载至 `.gitbook/assets/`，正文图片引用改为相对路径，并同步更新 `AGENTS.md` 中的图片约定。
- 2026.12.11 三轮审校：第一轮逐句对照 en，补译第 7 章导言（“支持开发流程的主要工具是 Bugzilla、Mailman 和 OpenSSH……”）；第二轮核对术语与格式，`ports 存储库`→`Ports 存储库`，确认 29 处文献引用、12 个版本号、5 个日期、26 个邮箱及专名全部与 en 一致；第三轮润色汉语表达 20 余处（长句拆分、去重复用词、被动改主动、“方括号”→“方框”、数字写法统一等）；复查：markdownlint 0 issues、内部链接与锚点全通过、CJK 空格 0 缺口、`SUMMARY.md`/H1/`mu-lu.md` 一致，CI 全绿。
- 2026.12.11 全面复核：逐节对照 en 源核对 52 个编号节、11 条脚注、9 张图、6 张表，修正错译与生硬表述 13 处（“对内核”错字、“发展模型”→“开发模型”、“进行第一次提交”→“做第一次提交”、导师行为期望句、5.3 结束段、7.1 Git 定义、8.2 文档项目任务、2.3 角色说明等）；README/AGENTS 更正 dev-model 书的性质描述；markdownlint 0 issues、内部链接与锚点全部有效、CJK 空格 0 缺口、`SUMMARY.md` 与 `mu-lu.md` 一致。
- 2026.12.11 立项并完成初译：从 freebsd-doc 同步 en 源（提交 `77fe336049ad7d15ba6bc48d1f43533d04da373d`，`documentation/content/en/books/dev-model/_index.adoc`）归档至 `en/dev-model/_index.adoc`；按“每章一目录、每节一文件”拆分目录与拼音 slug；翻译前言、第 1-8 章及附录 A 参考文献；建立术语表 `shu-yu-biao.md`、译者说明 `yi-zhe-shuo-ming.md`；新增 GitHub CI 工具链（markdownlint、AutoCorrect、md-padding、lychee 链接检查、SUMMARY 文件校验、标题同步、目录同步、PDF/EPUB 发布）。
