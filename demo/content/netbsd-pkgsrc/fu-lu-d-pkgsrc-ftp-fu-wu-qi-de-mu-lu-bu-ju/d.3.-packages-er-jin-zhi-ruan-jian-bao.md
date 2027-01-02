+++
title = "D.3.packages：二进制软件包"
template = "page.html"
weight = 177
slug = "d-3--packages-er-jin-zhi-ruan-jian-bao"
date = 2026-12-16T20:45:26+08:00
updated = 2026-12-16T20:45:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.3.-packages-er-jin-zhi-ruan-jian-bao.md"
nav_key = "netbsd-pkgsrc/fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.3.-packages-er-jin-zhi-ruan-jian-bao.md"
edit_path = "fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.3.-packages-er-jin-zhi-ruan-jian-bao.md"
updated = "2026-12-16T20:45:26+08:00"
prev = { title = "D.2.misc：杂项", path = "@/netbsd-pkgsrc/fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.2.-misc-za-xiang.md" }
next = { title = "D.4.reports：批量构建报告", path = "@/netbsd-pkgsrc/fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.4.-reports-pi-liang-gou-jian-bao-gao.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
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
