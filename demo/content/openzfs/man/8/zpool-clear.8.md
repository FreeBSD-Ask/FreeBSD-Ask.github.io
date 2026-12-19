+++
title = "zpool-clear(8)"
template = "page.html"
weight = 141
date = 2026-10-20T00:51:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-clear.8.md"
nav_key = "openzfs/man/8/zpool-clear.8"
edit_path = "man/8/zpool-clear.8.md"
updated = "2026-10-20T00:51:15+08:00"
prev = { title = "zpool-checkpoint(8)", path = "@/openzfs/man/8/zpool-checkpoint.8.md" }
next = { title = "zpool-condense(8)", path = "@/openzfs/man/8/zpool-condense.8.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-clear(8)\nzpool clear(8) { zpool clear 8} 名称 { 名称} — 清除 ZFS 存储池中的设备错误 概述 { 概述} 说明 { 说明} 清除池中的设备错误。未指定参数时，清除池内的所有设备错误；指定一个或多个设备时，只清除与这些设备关联的错误。 如果池曾被挂起，只要设备可以访问，就会把它恢复上线。启用了 的池在被挂起后，若有证据表明该池曾被另一台主机导入，则无法恢复。清除操作开始前，会执行与导入时相同的检查。 { power} 为存储机箱中该设备的插槽通电，并等待设备出现后再尝试清除错误。这会对所有指定的设备执行。也可以设置 环境变量以始终启用此行为。注意：该选项目前仅在 Linux 上有效。 参考文献 { 参考文献} zdb(8)、zpool reopen(8)、zpool status(8) 2024 年 4 月 29 日\nzpool-clear(8) {#zpool-clear-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`--power` {#power}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-clear(8) {#zpool-clear-8}

## 名称 {#名称}

`zpool-clear` — 清除 ZFS 存储池中的设备错误

## 概述 {#概述}

```sh,label=sh
zpool clear [--power] 池名 [设备…]
```

## 说明 {#说明}

清除池中的设备错误。未指定参数时，清除池内的所有设备错误；指定一个或多个设备时，只清除与这些设备关联的错误。

如果池曾被挂起，只要设备可以访问，就会把它恢复上线。启用了 `multihost` 的池在被挂起后，若有证据表明该池曾被另一台主机导入，则无法恢复。清除操作开始前，会执行与导入时相同的检查。

### `--power` {#power}

为存储机箱中该设备的插槽通电，并等待设备出现后再尝试清除错误。这会对所有指定的设备执行。也可以设置 `ZPOOL_AUTO_POWER_ON_SLOT` 环境变量以始终启用此行为。注意：该选项目前仅在 Linux 上有效。

## 参考文献 {#参考文献}

zdb(8)、zpool-reopen(8)、zpool-status(8)

2024 年 4 月 29 日
