+++
title = "概述"
template = "page.html"
weight = 35
date = 2026-10-20T15:24:51+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Project-and-Community.md"
nav_key = "openzfs/Project-and-Community"
edit_path = "Project-and-Community.md"
updated = "2026-10-20T15:24:51+08:00"
prev = { title = "构建以 ZFS 为根文件系统的 Ubuntu 18.04", path = "@/openzfs/Ubuntu/18.04-zfs.md" }
next = { title = "捐赠", path = "@/openzfs/Project-and-Community/Donate.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "概述\n概述 { 概述} OpenZFS 是一种存储软件，结合了传统文件系统、卷管理器等功能。OpenZFS 拥有防止数据损坏的保护机制、对超大存储容量的支持、高效的数据压缩、快照与写时复制克隆、持续的完整性检查与自动修复、通过 ZFS send 和 receive 实现的远程复制，以及 RAID Z。 OpenZFS 汇聚了来自 illumos、Linux、FreeBSD 和 OS X 平台的开发者，以及众多公司的参与者——既包括在线协作，也包括每年举行的 OpenZFS 开发者峰会。该项目的高层目标是提升对 ZFS 开源实现的质量、实用性和可获得性的认知，鼓励就改进 ZFS 开源变体的持续工作进行开放沟通，并确保所有 ZFS 发行版在可靠性、功能性和性能方面保持一致。 管理方面的内容见基础概念、性能调优与手册页。\n概述 {#概述}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 概述 {#概述}

OpenZFS 是一种存储软件，结合了传统文件系统、卷管理器等功能。OpenZFS 拥有防止数据损坏的保护机制、对超大存储容量的支持、高效的数据压缩、快照与写时复制克隆、持续的完整性检查与自动修复、通过 ZFS send 和 receive 实现的远程复制，以及 RAID-Z。

OpenZFS 汇聚了来自 illumos、Linux、FreeBSD 和 OS X 平台的开发者，以及众多公司的参与者——既包括在线协作，也包括每年举行的 OpenZFS 开发者峰会。该项目的高层目标是提升对 ZFS 开源实现的质量、实用性和可获得性的认知，鼓励就改进 ZFS 开源变体的持续工作进行开放沟通，并确保所有 ZFS 发行版在可靠性、功能性和性能方面保持一致。

管理方面的内容见[基础概念](@/openzfs/Basic-Concepts/_index.md)、性能调优与手册页。
