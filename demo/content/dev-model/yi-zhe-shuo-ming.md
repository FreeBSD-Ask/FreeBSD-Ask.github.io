+++
title = "译者说明"
template = "page.html"
weight = 3
date = 2026-12-17T01:37:45+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dev-model/edit/main/yi-zhe-shuo-ming.md"
nav_key = "dev-model/yi-zhe-shuo-ming"
edit_path = "yi-zhe-shuo-ming.md"
updated = "2026-12-17T01:37:45+08:00"
prev = { title = "编辑日志", path = "@/dev-model/CHANGELOG.md" }
next = { title = "术语翻译对照表", path = "@/dev-model/shu-yu-biao.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "译者说明\n译者说明 { 译者说明} 本书是《FreeBSD 项目模型：开发模式》（A project model for the FreeBSD Project）的中文翻译，作者为 Niklas Saers（版权 2002—2005）。 翻译基准 { 翻译基准} 英文原文： 上游源文件：freebsd doc 存储库 ，版本钉为提交 （2026 10 30） 英文原版归档在 ，用于逐句对照，不参与构建 翻译原则 { 翻译原则} 1. 以英文原文为唯一权威 ：不以任何既有中译或机器翻译作为修改依据，避免错误沿袭。 2. 术语一致 ：见 术语翻译对照表。 保持首字母大写，集合写作 ； 译为“角色”，章标题保留“帽子（Hats）”。 3. 第二人称用“你” ，不用“您”。 4. 引号 ：一律使用中文弯引号“”，不使用直角引号「」。 5. CJK 空格 ：中英文、中文与数字之间加半角空格。 6. 代码块与命令 ：只翻译注释，不修改命令、代码和配置内容。 7. 脚注 ：使用 Markdown 脚注 。 8. 内链 ：跨文件引用使用相对 Markdown 链接，不出现 AsciiDoc 的 / 语法。 结构约定 { 结构约定} 每章一个目录（ ），每节一个文件（ ）。 书名、章标题、节标题均按英文原版编号一一对应。 是全书目录的唯一数据源； 由 CI 从 自动生成，不要手动编辑。 各文件的一级标题（H1\n译者说明 {#译者说明}\n翻译基准 {#翻译基准}\n翻译原则 {#翻译原则}\n结构约定 {#结构约定}\n许可 {#许可}\nFreeBSD 项目模型：开发模式\n编辑日志\n译者说明\n术语翻译对照表\n目录\n前言\n1. 概述\n2.1. 活动\n2.2. 流程\n2.3. 角色（hat）\n2.4. 结果\n2.5. FreeBSD\n3. 组织结构\n4.1. 开发模式\n4.2. 发布分支\n4.3. 模型小结\n5.1. 通用角色\n5.2. 官方角色\n5.3. 依赖流程的角色\n6.1. 新增和移除提交者"
+++
# 译者说明 {#译者说明}

本书是《FreeBSD 项目模型：开发模式》（A project model for the FreeBSD Project）的中文翻译，作者为 Niklas Saers（版权 2002—2005）。

## 翻译基准 {#翻译基准}

- 英文原文：<https://docs.freebsd.org/en/books/dev-model/>
- 上游源文件：freebsd-doc 存储库 `documentation/content/en/books/dev-model/_index.adoc`，版本钉为提交 `77fe336049ad7d15ba6bc48d1f43533d04da373d`（2026-10-30）
- 英文原版归档在 `en/dev-model/_index.adoc`，用于逐句对照，不参与构建

## 翻译原则 {#翻译原则}

1. **以英文原文为唯一权威**：不以任何既有中译或机器翻译作为修改依据，避免错误沿袭。
2. **术语一致**：见 [术语翻译对照表](@/dev-model/shu-yu-biao.md)。`Port` 保持首字母大写，集合写作 `Ports`；`hat` 译为“角色”，章标题保留“帽子（Hats）”。
3. **第二人称用“你”**，不用“您”。
4. **引号**：一律使用中文弯引号“”，不使用直角引号「」。
5. **CJK 空格**：中英文、中文与数字之间加半角空格。
6. **代码块与命令**：只翻译注释，不修改命令、代码和配置内容。
7. **脚注**：使用 Markdown 脚注 `[^...]`。
8. **内链**：跨文件引用使用相对 Markdown 链接，不出现 AsciiDoc 的 `crossref:` / `xref:` 语法。

## 结构约定 {#结构约定}

- 每章一个目录（`di-X-zhang-<拼音 slug>/`），每节一个文件（`X.Y.-<拼音 slug>.md`）。
- 书名、章标题、节标题均按英文原版编号一一对应。
- `SUMMARY.md` 是全书目录的唯一数据源；`mu-lu.md` 由 CI 从 `SUMMARY.md` 自动生成，不要手动编辑。
- 各文件的一级标题（H1）由 `sync-headers.yml` CI 从 `SUMMARY.md` 同步，修改标题请改 `SUMMARY.md`。

## 许可 {#许可}

本书原文版权归 Niklas Saers 所有（2002—2005），按 BSD 2-Clause 许可条款发布，全文见 [LICENSE](../LICENSE)。本项目的中文翻译同样以 BSD 2-Clause 许可发布。
