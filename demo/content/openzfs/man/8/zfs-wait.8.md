+++
title = "zfs-wait(8)"
template = "page.html"
weight = 131
date = 2026-10-20T06:05:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs-wait.8.md"
nav_key = "openzfs/man/8/zfs-wait.8"
edit_path = "man/8/zfs-wait.8.md"
updated = "2026-10-20T06:05:31+08:00"
prev = { title = "zfs-userspace(8)", path = "@/openzfs/man/8/zfs-userspace.8.md" }
next = { title = "zfs-zone(8)", path = "@/openzfs/man/8/zfs-zone.8.md" }
font_preload = [5, 6, 8, 9, 12, 13, 27, 28, 29, 30, 31, 257]
critical_text = "zfs-wait(8)\nzfs wait(8) { zfs wait 8} 名称 { 名称} — 等待 ZFS 文件系统中的活动停止 概述 { 概述} 说明 { 说明} 等待指定文件系统中给定类型的所有后台活动停止。活动停止可能是因为它已经完成，也可能是因为文件系统已被销毁或卸载。如果未指定任何活动，该命令会等待下列列出的每一种类型的后台活动都停止。如果给定类型当前没有正在进行的活动，该命令会立即返回。 以下是 的可能取值，以及各自等待的内容： { deleteq} 文件系统的内部删除队列清空 注意，内部删除队列要等到所有大文件都有时间被完全销毁、并且所有指向已取消链接文件的打开文件句柄都关闭之后，才会完成清空。 参考文献 { 参考文献} lsof(8) 2022 年 7 月 11 日\nzfs-wait(8) {#zfs-wait-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`deleteq` {#deleteq}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zfs-wait(8) {#zfs-wait-8}

## 名称 {#名称}

`zfs-wait` — 等待 ZFS 文件系统中的活动停止

## 概述 {#概述}

```sh,label=sh
zfs wait [-t 活动[,活动]…] 文件系统
```

## 说明 {#说明}

等待指定文件系统中给定类型的所有后台活动停止。活动停止可能是因为它已经完成，也可能是因为文件系统已被销毁或卸载。如果未指定任何活动，该命令会等待下列列出的每一种类型的后台活动都停止。如果给定类型当前没有正在进行的活动，该命令会立即返回。

以下是 `activity` 的可能取值，以及各自等待的内容：

### `deleteq` {#deleteq}

文件系统的内部删除队列清空

注意，内部删除队列要等到所有大文件都有时间被完全销毁、并且所有指向已取消链接文件的打开文件句柄都关闭之后，才会完成清空。

## 参考文献 {#参考文献}

lsof(8)

2022 年 7 月 11 日
