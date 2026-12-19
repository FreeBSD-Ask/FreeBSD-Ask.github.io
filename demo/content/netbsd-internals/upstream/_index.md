+++
title = "上游快照"
sort_by = "weight"
template = "section.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/upstream/README.md"
nav_key = "netbsd-internals/upstream/README"
edit_path = "upstream/README.md"
updated = "2026-12-16T12:28:58+08:00"
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "上游快照\n上游快照 { 上游快照} 本目录保存 NetBSD 的 DocBook XML 锁定快照，供翻译、比对与复现使用。 ：每个文件的 CVS 修订号、提交日期、作者、SHA 256、抓取 URL 与本地快照路径。 ：与锁文件一一对应的原始快照， 禁止手工修改 。 更新方式：在 下运行 ；检测变更运行 与 。 抓取只允许 ，并使用 下载链接。 会截断较大的 XML 文件（例如 ），禁止使用。 当前锁定修订： 文件 修订 日期 1.2 2025 07 24 1.2 2010 04 30 1.6 2017 01 10 1.6 2022 07 15 1.1 2007 06 09 1.3 2018 09 23 1.5 2011 07 21 1.2 2010 03 06 1.4 2011 07 21 1.2 2011 07 21 1.8 2020 06 21\n上游快照 {#上游快照}\nNetBSD 内部机制\n前言\n第 1 章 内存管理\n1.1 UVM 虚拟内存管理器\n1.2 管理固定内存\n第 2 章 文件系统内部结构\n2.1 结构概览\n2.2 vnode 接口概述\n2.3 VFS 接口概述\n2.4 文件系统概览\n2.5 初始化与清理\n2.6 挂载与卸载\n2.7 文件系统统计\n2.8 vnode 管理\n2.9 根 vnode\n2.10 路径名解析过程\n2.11 文件管理\n2.12 符号链接管理\n2.13 目录管理\n2.14 特殊节点"
+++
# 上游快照 {#上游快照}

本目录保存 NetBSD `htdocs/docs/internals/en/` 的 DocBook XML 锁定快照，供翻译、比对与复现使用。

- `SOURCES.lock.json`：每个文件的 CVS 修订号、提交日期、作者、SHA-256、抓取 URL 与本地快照路径。
- `en/*.xml`：与锁文件一一对应的原始快照，**禁止手工修改**。
- 更新方式：在 `tools/` 下运行 `cargo run -p nbup -- lock`；检测变更运行 `check` 与 `diff`。

抓取只允许 `https://cvsweb.netbsd.org`，并使用 `~checkout~` 下载链接。`?content-type=text/plain` 会截断较大的 XML 文件（例如 `chap-file-system.xml`），禁止使用。

当前锁定修订：

| 文件 | 修订 | 日期 |
| ---- | ---- | ---- |
| `preface.xml` | 1.2 | 2025-07-24 |
| `chap-memory.xml` | 1.2 | 2010-04-30 |
| `chap-file-system.xml` | 1.6 | 2017-01-10 |
| `chap-processes.xml` | 1.6 | 2022-07-15 |
| `chap-networking-core.xml` | 1.1 | 2007-06-09 |
| `chap-networking-services.xml` | 1.3 | 2018-09-23 |
| `ap-ack.xml` | 1.5 | 2011-07-21 |
| `ap-biblio.xml` | 1.2 | 2010-03-06 |
| `netbsd-internals.xml` | 1.4 | 2011-07-21 |
| `chapters.ent` | 1.2 | 2011-07-21 |
| `Makefile` | 1.8 | 2020-06-21 |
