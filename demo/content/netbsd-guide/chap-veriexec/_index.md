+++
title = "第 20 章 NetBSD Veriexec 子系统"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-veriexec/README.md"
nav_key = "netbsd-guide/chap-veriexec/_index.md"
edit_path = "chap-veriexec/README.md"
updated = "2026-12-17T07:09:23+08:00"
prev = { title = "19.9. 内核调优", path = "@/netbsd-guide/chap-tuning/19.9.-kernel-tuning.md" }
next = { title = "20.1. 工作原理", path = "@/netbsd-guide/chap-veriexec/20.1.-how-it-works.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 20 章 NetBSD Veriexec 子系统 {#第-20-章-netbsd-veriexec-子系统}

Veriexec 是 NetBSD 的文件完整性子系统。它基于内核，因此即使在 root 被攻陷的情况下也能提供一定保护。
