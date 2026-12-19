+++
title = "数据存储概述"
sort_by = "weight"
template = "section.html"
weight = 5
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Basic-Concepts/Data-Storage/index.md"
nav_key = "openzfs/Basic-Concepts/Data-Storage/index"
edit_path = "Basic-Concepts/Data-Storage/index.md"
updated = "2026-10-20T15:16:34+08:00"
prev = { title = "ACL 与扩展属性", path = "@/openzfs/Basic-Concepts/Datasets/ACLs.md" }
next = { title = "ZFS 的校验和及其用途", path = "@/openzfs/Basic-Concepts/Data-Storage/Checksums.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "数据存储概述\n数据存储概述 { 数据存储概述} ZFS 在块写入磁盘的过程中对它做了什么——校验、压缩、共享与加密。\n数据存储概述 {#数据存储概述}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 数据存储概述 {#数据存储概述}

ZFS 在块写入磁盘的过程中对它做了什么——校验、压缩、共享与加密。
