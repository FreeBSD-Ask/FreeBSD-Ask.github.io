+++
title = "在 Alpine Linux 中启用 ZFS 支持"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/AlpineLinux/index.md"
nav_key = "openzfs/AlpineLinux/index"
edit_path = "AlpineLinux/index.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "概述", path = "@/openzfs/GettingStarted.md" }
next = { title = "构建以 ZFS 为根文件系统的 Alpine Linux", path = "@/openzfs/AlpineLinux/RootonZFS.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "在 Alpine Linux 中启用 ZFS 支持\n在 Alpine Linux 中启用 ZFS 支持 { 在 alpine linux 中启用 zfs 支持} 安装 { 安装} 注意 这是在既有的 Alpine 系统上安装 ZFS。要将 ZFS 用作根（ ）文件系统，请参阅《构建以 ZFS 为根文件系统的 Alpine Linux》。 1. 安装 ZFS 包： 2. 加载内核模块： zpool 自动导入与挂载 { zpool 自动导入与挂载} 为避免系统启动后还需手动导入并挂载 ZFS 存储池，请务必启用相关服务。 1. 在启动时导入存储池： 2. 在启动时挂载存储池：\n在 Alpine Linux 中启用 ZFS 支持 {#在-alpine-linux-中启用-zfs-支持}\n安装 {#安装}\nzpool 自动导入与挂载 {#zpool-自动导入与挂载}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 在 Alpine Linux 中启用 ZFS 支持 {#在-alpine-linux-中启用-zfs-支持}

## 安装 {#安装}

> **注意**
>
>这是在既有的 Alpine 系统上安装 ZFS。要将 ZFS 用作根（`/`）文件系统，请参阅《[构建以 ZFS 为根文件系统的 Alpine Linux](@/openzfs/AlpineLinux/RootonZFS.md)》。

1. 安装 ZFS 包：

```sh,label=sh
   apk add zfs zfs-lts
```

2. 加载内核模块：

```sh,label=sh
   modprobe zfs
```

## zpool 自动导入与挂载 {#zpool-自动导入与挂载}

为避免系统启动后还需手动导入并挂载 ZFS 存储池，请务必启用相关服务。

1. 在启动时导入存储池：

```sh,label=sh
   rc-update add zfs-import default
```

2. 在启动时挂载存储池：

```sh,label=sh
   rc-update add zfs-mount default
```
