+++
title = "zfs-hold(8)"
template = "page.html"
weight = 112
date = 2026-10-20T05:49:39+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs-hold.8.md"
nav_key = "openzfs/man/8/zfs-hold.8"
edit_path = "man/8/zfs-hold.8.md"
updated = "2026-10-20T05:49:39+08:00"
prev = { title = "zfs-diff(8)", path = "@/openzfs/man/8/zfs-diff.8.md" }
next = { title = "zfs-jail(8)", path = "@/openzfs/man/8/zfs-jail.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zfs-hold(8)\nzfs hold(8) { zfs hold 8} 名称 { 名称} — 保留 ZFS 快照，防止其被移除 是 的历史别名。 概述 { 概述} 说明 { 说明} { zfs hold r tag snapshot} 为指定的快照添加一个用户保留，其名称由 参数指定。每个快照都有各自的标签命名空间，标签在该命名空间内必须唯一。 如果快照上存在保留，使用 命令尝试销毁该快照时会返回 。 { r} 指定带有给定标签的保留会递归应用到所有后代文件系统的快照。 { zfs holds rhp snapshot} 列出指定快照的所有现有用户保留。 { r 1} 除列出指定快照上的保留外，还列出其后代快照上设置的保留。 { h} 不打印表头，输出以制表符分隔。 { p} 以 Unix 纪元时间戳的形式打印保留时间戳。 { zfs release r tag snapshot} 从指定的快照中移除一个用户保留，其名称由 参数指定。每个快照上都必须存在该标签。 如果快照上存在保留，使用 命令尝试销毁该快照时会返回 。 { r 2} 递归释放所有后代文件系统快照上带有给定标签的保留。 参考文献 { 参考文献} zfs destroy(8) 2022 年 11 月 8 日\nzfs-hold(8) {#zfs-hold-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`zfs hold [-r] tag snapshot …` {#zfs-hold-r-tag-snapshot}\n`-r` {#r}\n`zfs holds [-rHp] snapshot …` {#zfs-holds-rhp-snapshot}\n`-r` {#r-1}\n`-H` {#h}\n`-p` {#p}\n`zfs release [-r] tag snapshot …` {#zfs-release-r-tag-snapshot}\n`-r` {#r-2}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zfs-hold(8) {#zfs-hold-8}

## 名称 {#名称}

`zfs-hold` — 保留 ZFS 快照，防止其被移除

`zfs-release(8)` 是 `zfs-hold(8)` 的历史别名。

## 概述 {#概述}

```sh,label=sh
zfs hold [-r] 标签 快照…
```

```sh,label=sh
zfs holds [-rHp] 快照…
```

```sh,label=sh
zfs release [-r] 标签 快照…
```

## 说明 {#说明}

### `zfs hold [-r] tag snapshot …` {#zfs-hold-r-tag-snapshot}

为指定的快照添加一个用户保留，其名称由 `tag` 参数指定。每个快照都有各自的标签命名空间，标签在该命名空间内必须唯一。

如果快照上存在保留，使用 `zfs destroy` 命令尝试销毁该快照时会返回 `EBUSY`。

#### `-r` {#r}

指定带有给定标签的保留会递归应用到所有后代文件系统的快照。

### `zfs holds [-rHp] snapshot …` {#zfs-holds-rhp-snapshot}

列出指定快照的所有现有用户保留。

#### `-r` {#r-1}

除列出指定快照上的保留外，还列出其后代快照上设置的保留。

#### `-H` {#h}

不打印表头，输出以制表符分隔。

#### `-p` {#p}

以 Unix 纪元时间戳的形式打印保留时间戳。

### `zfs release [-r] tag snapshot …` {#zfs-release-r-tag-snapshot}

从指定的快照中移除一个用户保留，其名称由 `tag` 参数指定。每个快照上都必须存在该标签。

如果快照上存在保留，使用 `zfs destroy` 命令尝试销毁该快照时会返回 `EBUSY`。

#### `-r` {#r-2}

递归释放所有后代文件系统快照上带有给定标签的保留。

## 参考文献 {#参考文献}

zfs-destroy(8)

2022 年 11 月 8 日
