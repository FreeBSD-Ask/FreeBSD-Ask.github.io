+++
title = "第 34 章 编译内核"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-kernel/README.md"
nav_key = "netbsd-guide/chap-kernel/_index.md"
edit_path = "chap-kernel/README.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "33.7. 更改构建行为", path = "@/netbsd-guide/chap-build/33.7.-changing-build-behaviour.md" }
next = { title = "34.1. 要求与步骤", path = "@/netbsd-guide/chap-kernel/34.1.-requirements-and-procedure.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 34 章 编译内核 {#第-34-章-编译内核}

你可能出于几个原因想要编译 NetBSD 内核：

- 通过从更新后的源码重建内核，可以安装缺陷修复、安全更新或新功能。
- 从配置中移除未使用的设备驱动程序与内核子系统，可以大幅减小内核体积，从而减少内存占用与攻击面。这样做时必须小心，因为它可能导致系统不可用。始终备份旧的可用内核。
- 通过启用内核选项或子系统，可以访问额外功能，其中一些是实验性的或默认禁用的。
- 可以更深入地了解系统。
