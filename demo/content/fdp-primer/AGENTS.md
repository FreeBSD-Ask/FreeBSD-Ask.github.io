+++
title = "AGENTS.md"
template = "page.html"
weight = 0
date = 2026-12-17T05:04:57+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/fdp-primer/edit/main/AGENTS.md"
nav_key = "fdp-primer/AGENTS"
edit_path = "AGENTS.md"
updated = "2026-12-17T05:04:57+08:00"
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "AGENTS.md\nAGENTS.md { agents md} This file provides guidance to AI coding agents when working with code in this repository. 仓库概览 { 仓库概览} 这是 FreeBSD 官方《FreeBSD Documentation Project Primer for New Contributors》（FDP Primer）的中文翻译项目。基于 GitBook 格式，同时支持 GitHub 直接阅读；GitBook 发布域名待定。 源内容为 Markdown 文件，由 GitBook 平台自动构建和部署，无需本地构建步骤。 版本与流程 { 版本与流程} 流程：拉取 freebsd doc 项目（注意，因为部分文件存在英文冒号，在 Windows 下无法完整拉取，需要下载 zip 压缩包或使用稀疏克隆）。 当前翻译 git 版本： （2026 12 11） 路径： documentation/content/en/books/fdp primer 将上述文件夹内的内容完全复制到本地 路径下，然后进行比较翻译。 已被 排除，仅作本地对照，不入库。 最后更新本文中的相关信息（如翻译 git 版本）。 需要进一步核查时，才参考 。 离线对照基准可放在 或 （已被 排除），逐章对照时优先使用本地基\nAGENTS.md {#agents-md}\n仓库概览 {#仓库概览}\n版本与流程 {#版本与流程}\n内容架构 {#内容架构}\n核心文件 {#核心文件}\n目录结构 {#目录结构}\n英文源与中文目录对应 {#英文源与中文目录对应}\n标题管理（关键约束） {#标题管理-关键约束}\n标题层级 {#标题层级}\nCI/CD 工作流 {#ci-cd-工作流}\n编写规范 {#编写规范}\n格式 {#格式}\n术语 {#术语}\nCJK 空格 {#cjk-空格}\n图片 {#图片}\n翻译流程 {#翻译流程}\n翻译校对工作流程（AI 代理） {#翻译校对工作流程-ai-代理}\n章节结构管理工作流 {#章节结构管理工作流}\n质量门 {#质量门}\nLint 配置 {#lint-配置}\nFreeBSD 文档项目新贡献者入门\n编辑日志\n译者说明\nFreeBSD 文档项目新贡献者入门\n目录\n概述\nShell 提示符\n排版约定\n注释、技巧、重要信息、警告与示例\n致谢\n1.1.文档在 FreeBSD 生态系统中的地位\n1.2.快速开始\n1.3.FreeBSD 文档集\n2.1.必备工具\n2.2.可选工具\n3.1.文档与手册页\n3.2.选择目录\n3.3.检出副本\n3.4.更新工作副本\n3.5.还原更改"
+++
# AGENTS.md {#agents-md}

This file provides guidance to AI coding agents when working with code in this repository.

## 仓库概览 {#仓库概览}

这是 FreeBSD 官方《FreeBSD Documentation Project Primer for New Contributors》（FDP Primer）的中文翻译项目。基于 GitBook 格式，同时支持 GitHub 直接阅读；GitBook 发布域名待定。

源内容为 Markdown 文件，由 GitBook 平台自动构建和部署，无需本地构建步骤。

## 版本与流程 {#版本与流程}

