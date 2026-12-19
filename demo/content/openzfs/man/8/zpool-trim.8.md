+++
title = "zpool-trim(8)"
template = "page.html"
weight = 167
date = 2026-10-20T17:14:16+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-trim.8.md"
nav_key = "openzfs/man/8/zpool-trim.8"
edit_path = "man/8/zpool-trim.8.md"
updated = "2026-10-20T17:14:16+08:00"
prev = { title = "zpool-sync(8)", path = "@/openzfs/man/8/zpool-sync.8.md" }
next = { title = "zpool-upgrade(8)", path = "@/openzfs/man/8/zpool-upgrade.8.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-trim(8)\nzpool trim(8) { zpool trim 8} 名称 { 名称} — 对 ZFS 存储池中的空闲空间发起 TRIM 概述 { 概述} 说明 { 说明} 立即对池中的所有空闲空间执行一次按需 TRIM 操作。此操作会通知底层存储设备池中所有已不再分配的数据块，使精简置备设备能够回收这些空间。 无论 池属性如何设置，都可以手动发起按需 TRIM 操作。有关可执行 TRIM 的 vdev 设备类型，请参见 zpoolprops(7) 中 属性的说明。 、 { a、 all} 对所有存储池执行 TRIM 操作。 、 { d、 secure} 发起安全 TRIM。执行安全 TRIM 时，设备保证已擦除被 TRIM 块上存储的数据。这要求设备提供相应支持，并非所有 SSD 都支持。 、 { r、 rate 速率} 控制 TRIM 操作的执行速率。未指定此选项时，TRIM 会以尽可能快的速度执行。速率以字节每秒为单位表示，按 vdev 分别应用，且可以为每个叶子 vdev 设置不同的值。 、 { c、 cancel} 取消对指定设备的 TRIM；如果未指定设备，则取消对所有符合条件设备的 TRIM。如果一个或多个目标设备无效或当前未在执行 TRIM，该命令将失败，且不会对任何设备执行取消操作。 、 { s、 suspend} 暂停对指定设备的 TRIM；如果未指定设备，则暂停对所有符\nzpool-trim(8) {#zpool-trim-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-a`、`-all` {#a、-all}\n`-d`、`-secure` {#d、-secure}\n`-r`、`-rate 速率` {#r、-rate-速率}\n`-c`、`-cancel` {#c、-cancel}\n`-s`、`-suspend` {#s、-suspend}\n`-w`、`-wait` {#w、-wait}\n定期 TRIM {#定期-trim}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-trim(8) {#zpool-trim-8}

## 名称 {#名称}

`zpool-trim` — 对 ZFS 存储池中的空闲空间发起 TRIM

## 概述 {#概述}

```sh,label=sh
zpool trim [-dw] [-r 速率] [-c | -s] [-a | 池名] [设备…]
```

## 说明 {#说明}

立即对池中的所有空闲空间执行一次按需 TRIM 操作。此操作会通知底层存储设备池中所有已不再分配的数据块，使精简置备设备能够回收这些空间。

无论 `autotrim` 池属性如何设置，都可以手动发起按需 TRIM 操作。有关可执行 TRIM 的 vdev 设备类型，请参见 zpoolprops(7) 中 `autotrim` 属性的说明。

### `-a`、`-all` {#a、-all}

对所有存储池执行 TRIM 操作。

### `-d`、`-secure` {#d、-secure}

发起安全 TRIM。执行安全 TRIM 时，设备保证已擦除被 TRIM 块上存储的数据。这要求设备提供相应支持，并非所有 SSD 都支持。

### `-r`、`-rate 速率` {#r、-rate-速率}

控制 TRIM 操作的执行速率。未指定此选项时，TRIM 会以尽可能快的速度执行。速率以字节每秒为单位表示，按 vdev 分别应用，且可以为每个叶子 vdev 设置不同的值。

### `-c`、`-cancel` {#c、-cancel}

取消对指定设备的 TRIM；如果未指定设备，则取消对所有符合条件设备的 TRIM。如果一个或多个目标设备无效或当前未在执行 TRIM，该命令将失败，且不会对任何设备执行取消操作。

### `-s`、`-suspend` {#s、-suspend}

暂停对指定设备的 TRIM；如果未指定设备，则暂停对所有符合条件设备的 TRIM。如果一个或多个目标设备无效或当前未在执行 TRIM，该命令将失败，且不会对任何设备执行暂停操作。随后可以在相关目标设备上运行不带任何标志的 `zpool trim` 以恢复 TRIM。

### `-w`、`-wait` {#w、-wait}

等待设备完成 TRIM 后再返回。

## 定期 TRIM {#定期-trim}

在使用 systemd 的机器上，可以按池启用 TRIM 定时器。系统提供了 `weekly` 与 `monthly` 两个定时器单元。

```sh,label=sh
systemctl enable zfs-trim-weekly@rpool.timer --now
```

```sh,label=sh
systemctl enable zfs-trim-monthly@otherpool.timer --now
```

## 参考文献 {#参考文献}

systemd.timer(5)、zpoolprops(7)、zpool-initialize(8)、zpool-wait(8)

2025 年 7 月 30 日
