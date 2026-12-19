+++
title = "zpool-checkpoint(8)"
template = "page.html"
weight = 140
date = 2026-10-20T03:29:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-checkpoint.8.md"
nav_key = "openzfs/man/8/zpool-checkpoint.8"
edit_path = "man/8/zpool-checkpoint.8.md"
updated = "2026-10-20T03:29:28+08:00"
prev = { title = "zpool-attach(8)", path = "@/openzfs/man/8/zpool-attach.8.md" }
next = { title = "zpool-clear(8)", path = "@/openzfs/man/8/zpool-clear.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-checkpoint(8)\nzpool checkpoint(8) { zpool checkpoint 8} 名称 { 名称} — 为 ZFS 存储池当前状态创建检查点 概述 { 概述} 说明 { 说明} 为池的当前状态创建检查点，之后可以通过 恢复到该状态。池中存在检查点时，禁止执行以下 子命令： 、 、 、 与 。此外，如果池缺乏空闲空间，检查点还可能破坏预留值边界。 命令会指示池中是否存在检查点，或者检查点从池中丢弃的进度。可以使用 查看检查点占用了池中的多少空间。 选项 { 选项} 、 { d、 discard} 丢弃指定池上的现有检查点。 、 { w、 wait} 等待检查点丢弃完成后再返回。 参考文献 { 参考文献} zfs snapshot(8)、zpool import(8)、zpool status(8) 2022 年 7 月 11 日\nzpool-checkpoint(8) {#zpool-checkpoint-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n选项 {#选项}\n`-d`、`-discard` {#d、-discard}\n`-w`、`-wait` {#w、-wait}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-checkpoint(8) {#zpool-checkpoint-8}

## 名称 {#名称}

`zpool-checkpoint` — 为 ZFS 存储池当前状态创建检查点

## 概述 {#概述}

```sh,label=sh
zpool checkpoint [-d] [-w] pool
```

## 说明 {#说明}

为池的当前状态创建检查点，之后可以通过 `zpool import --rewind-to-checkpoint` 恢复到该状态。池中存在检查点时，禁止执行以下 `zpool` 子命令：`remove`、`attach`、`detach`、`split` 与 `reguid`。此外，如果池缺乏空闲空间，检查点还可能破坏预留值边界。`zpool status` 命令会指示池中是否存在检查点，或者检查点从池中丢弃的进度。可以使用 `zpool list` 查看检查点占用了池中的多少空间。

## 选项 {#选项}

### `-d`、`-discard` {#d、-discard}

丢弃指定池上的现有检查点。

### `-w`、`-wait` {#w、-wait}

等待检查点丢弃完成后再返回。

## 参考文献 {#参考文献}

zfs-snapshot(8)、zpool-import(8)、zpool-status(8)

2022 年 7 月 11 日
