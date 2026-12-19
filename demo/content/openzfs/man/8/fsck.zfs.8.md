+++
title = "fsck.zfs(8)"
template = "page.html"
weight = 99
date = 2026-10-20T06:09:22+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/fsck.zfs.8.md"
nav_key = "openzfs/man/8/fsck.zfs.8"
edit_path = "man/8/fsck.zfs.8.md"
updated = "2026-10-20T06:09:22+08:00"
prev = { title = "zpoolprops(7)", path = "@/openzfs/man/7/zpoolprops.7.md" }
next = { title = "mount.zfs(8)", path = "@/openzfs/man/8/mount.zfs.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "fsck.zfs(8)\nfsck.zfs(8) { fsck zfs 8} 名称 { 名称} — 占位用 ZFS 文件系统检查器 概述 { 概述} 说明 { 说明} 是一个轻量的 shell 包装器，至多检查数据集所在池的状态。OpenZFS 之所以安装它，是因为某些 Linux 发行版要求所有文件系统都提供配套的 fsck 辅助程序。 如果指定了多个数据集，将依次逐一检查，并把结果按位或合并。 选项 { 选项} 所有选项均被忽略。 注意 { 注意} 检查 ZFS 数据集的方法是在其所在的池上运行 。单个 ZFS 数据集永远不会脱离其所在的池被独立检查，这一点与常规文件系统不同。 不过，fsck(8) 接口仍然允许它传达一些错误信息：如果数据集位于降级的池中， 将返回退出码 ，表示存在未修正的文件系统错误。 类似地，如果数据集位于故障池中，并且在 中有一条旧式记录， 将返回退出码 ，表示发生了致命的操作错误。 参考文献 { 参考文献} fstab(5)、fsck(8)、zpool scrub(8) 2021 年 5 月 26 日\nfsck.zfs(8) {#fsck-zfs-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n选项 {#选项}\n注意 {#注意}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# fsck.zfs(8) {#fsck-zfs-8}

## 名称 {#名称}

`fsck.zfs` — 占位用 ZFS 文件系统检查器

## 概述 {#概述}

```sh,label=sh
fsck.zfs [选项] 数据集…
```

## 说明 {#说明}

`fsck.zfs` 是一个轻量的 shell 包装器，至多检查数据集所在池的状态。OpenZFS 之所以安装它，是因为某些 Linux 发行版要求所有文件系统都提供配套的 fsck 辅助程序。

如果指定了多个数据集，将依次逐一检查，并把结果按位或合并。

## 选项 {#选项}

所有选项均被忽略。

## 注意 {#注意}

检查 ZFS 数据集的方法是在其所在的池上运行 `zpool scrub`。单个 ZFS 数据集永远不会脱离其所在的池被独立检查，这一点与常规文件系统不同。

不过，fsck(8) 接口仍然允许它传达一些错误信息：如果数据集位于降级的池中，`fsck.zfs` 将返回退出码 `4`，表示存在未修正的文件系统错误。

类似地，如果数据集位于故障池中，并且在 `/etc/fstab` 中有一条旧式记录，`fsck.zfs` 将返回退出码 `8`，表示发生了致命的操作错误。

## 参考文献 {#参考文献}

fstab(5)、fsck(8)、zpool-scrub(8)

2021 年 5 月 26 日
