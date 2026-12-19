+++
title = "zpool-resilver(8)"
template = "page.html"
weight = 162
date = 2026-10-20T00:51:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-resilver.8.md"
nav_key = "openzfs/man/8/zpool-resilver.8"
edit_path = "man/8/zpool-resilver.8.md"
updated = "2026-10-20T00:51:15+08:00"
prev = { title = "zpool-replace(8)", path = "@/openzfs/man/8/zpool-replace.8.md" }
next = { title = "zpool-scrub(8)", path = "@/openzfs/man/8/zpool-scrub.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-resilver(8)\nzpool resilver(8) { zpool resilver 8} 名称 { 名称} — 对 ZFS 存储池中的设备执行 resilver 概述 { 概述} 说明 { 说明} 对指定池启动 resilver。如果已有 resilver 正在运行，将从开头重新开始。任何被安排为延迟 resilver 的驱动器都会被加入新的 resilver。这需要 池特性。 由于在线系统上存在并发写入，resilver 的进度有可能超过 100%。 参考文献 { 参考文献} zpool iostat(8)、zpool online(8)、zpool reopen(8)、zpool replace(8)、zpool scrub(8)、zpool status(8) 2022 年 7 月 11 日\nzpool-resilver(8) {#zpool-resilver-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-resilver(8) {#zpool-resilver-8}

## 名称 {#名称}

`zpool-resilver` — 对 ZFS 存储池中的设备执行 resilver

## 概述 {#概述}

```sh,label=sh
zpool resilver 池名…
```

## 说明 {#说明}

对指定池启动 resilver。如果已有 resilver 正在运行，将从开头重新开始。任何被安排为延迟 resilver 的驱动器都会被加入新的 resilver。这需要 `resilver_defer` 池特性。

由于在线系统上存在并发写入，resilver 的进度有可能超过 100%。

## 参考文献 {#参考文献}

zpool-iostat(8)、zpool-online(8)、zpool-reopen(8)、zpool-replace(8)、zpool-scrub(8)、zpool-status(8)

2022 年 7 月 11 日
