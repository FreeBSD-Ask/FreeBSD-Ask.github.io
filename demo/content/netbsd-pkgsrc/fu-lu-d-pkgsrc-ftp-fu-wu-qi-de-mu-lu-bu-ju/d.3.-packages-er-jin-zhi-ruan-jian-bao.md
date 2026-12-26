+++
title = "D.3.packages：二进制软件包"
template = "page.html"
weight = 177
slug = "d-3--packages-er-jin-zhi-ruan-jian-bao"
date = 2026-12-16T20:45:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.3.-packages-er-jin-zhi-ruan-jian-bao.md"
nav_key = "netbsd-pkgsrc/fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.3.-packages-er-jin-zhi-ruan-jian-bao.md"
edit_path = "fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.3.-packages-er-jin-zhi-ruan-jian-bao.md"
updated = "2026-12-16T20:45:26+08:00"
prev = { title = "D.2.misc：杂项", path = "@/netbsd-pkgsrc/fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.2.-misc-za-xiang.md" }
next = { title = "D.4.reports：批量构建报告", path = "@/netbsd-pkgsrc/fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.4.-reports-pi-liang-gou-jian-bao-gao.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "D.3.packages：二进制软件包\nD.3.packages：二进制软件包 该目录包含面向 pkgsrc 支持的各种平台的二进制软件包。每个子目录的形式为 。这些变量的含义是： 是构建这些软件包所用操作系统的名称。该名称取自 命令的输出，因此可能与你习惯听到的名称不同。 是构建这些软件包所用平台的硬件架构。对于有多种 ABI（应用二进制接口）的平台，它还包括 。 是操作系统版本。通常是定义 ABI 的版本，例如 9.0。 对于稳定分支是 ，对于从 HEAD 分支构建的软件包是 。后者只应在软件包定期更新时使用。 此方案的理由是：用户可以先按 与 搜索，因为它们或多或少不可更改。之后再用 与 这组目录进一步细分。 另请参阅 packages 中的 README.md 获取更多细节，包括符号链接相关说明。 这些目录中每一个都包含针对特定平台的完整二进制软件包集合。其中有一个名为 All 的目录，包含所有二进制软件包。\nD.3.packages：二进制软件包\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# D.3.packages：二进制软件包 {#d-3-packages-二进制软件包}

该目录包含面向 pkgsrc 支持的各种平台的二进制软件包。每个子目录的形式为 `OPSYS/ARCH/OSVERSION_TAG`。这些变量的含义是：

- `OPSYS` 是构建这些软件包所用操作系统的名称。该名称取自 `uname` 命令的输出，因此可能与你习惯听到的名称不同。
- `ARCH` 是构建这些软件包所用平台的硬件架构。对于有多种 ABI（应用二进制接口）的平台，它还包括 `ABI`。
- `OSVERSION` 是操作系统版本。通常是定义 ABI 的版本，例如 9.0。
- `TAG` 对于稳定分支是 `20YYQN`，对于从 HEAD 分支构建的软件包是 `current`。后者只应在软件包定期更新时使用。

此方案的理由是：用户可以先按 `OPSYS` 与 `ARCH` 搜索，因为它们或多或少不可更改。之后再用 `OSVERSION` 与 `TAG` 这组目录进一步细分。

另请参阅 **packages** 中的 **README.md** 获取更多细节，包括符号链接相关说明。

这些目录中每一个都包含针对特定平台的完整二进制软件包集合。其中有一个名为 **All** 的目录，包含所有二进制软件包。
