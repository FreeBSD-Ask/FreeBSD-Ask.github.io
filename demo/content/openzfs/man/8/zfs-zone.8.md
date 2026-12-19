+++
title = "zfs-zone(8)"
template = "page.html"
weight = 132
date = 2026-10-20T03:24:01+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs-zone.8.md"
nav_key = "openzfs/man/8/zfs-zone.8"
edit_path = "man/8/zfs-zone.8.md"
updated = "2026-10-20T03:24:01+08:00"
prev = { title = "zfs-wait(8)", path = "@/openzfs/man/8/zfs-wait.8.md" }
next = { title = "zfs_ids_to_path(8)", path = "@/openzfs/man/8/zfs_ids_to_path.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zfs-zone(8)\nzfs zone(8) { zfs zone 8} 名称 { 名称} 、 — 将 ZFS 文件系统附加或分离到用户命名空间 是 的历史别名。 概述 { 概述} 说明 { 说明} { zfs zone nsfile filesystem} 将指定的 附加到由 标识的用户命名空间。从此以后，如果已设置 属性，该文件系统树就可以从用户命名空间内进行管理。 不能把某个 zoned 数据集的子数据集附加到另一个用户命名空间。也不能附加用户命名空间的根文件系统，或任何需要在用户命名空间内运行 zfs 服务之前就已挂载的数据集，因为它会以未挂载状态被附加，直到命名空间内的服务把它挂载。 要允许从用户命名空间内管理数据集，必须设置 属性，并且用户命名空间需要能够访问 设备。 属性无法从用户命名空间内更改。 数据集附加到用户命名空间且设置了 属性后，无法在用户命名空间外部挂载 zoned 文件系统，因为用户命名空间管理员可能已经把挂载点设置为不可接受的值。 { zfs unzone nsfile filesystem} 将指定的 从由 标识的用户命名空间分离。 示例 { 示例} 示例 1：将数据集委托给用户命名空间 { 示例 1 将数据集委托给用户命名空间} 以下示例把数据集 委托给由用户命名空间文件 标识的用户命名空间。 参考文献 { 参考文献} zfsprops(7)、zfs allow(8) \nzfs-zone(8) {#zfs-zone-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`zfs zone nsfile filesystem` {#zfs-zone-nsfile-filesystem}\n`zfs unzone nsfile filesystem` {#zfs-unzone-nsfile-filesystem}\n示例 {#示例}\n示例 1：将数据集委托给用户命名空间 {#示例-1-将数据集委托给用户命名空间}\nzfs zone /proc/1234/ns/user tank/users\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zfs-zone(8) {#zfs-zone-8}

## 名称 {#名称}

`zfs-zone`、`zfs-unzone` — 将 ZFS 文件系统附加或分离到用户命名空间

`zfs-unzone(8)` 是 `zfs-zone(8)` 的历史别名。

## 概述 {#概述}

```sh,label=sh
zfs zone nsfile filesystem
zfs unzone nsfile filesystem
```

## 说明 {#说明}

### `zfs zone nsfile filesystem` {#zfs-zone-nsfile-filesystem}

将指定的 `filesystem` 附加到由 `nsfile` 标识的用户命名空间。从此以后，如果已设置 `zoned` 属性，该文件系统树就可以从用户命名空间内进行管理。

不能把某个 zoned 数据集的子数据集附加到另一个用户命名空间。也不能附加用户命名空间的根文件系统，或任何需要在用户命名空间内运行 zfs 服务之前就已挂载的数据集，因为它会以未挂载状态被附加，直到命名空间内的服务把它挂载。

要允许从用户命名空间内管理数据集，必须设置 `zoned` 属性，并且用户命名空间需要能够访问 `/dev/zfs` 设备。`quota` 属性无法从用户命名空间内更改。

数据集附加到用户命名空间且设置了 `zoned` 属性后，无法在用户命名空间外部挂载 zoned 文件系统，因为用户命名空间管理员可能已经把挂载点设置为不可接受的值。

### `zfs unzone nsfile filesystem` {#zfs-unzone-nsfile-filesystem}

将指定的 `filesystem` 从由 `nsfile` 标识的用户命名空间分离。

## 示例 {#示例}

### 示例 1：将数据集委托给用户命名空间 {#示例-1-将数据集委托给用户命名空间}

以下示例把数据集 `tank/users` 委托给由用户命名空间文件 `/proc/1234/ns/user` 标识的用户命名空间。

```sh,label=sh
# zfs zone /proc/1234/ns/user tank/users
```

## 参考文献 {#参考文献}

zfsprops(7)、zfs-allow(8)

对于命名空间为临时存在的无根容器使用场景，可以考虑改用 `zoned_uid` 属性：它将委托权限授予属于某个 UID 的所有命名空间，而不需要附加到特定的命名空间文件。`zoned_uid` 属性采用三层累加式授权模型（UID 匹配、dsl_deleg 授权、能力层级），参见 zfsprops(7)。

2022 年 7 月 11 日
