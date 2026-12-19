+++
title = "zfs_ids_to_path(8)"
template = "page.html"
weight = 133
date = 2026-10-19T12:58:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs_ids_to_path.8.md"
nav_key = "openzfs/man/8/zfs_ids_to_path.8"
edit_path = "man/8/zfs_ids_to_path.8.md"
updated = "2026-10-19T12:58:37+08:00"
prev = { title = "zfs-zone(8)", path = "@/openzfs/man/8/zfs-zone.8.md" }
next = { title = "zfs_prepare_disk(8)", path = "@/openzfs/man/8/zfs_prepare_disk.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zfs_ids_to_path(8)\nzfs ids to path(8) { zfs ids to path 8} 名称 { 名称} — 将 objset 与对象 ID 转换为名称与路径 概述 { 概述} 说明 { 说明} 工具把给定的 objset 与对象 ID 转换为它们所指文件的路径。 { v} 详细模式。分别打印数据集名称与数据集内的文件路径。即使数据集未挂载也能正确工作。 参考文献 { 参考文献} zdb(8)、zfs(8) 2022 年 7 月 11 日\nzfs_ids_to_path(8) {#zfs-ids-to-path-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-v` {#v}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zfs_ids_to_path(8) {#zfs-ids-to-path-8}

## 名称 {#名称}

`zfs_ids_to_path` — 将 objset 与对象 ID 转换为名称与路径

## 概述 {#概述}

```sh,label=sh
zfs_ids_to_path [-v] 池名 objset-id object-id
```

## 说明 {#说明}

`zfs_ids_to_path` 工具把给定的 objset 与对象 ID 转换为它们所指文件的路径。

### `-v` {#v}

详细模式。分别打印数据集名称与数据集内的文件路径。即使数据集未挂载也能正确工作。

## 参考文献 {#参考文献}

zdb(8)、zfs(8)

2022 年 7 月 11 日
