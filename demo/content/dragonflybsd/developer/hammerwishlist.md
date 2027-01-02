+++
title = "HAMMER 愿望清单"
template = "page.html"
weight = 34
date = 2026-12-17T12:10:27+08:00
updated = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/hammerwishlist.md"
nav_key = "dragonflybsd/developer/hammerwishlist.md"
edit_path = "developer/hammerwishlist.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "KTR 及相关工具的计划增强详情", path = "@/dragonflybsd/developer/ktrenhancements.md" }
next = { title = "GEM 与 KMS 的移植", path = "@/dragonflybsd/developer/GEMdrmKMS.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
+++
# HAMMER 愿望清单 {#hammer-愿望清单}

HAMMER 文件系统专用愿望清单：

- 实时去重：`cp` 不复制文件，而是复用现有的磁盘数据，之后可由批处理进程去重。

- 透明的按 PFS 压缩。这可以作为后台任务执行。如果文件被压缩，最好能够访问压缩数据，例如无需解压再重新压缩即可通过网络发送压缩网页。

- 文件系统增长与收缩（增长已部分实现，但仍需协助）。

- RAID 特性：例如在磁盘上保留（某些）文件的多个副本（按 PFS 设置？）。这也可以作为后台任务执行。如果存在多个副本，文件系统在 CRC 失败时会依次尝试。

- 集群

另见：[正在进行的工作](http://www.dragonflybsd.org/presentations/nycbsdcon08/img14.png)
