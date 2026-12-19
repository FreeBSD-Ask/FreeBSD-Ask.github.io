+++
title = "在 Ubuntu 中启用 ZFS 支持"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Ubuntu/index.md"
nav_key = "openzfs/Ubuntu/index"
edit_path = "Ubuntu/index.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "构建以 ZFS 为根文件系统的 Slackware", path = "@/openzfs/Slackware/zfs-on-Slackware.md" }
next = { title = "构建以 ZFS 为根文件系统的 Ubuntu 22.04", path = "@/openzfs/Ubuntu/22.04-zfs.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "在 Ubuntu 中启用 ZFS 支持\n在 Ubuntu 中启用 ZFS 支持 { 在 ubuntu 中启用 zfs 支持} 安装 { 安装} 注意 如果你想将 ZFS 用作根文件系统，请参阅下方“以 ZFS 为根文件系统”相关页面。 在 Ubuntu 上，ZFS 已包含在默认的 Linux 内核包中。要安装 ZFS 工具，请先确保在 中启用了 ： 然后安装 ：\n在 Ubuntu 中启用 ZFS 支持 {#在-ubuntu-中启用-zfs-支持}\n安装 {#安装}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 在 Ubuntu 中启用 ZFS 支持 {#在-ubuntu-中启用-zfs-支持}

## 安装 {#安装}

> **注意**
>
>如果你想将 ZFS 用作根文件系统，请参阅下方“以 ZFS 为根文件系统”相关页面。

在 Ubuntu 上，ZFS 已包含在默认的 Linux 内核包中。要安装 ZFS 工具，请先确保在 `/etc/apt/sources.list` 中启用了 `universe`：

```ini,label=ini
deb http://archive.ubuntu.com/ubuntu <Ubuntu 版本代号> main universe
```

然后安装 `zfsutils-linux`：

```sh,label=sh
apt update
apt install zfsutils-linux
```
