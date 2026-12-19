+++
title = "NetBSD 内部机制"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/README.md"
edit_path = "README.md"
updated = "2026-12-16T19:20:08+08:00"
next = { title = "前言", path = "@/netbsd-internals/00-preface/preface.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 32, 257]
critical_text = "NetBSD 内部机制\nNetBSD 内部机制 { netbsd 内部机制} NetBSD 操作系统内部机制的中文全译本。原书为 The NetBSD Foundation 的 NetBSD Internals ，面向希望为 NetBSD 开发扩展、改进既有代码，或深入理解系统实现的读者。 上游正文源： （NetBSD CVS，DocBook XML） 上游渲染页： 版本钉：见 译者：FreeBSD 中文社区 原书信息 { 原书信息} 项 值 书名 NetBSD Internals （NetBSD 内部机制） 作者 The NetBSD Developers 版权 Copyright (c) 2006–2010 The NetBSD Foundation, Inc. 维护 NetBSD www 团队（www@NetBSD.org） 底稿 DocBook XML V4.2，NetBSD CVS 许可 原文与译文：四条款 BSD；项目代码与治理文件：BSD 2 Clause 关于本书 { 关于本书} 本书详细说明 NetBSD 操作系统的内部结构，覆盖内存管理、文件系统、进程与线程、网络协议栈与网络服务。源文由 NetBSD 开发者撰写，本身仍在演进：部分章节尚未完成，作者用 标记待补内容。译文原样保留这些标记，并在相应位置加译者注，以便读者区分“原文未完成”与“翻译遗漏”。 第 1 章明确说明该章极不完整，\nNetBSD 内部机制 {#netbsd-内部机制}\n原书信息 {#原书信息}\n关于本书 {#关于本书}\n目录 {#目录}\n翻译状态 {#翻译状态}\n仓库结构 {#仓库结构}\n约定 {#约定}\n构建与检查 {#构建与检查}\n更新 {#更新}\n许可 {#许可}\nNetBSD 内部机制\n前言\n第 1 章 内存管理\n1.1 UVM 虚拟内存管理器\n1.2 管理固定内存\n第 2 章 文件系统内部结构\n2.1 结构概览\n2.2 vnode 接口概述\n2.3 VFS 接口概述\n2.4 文件系统概览\n2.5 初始化与清理\n2.6 挂载与卸载\n2.7 文件系统统计\n2.8 vnode 管理\n2.9 根 vnode\n2.10 路径名解析过程\n2.11 文件管理\n2.12 符号链接管理\n2.13 目录管理\n2.14 特殊节点"
+++
# NetBSD 内部机制 {#netbsd-内部机制}

NetBSD 操作系统内部机制的中文全译本。原书为 The NetBSD Foundation 的 *NetBSD Internals*，面向希望为 NetBSD 开发扩展、改进既有代码，或深入理解系统实现的读者。

- 上游正文源：`htdocs/docs/internals/en/*.xml`（NetBSD CVS，DocBook XML）
- 上游渲染页：<https://www.netbsd.org/docs/internals/en/index.html>
- 版本钉：见 [`upstream/SOURCES.lock.json`](upstream/SOURCES.lock.json)
- 译者：FreeBSD 中文社区

## 原书信息 {#原书信息}

| 项 | 值 |
| ---- | ---- |
| 书名 | *NetBSD Internals*（NetBSD 内部机制） |
| 作者 | The NetBSD Developers |
| 版权 | Copyright (c) 2006–2010 The NetBSD Foundation, Inc. |
| 维护 | NetBSD www 团队（www@NetBSD.org） |
| 底稿 | DocBook XML V4.2，NetBSD CVS `htdocs/docs/internals/en/` |
| 许可 | 原文与译文：四条款 BSD；项目代码与治理文件：BSD-2-Clause |

## 关于本书 {#关于本书}

本书详细说明 NetBSD 操作系统的内部结构，覆盖内存管理、文件系统、进程与线程、网络协议栈与网络服务。源文由 NetBSD 开发者撰写，本身仍在演进：部分章节尚未完成，作者用 `XXX` 标记待补内容。译文原样保留这些标记，并在相应位置加译者注，以便读者区分“原文未完成”与“翻译遗漏”。

第 1 章明确说明该章极不完整，目前只包含第 2 章文件系统的支撑材料。这是上游状态，不是译本删节。

## 目录 {#目录}

| 部分 | 标题 | 源文修订 |
| ---- | ---- | ---- |
| 前言 | 本书的目的 | `preface.xml` 1.2 |
| 第 1 章 | 内存管理 | `chap-memory.xml` 1.2 |
| 第 2 章 | 文件系统内部结构 | `chap-file-system.xml` 1.6 |
| 第 3 章 | 进程与线程 | `chap-processes.xml` 1.6 |
| 第 4 章 | 网络 | `chap-networking-core.xml` 1.1 |
| 第 5 章 | 网络服务 | `chap-networking-services.xml` 1.3 |
| 附录 A | 致谢与许可 | `ap-ack.xml` 1.5 |
| 附录 B | 参考文献 | `ap-biblio.xml` 1.2 |

完整目录见 [`SUMMARY.md`](@/netbsd-internals/_index.md)。

## 翻译状态 {#翻译状态}

全部章节已完成翻译，并通过结构门禁、双语修订、单语审阅、实证核对与三校逐段遍历（2026-12-16）。源文未完成的部分以 `XXX` / `TODO` 保留，清单见 [`TODO-UPSTREAM.md`](@/netbsd-internals/TODO-UPSTREAM.md)。质量证据保存在 `.work/reviews/`（工作目录，不纳入版本控制）。

## 仓库结构 {#仓库结构}

```text,label=text
.
├── 00-preface/                   # 前言
├── 01-memory-management/         # 第 1 章，每节一个文件
├── 02-file-system-internals/     # 第 2 章
├── 03-processes-and-threads/     # 第 3 章
├── 04-networking/                # 第 4 章
├── 05-networking-services/       # 第 5 章
├── appendix-a-acknowledgments/   # 附录 A
├── appendix-b-bibliography/      # 附录 B
├── images/                       # 本地图片
├── upstream/                     # 上游 XML 快照与锁定清单
├── tools/nbup/                   # 上游同步与 Markdown 检查工具（Rust）
├── TERMINOLOGY.md                # 维护用术语库（不进入书中目录）
├── TODO-UPSTREAM.md              # 上游待补标记清单
├── AGENTS.md                     # 工作约定
├── CONTRIBUTING.md               # 贡献指南
├── CHANGELOG.md                  # 变更记录
├── COPYRIGHT                     # 原文与译文版权、BSD-4 全文
└── LICENSE                       # 项目代码与治理文件 BSD-2-Clause
```

## 约定 {#约定}

- 每章一个目录，每节一个 Markdown 文件，文件名使用节号与英文 slug。
- 每个标题下保留源文锚点 `<a id="structural_overview"></a>`，交叉引用以相对链接指向文件与锚点。
- 术语首次出现写作“中文（English）”，代码标识符、函数名、结构体名与 man 页名保留英文。
- 图片一律本地化，禁止引用远程图片。
- 源文 `XXX` 原样保留，并附引用块译者注。

## 构建与检查 {#构建与检查}

本项目只交付 Markdown，不生成站点或 PDF。维护工具位于 `tools/`，使用 Rust：

```bash,label=bash
cd tools
cargo run -p nbup -- check-md    # 检查 Markdown 结构、链接与图片
cargo run -p nbup -- coverage    # 检查源文锚点覆盖
cargo run -p nbup -- check-code  # 检查代码清单保真
cargo run -p nbup -- check       # 比对上游修订（只读）
cargo run -p nbup -- diff        # 查看上游差异
cargo run -p nbup -- lock        # 更新上游快照与锁定清单
```

## 更新 {#更新}

上游变更通过 `nbup check` 人工触发检测，不设定时任务。流程与判据见 [`AGENTS.md`](@/netbsd-internals/AGENTS.md) 与 [`CONTRIBUTING.md`](@/netbsd-internals/CONTRIBUTING.md)。

## 许可 {#许可}

原文版权归 The NetBSD Foundation, Inc.，译文版权归 FreeBSD 中文社区，二者均按四条款 BSD 许可分发，完整声明与条款见 [`COPYRIGHT`](COPYRIGHT)。项目自有代码（`tools/`）与治理文件按 BSD-2-Clause 分发，见 [`LICENSE`](LICENSE)。
