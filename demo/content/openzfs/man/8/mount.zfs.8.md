+++
title = "mount.zfs(8)"
template = "page.html"
weight = 100
date = 2026-10-20T20:34:13+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/mount.zfs.8.md"
nav_key = "openzfs/man/8/mount.zfs.8"
edit_path = "man/8/mount.zfs.8.md"
updated = "2026-10-20T20:34:13+08:00"
prev = { title = "fsck.zfs(8)", path = "@/openzfs/man/8/fsck.zfs.8.md" }
next = { title = "pam_zfs_key(8)", path = "@/openzfs/man/8/pam_zfs_key.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "mount.zfs(8)\nmount.zfs(8) { mount zfs 8} 名称 { 名称} — 挂载 ZFS 文件系统 概述 { 概述} 说明 { 说明} 辅助程序被 mount(8) 用于挂载文件系统快照和 的 ZFS 文件系统；在未设置 环境变量时，也被 zfs(8) 使用。在大多数情况下，你应当调用 mount(8) 或 zfs(8)。 依据 zfsprops(7) 的“临时挂载点属性”一节处理，下文所述的选项除外。 如果 是普通文件且未指定 ，则它会通过 libmount 更新。 选项 { 选项} { s} 忽略未知的挂载选项（宽松处理）。 { f} 执行除实际调用系统调用之外的全部操作。 { n} 从不更新 。 { v} 打印已解析的挂载选项与解析器状态。 { h} 打印用法说明。 { o zfsutil} 此私有标志表示 mount(8) 正由 zfs(8) 命令调用。 参考文献 { 参考文献} fstab(5)、mount(8)、zfs mount(8) 2021 年 5 月 24 日\nmount.zfs(8) {#mount-zfs-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n选项 {#选项}\n`-s` {#s}\n`-f` {#f}\n`-n` {#n}\n`-v` {#v}\n`-h` {#h}\n`-o zfsutil` {#o-zfsutil}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# mount.zfs(8) {#mount-zfs-8}

## 名称 {#名称}

`mount.zfs` — 挂载 ZFS 文件系统

## 概述 {#概述}

```sh,label=sh
mount.zfs [-sfnvh] [-o 选项] 数据集 挂载点
```

## 说明 {#说明}

`mount.zfs` 辅助程序被 mount(8) 用于挂载文件系统快照和 `mountpoint=legacy` 的 ZFS 文件系统；在未设置 `ZFS_MOUNT_HELPER` 环境变量时，也被 zfs(8) 使用。在大多数情况下，你应当调用 mount(8) 或 zfs(8)。

`options` 依据 zfsprops(7) 的“临时挂载点属性”一节处理，下文所述的选项除外。

如果 `/etc/mtab` 是普通文件且未指定 `-n`，则它会通过 libmount 更新。

## 选项 {#选项}

### `-s` {#s}

忽略未知的挂载选项（宽松处理）。

### `-f` {#f}

执行除实际调用系统调用之外的全部操作。

### `-n` {#n}

从不更新 `/etc/mtab`。

### `-v` {#v}

打印已解析的挂载选项与解析器状态。

### `-h` {#h}

打印用法说明。

### `-o zfsutil` {#o-zfsutil}

此私有标志表示 mount(8) 正由 zfs(8) 命令调用。

## 参考文献 {#参考文献}

fstab(5)、mount(8)、zfs-mount(8)

2021 年 5 月 24 日
