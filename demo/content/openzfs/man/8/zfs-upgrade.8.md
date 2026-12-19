+++
title = "zfs-upgrade(8)"
template = "page.html"
weight = 129
date = 2026-10-20T05:49:39+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs-upgrade.8.md"
nav_key = "openzfs/man/8/zfs-upgrade.8"
edit_path = "man/8/zfs-upgrade.8.md"
updated = "2026-10-20T05:49:39+08:00"
prev = { title = "zfs-snapshot(8)", path = "@/openzfs/man/8/zfs-snapshot.8.md" }
next = { title = "zfs-userspace(8)", path = "@/openzfs/man/8/zfs-userspace.8.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zfs-upgrade(8)\nzfs upgrade(8) { zfs upgrade 8} 名称 { 名称} — 管理 ZFS 文件系统的磁盘格式版本 概述 { 概述} 说明 { 说明} { zfs upgrade} 列出并非最新版本的文件系统。 { zfs upgrade v} 列出当前支持的文件系统版本。 { zfs upgrade r v version a filesystem} 将文件系统升级到新的磁盘格式版本。升级完成后，这些文件系统将无法在运行旧版本 ZFS 的系统上访问。由这些文件系统的新快照生成的 流，也无法在运行旧版本 ZFS 的系统上访问。 一般情况下，文件系统版本与池版本相互独立。有关 ZFS 存储池特性的信息，参见 zpool features(7)。 在某些情况下，文件系统版本与池版本相互关联，必须先升级池版本，才能升级文件系统版本。 { v version} 升级到 指定的版本。如果未指定，则升级到最新版本。此选项只能用于增大版本号，并且最多只能增大到此版本 ZFS 所支持的最新版本。 { a} 升级所有已导入的池中的所有文件系统。 { filesystem} 升级指定的文件系统。 { r} 升级指定的文件系统及其所有后代文件系统。 参考文献 { 参考文献} zpool upgrade(8) 2022 年 7 月 11 日\nzfs-upgrade(8) {#zfs-upgrade-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`zfs upgrade` {#zfs-upgrade}\n`zfs upgrade -v` {#zfs-upgrade-v}\n`zfs upgrade [-r] [-V version] -a | filesystem` {#zfs-upgrade-r-v-version-a-filesystem}\n`-V version` {#v-version}\n`-a` {#a}\n`filesystem` {#filesystem}\n`-r` {#r}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zfs-upgrade(8) {#zfs-upgrade-8}

## 名称 {#名称}

`zfs-upgrade` — 管理 ZFS 文件系统的磁盘格式版本

## 概述 {#概述}

```sh,label=sh
zfs upgrade
```

```sh,label=sh
zfs upgrade -v
```

```sh,label=sh
zfs upgrade [-r] [-V version] -a | 文件系统
```

## 说明 {#说明}

### `zfs upgrade` {#zfs-upgrade}

列出并非最新版本的文件系统。

### `zfs upgrade -v` {#zfs-upgrade-v}

列出当前支持的文件系统版本。

### `zfs upgrade [-r] [-V version] -a | filesystem` {#zfs-upgrade-r-v-version-a-filesystem}

将文件系统升级到新的磁盘格式版本。升级完成后，这些文件系统将无法在运行旧版本 ZFS 的系统上访问。由这些文件系统的新快照生成的 `zfs send` 流，也无法在运行旧版本 ZFS 的系统上访问。

一般情况下，文件系统版本与池版本相互独立。有关 ZFS 存储池特性的信息，参见 zpool-features(7)。

在某些情况下，文件系统版本与池版本相互关联，必须先升级池版本，才能升级文件系统版本。

#### `-V version` {#v-version}

升级到 `version` 指定的版本。如果未指定，则升级到最新版本。此选项只能用于增大版本号，并且最多只能增大到此版本 ZFS 所支持的最新版本。

#### `-a` {#a}

升级所有已导入的池中的所有文件系统。

#### `filesystem` {#filesystem}

升级指定的文件系统。

#### `-r` {#r}

升级指定的文件系统及其所有后代文件系统。

## 参考文献 {#参考文献}

zpool-upgrade(8)

2022 年 7 月 11 日
