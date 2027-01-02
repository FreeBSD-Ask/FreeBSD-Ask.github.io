+++
title = "第 14 章 加密设备驱动程序（CGD）"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-cgd/README.md"
nav_key = "netbsd-guide/chap-cgd/_index.md"
edit_path = "chap-cgd/README.md"
updated = "2026-12-17T08:59:26+08:00"
prev = { title = "13.19. 从 CD 与 ISO 镜像获取卷信息", path = "@/netbsd-guide/chap-rmmedia/13.19.-getting-volume-information-from-cds-and-iso-images.md" }
next = { title = "14.1. 概述", path = "@/netbsd-guide/chap-cgd/14.1.-overview.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 14 章 加密设备驱动程序（CGD） {#第-14-章-加密设备驱动程序-cgd}

`cgd` 驱动程序可将磁盘或分区用作加密存储。提供适当的密钥后，即可通过 `cgd` 伪设备访问加密分区。
