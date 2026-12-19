+++
title = "zpool-destroy(8)"
template = "page.html"
weight = 145
date = 2026-10-20T21:53:59+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-destroy.8.md"
nav_key = "openzfs/man/8/zpool-destroy.8"
edit_path = "man/8/zpool-destroy.8.md"
updated = "2026-10-20T21:53:59+08:00"
prev = { title = "zpool-ddtprune(8)", path = "@/openzfs/man/8/zpool-ddtprune.8.md" }
next = { title = "zpool-detach(8)", path = "@/openzfs/man/8/zpool-detach.8.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-destroy(8)\nzpool destroy(8) { zpool destroy 8} 名称 { 名称} — 销毁 ZFS 存储池 概述 { 概述} 说明 { 说明} 销毁给定的池，将其设备释放供其他用途使用。该命令会在销毁池之前尝试卸载所有活动数据集。 { f} 强制卸载所有活动数据集。 示例 { 示例} 示例 1：销毁 ZFS 存储池 { 示例 1 销毁 zfs 存储池} 以下命令销毁池 及其中包含的所有数据集： 2022 年 7 月 11 日\nzpool-destroy(8) {#zpool-destroy-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-f` {#f}\n示例 {#示例}\n示例 1：销毁 ZFS 存储池 {#示例-1-销毁-zfs-存储池}\nzpool destroy -f tank\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-destroy(8) {#zpool-destroy-8}

## 名称 {#名称}

`zpool-destroy` — 销毁 ZFS 存储池

## 概述 {#概述}

```sh,label=sh
zpool destroy [-f] 池名
```

## 说明 {#说明}

销毁给定的池，将其设备释放供其他用途使用。该命令会在销毁池之前尝试卸载所有活动数据集。

### `-f` {#f}

强制卸载所有活动数据集。

## 示例 {#示例}

### 示例 1：销毁 ZFS 存储池 {#示例-1-销毁-zfs-存储池}

以下命令销毁池 `tank` 及其中包含的所有数据集：

```sh,label=sh
# zpool destroy -f tank
```

2022 年 7 月 11 日
