+++
title = "zpool-export(8)"
template = "page.html"
weight = 148
date = 2026-10-20T20:34:13+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-export.8.md"
nav_key = "openzfs/man/8/zpool-export.8"
edit_path = "man/8/zpool-export.8.md"
updated = "2026-10-20T20:34:13+08:00"
prev = { title = "zpool-events(8)", path = "@/openzfs/man/8/zpool-events.8.md" }
next = { title = "zpool-get(8)", path = "@/openzfs/man/8/zpool-get.8.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-export(8)\nzpool export(8) { zpool export 8} 名称 { 名称} — 导出 ZFS 存储池 概述 { 概述} 说明 { 说明} 将给定池从系统中导出。所有设备都会被标记为已导出，但仍被其他子系统视为正在使用。只要存在足够数量的设备，这些设备就可以在系统之间移动（包括字节序不同的系统）并导入。 导出池之前，池内的所有数据集都会被卸载。如果池有一个正在使用中的共享热备盘，则该池无法导出。 要让池具备可移植性，必须给 命令提供整块磁盘而非仅仅分区，这样 ZFS 才能用可移植的 EFI 标签为磁盘打标签；否则，字节序不同的平台上的磁盘驱动器将无法识别这些磁盘。 { a} 导出系统上所有已导入的池。 { f} 强制卸载所有数据集，并允许导出带活动共享热备盘的池。 此命令即使池的共享热备盘正在使用中也会强制导出。这可能导致数据损坏。 示例 { 示例} 示例 1：导出 ZFS 存储池 { 示例 1 导出 zfs 存储池} 以下命令导出池 中的设备，以便移动位置或稍后导入： 参考文献 { 参考文献} zpool import(8) 2022 年 7 月 11 日\nzpool-export(8) {#zpool-export-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-a` {#a}\n`-f` {#f}\n示例 {#示例}\n示例 1：导出 ZFS 存储池 {#示例-1-导出-zfs-存储池}\nzpool export tank\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-export(8) {#zpool-export-8}

## 名称 {#名称}

`zpool-export` — 导出 ZFS 存储池

## 概述 {#概述}

```sh,label=sh
zpool export [-f] [-a | 池名…]
```

## 说明 {#说明}

将给定池从系统中导出。所有设备都会被标记为已导出，但仍被其他子系统视为正在使用。只要存在足够数量的设备，这些设备就可以在系统之间移动（包括字节序不同的系统）并导入。

导出池之前，池内的所有数据集都会被卸载。如果池有一个正在使用中的共享热备盘，则该池无法导出。

要让池具备可移植性，必须给 `zpool` 命令提供整块磁盘而非仅仅分区，这样 ZFS 才能用可移植的 EFI 标签为磁盘打标签；否则，字节序不同的平台上的磁盘驱动器将无法识别这些磁盘。

### `-a` {#a}

导出系统上所有已导入的池。

### `-f` {#f}

强制卸载所有数据集，并允许导出带活动共享热备盘的池。

此命令即使池的共享热备盘正在使用中也会强制导出。这可能导致数据损坏。

## 示例 {#示例}

### 示例 1：导出 ZFS 存储池 {#示例-1-导出-zfs-存储池}

以下命令导出池 `tank` 中的设备，以便移动位置或稍后导入：

```sh,label=sh
# zpool export tank
```

## 参考文献 {#参考文献}

zpool-import(8)

2022 年 7 月 11 日
