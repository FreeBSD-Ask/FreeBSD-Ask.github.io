+++
title = "AGENTS.md"
template = "page.html"
weight = 0
date = 2026-12-15T22:50:12+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/AGENTS.md"
nav_key = "project-articles/AGENTS"
edit_path = "AGENTS.md"
updated = "2026-12-15T22:50:12+08:00"
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "AGENTS.md\nAGENTS.md { agents md} 本文件规定 AI 编码代理在本仓库的作业方式。凡与本文冲突的习惯、上游文档或历史提交说明，一律以本文为准。 仓库概览 { 仓库概览} 本项目是 FreeBSD 官方文章（FreeBSD Articles）的中文翻译项目。交付物为仓库根目录的 Markdown 文件，由 GitBook 依据 构建发布，无本地构建步骤。 源文基准 { 源文基准} 版本钉 { 版本钉} 上游仓库： 当前版本钉： （2026 12 15） 源文路径： 本地归档： ，被 .gitignore 排除，不入库、不提交 版本钉变更后，同步更新本文件与 README.md 中的“当前翻译 git 版本”。 取源方法 { 取源方法} 上游存在含英文冒号的文件名，Windows 无法检出，因此禁止整仓 clone 或整包解压。按单文件拉取： 例外与不译 { 例外与不译} vm bhyve.md ：源为外部 Wiki ，不在 en/ 内，校对时对照 Wiki 原文。 pgpkeys 、 contributors ：故意不译， en/ 下保留目录仅作存档。 distset update server ：上游的旧版更新服务器文章，对应 gou jian ni zi ji de jiu ban freebsd geng xin fu wu qi.md 。与 一篇是不同篇目，勿混用。\nAGENTS.md {#agents-md}\n仓库概览 {#仓库概览}\n源文基准 {#源文基准}\n版本钉 {#版本钉}\n取源方法 {#取源方法}\n例外与不译 {#例外与不译}\n内容架构 {#内容架构}\n核心文件 {#核心文件}\n目录结构 {#目录结构}\n标题管理 {#标题管理}\nCI/CD {#ci-cd}\n译文规范 {#译文规范}\n语域 {#语域}\n术语 {#术语}\n标点与符号 {#标点与符号}\n格式 {#格式}\n代码块 {#代码块}\nCJK 空格 {#cjk-空格}\n编码 {#编码}\n作业流程 {#作业流程}\n重译与校对 {#重译与校对}\n补译缺失文章 {#补译缺失文章}\n质量门 {#质量门}\n提交 {#提交}\nLint {#lint}\n检查\n自动修复（MD012 多余空行、MD047 末尾换行等）\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# AGENTS.md {#agents-md}

本文件规定 AI 编码代理在本仓库的作业方式。凡与本文冲突的习惯、上游文档或历史提交说明，一律以本文为准。

## 仓库概览 {#仓库概览}

本项目是 FreeBSD 官方文章（FreeBSD Articles）的中文翻译项目。交付物为仓库根目录的 Markdown 文件，由 GitBook 依据 `SUMMARY.md` 构建发布，无本地构建步骤。

## 源文基准 {#源文基准}

### 版本钉 {#版本钉}

- 上游仓库：`freebsd/freebsd-doc`
- 当前版本钉：`c0dea7964bef619884b098fd8b3a8bec4a867635`（2026-12-15）
- 源文路径：`documentation/content/en/articles/<slug>/_index.adoc`
- 本地归档：`en/<slug>/_index.adoc`，被 **.gitignore** 排除，不入库、不提交

版本钉变更后，同步更新本文件与 **README.md** 中的“当前翻译 git 版本”。

### 取源方法 {#取源方法}

上游存在含英文冒号的文件名，Windows 无法检出，因此禁止整仓 clone 或整包解压。按单文件拉取：

```sh,label=sh
$ curl -LO "https://raw.githubusercontent.com/freebsd/freebsd-doc/<commit>/documentation/content/en/articles/<slug>/_index.adoc"
```

### 例外与不译 {#例外与不译}

