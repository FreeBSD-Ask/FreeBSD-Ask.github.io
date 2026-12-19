+++
title = "第 14 章 加密设备驱动程序（CGD）"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-cgd/README.md"
nav_key = "netbsd-guide/chap-cgd/README"
edit_path = "chap-cgd/README.md"
updated = "2026-12-17T08:59:26+08:00"
prev = { title = "13.19. 从 CD 与 ISO 镜像获取卷信息", path = "@/netbsd-guide/chap-rmmedia/13.19.-getting-volume-information-from-cds-and-iso-images.md" }
next = { title = "14.1. 概述", path = "@/netbsd-guide/chap-cgd/14.1.-overview.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 14 章 加密设备驱动程序（CGD）\n第 14 章 加密设备驱动程序（CGD） { 第 14 章 加密设备驱动程序 cgd} 驱动程序可将磁盘或分区用作加密存储。提供适当的密钥后，即可通过 伪设备访问加密分区。\n第 14 章 加密设备驱动程序（CGD） {#第-14-章-加密设备驱动程序-cgd}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 14 章 加密设备驱动程序（CGD） {#第-14-章-加密设备驱动程序-cgd}

`cgd` 驱动程序可将磁盘或分区用作加密存储。提供适当的密钥后，即可通过 `cgd` 伪设备访问加密分区。
