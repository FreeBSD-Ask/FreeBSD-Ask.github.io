+++
title = "AGENTS.md"
template = "page.html"
weight = 0
date = 2026-12-17T01:37:45+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dev-model/edit/main/AGENTS.md"
nav_key = "dev-model/AGENTS"
edit_path = "AGENTS.md"
updated = "2026-12-17T01:37:45+08:00"
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "AGENTS.md\nAGENTS.md { agents md} 本文件为在此仓库中工作的 AI 代理提供指引。 仓库概览 { 仓库概览} 这是 FreeBSD 官方文档《A project model for the FreeBSD Project》（dev model）的中文翻译项目。基于 GitBook 格式。 源内容为 Markdown 文件，由 GitBook 平台自动构建和部署，无需本地构建步骤。 版本与流程 { 版本与流程} 上游源： ，路径 （单个 ）。 当前翻译 git 版本： （2026 10 30）。 同步时把上游 复制到 ，逐句对照翻译，最后更新本节与 中的版本信息。 需要进一步核查时，才参考 。 已被 排除，仅作本地对照，不入库。 内容架构 { 内容架构} 核心文件 { 核心文件} — 全书唯一数据源，定义完整目录结构和导航树。 第一行 绝对不能变更 ，否则 GitBook 同步失效。 — 由 CI 工作流从 自动复制生成， 不要手动编辑 ；在本地不触发 CI 时若改动了 ，必须手动同步为与 完全一致。 — 术语翻译对照表，所有术语翻译以此为准。 — 译者说明（翻译基准、原则、结构约定）。 — 编辑日志，记录翻译进度和同步上游的提交。 目录结构 { 目录结构} 章节目录遵循 命名模式（拼音 slug）。 每节为独立 文件，如 。 前言在 ，参考文献在 。 全书共 8 章，中文\nAGENTS.md {#agents-md}\n仓库概览 {#仓库概览}\n版本与流程 {#版本与流程}\n内容架构 {#内容架构}\n核心文件 {#核心文件}\n目录结构 {#目录结构}\n标题管理（关键约束） {#标题管理-关键约束}\nCI/CD 工作流 {#ci-cd-工作流}\n编写规范 {#编写规范}\n格式 {#格式}\n术语 {#术语}\n翻译流程（AI 代理） {#翻译流程-ai-代理}\n校对注意事项 {#校对注意事项}\nLint 配置 {#lint-配置}\nFreeBSD 项目模型：开发模式\n编辑日志\n译者说明\n术语翻译对照表\n目录\n前言\n1. 概述\n2.1. 活动\n2.2. 流程\n2.3. 角色（hat）\n2.4. 结果\n2.5. FreeBSD\n3. 组织结构\n4.1. 开发模式\n4.2. 发布分支\n4.3. 模型小结\n5.1. 通用角色\n5.2. 官方角色\n5.3. 依赖流程的角色\n6.1. 新增和移除提交者"
+++
# AGENTS.md {#agents-md}

本文件为在此仓库中工作的 AI 代理提供指引。

## 仓库概览 {#仓库概览}

这是 FreeBSD 官方文档《A project model for the FreeBSD Project》（dev-model）的中文翻译项目。基于 GitBook 格式。

源内容为 Markdown 文件，由 GitBook 平台自动构建和部署，无需本地构建步骤。

## 版本与流程 {#版本与流程}

- 上游源：<https://github.com/freebsd/freebsd-doc>，路径 `documentation/content/en/books/dev-model/`（单个 `_index.adoc`）。
- 当前翻译 git 版本：`77fe336049ad7d15ba6bc48d1f43533d04da373d`（2026-10-30）。
- 同步时把上游 `_index.adoc` 复制到 `en/dev-model/_index.adoc`，逐句对照翻译，最后更新本节与 `CHANGELOG.md` 中的版本信息。
- 需要进一步核查时，才参考 <https://docs.freebsd.org/en/books/dev-model/>。
- `en/` 已被 `.gitignore` 排除，仅作本地对照，不入库。