- **vm-bhyve.md**：源为外部 Wiki <https://github.com/churchers/vm-bhyve/wiki>，不在 **en/** 内，校对时对照 Wiki 原文。
- **pgpkeys**、**contributors**：故意不译，**en/** 下保留目录仅作存档。
- **distset-update-server**：上游的旧版更新服务器文章，对应 **gou-jian-ni-zi-ji-de-jiu-ban-freebsd-geng-xin-fu-wu-qi.md**。与 `freebsd-update-server` 一篇是不同篇目，勿混用。

## 内容架构 {#内容架构}

### 核心文件 {#核心文件}

- **SUMMARY.md**：唯一目录数据源，GitBook 据此生成侧边栏。第一行 `# Table of contents` 不得变更，否则 GitBook 同步失效。
- **mu-lu.md**：由 `mulu.yml` 从 `SUMMARY.md` 复制生成，禁止手动编辑。
- **README.md**：项目说明，记录维护状态、版本钉与故意不译的篇目。
- **bian-ji-ri-zhi.md**：编辑日志，记录翻译与审阅进度。
- **AGENTS.md**：本文件。
- **script/**：临时脚本与中间产物，被 **.gitignore** 排除，任务结束后清理。

### 目录结构 {#目录结构}

- 每篇文章对应仓库根目录下的单个 `.md` 文件，文件名采用拼音 slug。
- 文件名不得含空格、中文字符或英文冒号，须兼容 Windows 的文件名限制。
- **en/** 下每篇含 `_index.adoc`（AsciiDoc 源文）；上游另有 `_index.po` 翻译模板，本仓库不需要时可不取。
- **images/** 存放各篇目的图片，按 `images/<slug>/<文件名>` 组织，随仓库分发。

### 标题管理 {#标题管理}

`sync-headers.yml` 在每次 push 时把 `SUMMARY.md` 中的标题同步到对应 `.md` 的 H1。**直接编辑 `.md` 的 `# 标题` 会被 CI 覆盖**；改标题只改 `SUMMARY.md` 中对应的 `* [标题](路径)` 条目。

## CI/CD {#ci-cd}

工作流位于 **.github/workflows/**。

| 工作流 | 触发条件 | 说明 |
| ------ | -------- | ---- |
| `sync-headers.yml` | push、`mulu.yml` 完成、手动 | 从 `SUMMARY.md` 同步 H1 到各 `.md` |
| `mulu.yml` | push 修改 `SUMMARY.md`、手动 | 复制 `SUMMARY.md` 为 `mu-lu.md` |
| `markdown-lint2.yml` | 手动 | markdownlint 检查全部 `.md`，配置见 **.github/.markdownlint.json** |
| `Markdown-lint2-pr.yml` | pull_request | 仅检查 PR 中变更的 `.md` |
| `md-padding.yml` | 手动、repository_dispatch | 在 CJK 与英文/数字间补空格 |
| `AutoCorrect.yml` | 手动、repository_dispatch | 修正中文笔误与格式问题并提 PR |
| `links.yml` | 每月 15 日、手动、repository_dispatch | lychee 死链检查，配置见 **.github/lychee.toml** |
| `file-name-check.yml` | push 修改 `*.md` | 校验 `SUMMARY.md` 引用的文件是否存在 |
| `create-pdf.yml` | 手动 | 导出 PDF |

## 译文规范 {#译文规范}

### 语域 {#语域}

- 技术文档正体。术语准确、句式简洁，避免机翻腔、欧化长句、无必要的被动句与后置修饰。
- 第二人称一律用“你”，不用“您”。
- 不滥用“一个”。英文冠词 `a/an` 不必逐字译出。
- 不滥用“已”。例如“XX 已新增”改为“新增 XX”，“已修复”改为“修复完成”。禁止机械替换。
- 中文正文（含代码注释）的引文用“”或‘’，不使用半角引号。不使用方角括号（U+300C、U+300D、U+300E、U+300F）。

### 术语 {#术语}

本项目不设独立术语表文件，以下规则直接适用。

- `Ports` 保留英文且首字母大写；与真正的“端口”区分。禁止机械替换。
- `Jail` 保留英文，不译作“监狱”“监牢”。
- `Soft Updates` 译为“软更新”；`Soft Updates with Journaling` 译为“带日志的软更新”。代码块、配置项与 tunefs 输出中的 `soft updates` 保持原样。
- “拷贝”改“复制”；“壳”“外壳”改“shell”。
- 同一概念同一译名。差异先定性再处置，禁止全局替换。

### 标点与符号 {#标点与符号}

- 括号优先用全角，句中夹注的纯西文成分可用半角。
- 不使用 HTML 标签，GitBook 不支持。
- 书名、命令名不作为斜体滥用；强调用 `*斜体*`，加粗用 `**加粗**`。

### 格式 {#格式}

- **路径与 IP**：正文中的路径（含 `/` 或 `\`，如 **/etc/rc.conf**、**/usr/local/etc/**）与 IP 地址一律加粗，不用反引号，也不得混用（`*`path`*` 是错误的）。
- **命令、选项、参数**：用行间代码包裹。不带选项与参数的裸命令（`mv`、`cp`）一般不加反引号。
- **命令行前缀**：`#` 表示 root，`$` 表示普通用户。不使用 `sudo`。
- **提示块**：tip、important、note、warning、caution 用 `>` 引用，`>` 后跟一个半角空格再加加粗关键词，写作 `> **注意**`、`> **警告**`、`> **重要**`、`> **技巧**`，不写成 `>**注意**`，块内各级之间留空 `>` 行。
- **表格**：一律居中。
- **图片**：用 Markdown 语法插入，引用仓库内相对路径 `images/<slug>/<文件名>`。**图片必须本地化**：远程图片要下载到 **images/** 相应目录后再引用，正文不得直接指向外部图片地址。替代文本用中文，简短说明图意。
- **章节交叉引用**：不写“参见第 X 章”，改用语义化链接。
- **转义字符**：除命令、选项、参数外，含 `\` 的元素整体加粗，例如写 **PROTO_TYPE**，不写裸露的 `PROTO\_TYPE`。逐处手改，禁止批量替换。

### 代码块 {#代码块}

- 代码块内的英文注释译为中文，只改注释，不改命令、代码、配置。
- 无法判断语言时用 `sh`，不使用 `text` 作围栏标记。
- 保留既有的围栏标记，例如 `ini`、`sh`，不擅自改标。
- fstab 表头（如 `# Device Mountpoint FStype Options Dump Pass#`）及其内容保持英文。
- 不篡改代码块中的用户名、邮箱、URL、IP、版本号与带圈数字（①②③ 等）的位置与数量。

### CJK 空格 {#cjk-空格}

中英文之间、中文与数字之间加半角空格。`md-padding.yml` 与 `AutoCorrect.yml` 会检测修复，但提交前应自行检查。

### 编码 {#编码}

- UTF-8，无 BOM。
- 换行符统一 LF。

## 作业流程 {#作业流程}

### 重译与校对 {#重译与校对}

1. 读取 `en/<slug>/_index.adoc` 全文作为唯一权威源。禁止以中文旧译作底稿或修改依据，避免错误沿袭。
2. 逐行逐句对照源文重出译文，检查逻辑一致性。链接、版本号、API 端点等需联网复核的内容，核实后再改。
3. 修改逐个手改，禁止批量替换与批量复核。每次改动前确认问题真实存在，改动后确认未引入新错误。
4. 执行三轮逐句校对，再完整复查一轮；仍有问题则继续三轮，递归至无问题。已完成三轮的结论不重复复查。
5. 成稿后运行 lint 与本地检查，见下节。

### 补译缺失文章 {#补译缺失文章}

1. 读取 `en/<slug>/_index.adoc` 全文。
2. 在仓库根目录新建拼音 slug 的 `.md` 文件，首行写 `# 标题`。
3. 在 `SUMMARY.md` 文章列表末尾追加 `* [标题](<slug>.md)`。
4. 遵循“译文规范”各节。
5. 不重命名既有文件，不改既有跨章引用路径。

### 质量门 {#质量门}

全部篇目执行 Q-B 专业级标准。

- Critical 清零：事实错误、漏段漏节、代码块被改、版本号被篡改。
- 主要判据：术语一致、无漏译、体例统一、语体通顺、无语义歧义。
- 二值检查：`markdownlint-cli2` 零错误；无方角括号（U+300C、U+300D、U+300E、U+300F）、无 `您`、无 `拷贝`、无 `监狱`、无 `监牢`；路径加粗、命令反引号、CJK 空格齐全；代码块与源文逐字一致。

### 提交 {#提交}

- 仅提交改动的 `.md` 文件，不夹带无关文件。
- 提交信息格式：`fix: 修正 <文章标题> 翻译错误及同步英文原版更新`；整篇重译用 `refactor: 重译 <文章标题>`。
- 直接提交 main，按篇或按批提交，便于回退。
- 不改 `# 标题`，由 `sync-headers.yml` 维护。

## Lint {#lint}

本地已安装 `markdownlint-cli2`。在仓库根目录执行：

```sh,label=sh
# 检查
markdownlint-cli2 "**/*.md" "!en/**" "!.github/**" "!.gitbook/**" "!node_modules/**" "!script/**" --config .github/.markdownlint.json

# 自动修复（MD012 多余空行、MD047 末尾换行等）
markdownlint-cli2 "**/*.md" "!en/**" "!.github/**" "!.gitbook/**" "!node_modules/**" "!script/**" --config .github/.markdownlint.json --fix
```

- **MD056**：表头声明几列，所有数据行就必须有几列；末尾缺单元格补 `| |`，不省略管道符。
- **MD004、MD049、MD050**：取 `consistent`，同一文件内列表符号与强调符号自洽即可。
- **MD060**：关闭，不约束表格管道空格风格。
- **lychee**（**.github/lychee.toml**）：6 线程、30 并发、30 秒超时、最多 3 次重试、Chrome UA，排除私有 IP 与 `ftp.freebsd.org`。
