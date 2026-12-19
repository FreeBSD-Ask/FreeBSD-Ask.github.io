+++
title = "概述"
sort_by = "weight"
template = "section.html"
weight = 5
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Basic-Concepts/index.md"
nav_key = "openzfs/Basic-Concepts/index"
edit_path = "Basic-Concepts/index.md"
updated = "2026-10-20T15:16:34+08:00"
prev = { title = "ZFS I/O (ZIO) 调度器", path = "@/openzfs/Performance-Tuning/ZIO-Scheduler.md" }
next = { title = "写时复制", path = "@/openzfs/Basic-Concepts/Copy-on-write.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "概述\n概述 { 概述} OpenZFS 由哪些部分组成，它的各项特性实际在做什么。 如果你是 ZFS 新手，请先阅读写时复制——后文的绝大部分内容都是它的推论——再读虚拟设备（VDEV），因为存储池布局是事后最难更改的决定。 这些页面讲的是概念与权衡；确切的语法与选项仍以手册页为准。\n概述 {#概述}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 概述 {#概述}

OpenZFS 由哪些部分组成，它的各项特性实际在做什么。

如果你是 ZFS 新手，请先阅读[写时复制](@/openzfs/Basic-Concepts/Copy-on-write.md)——后文的绝大部分内容都是它的推论——再读[虚拟设备（VDEV）](@/openzfs/Basic-Concepts/Pool-Structure/VDEV.md)，因为存储池布局是事后最难更改的决定。

这些页面讲的是概念与权衡；确切的语法与选项仍以手册页为准。