## 内容架构 {#内容架构}

### 核心文件 {#核心文件}

- **`SUMMARY.md`** — 全书唯一数据源，定义完整目录结构和导航树。**第一行 `# Table of contents` 绝对不能变更**，否则 GitBook 同步失效。
- **`mu-lu.md`** — 由 `mulu.yml` CI 工作流从 `SUMMARY.md` 自动复制生成，**不要手动编辑**；在本地不触发 CI 时若改动了 `SUMMARY.md`，必须手动同步为与 `SUMMARY.md` 完全一致。
- **`shu-yu-biao.md`** — 术语翻译对照表，所有术语翻译以此为准。
- **`yi-zhe-shuo-ming.md`** — 译者说明（翻译基准、原则、结构约定）。
- **`CHANGELOG.md`** — 编辑日志，记录翻译进度和同步上游的提交。

### 目录结构 {#目录结构}

- 章节目录遵循 `di-X-zhang-<主题>/` 命名模式（拼音 slug）。
- 每节为独立 `.md` 文件，如 `di-2-zhang-ding-yi/2.1.-huo-dong.md`。
- 前言在 `qian-yan/`，参考文献在 `fu-lu-a-can-kao-wen-xian/`。
- 全书共 8 章，中文章号与英文原版一一对应。
- `.gitbook/assets/` — GitBook 静态资源（logo 等）。

### 标题管理（关键约束） {#标题管理-关键约束}

`sync-headers.yml` 工作流会在每次 push 时自动将 `SUMMARY.md` 中的标题同步到对应 `.md` 文件的 H1。**直接编辑 `.md` 文件的 `# 标题` 会被 CI 覆盖。** 修改标题时，只改 `SUMMARY.md` 中对应的 `* [标题](路径)` 条目。

## CI/CD 工作流 {#ci-cd-工作流}

所有工作流位于 `.github/workflows/`：

| 工作流 | 触发条件 | 说明 |
| ------ | -------- | ---- |
| `sync-headers.yml` | push | 从 SUMMARY.md 同步一级标题到各 .md 文件 |
| `mulu.yml` | SUMMARY.md 变更时 push | 复制 SUMMARY.md → mu-lu.md |
| `markdown-lint2.yml` | workflow_dispatch | markdownlint 检查，规则见 `.github/.markdownlint.json` |
| `Markdown-lint2-pr.yml` | pull_request | 仅检查 PR 中改动的 .md 文件 |
| `md-padding.yml` | workflow_dispatch | 自动在 CJK 与英文/数字间添加空格 |
| `AutoCorrect.yml` | workflow_dispatch | 自动修正常见中文笔误与格式问题 |
| `links.yml` | 定时 + workflow_dispatch | lychee 死链检查，配置见 `.github/lychee.toml` |
| `file-name-check.yml` | push（.md） | 检查 SUMMARY.md 中引用的文件是否存在 |
| `Auto-Assign.yml` | issue / PR | 自动分配 issue 与 PR 给 `ykla` |
| `create-pdf.yml` | 定时 + workflow_dispatch | 导出 PDF 与 EPUB 并发布 Release |

## 编写规范 {#编写规范}

### 格式 {#格式}

