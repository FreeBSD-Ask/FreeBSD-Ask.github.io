+++
title = "AGENTS.md"
template = "page.html"
weight = 0
date = 2026-12-16T19:20:08+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/AGENTS.md"
nav_key = "netbsd-internals/AGENTS"
edit_path = "AGENTS.md"
updated = "2026-12-16T19:20:08+08:00"
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "AGENTS.md\nAGENTS.md { agents md} 本文件是本仓库的工作约定，适用于所有自动化代理与人类贡献者。与 重叠处以本文件为准；与 （译文）或 （自有代码）冲突时，以相应文件为准。 项目定位 { 项目定位} 项目： NetBSD Internals （《NetBSD 内部机制》）中文全译，署名“FreeBSD 中文社区”。 读者：具备 C 语言与操作系统基础、要阅读或修改 NetBSD 内核的工程师与研究者。 质量等级：Q A（出版级）；语域 R2（学术技术）。 交付物：仅 Markdown，采用 GitBook 兼容的 目录；不生成站点或 PDF。 上游与版本钉 { 上游与版本钉} 上游底稿是 DocBook XML，位于 NetBSD CVS 的 ， 不是 HTML。 HTML 页面（ ）只用于对照渲染，不得作为翻译依据。 是锁定快照，只允许由 写入；禁止手工修改。 记录每个文件的 CVS 修订号、提交日期、作者、SHA 256 与抓取 URL。 抓取只允许 ，且必须使用 下载链接； 会对大文件截断，禁止使用。 目录结构 { 目录结构} 章目录用英文 slug，文件名用节号加英文 slug；不要用拼音或中文文件名。 每章一个 承载章导语；每节一个文件，文件名与源文 一一对应。 新增、改名、合并文件必须同步更新 与 中的映射说明。 常用命令 { 常用命令} ：检查 Markdo\nAGENTS.md {#agents-md}\n项目定位 {#项目定位}\n上游与版本钉 {#上游与版本钉}\n目录结构 {#目录结构}\n常用命令 {#常用命令}\n译文体例 {#译文体例}\n术语与专名 {#术语与专名}\n代码、表格、公式、图片 {#代码、表格、公式、图片}\nXXX 与译者注 {#xxx-与译者注}\n质量门 {#质量门}\n更新流程 {#更新流程}\n禁止事项 {#禁止事项}\n提交与协作 {#提交与协作}\n许可 {#许可}\nNetBSD 内部机制\n前言\n第 1 章 内存管理\n1.1 UVM 虚拟内存管理器\n1.2 管理固定内存\n第 2 章 文件系统内部结构\n2.1 结构概览\n2.2 vnode 接口概述\n2.3 VFS 接口概述\n2.4 文件系统概览\n2.5 初始化与清理\n2.6 挂载与卸载\n2.7 文件系统统计\n2.8 vnode 管理\n2.9 根 vnode\n2.10 路径名解析过程\n2.11 文件管理\n2.12 符号链接管理\n2.13 目录管理\n2.14 特殊节点"
+++
# AGENTS.md {#agents-md}

本文件是本仓库的工作约定，适用于所有自动化代理与人类贡献者。与 `CONTRIBUTING.md` 重叠处以本文件为准；与 `COPYRIGHT`（译文）或 `LICENSE`（自有代码）冲突时，以相应文件为准。

## 项目定位 {#项目定位}

- 项目：*NetBSD Internals*（《NetBSD 内部机制》）中文全译，署名“FreeBSD 中文社区”。
- 读者：具备 C 语言与操作系统基础、要阅读或修改 NetBSD 内核的工程师与研究者。
- 质量等级：Q-A（出版级）；语域 R2（学术技术）。
- 交付物：仅 Markdown，采用 GitBook 兼容的 `SUMMARY.md` 目录；不生成站点或 PDF。

## 上游与版本钉 {#上游与版本钉}

- 上游底稿是 DocBook XML，位于 NetBSD CVS 的 `htdocs/docs/internals/en/`，**不是** HTML。
- HTML 页面（<https://www.netbsd.org/docs/internals/en/index.html>）只用于对照渲染，不得作为翻译依据。
- `upstream/en/*.xml` 是锁定快照，只允许由 `nbup lock` 写入；禁止手工修改。
- `upstream/SOURCES.lock.json` 记录每个文件的 CVS 修订号、提交日期、作者、SHA-256 与抓取 URL。
- 抓取只允许 `https://cvsweb.netbsd.org`，且必须使用 `~checkout~` 下载链接；`?content-type=text/plain` 会对大文件截断，禁止使用。

