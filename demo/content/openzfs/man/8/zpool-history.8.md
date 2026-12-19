+++
title = "zpool-history(8)"
template = "page.html"
weight = 150
date = 2026-10-19T12:00:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-history.8.md"
nav_key = "openzfs/man/8/zpool-history.8"
edit_path = "man/8/zpool-history.8.md"
updated = "2026-10-19T12:00:27+08:00"
prev = { title = "zpool-get(8)", path = "@/openzfs/man/8/zpool-get.8.md" }
next = { title = "zpool-import(8)", path = "@/openzfs/man/8/zpool-import.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-history(8)\nzpool history(8) { zpool history 8} 名称 { 名称} — 查看 ZFS 存储池的命令历史 概述 { 概述} 说明 { 说明} 显示指定池（或未指定池时的所有池）的命令历史。 { i} 除用户发起的事件外，还显示内部记录的 ZFS 事件。 { l} 以长格式显示日志记录：除标准格式外，还包括执行操作的用户名、主机名以及所在的 zone。 参考文献 { 参考文献} zpool checkpoint(8)、zpool events(8)、zpool status(8)、zpool wait(8) 2022 年 7 月 11 日\nzpool-history(8) {#zpool-history-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-i` {#i}\n`-l` {#l}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-history(8) {#zpool-history-8}

## 名称 {#名称}

`zpool-history` — 查看 ZFS 存储池的命令历史

## 概述 {#概述}

```sh,label=sh
zpool history [-il] [池名…]
```

## 说明 {#说明}

显示指定池（或未指定池时的所有池）的命令历史。

### `-i` {#i}

除用户发起的事件外，还显示内部记录的 ZFS 事件。

### `-l` {#l}

以长格式显示日志记录：除标准格式外，还包括执行操作的用户名、主机名以及所在的 zone。

## 参考文献 {#参考文献}

zpool-checkpoint(8)、zpool-events(8)、zpool-status(8)、zpool-wait(8)

2022 年 7 月 11 日
