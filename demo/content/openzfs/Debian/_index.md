+++
title = "在 Debian 中启用 ZFS 支持"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Debian/index.md"
nav_key = "openzfs/Debian/index"
edit_path = "Debian/index.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "构建以 ZFS 为根文件系统的 Arch Linux", path = "@/openzfs/ArchLinux/ArchLinuxRoot.md" }
next = { title = "构建以 ZFS 为根文件系统的 Debian 13 (Trixie)", path = "@/openzfs/Debian/Debian-Trixie-13.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "在 Debian 中启用 ZFS 支持\n在 Debian 中启用 ZFS 支持 { 在 debian 中启用 zfs 支持} 安装 { 安装} 如果你想将 ZFS 用作根文件系统，请改为参阅以 ZFS 为根文件系统的相关页面。 ZFS 软件包包含在 contrib 仓库 中。backports 仓库 通常提供更新版本的 ZFS。你可以按如下方式使用。 添加 backports 仓库： 安装软件包： 注意 如果你处于配置不良的环境中（例如某些虚拟机或容器控制台），当 apt 在首次安装时尝试弹出提示信息，它可能未能察觉实际上并没有真正可用的控制台，于是表现为无限期停滞。为避免这种情况发生，你可以在 命令前加上 ，形如：\n在 Debian 中启用 ZFS 支持 {#在-debian-中启用-zfs-支持}\n安装 {#安装}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 在 Debian 中启用 ZFS 支持 {#在-debian-中启用-zfs-支持}

## 安装 {#安装}

如果你想将 ZFS 用作根文件系统，请改为参阅[以 ZFS 为根文件系统](https://openzfs.github.io/openzfs-docs/Getting%20Started/Debian/index.html#root-on-zfs)的相关页面。

ZFS 软件包包含在 [contrib 仓库](https://packages.debian.org/source/zfs-linux) 中。[backports 仓库](https://backports.debian.org/Instructions/) 通常提供更新版本的 ZFS。你可以按如下方式使用。

添加 backports 仓库：

```sh,label=sh
vi /etc/apt/sources.list.d/trixie-backports.list
```

```ini,label=ini
deb http://deb.debian.org/debian trixie-backports main contrib non-free-firmware
deb-src http://deb.debian.org/debian trixie-backports main contrib non-free-firmware
```

```sh,label=sh
vi /etc/apt/preferences.d/90_zfs
```

```ini,label=ini
Package: src:zfs-linux
Pin: release n=trixie-backports
Pin-Priority: 990
```

安装软件包：

```sh,label=sh
apt update
apt install dpkg-dev linux-headers-generic linux-image-generic
apt install zfs-dkms zfsutils-linux
```

> **注意**
>
>如果你处于配置不良的环境中（例如某些虚拟机或容器控制台），当 apt 在首次安装时尝试弹出提示信息，它可能未能察觉实际上并没有真正可用的控制台，于是表现为无限期停滞。为避免这种情况发生，你可以在 `apt install` 命令前加上 `DEBIAN_FRONTEND=noninteractive`，形如：
>
>```sh
>DEBIAN_FRONTEND=noninteractive apt install zfs-dkms zfsutils-linux
>```
