+++
title = "zpool-offline(8)"
template = "page.html"
weight = 156
date = 2026-10-20T20:53:40+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-offline.8.md"
nav_key = "openzfs/man/8/zpool-offline.8"
edit_path = "man/8/zpool-offline.8.md"
updated = "2026-10-20T20:53:40+08:00"
prev = { title = "zpool-list(8)", path = "@/openzfs/man/8/zpool-list.8.md" }
next = { title = "zpool-prefetch(8)", path = "@/openzfs/man/8/zpool-prefetch.8.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-offline(8)\nzpool offline(8) { zpool offline 8} 名称 { 名称} — 将 ZFS 存储池中的物理设备下线 是 的历史别名。 概述 { 概述} 说明 { 说明} { zpool offline power ft 池名 设备} 将指定的物理设备下线或强制置为故障。在设备下线或被强制置为故障期间，不会尝试对其进行读写。dRAID 热备盘不能下线，也不能强制置为故障。传统热备盘仅在其处于活动状态时才能下线或强制置为故障。 { power} 关闭存储机箱中该设备插槽的电源。该选项目前仅在 Linux 上有效。 { f} 强制置为故障。不将磁盘下线，而是将其置为故障状态。除非指定 选项，否则该故障状态在池重新导入后仍会保持。 { t} 临时生效。重启后，指定的物理设备会恢复到先前的状态。 { zpool online power e 池名 设备} 使指定的物理设备上线。此命令不适用于热备盘。 { power 1} 为存储机箱中该设备的插槽通电，并等待设备出现后再尝试使其上线。也可以设置 环境变量以始终启用此行为。该选项目前仅在 Linux 上有效。 { e} 扩展设备以使用全部可用空间。如果该设备属于某个镜像或 raidz，则必须先扩展所有设备，新空间才能供存储池使用。 参考文献 { 参考文献} zpool detach(8)、zpool remove(8)、zpool\nzpool-offline(8) {#zpool-offline-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`zpool offline [--power | [-ft]] 池名 设备…` {#zpool-offline-power-ft-池名-设备}\n`--power` {#power}\n`-f` {#f}\n`-t` {#t}\n`zpool online [--power] [-e] 池名 设备…` {#zpool-online-power-e-池名-设备}\n`--power` {#power-1}\n`-e` {#e}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-offline(8) {#zpool-offline-8}

## 名称 {#名称}

`zpool-offline` — 将 ZFS 存储池中的物理设备下线

`zpool-online(8)` 是 `zpool-offline(8)` 的历史别名。

## 概述 {#概述}

```sh,label=sh
zpool offline [--power | [-ft]] 池名 设备…
```

```sh,label=sh
zpool online [--power] [-e] 池名 设备…
```

## 说明 {#说明}

### `zpool offline [--power | [-ft]] 池名 设备…` {#zpool-offline-power-ft-池名-设备}

将指定的物理设备下线或强制置为故障。在设备下线或被强制置为故障期间，不会尝试对其进行读写。dRAID 热备盘不能下线，也不能强制置为故障。传统热备盘仅在其处于活动状态时才能下线或强制置为故障。

#### `--power` {#power}

关闭存储机箱中该设备插槽的电源。该选项目前仅在 Linux 上有效。

#### `-f` {#f}

强制置为故障。不将磁盘下线，而是将其置为故障状态。除非指定 `-t` 选项，否则该故障状态在池重新导入后仍会保持。

#### `-t` {#t}

临时生效。重启后，指定的物理设备会恢复到先前的状态。

### `zpool online [--power] [-e] 池名 设备…` {#zpool-online-power-e-池名-设备}

使指定的物理设备上线。此命令不适用于热备盘。

#### `--power` {#power-1}

为存储机箱中该设备的插槽通电，并等待设备出现后再尝试使其上线。也可以设置 `ZPOOL_AUTO_POWER_ON_SLOT` 环境变量以始终启用此行为。该选项目前仅在 Linux 上有效。

#### `-e` {#e}

扩展设备以使用全部可用空间。如果该设备属于某个镜像或 raidz，则必须先扩展所有设备，新空间才能供存储池使用。

## 参考文献 {#参考文献}

zpool-detach(8)、zpool-remove(8)、zpool-reopen(8)、zpool-resilver(8)

2023 年 12 月 21 日
