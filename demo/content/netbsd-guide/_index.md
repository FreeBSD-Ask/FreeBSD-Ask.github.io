+++
title = "NetBSD 指南"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/README.md"
edit_path = "README.md"
updated = "2026-12-17T13:27:58+08:00"
next = { title = "译者说明", path = "@/netbsd-guide/yi-zhe-shuo-ming.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# NetBSD 指南 {#netbsd-指南}

> **非官方中文译本**

本书是 [The NetBSD Guide](https://www.netbsd.org/docs/guide/en/) 的完整中文翻译，面向熟悉 Unix 的开发者、系统管理员与高级用户。译文以 Markdown 维护，按 GitBook 结构组织，可与上游 DocBook 源逐文件对照。

## 内容 {#内容}

- 前言与六个分部
- 第 1–36 章：从 NetBSD 简介、安装、系统配置、网络、虚拟化到系统构建
- 附录 A–E：信息、贡献指南、XML/DocBook 入门、致谢、参考文献

完整目录见 SUMMARY.md。

## 原著 {#原著}

- 书名：The NetBSD Guide
- 作者：The NetBSD Developers
- 上游源：CVS `htdocs/docs/guide/en/`（DocBook XML）
- 官方 HTML：<https://www.netbsd.org/docs/guide/en/>
- 版权：Copyright © 1999–2002 Federico Lupi；Copyright © 2003–2026 The NetBSD Foundation

## 许可 {#许可}

本译文与仓库原创内容按 BSD-2-Clause 许可发布，全文见 [LICENSE](LICENSE)；原著版权与免责声明见 [COPYRIGHT](COPYRIGHT)。引用本书内容时请保留本仓库地址与原始版权声明。

## 上游同步 {#上游同步}

- 本地工作区保留 `en/` 英文 XML 源快照（不入库，只读），用于逐文件对照。
- `source-lock.toml` 记录每个源文件的 `$NetBSD$` 修订、日期、作者与 sha256。
- 同步工具位于 `tools/nbguide-sync/`，仅手动运行；流程见 [AGENTS.md](@/netbsd-guide/AGENTS.md)。

## 参与 {#参与}

翻译规范、审校流程、术语政策与提交规则见 [AGENTS.md](@/netbsd-guide/AGENTS.md)。术语对照见 [yi-zhe-shuo-ming.md](@/netbsd-guide/yi-zhe-shuo-ming.md)。

## 免责声明 {#免责声明}

本书按“现状”提供，不附带任何明示或暗示的担保。NetBSD 是 The NetBSD Foundation, Inc. 的注册商标。本书为非官方译本，不代表 The NetBSD Foundation，也未获得其认可。
