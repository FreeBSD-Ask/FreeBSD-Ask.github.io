+++
title = "第 17 章 NetBSD 逻辑卷管理器（LVM）配置"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-lvm/README.md"
nav_key = "netbsd-guide/chap-lvm/README"
edit_path = "chap-lvm/README.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "16.3. 示例：RAID-1 根磁盘", path = "@/netbsd-guide/chap-rf/16.3.-example-raid-1-root-disk.md" }
next = { title = "17.1. NetBSD 逻辑卷管理器的结构", path = "@/netbsd-guide/chap-lvm/17.1.-anatomy-of-netbsd-logical-volume-manager.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 17 章 NetBSD 逻辑卷管理器（LVM）配置\n第 17 章 NetBSD 逻辑卷管理器（LVM）配置 { 第 17 章 netbsd 逻辑卷管理器 lvm 配置} NetBSD LVM 可以在 NetBSD 系统上管理逻辑卷，界面与 Linux LVM2 工具相同，为人熟知。 NetBSD LVM 构建在 Linux lvm2tools 与 libdevmapper 之上，并配合一个专为 NetBSD 编写、采用 BSD 许可证的 device mapper 内核驱动。 LVM 驱动让用户能够高效管理可用磁盘空间。来自多块磁盘与分区的空间（称为“物理卷”）可以加入“卷组”，卷组是“逻辑分区”（即逻辑卷）的可用磁盘空间池。 逻辑卷可以使用 LVM 工具随意扩展与缩小。 基本构建块是物理卷。它是一块磁盘，或磁盘的一部分，用于存储数据。 物理卷聚合在一起组成卷组（VG）。通常，卷组用于聚合同一功能单元的存储。因此典型卷组可命名为“Audio”、“Multimedia”或“Documents”。这样按功能隔离存储需求，同一类型的弹性与冗余就作用于整个功能单元。 设置 LVM 所需步骤如下： 1. 安装物理介质 2. 配置内核支持 3. 配置系统，安装工具 4. 可选步骤 为 LVM 的每个卷成员写 disklabel 5. 初始化 LVM 磁盘设备 6. 从已初始化磁盘创建卷组 7. 从创建的卷组创建逻辑卷 8. 在新 LV 设备上创\n第 17 章 NetBSD 逻辑卷管理器（LVM）配置 {#第-17-章-netbsd-逻辑卷管理器-lvm-配置}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 17 章 NetBSD 逻辑卷管理器（LVM）配置 {#第-17-章-netbsd-逻辑卷管理器-lvm-配置}

NetBSD LVM 可以在 NetBSD 系统上管理逻辑卷，界面与 Linux LVM2 工具相同，为人熟知。

NetBSD LVM 构建在 Linux lvm2tools 与 libdevmapper 之上，并配合一个专为 NetBSD 编写、采用 BSD 许可证的 device-mapper 内核驱动。

LVM 驱动让用户能够高效管理可用磁盘空间。来自多块磁盘与分区的空间（称为“物理卷”）可以加入“卷组”，卷组是“逻辑分区”（即逻辑卷）的可用磁盘空间池。

逻辑卷可以使用 LVM 工具随意扩展与缩小。

基本构建块是物理卷。它是一块磁盘，或磁盘的一部分，用于存储数据。

物理卷聚合在一起组成卷组（VG）。通常，卷组用于聚合同一功能单元的存储。因此典型卷组可命名为“Audio”、“Multimedia”或“Documents”。这样按功能隔离存储需求，同一类型的弹性与冗余就作用于整个功能单元。

设置 LVM 所需步骤如下：

1. 安装物理介质
2. 配置内核支持
3. 配置系统，安装工具
4. *可选步骤*

   为 LVM 的每个卷成员写 disklabel
5. 初始化 LVM 磁盘设备
6. 从已初始化磁盘创建卷组
7. 从创建的卷组创建逻辑卷
8. 在新 LV 设备上创建文件系统
9. 挂载 LV 文件系统

本示例基于 NetBSD/i386 上的 LVM 设置。
