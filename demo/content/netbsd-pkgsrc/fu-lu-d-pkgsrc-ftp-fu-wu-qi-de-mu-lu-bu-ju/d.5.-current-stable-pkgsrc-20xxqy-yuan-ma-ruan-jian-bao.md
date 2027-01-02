+++
title = "D.5.current、stable、pkgsrc-20xxQy：源码软件包"
template = "page.html"
weight = 179
slug = "d-5--current-stable-pkgsrc-20xxqy-yuan-ma-ruan-jian-bao"
date = 2026-12-17T11:01:24+08:00
updated = 2026-12-17T11:01:24+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.5.-current-stable-pkgsrc-20xxqy-yuan-ma-ruan-jian-bao.md"
nav_key = "netbsd-pkgsrc/fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.5.-current-stable-pkgsrc-20xxqy-yuan-ma-ruan-jian-bao.md"
edit_path = "fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.5.-current-stable-pkgsrc-20xxqy-yuan-ma-ruan-jian-bao.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "D.4.reports：批量构建报告", path = "@/netbsd-pkgsrc/fu-lu-d-pkgsrc-ftp-fu-wu-qi-de-mu-lu-bu-ju/d.4.-reports-pi-liang-gou-jian-bao-gao.md" }
next = { title = "附录 E 帮助主题", path = "@/netbsd-pkgsrc/fu-lu-e-bang-zhu-zhu-ti/_index.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# D.5.current、stable、pkgsrc-20xxQy：源码软件包 {#d-5-current、stable、pkgsrc-20xxqy-源码软件包}

这些目录包含“真正的”pkgsrc，即定义如何从源码归档创建二进制软件包的文件。

**current**、**stable** 与 **pkgsrc-20xxQy** 各目录结构相同。每个都包含 **pkgsrc** 目录与 **pkgsrc.tar.{bz,gz,xz}** 文件。

**pkgsrc** 目录包含 CVS 仓库的快照，会定期更新。**pkgsrc.tar.{bz,gz,xz}** 文件包含与该目录相同的内容，可作为一个整体下载。

**current** 目录包含与 CVS 仓库 HEAD 分支相关的文件。该目录中还有一个额外文件 **pkgsrc-readmes.tar.{bz,gz,xz}**，包含所有 pkgsrc **README**，其中有分类与软件包的信息。

**stable** 目录是指向最新 **pkgsrc-20xxQy** 的符号链接。

**pkgsrc-20xxQy** 目录包含与 CVS 仓库 `-20xxQy` 稳定分支相关的文件。这些目录中有一个额外文件 **pkgsrc-20xxQy.tar.{bz,gz,xz}**，包含 pkgsrc 在分支创建时的状态。