流程：拉取 [freebsd-doc](https://github.com/freebsd/freebsd-doc) 项目（注意，因为部分文件存在英文冒号，在 Windows 下无法完整拉取，需要下载 zip 压缩包或使用稀疏克隆）。

当前翻译 git 版本：`04d4762a1c2d023e41c42e4be0807c764d5cbee1`（2026-12-11）

路径：**documentation/content/en/books/fdp-primer**

将上述文件夹内的内容完全复制到本地 `en/` 路径下，然后进行比较翻译。`en/` 已被 `.gitignore` 排除，仅作本地对照，不入库。

最后更新本文中的相关信息（如翻译 git 版本）。

需要进一步核查时，才参考 <https://docs.freebsd.org/en/books/fdp-primer/book/>。

离线对照基准可放在 `en/` 或 `.work/source/en/`（已被 `.gitignore` 排除），逐章对照时优先使用本地基准。

## 内容架构 {#内容架构}

### 核心文件 {#核心文件}

- **`SUMMARY.md`** — 全书唯一数据源，定义完整目录结构和导航树。GitBook 用它来生成侧边栏。**第一行 `# Table of contents` 绝对不能变更**，否则 GitBook 同步失效。
- **`mu-lu.md`** — 通常由 `mulu.yml` CI 工作流从 `SUMMARY.md` 自动复制生成，**不要手动编辑**。在不触发 CI 的本地修订中，若改动了 `SUMMARY.md`，必须手动将其同步为与 `SUMMARY.md` 完全一致（仅首行不同）。
- **`yi-zhe-shuo-ming.md`** — 术语翻译对照表，所有术语翻译以此为准。
- **`CHANGELOG.md`** — 编辑日志，记录翻译进度和同步上游的 commit。

### 目录结构 {#目录结构}

- 前言在 `qian-yan/`
- 章节目录遵循 `di-X-zhang-<主题>/` 命名模式（拼音 slug）
- 每节为独立 `.md` 文件，如 `di-1-zhang-gai-shu/1.1.-freebsd-sheng-tai-xi-tong-zhong-de-wen-dang.md`
- 附录在 `fu-lu-a.-shi-li/`
- `.gitbook/assets/` — GitBook 静态资源（logo 等）
- `en/` — 英文 AsciiDoc 原版归档（18 个文件/子目录），用于翻译对照参考；不要修改或翻译其中的内容，也不入库

### 英文源与中文目录对应 {#英文源与中文目录对应}

| 英文目录 | 中文章节 | 主题 |
| -------- | -------- | ---- |
| `preface` | `qian-yan/` | 前言 |
| `overview` | `di-1-zhang-gai-shu/` | 概述 |
| `tools` | `di-2-zhang-gong-ju/` | 工具 |
| `working-copy` | `di-3-zhang-gong-zuo-fu-ben/` | 工作副本 |
| `structure` | `di-4-zhang-wen-dang-mu-lu-jie-gou/` | 文档目录结构 |
| `doc-build` | `di-5-zhang-freebsd-wen-dang-gou-jian-guo-cheng/` | FreeBSD 文档构建过程 |
| `asciidoctor-primer` | `di-6-zhang-asciidoctor-ru-men/` | Asciidoctor 入门 |
| `rosetta` | `di-7-zhang-luo-sai-ta-shi-bei/` | 罗塞塔石碑 |
| `translations` | `di-8-zhang-fan-yi/` | 翻译 |
| `po-translations` | `di-9-zhang-po-fan-yi/` | PO 翻译 |
| `weblate` | `di-10-zhang-weblate-fan-yi/` | Weblate 翻译 |
| `manual-pages` | `di-11-zhang-shou-ce-ye/` | 手册页 |
| `writing-style` | `di-12-zhang-xie-zuo-feng-ge/` | 写作风格 |
| `editor-config` | `di-13-zhang-bian-ji-qi-pei-zhi/` | 编辑器配置 |
| `trademarks` | `di-14-zhang-shang-biao/` | 商标 |
| `see-also` | `di-15-zhang-ling-qing-can-yue/` | 另请参阅 |
| `examples` | `fu-lu-a.-shi-li/` | 附录 A 示例 |

全书共 15 章 + 前言 + 附录 A，共 85 个小节文件；中文章号与英文原版 1:1 对应。

### 标题管理（关键约束） {#标题管理-关键约束}

`sync-headers.yml` 工作流会在每次 push 时自动将 `SUMMARY.md` 中的标题同步到对应 `.md` 文件的 H1。**这意味着直接编辑 `.md` 文件的 `# 标题` 会被 CI 覆盖。** 修改章节标题时，只改 `SUMMARY.md` 中对应的 `* [标题](路径)` 条目即可。

### 标题层级 {#标题层级}

英文 AsciiDoc 的 `=`（章标题）、`==`（节）、`===`（子节）、`====`（子子节），对应中文 Markdown 文件：

- 每个英文 `==` 节对应一个独立 `.md` 文件，其 H1 为 `# X.Y.标题`
- 英文 `===` 对应 `## X.Y.Z. 标题`
- 英文 `====` 对应 `### X.Y.Z.W. 标题`

## CI/CD 工作流 {#ci-cd-工作流}

所有工作流位于 `.github/workflows/`：

| 工作流 | 触发条件 | 说明 |
| ------ | -------- | ---- |
| `sync-headers.yml` | push | 从 SUMMARY.md 同步一级标题到各 .md 文件 |
| `mulu.yml` | SUMMARY.md 变更时 push | 复制 SUMMARY.md → mu-lu.md |
| `markdown-lint2.yml` | workflow_dispatch | markdownlint 检查，规则见 `.github/.markdownlint.json` |
| `Markdown-lint2-pr.yml` | pull_request | 对 PR 中变更的 Markdown 执行 markdownlint |
| `md-padding.yml` | workflow_dispatch | 自动在 CJK 与英文/数字间添加空格 |
| `AutoCorrect.yml` | workflow_dispatch | 自动修正常见中文笔误与格式问题 |
| `links.yml` | 定时 + workflow_dispatch | lychee 死链检查，配置见 `.github/lychee.toml` |
| `file-name-check.yml` | push（`**/*.md`） | 检查 SUMMARY.md 中引用的文件是否存在 |
| `create-pdf.yml` | 每周定时 + workflow_dispatch | 导出 PDF/EPUB |
| `Auto-Assign.yml` | issue/PR 事件 | 自动分配 issue 与 PR |

## 编写规范 {#编写规范}

### 格式 {#格式}

- **命令行前缀：** `#` 表示 root 权限，`$` 表示普通用户。不要使用 `sudo`（源文命令本身带 `sudo` 时保持原样）。
- **提示块：** tip/important/note/warning/caution 使用 `>` 缩进引用，关键词 **加粗**。
- **代码块：** 无法判断语言时使用 ` ```sh ` 兜底，禁止使用 `text` 作为代码块标记，不篡改既有的 ` ```ini `、` ```xml `、` ```asciidoc ` 等标记。
- **表格：** 一律居中。
- **禁止 HTML：** 本项目不支持任何 HTML 语法，唯一例外是源文表格含代码块、Markdown 无法表达时（如 7.1 的 DocBook/AsciiDoc 对比表），可用 HTML `<table>` 还原原始表格结构。
- **文件命名：** 使用拼音 slug，文件名中不得包含空格、中文字符或英文冒号 `:`，必须兼容 Windows 操作系统对文件名的要求。
- **路径与 IP：** 全书正文中的路径（带 `/` 或 `\` 的，如 `/etc/rc.conf`、`/usr/local/etc/`）和 IP 地址一律使用 **加粗**，不使用反引号 `` ` `` 包裹；不要混合使用 `*` 和 `` ` ``。
- **命令、选项、参数：** 使用行内代码（反引号）包裹。不带选项和参数的裸命令（如 mv、cp）一般不加反引号。
- **转义字符：** 除非是命令、选项和参数，否则含转义字符 `\` 的元素一律使用 **加粗** 包裹整个元素，不在正文中裸露转义字符。逐个手动修改，禁止批量替换。
- **避免滥用“已”字：** 如“XX 已新增”应改为“新增 XX”；“已修复”应改为“修复完成”。禁止机械替换。
- **禁止篡改：** 不要篡改软件版本号、用户名、带圈数字（如 ①②③ 等），确保其位置、数量和英文原文一致。
- **避免章节交叉引用：** 正文不要出现具体的章节交叉引用（如“参见第 5 章”），改用语义化链接。
- **代码块注释翻译：** 代码块内的英文注释必须翻译为中文。只翻译注释与说明性文字，不修改实际命令、标记或代码结构。
- **AsciiDoc 与 mdoc 示例：** 第 6、7、11 章及附录 A 的示例展示标记语法，除注释外保持英文原样，不得翻译标签、宏、属性或命令。
- **引号：** 正文中不允许出现直角引号，一律替换为中文弯引号“”。引号必须成对，方向正确，不得使用英文直引号。禁止机械替换，需逐个手动修改。
- **禁止双冒号链接语法：** 不允许使用 AsciiDoc 风格的双冒号链接语法（如 `mini-memstick::`、`xref:file[文本]`、`link:file[文本]`），必须使用标准 Markdown 链接 `[文本](路径)` 指向真实位置或外部 URL。
- **禁止软换行：** 不允许使用 AsciiDoc 风格的行尾 `+` 软换行，所有段落必须在同一行内完成。

### 术语 {#术语}

- `Port` 保持英文不翻译：集合/复数写作 `Ports`，单个软件写作 `Port`（首字母大写 P），注意区分真正的“端口”。禁止机械替换。
- `jail` 保持英文（不翻译为“监狱”、“监牢”），正文一般小写 `jail`（标题/H1 除外）。
- “拷贝” → “复制”，“壳/外壳” → “shell”。
- 第二人称一律使用“你”而非“您”。
- `base system` 统一翻译为“基本系统”。
- `repository` 统一翻译为“存储库”。
- `The FreeBSD Foundation` 翻译为“FreeBSD 基金会”。
- 所有术语翻译见 `yi-zhe-shuo-ming.md` 对照表。

### CJK 空格 {#cjk-空格}

中英文、中文与数字之间必须加半角空格。文件和命令名用 `` ` `` 括起来。`md-padding.yml` 和 `AutoCorrect.yml` 工作流会自动检测修复。

### 图片 {#图片}

正文插图使用标准 Markdown 图片语法。截图等图片已全部本地化，存放在 `images/books/fdp-primer/`，引用时使用相对路径（如 `../images/books/fdp-primer/weblate-login.png`）；上游对应资源为 `https://docs.freebsd.org/images/books/fdp-primer/`。新增图片时必须同时提交图片文件，不得只写远程地址。

## 翻译流程 {#翻译流程}

1. 参考 `en/` 中的官方英文原文进行翻译与校对。
2. 提交 PR 到 `main` 分支。

### 翻译校对工作流程（AI 代理） {#翻译校对工作流程-ai-代理}

对已翻译章节进行质量审校时，参考以下步骤：

1. **获取原文**：优先使用 `en/` 中对应目录的 `_index.adoc`。若本地基准缺失，可抓取 `https://docs.freebsd.org/en/books/fdp-primer/<chapter-slug>/`。

2. **逐句对照**：将中文翻译与英文原文逐句比对，重点检查：

   | 问题类型 | 示例 |
   | -------- | ---- |
   | 事实性错误 | 命令、路径、版本号、链接与原文不符 |
   | 漏译 | 英文原版有但中文缺失的句子、列表项、表格行 |
   | 机翻腔/表达生硬 | “在阅读本章后，你将会收获” → “通过阅读本章，你将了解” |
   | 用词不当 | 术语与 `yi-zhe-shuo-ming.md` 不一致 |
   | 语法/文字错误 | 重复字词、错别字、标点错误 |
   | 欧化汉语 | 不必要的被动句、后置定语、偷换主语 |

3. **提交修改**：
   - 基于 `main` 创建分支 `fix/chapter-X-translation`
   - 仅提交修改的 `.md` 文件，不要包含无关文件
   - 提交信息格式：`fix: 修正第 X 章翻译错误及同步英文原版更新`
   - 用 `gh pr create` 创建 PR，目标分支为 `main`
   - PR 描述中列出每处修改及原因

4. **注意事项**：
   - 不要修改 `# 标题`——会被 `sync-headers.yml` CI 覆盖
   - 保持术语一致性，参考 `yi-zhe-shuo-ming.md`
   - 英文原文可能比翻译版本更新，应以英文原版为准
   - 添加新内容时，确保翻译风格与上下文一致
   - 禁止篡改带圈数字、代码块、用户名、邮箱、URL、IP 地址、软件版本号
   - 以英文原版为唯一权威源；禁止以中文版已有翻译作为修改依据，避免错误沿袭

5. **逐句校对递归工作流**（核心约束，Q-A 严格）：
   - **逐行逐句**遍历内容，检查逻辑一致性，联网复核后修改
   - **三轮 + 一轮复查**：完整执行三轮逐句校对，然后严格、完整地复查一轮；若仍有问题，继续执行三轮，递归直至无问题
   - **逐个修改**：禁止机械修改、禁止批量；必须逐个手动修改
   - **修改前后复核**：每次修改前确认问题真实存在、修改后确认改动准确且未引入新错误
   - **不复查旧错**：不得复查以前已经完成三轮的错误；每轮查询内容必须是新的
   - **联网复查**：对于失效链接、版本号、API 端点等，需联网复核后修改
   - **禁止绕过审查**：不得以任何方式批量、搜索或绕过逐句审查流程

## 章节结构管理工作流 {#章节结构管理工作流}

当英文原版新增、删除或调整章节时：

1. 对比 `en/` 与中文目录，确认差异（H2 节 / H3 子节 / H4 子子节）。
2. 中文每节为独立 `.md` 文件，标题比英文 adoc 浅一级（`shift=+1`）。
3. 新增节时，在对应 `di-X-zhang-*` 目录创建 `X.Y.-<拼音 slug>.md`，H1 写入 SUMMARY 中的标题。
4. 在 `SUMMARY.md` 对应位置插入 `* [X.Y.标题](路径)` 条目。
5. 删除或合并节时，同步删除文件与 SUMMARY 条目，并修复指向它的链接。
6. 调整后续小节编号时，**从最大编号开始倒序处理**，避免重命名覆盖。
7. 更新 `CHANGELOG.md` 与本文档中的翻译 git 版本。

## 质量门 {#质量门}

放行前至少完成：

- 三轮逐句校对 + 一轮完整复查，记录在 `CHANGELOG.md`。
- 结构对账：85 个小节文件与英文 H2 一一对应，H2/H3/H4 数量一致。
- `markdownlint-cli2` 0 issue；内部链接无缺失。
- 示例代码块与英文源逐行一致（注释除外）。

## Lint 配置 {#lint-配置}

- **markdownlint**（`.github/.markdownlint.json`）：本地已安装 `markdownlint-cli2`，可在仓库根目录执行：

```sh,label=sh
  # 检查全部中文 .md（排除 en/、.github/、.gitbook/、.work/）
  markdownlint-cli2 "**/*.md" "!en/**" "!.github/**" "!.gitbook/**" "!.work/**" --config .github/.markdownlint.json

  # 自动修复可修复的问题
  markdownlint-cli2 "**/*.md" "!en/**" "!.github/**" "!.gitbook/**" "!.work/**" --config .github/.markdownlint.json --fix
```

  - **MD060 表格列风格规则（重要）**：配置为 `"style": "compact"` + `"aligned_delimiter": true`
    - **compact 风格**：管道符两侧各保留**单个空格**，例如 `| cell1 | cell2 |`；空单元格写作 `| |`
    - **aligned_delimiter**：分隔行 `|---|` 的管道符位置必须与表头行的管道符位置对齐
    - **CJK 显示宽度**：每个中文字符按 2 宽度计算；含 CJK 的列宽 = CJK 字符数 × 2 + ASCII 字符数 × 1
    - **分隔行 dash 数量公式**：若某列内容显示宽度为 W，则分隔行该列总宽（含两侧空格）也应为 W，dash 数量 = W − 2
  - **MD056 表格列数规则**：表头声明几列，所有数据行都必须有几列。

- **lychee**（`.github/lychee.toml`）：6 线程、30 并发、30 秒超时、最多 3 次重试、Chrome UA，排除私有 IP 和 `ftp.freebsd.org`。
