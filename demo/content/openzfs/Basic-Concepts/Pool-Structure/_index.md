+++
title = "存储池结构概述"
sort_by = "weight"
template = "section.html"
weight = 5
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Basic-Concepts/Pool-Structure/index.md"
nav_key = "openzfs/Basic-Concepts/Pool-Structure/index"
edit_path = "Basic-Concepts/Pool-Structure/index.md"
updated = "2026-10-20T15:16:34+08:00"
prev = { title = "写时复制", path = "@/openzfs/Basic-Concepts/Copy-on-write.md" }
next = { title = "虚拟设备（VDEV）", path = "@/openzfs/Basic-Concepts/Pool-Structure/VDEV.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "存储池结构概述\n存储池结构概述 { 存储池结构概述} 存储池如何由设备组合而成，每种布局带来何种冗余，以及事后还能更改哪些内容。\n存储池结构概述 {#存储池结构概述}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 存储池结构概述 {#存储池结构概述}

存储池如何由设备组合而成，每种布局带来何种冗余，以及事后还能更改哪些内容。
