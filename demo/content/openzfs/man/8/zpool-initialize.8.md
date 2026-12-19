+++
title = "zpool-initialize(8)"
template = "page.html"
weight = 152
date = 2026-10-20T17:14:16+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-initialize.8.md"
nav_key = "openzfs/man/8/zpool-initialize.8"
edit_path = "man/8/zpool-initialize.8.md"
updated = "2026-10-20T17:14:16+08:00"
prev = { title = "zpool-import(8)", path = "@/openzfs/man/8/zpool-import.8.md" }
next = { title = "zpool-iostat(8)", path = "@/openzfs/man/8/zpool-iostat.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-initialize(8)\nzpool initialize(8) { zpool initialize 8} 名称 { 名称} — 向 ZFS 存储池的未分配区域写入数据 概述 { 概述} 说明 { 说明} 通过向指定设备上的所有未分配区域写入数据来开始初始化；如果未单独指定设备，则对池中所有符合条件的设备执行。只有叶子数据设备或日志设备才能被初始化。默认会写入非零模式；若要改为写入零，参见 。 、 { a、 all} 在所有池上开始、取消或暂停初始化。 、 { c、 cancel} 取消对指定设备（未指定设备时为所有符合条件的设备）的初始化。如果一个或多个目标设备无效或当前未在初始化，该命令将失败，且不会对任何设备执行取消操作。 、 { s、 suspend} 暂停对指定设备（未指定设备时为所有符合条件的设备）的初始化。如果一个或多个目标设备无效或当前未在初始化，该命令将失败，且不会对任何设备执行暂停操作。随后可以在相关目标设备上运行不带任何标志的 以恢复初始化。 、 { u、 uninit} 清除指定设备（未指定设备时为所有符合条件的设备）上的初始化状态。如果设备正在执行初始化，该命令将失败。清除之后，可以使用不带任何标志的 对相关目标设备上的所有未分配区域重新执行初始化。 、 { w、 wait} 等待设备完成初始化后再返回。 、 { z、 zero} 向未分配区域写入零，而不是默认的非零模式。这有助\nzpool-initialize(8) {#zpool-initialize-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-a`、`-all` {#a、-all}\n`-c`、`-cancel` {#c、-cancel}\n`-s`、`-suspend` {#s、-suspend}\n`-u`、`-uninit` {#u、-uninit}\n`-w`、`-wait` {#w、-wait}\n`-z`、`-zero` {#z、-zero}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-initialize(8) {#zpool-initialize-8}

## 名称 {#名称}

`zpool-initialize` — 向 ZFS 存储池的未分配区域写入数据

## 概述 {#概述}

```sh,label=sh
zpool initialize [-c | -s | -u] [-w] [-z] -a | 池名 [设备…]
```

## 说明 {#说明}

通过向指定设备上的所有未分配区域写入数据来开始初始化；如果未单独指定设备，则对池中所有符合条件的设备执行。只有叶子数据设备或日志设备才能被初始化。默认会写入非零模式；若要改为写入零，参见 `-z`。

### `-a`、`-all` {#a、-all}

在所有池上开始、取消或暂停初始化。

### `-c`、`-cancel` {#c、-cancel}

取消对指定设备（未指定设备时为所有符合条件的设备）的初始化。如果一个或多个目标设备无效或当前未在初始化，该命令将失败，且不会对任何设备执行取消操作。

### `-s`、`-suspend` {#s、-suspend}

暂停对指定设备（未指定设备时为所有符合条件的设备）的初始化。如果一个或多个目标设备无效或当前未在初始化，该命令将失败，且不会对任何设备执行暂停操作。随后可以在相关目标设备上运行不带任何标志的 `zpool initialize` 以恢复初始化。

### `-u`、`-uninit` {#u、-uninit}

清除指定设备（未指定设备时为所有符合条件的设备）上的初始化状态。如果设备正在执行初始化，该命令将失败。清除之后，可以使用不带任何标志的 `zpool initialize` 对相关目标设备上的所有未分配区域重新执行初始化。

### `-w`、`-wait` {#w、-wait}

等待设备完成初始化后再返回。

### `-z`、`-zero` {#z、-zero}

向未分配区域写入零，而不是默认的非零模式。这有助于在不支持 TRIM 的精简置备后端存储上回收空间。如果后端存储支持 TRIM，通常 zpool-trim(8) 是将空间归还给它更高效的方式。所选的值按设备记录，因此一次先被暂停、后来又恢复的初始化会继续写入零。

## 参考文献 {#参考文献}

zpool-add(8)、zpool-attach(8)、zpool-create(8)、zpool-online(8)、zpool-replace(8)、zpool-trim(8)

2026 年 7 月 12 日
