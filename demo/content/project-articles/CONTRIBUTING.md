+++
title = "贡献指南"
template = "page.html"
weight = 0
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/CONTRIBUTING.md"
nav_key = "project-articles/CONTRIBUTING"
edit_path = "CONTRIBUTING.md"
updated = "2026-12-15T22:14:21+08:00"
font_preload = [5, 6, 7, 9, 13, 15, 27, 28, 29, 30, 31, 33, 257]
critical_text = "贡献指南\n贡献指南 { 贡献指南} 本项目是 FreeBSD 官方文章的中文翻译仓库，成品由 GitBook 依据 构建。完整规范见 AGENTS.md ，本文件只列贡献者最常涉及的部分。 可以做什么 { 可以做什么} 报告译文错误：开 Issue，写明篇目、出错句子与原文对应段落。 提交译文修改：开 PR，或申请写权限后直接提交。 参与重译与校对：按 AGENTS.md 的作业流程执行。 译文基准 { 译文基准} 英文源文以仓库内 为唯一权威，版本钉记录在 AGENTS.md 与 README.md 。 不要 以现有中文译文作为修改依据，错误会沿袭。 被 .gitignore 排除，不在仓库中。需要源文时按 AGENTS.md 的取源方法单文件拉取。 提交前自检 { 提交前自检} 逐句对照源文，确认没有漏段、漏附图说明、漏脚注。 不改首行 ，它由 从 同步。 不篡改代码块、版本号、URL、IP、用户名、邮箱与带圈数字。 不引入 HTML 标签，本项目不支持。 本地跑一遍格式检查： 体例要点 { 体例要点} 第二人称用“你”，不用“您”。 、 保留英文； 译作“软更新”；不写“端口”“监狱”。 “拷贝”写“复制”，“壳”写“shell”。 路径与 IP 加粗，命令、选项、参数用行间代码。 代码块内的英文注释译为中文，命令与配置不动。 中英文之间、中文与数字之间加半角空格。 引用用“”与‘’，\n贡献指南 {#贡献指南}\n可以做什么 {#可以做什么}\n译文基准 {#译文基准}\n提交前自检 {#提交前自检}\n体例要点 {#体例要点}\n文件命名 {#文件命名}\n提交信息 {#提交信息}\n许可 {#许可}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 贡献指南 {#贡献指南}

本项目是 FreeBSD 官方文章的中文翻译仓库，成品由 GitBook 依据 `SUMMARY.md` 构建。完整规范见 **AGENTS.md**，本文件只列贡献者最常涉及的部分。

## 可以做什么 {#可以做什么}

- 报告译文错误：开 Issue，写明篇目、出错句子与原文对应段落。
- 提交译文修改：开 PR，或申请写权限后直接提交。
- 参与重译与校对：按 **AGENTS.md** 的作业流程执行。

## 译文基准 {#译文基准}

英文源文以仓库内 `en/<slug>/_index.adoc` 为唯一权威，版本钉记录在 **AGENTS.md** 与 **README.md**。**不要**以现有中文译文作为修改依据，错误会沿袭。

`en/` 被 **.gitignore** 排除，不在仓库中。需要源文时按 **AGENTS.md** 的取源方法单文件拉取。

## 提交前自检 {#提交前自检}

- 逐句对照源文，确认没有漏段、漏附图说明、漏脚注。
- 不改首行 `# 标题`，它由 `sync-headers.yml` 从 `SUMMARY.md` 同步。
- 不篡改代码块、版本号、URL、IP、用户名、邮箱与带圈数字。
- 不引入 HTML 标签，本项目不支持。
- 本地跑一遍格式检查：

```sh,label=sh
markdownlint-cli2 "**/*.md" "!en/**" "!.github/**" "!.gitbook/**" "!node_modules/**" "!script/**" --config .github/.markdownlint.json
```

## 体例要点 {#体例要点}

- 第二人称用“你”，不用“您”。
- `Ports`、`Jail` 保留英文；`Soft Updates` 译作“软更新”；不写“端口”“监狱”。
- “拷贝”写“复制”，“壳”写“shell”。
- 路径与 IP 加粗，命令、选项、参数用行间代码。
- 代码块内的英文注释译为中文，命令与配置不动。
- 中英文之间、中文与数字之间加半角空格。
- 引用用“”与‘’，不用方角括号。

## 文件命名 {#文件命名}

新增或改名一律用拼音 slug，文件名不含空格、中文字符或英文冒号，须兼容 Windows 的文件名限制。改名要同步改 `SUMMARY.md`，且不得破坏既有链接。

## 提交信息 {#提交信息}

- 修订单篇：`fix: 修正 <文章标题> 翻译错误及同步英文原版更新`
- 整篇重译：`refactor: 重译 <文章标题>`
- 只提交改动的 `.md` 文件，不夹带无关文件。

## 许可 {#许可}

译文与原文同受 BSD 2-Clause 许可证约束，详见 **LICENSE**。提交即表示同意以该许可发布。
