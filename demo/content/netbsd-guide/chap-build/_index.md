+++
title = "第 33 章 使用 build.sh 交叉编译 NetBSD"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-build/README.md"
nav_key = "netbsd-guide/chap-build/_index.md"
edit_path = "chap-build/README.md"
updated = "2026-12-17T23:56:20+08:00"
prev = { title = "32.4. 通过 CVS 获取", path = "@/netbsd-guide/chap-fetch/32.4.-fetching-by-cvs.md" }
next = { title = "33.1. 构建工具链", path = "@/netbsd-guide/chap-build/33.1.-building-the-toolchain.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 33 章 使用 build.sh 交叉编译 NetBSD {#第-33-章-使用-build-sh-交叉编译-netbsd}

NetBSD 使用 `build.sh` 框架构建操作系统内核与整个用户空间，既能为与主机相同的平台构建，也能用交叉编译为不同平台构建。`build.sh` 会负责创建为给定平台构建 NetBSD 所需的所有工具，并让这些工具可直接用于开发。

本章展示如何用 `build.sh` 先创建工具链（包括编译器、汇编器、链接器等），然后在 AMD64 主机上用它为 AArch64 交叉编译 NetBSD 内核与用户空间。原生内核构建见[第 34 章 编译内核](@/netbsd-guide/chap-kernel/_index.md)，但构建整个 NetBSD 时通常更推荐使用 `build.sh` 脚本。

开始之前，我们已把源码放在用户主目录的子目录中：`/home/nia/cvs/src`。虽然 `/usr/src` 是 NetBSD 源码的传统位置（如[第 32 章 获取源码](@/netbsd-guide/chap-fetch/_index.md)所述），但我们希望以非特权（非 root）用户构建操作系统。

`build.sh` 框架的更详细说明见 Luke Mewburn 与 Matthew Green 的[论文](http://www.mewburn.net/luke/papers/build.sh.pdf)及其 BSDCon 2003 [演讲](http://www.mewburn.net/luke/talks/bsdcon-2003/index.html)，也可参阅 `/usr/src/BUILDING`。