## 目录结构 {#目录结构}

```text,label=text
.
├── README.md                     # 项目说明与进度
├── SUMMARY.md                    # GitBook 目录
├── CONTRIBUTING.md               # 贡献流程
├── CHANGELOG.md                  # 版本与同步记录
├── AGENTS.md                     # 本文件
├── TERMINOLOGY.md                # 维护用术语库（不进入书中目录）
├── COPYRIGHT                     # 原文与译文版权、BSD-4 全文
├── LICENSE                       # 项目代码与治理文件 BSD-2-Clause
├── 00-preface/
│   └── preface.md
├── 01-memory-management/
│   ├── README.md                 # 章导语，锚点 chap-memory
│   ├── 1.1-uvm.md
│   └── 1.2-wired-memory.md
├── 02-file-system-internals/
│   ├── README.md
│   ├── 2.1-structural-overview.md
│   └── ...                       # 每节一个文件
├── 03-processes-and-threads/
├── 04-networking/
├── 05-networking-services/
├── appendix-a-acknowledgments/
│   ├── a.1-authors.md
│   └── a.2-license.md
├── appendix-b-bibliography/
│   └── b.1-bibliography.md
├── images/                       # 本地图片，按章分子目录
├── upstream/
│   ├── SOURCES.lock.json
│   ├── README.md
│   └── en/*.xml
└── tools/
    ├── Cargo.toml
    └── nbup/
```

- 章目录用英文 slug，文件名用节号加英文 slug；不要用拼音或中文文件名。
- 每章一个 `README.md` 承载章导语；每节一个文件，文件名与源文 `sect1` 一一对应。
- 新增、改名、合并文件必须同步更新 `SUMMARY.md` 与 `upstream/SOURCES.lock.json` 中的映射说明。

## 常用命令 {#常用命令}

```bash,label=bash
cd tools
cargo fmt --check
cargo clippy --all-targets -- -D warnings
cargo test
cargo run -p nbup -- check-md
cargo run -p nbup -- coverage
cargo run -p nbup -- check-code
cargo run -p nbup -- check
cargo run -p nbup -- diff
cargo run -p nbup -- lock
```

- `check-md`：检查 Markdown 结构、锚点、内部链接、本地图片与禁止项；离线可用。
- `coverage`：检查每个源文 `id` 是否都有对应锚点。
- `check-code`：检查不含注释的代码清单是否原样保留。
- `check`：抓取上游 HEAD，比对修订号与哈希；只读，不修改工作区。
- `diff`：输出本地快照与上游 HEAD 的统一差异。
- `lock`：更新快照与锁文件；仅在确认上游变更后运行。

## 译文体例 {#译文体例}

1. 段落一一对应源文，不合并、不拆分、不增删观点；确需补充的说明只能进译者注。
2. 标题保留源文编号：`## 2.1 结构概览`，不要另起编号。
3. 每个标题下方紧跟源文锚点：`<a id="structural_overview"></a>`，锚点必须与 XML 的 `id` 完全一致。
4. 交叉引用使用相对链接：`[第 2.2 节](02-file-system-internals/2.2-vnode-interface.md)`；子节锚点写作 `02-file-system-internals/2.2-vnode-interface.md#vnode_data`。
5. 路径、函数名、结构体名、宏名、命令、选项一律用行内代码包裹，内容保持英文原样。
6. man 页引用写作 `[vnode(9)](https://man.NetBSD.org/vnode.9)`，链接使用 `https://man.NetBSD.org`。
7. 表格使用标准 Markdown 表格；表题写在表格上方，格式 `**表 2.1：……**`。
8. 代码清单使用围栏代码块，语言标记取 `c`、`sh`、`make` 等；代码本身不得改动。
9. 代码内注释译成中文，并在注释末尾加 `[译]` 标记；不得改动字符串字面量与标识符。
10. 列表层级与源文一致；无序列表用 `-`，有序列表用 `1.`。
11. 脚注使用 `[^n]` 语法，脚注文本置于文件末尾。
12. 中文与西文之间不手工加空格，交由排版环节处理；行内代码两侧保留一个半角空格。
13. 标点使用中文全角；引号只用弯引号 “ ”，禁止直角引号与英文直引号。
14. 数字、版本号、十六进制值、位宽保持原样；计量单位按 GB/T 15835 处理。

## 术语与专名 {#术语与专名}

