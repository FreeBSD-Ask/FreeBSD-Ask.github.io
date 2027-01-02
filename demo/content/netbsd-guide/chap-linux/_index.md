+++
title = "第 31 章 Linux 模拟"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-linux/README.md"
nav_key = "netbsd-guide/chap-linux/_index.md"
edit_path = "chap-linux/README.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "30.4. 将 NetBSD 用作客户机的注意事项", path = "@/netbsd-guide/chap-virt/30.4.-notes-on-using-netbsd-as-a-guest.md" }
next = { title = "31.1. 模拟环境设置", path = "@/netbsd-guide/chap-linux/31.1.-emulation-setup.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 31 章 Linux 模拟 {#第-31-章-linux-模拟}

NetBSD 的 amd64、i386、alpha、mac68k、macppc 等许多平台可以使用 Linux 模拟层执行大量原生 Linux 程序。通常，说到模拟，你想到的是某种缓慢低效的东西，因为模拟往往必须在软件中重现硬件指令甚至体系结构（通常来自旧机器）。对于 Linux 模拟，情况截然不同：它只是一层很薄的软件，主要用于系统调用，而两套系统的系统调用本来就已经非常相似。应用程序代码本身以 CPU 全速执行，因此 Linux 模拟不会有性能损失，感觉与原生 NetBSD 应用完全相同。
