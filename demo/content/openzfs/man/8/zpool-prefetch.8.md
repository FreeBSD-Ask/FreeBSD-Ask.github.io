+++
title = "zpool-prefetch(8)"
template = "page.html"
weight = 157
date = 2026-10-19T12:58:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-prefetch.8.md"
nav_key = "openzfs/man/8/zpool-prefetch.8"
edit_path = "man/8/zpool-prefetch.8.md"
updated = "2026-10-19T12:58:37+08:00"
prev = { title = "zpool-offline(8)", path = "@/openzfs/man/8/zpool-offline.8.md" }
next = { title = "zpool-reguid(8)", path = "@/openzfs/man/8/zpool-reguid.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-prefetch(8)\nzpool prefetch(8) { zpool prefetch 8} 名称 { 名称} — 将池元数据预取到 ARC 概述 { 概述} 说明 { 说明} 为给定池大量预取特定类型的元数据到 ARC，以降低后续某些操作的延迟。未指定类型时，预取所有类型。 支持以下类型： { brt} 预取 BRT（块引用表）。这可以提升块克隆操作以及释放较早克隆块的性能。 { ddt} 预取 DDT（去重表）。这可以在启用去重时提升写入以及释放较早去重块的性能。 2024 年 2 月 14 日\nzpool-prefetch(8) {#zpool-prefetch-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`brt` {#brt}\n`ddt` {#ddt}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-prefetch(8) {#zpool-prefetch-8}

## 名称 {#名称}

`zpool-prefetch` — 将池元数据预取到 ARC

## 概述 {#概述}

```sh,label=sh
zpool prefetch [-t 类型] 池名
```

## 说明 {#说明}

为给定池大量预取特定类型的元数据到 ARC，以降低后续某些操作的延迟。未指定类型时，预取所有类型。

支持以下类型：

### `brt` {#brt}

预取 BRT（块引用表）。这可以提升块克隆操作以及释放较早克隆块的性能。

### `ddt` {#ddt}

预取 DDT（去重表）。这可以在启用去重时提升写入以及释放较早去重块的性能。

2024 年 2 月 14 日
