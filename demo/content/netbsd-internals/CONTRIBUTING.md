+++
title = "贡献指南"
template = "page.html"
weight = 0
date = 2026-12-16T19:20:08+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/CONTRIBUTING.md"
nav_key = "netbsd-internals/CONTRIBUTING"
edit_path = "CONTRIBUTING.md"
updated = "2026-12-16T19:20:08+08:00"
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "贡献指南\n贡献指南 { 贡献指南} 本项目是 NetBSD Internals 的中文全译本。所有贡献都应遵循 中的译文体例与质量门；本文件说明协作流程。 开始之前 { 开始之前} 1. 阅读 ，确认译文体例、术语策略与禁止事项。 2. 阅读 ，确认你要修改的章节对应的上游 XML 修订号。 3. 安装 Rust 工具链（用于检查工具）： 4. 安装检查工具依赖并构建： 目录与文件约定 { 目录与文件约定} 目录：章用 （编号两位），附录用 ；每节一个文件 。 每章有 存放章标题、章导语与本节列表；附录的 只放标题与导航。 文件名只使用小写英文、数字与连字符，不使用拼音或中文。 文件内的标题编号必须与源文一致，标题下紧跟源文锚点： 新增文件必须同步更新 。 翻译流程 { 翻译流程} 1. 对照源文 ：打开 ，逐段翻译；不得从 HTML 页面复制正文。 2. 保持对应 ：一段源文对应一段译文；不合并不拆分。 3. 术语 ：使用 中的译名；新术语先登记再使用。 4. 交叉引用 ： 转为相对链接；能定位到节就链接到文件，能定位到子节就链接到锚点。 5. 代码 ：代码块原样保留；代码内注释译成中文并加 标记。 6. XXX ：原样保留并加引用块译者注；不得删除。 7. 自检 ：运行 、 与 。 审校流程 { 审校流程} 本项目按 Q A 质量等级执行三轮独立复核： 1. 双语修订 ：逐段回源文核对，\n贡献指南 {#贡献指南}\n开始之前 {#开始之前}\n目录与文件约定 {#目录与文件约定}\n翻译流程 {#翻译流程}\n审校流程 {#审校流程}\n上游同步 {#上游同步}\n人工评估并修改受影响小节\n提交与 PR {#提交与-pr}\n术语与风格争议 {#术语与风格争议}\n许可 {#许可}\nNetBSD 内部机制\n前言\n第 1 章 内存管理\n1.1 UVM 虚拟内存管理器\n1.2 管理固定内存\n第 2 章 文件系统内部结构\n2.1 结构概览\n2.2 vnode 接口概述\n2.3 VFS 接口概述\n2.4 文件系统概览\n2.5 初始化与清理\n2.6 挂载与卸载\n2.7 文件系统统计\n2.8 vnode 管理\n2.9 根 vnode\n2.10 路径名解析过程\n2.11 文件管理\n2.12 符号链接管理\n2.13 目录管理\n2.14 特殊节点"
+++
# 贡献指南 {#贡献指南}

本项目是 *NetBSD Internals* 的中文全译本。所有贡献都应遵循 [`AGENTS.md`](@/netbsd-internals/AGENTS.md) 中的译文体例与质量门；本文件说明协作流程。

## 开始之前 {#开始之前}

1. 阅读 [`AGENTS.md`](@/netbsd-internals/AGENTS.md)，确认译文体例、术语策略与禁止事项。
2. 阅读 [`upstream/SOURCES.lock.json`](../upstream/SOURCES.lock.json)，确认你要修改的章节对应的上游 XML 修订号。
3. 安装 Rust 工具链（用于检查工具）：

```bash,label=bash
   rustc --version
   cargo --version
```

4. 安装检查工具依赖并构建：

```bash,label=bash
   cd tools
   cargo build
```

## 目录与文件约定 {#目录与文件约定}

