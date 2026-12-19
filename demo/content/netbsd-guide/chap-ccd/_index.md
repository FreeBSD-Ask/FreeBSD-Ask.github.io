+++
title = "第 15 章 串联磁盘设备（CCD）配置"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-ccd/README.md"
nav_key = "netbsd-guide/chap-ccd/README"
edit_path = "chap-ccd/README.md"
updated = "2026-12-17T08:59:26+08:00"
prev = { title = "14.7. 延伸阅读", path = "@/netbsd-guide/chap-cgd/14.7.-further-reading.md" }
next = { title = "15.1. 安装物理介质", path = "@/netbsd-guide/chap-ccd/15.1.-install-physical-media.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 15 章 串联磁盘设备（CCD）配置\n第 15 章 串联磁盘设备（CCD）配置 { 第 15 章 串联磁盘设备 ccd 配置} CCD 驱动允许用户将多块物理磁盘“串联”成一个伪卷。虽然 RAIDframe（见第 16 章 NetBSD RAIDframe）也能通过创建 RAID 级别 0 集合做到这一点，但它不允许跨几何结构不同的磁盘条带化，这正是 CCD 的用武之地。CCD 还允许使用“交错”以提高磁盘性能，代价是损失部分空间。本示例不涉及该特性。 设置 CCD 所需步骤如下： 1. 安装物理介质 2. 配置内核支持 3. 为 CCD 的每个卷成员写 disklabel 4. 配置 CCD 配置文件 5. 初始化 CCD 设备 6. 在新 CCD 设备上创建文件系统 7. 挂载 CCD 文件系统 本示例基于 NetBSD/sparc 1.5 上的 CCD 设置。CCD 将位于 4 块 SCSI 磁盘上，这些磁盘装在一个通用外置 Sun 磁盘包机箱中，连接到外置 50 针 SCSI 端口。\n第 15 章 串联磁盘设备（CCD）配置 {#第-15-章-串联磁盘设备-ccd-配置}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 15 章 串联磁盘设备（CCD）配置 {#第-15-章-串联磁盘设备-ccd-配置}

CCD 驱动允许用户将多块物理磁盘“串联”成一个伪卷。虽然 RAIDframe（见[第 16 章 NetBSD RAIDframe](@/netbsd-guide/chap-rf/_index.md)）也能通过创建 RAID 级别 0 集合做到这一点，但它不允许跨几何结构不同的磁盘条带化，这正是 CCD 的用武之地。CCD 还允许使用“交错”以提高磁盘性能，代价是损失部分空间。本示例不涉及该特性。

设置 CCD 所需步骤如下：

1. 安装物理介质
2. 配置内核支持
3. 为 CCD 的每个卷成员写 disklabel
4. 配置 CCD 配置文件
5. 初始化 CCD 设备
6. 在新 CCD 设备上创建文件系统
7. 挂载 CCD 文件系统

本示例基于 NetBSD/sparc 1.5 上的 CCD 设置。CCD 将位于 4 块 SCSI 磁盘上，这些磁盘装在一个通用外置 Sun 磁盘包机箱中，连接到外置 50 针 SCSI 端口。
