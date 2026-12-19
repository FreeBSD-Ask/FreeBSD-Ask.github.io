+++
title = "zvol_wait(1)"
template = "page.html"
weight = 88
date = 2026-10-18T21:34:32+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/1/zvol_wait.1.md"
nav_key = "openzfs/man/1/zvol_wait.1"
edit_path = "man/1/zvol_wait.1.md"
updated = "2026-10-18T21:34:32+08:00"
prev = { title = "ztest(1)", path = "@/openzfs/man/1/ztest.1.md" }
next = { title = "spl(4)", path = "@/openzfs/man/4/spl.4.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zvol_wait(1)\nzvol wait(1) { zvol wait 1} 名称 { 名称} — 等待 ZFS 卷的链接在 中出现 概述 { 概述} 说明 { 说明} 当导入某 ZFS 池时，其内部的卷会作为块设备出现。随着它们的注册，udev(7) 会异步地在 下使用卷名创建符号链接。 会等待上述全部的符号链接创建完成后再退出。 参考文献 { 参考文献} udev(7) 2021 年 5 月 27 日 Debian\nzvol_wait(1) {#zvol-wait-1}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zvol_wait(1) {#zvol-wait-1}

## 名称 {#名称}

`zvol_wait` — 等待 ZFS 卷的链接在 `/dev` 中出现

## 概述 {#概述}

```sh,label=sh
zvol_wait
```

## 说明 {#说明}

当导入某 ZFS 池时，其内部的卷会作为块设备出现。随着它们的注册，udev(7) 会异步地在 `/dev/zvol` 下使用卷名创建符号链接。`zvol_wait` 会等待上述全部的符号链接创建完成后再退出。

## 参考文献 {#参考文献}

udev(7)

2021 年 5 月 27 日  Debian
