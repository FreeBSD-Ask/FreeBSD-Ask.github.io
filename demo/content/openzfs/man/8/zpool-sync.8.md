+++
title = "zpool-sync(8)"
template = "page.html"
weight = 166
date = 2026-10-19T12:00:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-sync.8.md"
nav_key = "openzfs/man/8/zpool-sync.8"
edit_path = "man/8/zpool-sync.8.md"
updated = "2026-10-19T12:00:27+08:00"
prev = { title = "zpool-status(8)", path = "@/openzfs/man/8/zpool-status.8.md" }
next = { title = "zpool-trim(8)", path = "@/openzfs/man/8/zpool-trim.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-sync(8)\nzpool sync(8) { zpool sync 8} 名称 { 名称} — 将数据刷写到 ZFS 存储池的主存储 概述 { 概述} 说明 { 说明} 该命令强制把所有内核中的脏数据写入池的主存储，而不是写入 ZIL。它还会更新管理信息，包括配额报告。不带参数时， 会同步系统上的所有池；否则只同步指定的池。 参考文献 { 参考文献} zpoolconcepts(7)、zpool export(8)、zpool iostat(8) 2022 年 7 月 11 日\nzpool-sync(8) {#zpool-sync-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-sync(8) {#zpool-sync-8}

## 名称 {#名称}

`zpool-sync` — 将数据刷写到 ZFS 存储池的主存储

## 概述 {#概述}

```sh,label=sh
zpool sync [池名…]
```

## 说明 {#说明}

该命令强制把所有内核中的脏数据写入池的主存储，而不是写入 ZIL。它还会更新管理信息，包括配额报告。不带参数时，`zpool sync` 会同步系统上的所有池；否则只同步指定的池。

## 参考文献 {#参考文献}

zpoolconcepts(7)、zpool-export(8)、zpool-iostat(8)

2022 年 7 月 11 日
