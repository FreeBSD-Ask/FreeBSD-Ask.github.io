+++
title = "编辑日志"
template = "page.html"
weight = 2
date = 2026-12-11T19:48:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/bian-ji-ri-zhi.md"
nav_key = "arch/bian-ji-ri-zhi"
edit_path = "bian-ji-ri-zhi.md"
updated = "2026-12-11T19:48:56+08:00"
prev = { title = "FreeBSD 架构手册", path = "@/arch/_index.md" }
next = { title = "译者说明", path = "@/arch/yi-zhe-shuo-ming.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "编辑日志\n编辑日志 { 编辑日志} 2026 12 11 { 2026 12 11} 从上游 freebsd doc（ ，基准 commit ）重新同步 英文源，仅保留 文件，不包含 。 核对英文源与中文目录：17 个子目录（16 章 + 附录）与现有文件名一一对应，无缺章、无多余章节。 依据英文原文重译全书：第 1 16 章及附录参考文献。 术语约定： / 保持英文并保持首字母大写； 保持英文。 更新 README 译者说明、SUMMARY.md 目录及 AGENTS.md 中的上游基准 commit。 修复 中无效的 JSON：补全 条目，并将 改为布尔值。 按 工作流的相同方式，由 重新生成 。 完成三轮校对： 完整性：逐章对照英文源的标题层级、句子数量、文件名、标识符、十六进制值与版本号，未发现漏译。 准确性与一致性：核对 引用（修正第 4 章遗漏的 、 链接）、术语表与否定表述。 语言质量：检查标点、中英文空格、引号与重复字词，markdownlint 全部通过。\n编辑日志 {#编辑日志}\n2026-12-11 {#_2026-12-11}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 编辑日志 {#编辑日志}

## 2026-12-11 {#_2026-12-11}

* 从上游 freebsd-doc（`documentation/content/en/books/arch-handbook/`，基准 commit `77fe336049ad7d15ba6bc48d1f43533d04da373d`）重新同步 `en/` 英文源，仅保留 `.adoc` 文件，不包含 `.po`。
* 核对英文源与中文目录：17 个子目录（16 章 + 附录）与现有文件名一一对应，无缺章、无多余章节。
* 依据英文原文重译全书：第 1-16 章及附录参考文献。
* 术语约定：`Port`/`Ports` 保持英文并保持首字母大写；`Jail` 保持英文。
* 更新 README 译者说明、SUMMARY.md 目录及 AGENTS.md 中的上游基准 commit。
* 修复 `.github/.markdownlint.json` 中无效的 JSON：补全 `MD004` 条目，并将 `MD024.siblings_only` 改为布尔值。
* 按 `mulu.yml` 工作流的相同方式，由 `SUMMARY.md` 重新生成 `mu-lu.md`。
* 完成三轮校对：
  * 完整性：逐章对照英文源的标题层级、句子数量、文件名、标识符、十六进制值与版本号，未发现漏译。
  * 准确性与一致性：核对 `man:` 引用（修正第 4 章遗漏的 `jail(2)`、`jail_attach(2)` 链接）、术语表与否定表述。
  * 语言质量：检查标点、中英文空格、引号与重复字词，markdownlint 全部通过。