- 目录：章用 `NN-<chapter-slug>/`（编号两位），附录用 `appendix-<slug>/`；每节一个文件 `N.M-<section-slug>.md`。
- 每章有 `README.md` 存放章标题、章导语与本节列表；附录的 `README.md` 只放标题与导航。
- 文件名只使用小写英文、数字与连字符，不使用拼音或中文。
- 文件内的标题编号必须与源文一致，标题下紧跟源文锚点：

```markdown,label=markdown
  # 2.2 vnode 接口概述

  <a id="vnode_interface"></a>
```

- 新增文件必须同步更新 [`SUMMARY.md`](@/netbsd-internals/_index.md)。

## 翻译流程 {#翻译流程}

1. **对照源文**：打开 `upstream/en/<chapter>.xml`，逐段翻译；不得从 HTML 页面复制正文。
2. **保持对应**：一段源文对应一段译文；不合并不拆分。
3. **术语**：使用 [`TERMINOLOGY.md`](@/netbsd-internals/TERMINOLOGY.md) 中的译名；新术语先登记再使用。
4. **交叉引用**：`xref` 转为相对链接；能定位到节就链接到文件，能定位到子节就链接到锚点。
5. **代码**：代码块原样保留；代码内注释译成中文并加 `[译]` 标记。
6. **XXX**：原样保留并加引用块译者注；不得删除。
7. **自检**：运行 `cargo run -p nbup -- check-md`、`coverage` 与 `check-code`。

## 审校流程 {#审校流程}

本项目按 Q-A 质量等级执行三轮独立复核：

1. **双语修订**：逐段回源文核对，检查漏译、误译、增译、术语与数字。
2. **单语审阅**：脱离原文只读中文，检查语句、逻辑、指代与可读性。
3. **实证核对**：对照 NetBSD 源码与 man 页核实函数名、结构体字段、行为描述。

每轮结论写入 `.work/reviews/`（维护者本地工作区，不纳入版本控制）；PR 中附结论摘要与证据链接。Critical 问题必须清零后才能合入。

## 上游同步 {#上游同步}

上游位于 NetBSD CVS 的 `htdocs/docs/internals/en/`。不要手工抓取或修改 `upstream/en/`。

```bash,label=bash
cd tools
cargo run -p nbup -- check    # 查看修订号是否变化
cargo run -p nbup -- diff     # 查看具体差异
# 人工评估并修改受影响小节
cargo run -p nbup -- lock     # 确认后更新快照与锁文件
```

`nbup check` 只读目录页的修订号，不下载正文；修订号不变即内容不变。`nbup diff` 只在修订号变化时下载对应版本。

同步时必须：

- 在 `CHANGELOG.md` 记录上游修订号的变化与处理结论；
- 对受影响小节重跑双语修订与 `check-md`；
- 不修改未受影响的译文。

## 提交与 PR {#提交与-pr}

- 提交信息用中文，格式示例：
  - `译：第 2.4 节 文件系统概览`
  - `校对：第 3.5 节 信号递送`
  - `工具：修正 nbup 目录解析`
  - `同步：chap-processes 1.6 → 1.7`
- 一个提交只做一件事；译文与工具改动分开。
- PR 描述必须包含：受影响的上游文件与修订号、自检命令输出、审校轮次与结论。
- 不得提交 `.work/` 下的工作文件。

## 术语与风格争议 {#术语与风格争议}

- 术语冲突时先查 [`TERMINOLOGY.md`](@/netbsd-internals/TERMINOLOGY.md)，再查 NetBSD man 页与源码注释。
- 无法达成一致时，在 PR 中列出候选译名、依据与影响范围，由维护者裁定并更新术语库。
- 不得为了“通顺”改写技术结论；不确定时保留原文并加译者注。

## 许可 {#许可}

译文贡献按 [`COPYRIGHT`](../COPYRIGHT) 所载四条款 BSD 分发；代码与治理文件贡献按 [`LICENSE`](../LICENSE) 的 BSD-2-Clause 分发。译文版权归 FreeBSD 中文社区；原文版权归 The NetBSD Foundation, Inc.。