- 术语一律用项目术语库（`TERMINOLOGY.md`）中的译名；库中没有的先登记再使用。
- 术语首次出现写作“中文（English）”，同一节内后续只写中文；代码标识符不译。
- 人名保留原文；机构名用通行译名；书名有官方中译本者用中译本名并括注原文。
- 不得机械替换术语；发现上下文冲突时先定性，再更新术语库与译文。

## 代码、表格、公式、图片 {#代码、表格、公式、图片}

- 代码块必须保留源文的缩进与空白，不得格式化、不得补全省略号。
- 表格中的代码标识符、路径、结构体字段保持英文；表头与说明文字译为中文。
- 源文无数学公式；如后续出现，使用 `$...$` 与 `$$...$$`，变量名保持英文。
- 图片必须本地化：所有图片存放在 `images/` 下，用相对路径引用；禁止远程图片 URL。
- 源文当前没有插图；上游新增插图时，必须先下载到本地并在锁文件中登记来源与哈希。

## XXX 与译者注 {#xxx-与译者注}

- 源文的 `XXX` 原样保留，不删除、不改写、不翻译成其他标记。
- 每个 `XXX` 所在段落之后加引用块译者注：

```markdown,label=markdown
  > **译者注**：源文此处标记为 `XXX`，表示内容尚未完成。本书保留原标记以便与上游对照。
```

- 同一节内多处 `XXX` 可合并为一条译注，但必须列明出现位置。
- 译者注只解释源文状态或背景，不替作者下结论，不补充技术细节。
- 书末维护 `TODO-UPSTREAM.md` 待补清单，逐条列出 `XXX` 所在节与主题；该文件不进入 `SUMMARY.md`。

## 质量门 {#质量门}

放行前必须全部满足：

- 源文覆盖率 100%：每个 `sect1`、`sect2`、`sect3`、段落、列表、表格、代码清单、脚注、交叉引用都有对应译文。
- Critical 缺陷为 0；Major 加权密度 ≤ 1.0/千字；术语一致率 ≥ 98%。
- `nbup check-md`、`nbup coverage` 与 `nbup check-code` 全绿；`nbup check` 显示快照与上游一致，或差异已在 `CHANGELOG.md` 登记。
- 三轮审校记录齐全：双语修订、单语审阅、源码/man 页实证核对。
- `.work/signoff.md` 已填写并注明日期与结论。

## 更新流程 {#更新流程}

1. 运行 `cargo run -p nbup -- check`，读取变更报告。
2. 运行 `cargo run -p nbup -- diff`，逐条评估差异对译文的影响。
3. 只修改受影响的小节；未受影响的译文不动。
4. 回归：`check-md`、术语一致性抽查、受影响节的双语修订。
5. 更新 `upstream/SOURCES.lock.json` 与 `CHANGELOG.md`，记录修订号变化与处理结论。
6. 不设定时任务；需要时在 GitHub Actions 手动触发 `workflow_dispatch`。

## 禁止事项 {#禁止事项}

- 禁止把 HTML 页面当作翻译底稿，禁止从 HTML 复制正文。
- 禁止手工修改 `upstream/en/*.xml` 与 `upstream/SOURCES.lock.json`。
- 禁止在 Markdown 中引用远程图片，禁止把图片提交到 `images/` 之外的位置。
- 禁止使用 Python 脚本处理本项目；工具一律用 Rust 实现。
- 禁止在自有 Rust 代码中使用 `unsafe`；`unsafe_code = "forbid"` 必须保留。
- 禁止向 `localhost`、环回地址、私有网段或非 `cvsweb.netbsd.org` 的主机发起请求。
- 禁止在正文中增删技术结论、补写源文没有的内容、删除 `XXX` 标记。
- 禁止在中文正文中使用直角引号或外观与之相同的引号形式；中文引号只用弯引号。

## 提交与协作 {#提交与协作}

- 提交信息用中文，格式：`译：第 2.4 节 文件系统概览`、`工具：新增 nbup check-md`、`同步：上游 chap-processes 1.6 → 1.7`。
- 一个提交只做一件事；译文与工具改动分开提交。
- PR 必须说明受影响的上游修订号与自检结果。
- 发现源文错误时，在 PR 中标注并附译者注，不静默改写。

## 许可 {#许可}

- 原文与译文版权归 The NetBSD Foundation, Inc. 与 FreeBSD 中文社区，按四条款 BSD 许可分发；完整声明与条款见 `COPYRIGHT`。
- `tools/` 自有代码与治理文件按 BSD-2-Clause 分发，见 `LICENSE`。
- 任何再分发必须保留 `COPYRIGHT` 中的版权声明、条款与免责声明；代码部分保留 `LICENSE` 的条款。
