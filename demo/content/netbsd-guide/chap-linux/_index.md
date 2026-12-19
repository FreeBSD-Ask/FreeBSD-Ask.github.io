+++
title = "第 31 章 Linux 模拟"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-linux/README.md"
nav_key = "netbsd-guide/chap-linux/README"
edit_path = "chap-linux/README.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "30.4. 将 NetBSD 用作客户机的注意事项", path = "@/netbsd-guide/chap-virt/30.4.-notes-on-using-netbsd-as-a-guest.md" }
next = { title = "31.1. 模拟环境设置", path = "@/netbsd-guide/chap-linux/31.1.-emulation-setup.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 31 章 Linux 模拟\n第 31 章 Linux 模拟 { 第 31 章 linux 模拟} NetBSD 的 amd64、i386、alpha、mac68k、macppc 等许多平台可以使用 Linux 模拟层执行大量原生 Linux 程序。通常，说到模拟，你想到的是某种缓慢低效的东西，因为模拟往往必须在软件中重现硬件指令甚至体系结构（通常来自旧机器）。对于 Linux 模拟，情况截然不同：它只是一层很薄的软件，主要用于系统调用，而两套系统的系统调用本来就已经非常相似。应用程序代码本身以 CPU 全速执行，因此 Linux 模拟不会有性能损失，感觉与原生 NetBSD 应用完全相同。\n第 31 章 Linux 模拟 {#第-31-章-linux-模拟}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 31 章 Linux 模拟 {#第-31-章-linux-模拟}

NetBSD 的 amd64、i386、alpha、mac68k、macppc 等许多平台可以使用 Linux 模拟层执行大量原生 Linux 程序。通常，说到模拟，你想到的是某种缓慢低效的东西，因为模拟往往必须在软件中重现硬件指令甚至体系结构（通常来自旧机器）。对于 Linux 模拟，情况截然不同：它只是一层很薄的软件，主要用于系统调用，而两套系统的系统调用本来就已经非常相似。应用程序代码本身以 CPU 全速执行，因此 Linux 模拟不会有性能损失，感觉与原生 NetBSD 应用完全相同。
