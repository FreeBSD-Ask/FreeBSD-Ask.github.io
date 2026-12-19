+++
title = "zfs-bookmark(8)"
template = "page.html"
weight = 107
date = 2026-10-21T18:11:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs-bookmark.8.md"
nav_key = "openzfs/man/8/zfs-bookmark.8"
edit_path = "man/8/zfs-bookmark.8.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "zfs-allow(8)", path = "@/openzfs/man/8/zfs-allow.8.md" }
next = { title = "zfs-clone(8)", path = "@/openzfs/man/8/zfs-clone.8.md" }
font_preload = [5, 6, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "zfs-bookmark(8)\nzfs bookmark(8) { zfs bookmark 8} 名称 { 名称} — 为 ZFS 快照创建书签 概述 { 概述} 说明 { 说明} 为给定的快照或书签创建一个新书签。书签标记了快照创建时的时间点，可以用作 的增量源。 { r} 为所有后代数据集的给定源快照递归创建书签。源必须是一个快照，并且只为拥有同名快照的后代创建书签；没有该快照的后代将被跳过。 从现有的遮蔽书签创建书签时，生成的书签 不是 遮蔽书签。 必须先启用相应特性才能使用此功能。有关 ZFS 特性标志和 特性的详细信息，参见 zpool features(7)。 示例 { 示例} 示例 1：创建书签 { 示例 1 创建书签} 以下示例为一个快照创建书签。此后可以在发送流中用该书签代替快照。 参考文献 { 参考文献} zfs destroy(8)、zfs send(8)、zfs snapshot(8) 2022 年 7 月 11 日\nzfs-bookmark(8) {#zfs-bookmark-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-r` {#r}\n示例 {#示例}\n示例 1：创建书签 {#示例-1-创建书签}\nzfs bookmark rpool@snapshot rpool#bookmark\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zfs-bookmark(8) {#zfs-bookmark-8}

## 名称 {#名称}

`zfs-bookmark` — 为 ZFS 快照创建书签

## 概述 {#概述}

```sh,label=sh
zfs bookmark [-r] 快照|书签 新书签
```

## 说明 {#说明}

为给定的快照或书签创建一个新书签。书签标记了快照创建时的时间点，可以用作 `zfs send` 的增量源。

### `-r` {#r}

为所有后代数据集的给定源快照递归创建书签。源必须是一个快照，并且只为拥有同名快照的后代创建书签；没有该快照的后代将被跳过。

从现有的遮蔽书签创建书签时，生成的书签 **不是** 遮蔽书签。

必须先启用相应特性才能使用此功能。有关 ZFS 特性标志和 `bookmarks` 特性的详细信息，参见 zpool-features(7)。

## 示例 {#示例}

### 示例 1：创建书签 {#示例-1-创建书签}

以下示例为一个快照创建书签。此后可以在发送流中用该书签代替快照。

```sh,label=sh
# zfs bookmark rpool@snapshot rpool#bookmark
```

## 参考文献 {#参考文献}

zfs-destroy(8)、zfs-send(8)、zfs-snapshot(8)

2022 年 7 月 11 日
