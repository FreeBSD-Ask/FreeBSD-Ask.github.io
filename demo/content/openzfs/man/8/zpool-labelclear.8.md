+++
title = "zpool-labelclear(8)"
template = "page.html"
weight = 154
date = 2026-10-20T20:34:13+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-labelclear.8.md"
nav_key = "openzfs/man/8/zpool-labelclear.8"
edit_path = "man/8/zpool-labelclear.8.md"
updated = "2026-10-20T20:34:13+08:00"
prev = { title = "zpool-iostat(8)", path = "@/openzfs/man/8/zpool-iostat.8.md" }
next = { title = "zpool-list(8)", path = "@/openzfs/man/8/zpool-list.8.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-labelclear(8)\nzpool labelclear(8) { zpool labelclear 8} 名称 { 名称} — 从设备移除 ZFS 标签信息 概述 { 概述} 说明 { 说明} 从指定设备移除 ZFS 标签信息。如果该设备是缓存设备，还会一并移除 L2ARC 头部（持久化 L2ARC）。该设备不能属于活动池配置。 该操作会覆盖池元数据，导致设备上的所有数据在没有专用恢复工具的情况下无法访问。与 不同，此操作无法通过 ZFS 工具撤销。只有当你不在意设备上的数据时才可使用。 { f} 把已导出或外来的设备视为非活动设备。 参考文献 { 参考文献} zpool destroy(8)、zpool detach(8)、zpool remove(8)、zpool replace(8) 2022 年 7 月 11 日\nzpool-labelclear(8) {#zpool-labelclear-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-f` {#f}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-labelclear(8) {#zpool-labelclear-8}

## 名称 {#名称}

`zpool-labelclear` — 从设备移除 ZFS 标签信息

## 概述 {#概述}

```sh,label=sh
zpool labelclear [-f] 设备
```

## 说明 {#说明}

从指定设备移除 ZFS 标签信息。如果该设备是缓存设备，还会一并移除 L2ARC 头部（持久化 L2ARC）。该设备不能属于活动池配置。

该操作会覆盖池元数据，导致设备上的所有数据在没有专用恢复工具的情况下无法访问。与 `zpool destroy` 不同，此操作无法通过 ZFS 工具撤销。只有当你不在意设备上的数据时才可使用。

### `-f` {#f}

把已导出或外来的设备视为非活动设备。

## 参考文献 {#参考文献}

zpool-destroy(8)、zpool-detach(8)、zpool-remove(8)、zpool-replace(8)

2022 年 7 月 11 日
