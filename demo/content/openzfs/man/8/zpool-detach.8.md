+++
title = "zpool-detach(8)"
template = "page.html"
weight = 146
date = 2026-10-20T00:51:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-detach.8.md"
nav_key = "openzfs/man/8/zpool-detach.8"
edit_path = "man/8/zpool-detach.8.md"
updated = "2026-10-20T00:51:15+08:00"
prev = { title = "zpool-destroy(8)", path = "@/openzfs/man/8/zpool-destroy.8.md" }
next = { title = "zpool-events(8)", path = "@/openzfs/man/8/zpool-events.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-detach(8)\nzpool detach(8) { zpool detach 8} 名称 { 名称} — 从 ZFS 镜像中分离设备 概述 { 概述} 说明 { 说明} 从镜像中分离指定设备。如果数据没有其他有效副本，该操作会被拒绝。如果该设备之后可能会重新加入池，请考虑改用 命令。 参考文献 { 参考文献} zpool attach(8)、zpool labelclear(8)、zpool offline(8)、zpool remove(8)、zpool replace(8)、zpool split(8) 2022 年 7 月 11 日\nzpool-detach(8) {#zpool-detach-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-detach(8) {#zpool-detach-8}

## 名称 {#名称}

`zpool-detach` — 从 ZFS 镜像中分离设备

## 概述 {#概述}

```sh,label=sh
zpool detach 池名 设备
```

## 说明 {#说明}

从镜像中分离指定设备。如果数据没有其他有效副本，该操作会被拒绝。如果该设备之后可能会重新加入池，请考虑改用 `zpool offline` 命令。

## 参考文献 {#参考文献}

zpool-attach(8)、zpool-labelclear(8)、zpool-offline(8)、zpool-remove(8)、zpool-replace(8)、zpool-split(8)

2022 年 7 月 11 日