- **引号：** 正文中不允许出现「」引号，一律使用中文弯引号“”。引号必须成对、方向正确，不得使用英文直引号。禁止机械替换，需逐个手动修改。
- **CJK 空格：** 中英文、中文与数字之间必须加半角空格。
- **代码块：** 使用三个反引号并标注语言（`sh`、`ini` 等）；禁止使用 `text` 作为代码块标记。代码块内的英文注释必须翻译为中文，只翻译注释，不修改命令与代码。
- **表格：** 一律居中。
- **禁止 HTML。**
- **文件命名：** 使用拼音 slug，文件名中不得包含空格、中文字符或英文冒号 `:`，必须兼容 Windows 对文件名的要求。
- **路径与 IP：** 正文中的路径和 IP 地址使用 **加粗**，不使用反引号。
- **命令、选项、参数：** 使用反引号包裹；不带选项和参数的裸命令一般不加反引号。
- **避免章节交叉引用：** 正文不要出现“参见第 5 章”这类具体章节引用，改用语义化链接。
- **禁止双冒号链接语法：** 不使用 AsciiDoc 风格的 `mini-memstick::`、`xref:file[文本]`、`link:file[文本]`，必须使用标准 Markdown 链接。
- **禁止软换行：** 不使用行尾 `+`，所有段落在同一行内完成。
- **脚注：** 使用 Markdown 脚注 `[^说明]`，放在引用它的段落后。
- **图片：** 使用 Markdown 格式 `![替代文本](../.gitbook/assets/<文件>)`，并在图前以加粗文字给出图题。所有插图已本地化，统一存放于 `.gitbook/assets/`，不再引用上游 URL。

### 术语 {#术语}

- `Port` 保持首字母大写 P；集合/复数写作 `Ports`。注意区分真正的“端口”。
- `hat` 译为“角色”（首次出现可写作“角色（hat）”）；第 5 章标题及“Hats”字样保留“帽子（Hats）”。
- `repository` 统一译为“存储库”（禁止“仓库”）。
- `base system` 统一译为“基本系统”。
- `committer` 译为“提交者”，`contributor` 译为“贡献者”。
- 第二人称一律使用“你”而非“您”。
- 所有术语翻译见 `shu-yu-biao.md`。

### 翻译流程（AI 代理） {#翻译流程-ai-代理}

1. **获取原文**：以 `en/dev-model/_index.adoc` 为基准；需要核查时联网查阅 <https://docs.freebsd.org/en/books/dev-model/>。
2. **逐句对照**：逐段翻译并对照结构，重点检查事实性错误、漏译、机翻腔、术语不一致、欧化汉语、不必要被动句。
3. **结构核对**：确认章、节、H4 子节、表格、图、脚注与原文一一对应。
4. **修改后复核**：每次修改前确认问题真实存在，修改后确认未引入新错误；禁止批量机械替换。
5. **同步元数据**：更新 `CHANGELOG.md`；上游版本变化时同步 `AGENTS.md` 与 `yi-zhe-shuo-ming.md` 中的版本钉。

### 校对注意事项 {#校对注意事项}

- 不要修改 `# 标题`（会被 `sync-headers.yml` CI 覆盖）。
- 禁止篡改代码块、用户名、邮箱、URL、IP 地址、软件版本号与带圈数字。
- 以英文原文为唯一权威源，禁止以既有中译作为修改依据。

## Lint 配置 {#lint-配置}

- **markdownlint**（`.github/.markdownlint.json`）：本地可直接运行检查与修复
  - 检查全部中文 `.md`（排除 `en/`、`.github/`、`.gitbook/`、`node_modules/`）：

```sh,label=sh
    markdownlint-cli2 "**/*.md" "!en/**" "!.github/**" "!.gitbook/**" "!node_modules/**" --config .github/.markdownlint.json
```

  - 自动修复可修复的问题：

```sh,label=sh
    markdownlint-cli2 "**/*.md" "!en/**" "!.github/**" "!.gitbook/**" "!node_modules/**" --config .github/.markdownlint.json --fix
```

  - **MD060 表格列风格**：`compact` + `aligned_delimiter: true`，管道符两侧单个空格，分隔行管道符与表头对齐；CJK 字符按显示宽度 2 计算；`--fix` 无法修复此类问题。
  - **MD056 表格列数**：表头几列，数据行必须几列；末尾缺空单元格时补 `| |`。
- **AutoCorrect**（`.github/.autocorrectrc`）：CJK/英文空格、全角标点等格式化规则。
- **lychee**（`.github/lychee.toml`）：6 线程、30 并发、30 秒超时、最多 3 次重试、Chrome UA、排除私有 IP 和 `ftp.freebsd.org`。
