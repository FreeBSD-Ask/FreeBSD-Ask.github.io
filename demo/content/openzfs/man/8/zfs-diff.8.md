+++
title = "zfs-diff(8)"
template = "page.html"
weight = 111
date = 2026-10-20T20:53:40+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs-diff.8.md"
nav_key = "openzfs/man/8/zfs-diff.8"
edit_path = "man/8/zfs-diff.8.md"
updated = "2026-10-20T20:53:40+08:00"
prev = { title = "zfs-destroy(8)", path = "@/openzfs/man/8/zfs-destroy.8.md" }
next = { title = "zfs-hold(8)", path = "@/openzfs/man/8/zfs-hold.8.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zfs-diff(8)\nzfs diff(8) { zfs diff 8} 名称 { 名称} — 显示两个 ZFS 快照之间的差异 概述 { 概述} 说明 { 说明} 显示给定文件系统的某个快照与该文件系统之后某个快照（或文件系统当前内容）之间的差异。第一列是一个指示变更类型的字符，其余各列分别指示路径名、新路径名（重命名时）、链接计数变化，以及可选的文件类型和/或变更时间。变更类型如下： { } 该路径已被移除 { } 该路径已被创建 { m} 该路径已被修改 { r} 该路径已被重命名 { f} 以与 ls(1) 的 选项相似的方式显示文件类型指示。 ：块设备 ：字符设备 ：目录 ：门 ：命名管道 ：符号链接 ：事件端口 ：套接字 ：常规文件 { h} 提供更具可解析性的制表符分隔输出，不带标题行，也不带箭头。 { t} 在输出的第一列显示该路径的 inode 变更时间。 { h 1} 不对非 ASCII 路径进行 转义。 示例 { 示例} 示例 1：显示快照与 ZFS 数据集之间的差异 { 示例 1 显示快照与 zfs 数据集之间的差异} 以下示例展示了如何查看 ZFS 数据集的先前快照与其当前状态之间发生了哪些变化。使用 选项显示受影响文件的类型信息。 参考文献 { 参考文献} zfs snapshot(8) 2022 年 7 月 11 日\nzfs-diff(8) {#zfs-diff-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-` {#}\n`+` {#}\n`M` {#m}\n`R` {#r}\n`-F` {#f}\n`-H` {#h}\n`-t` {#t}\n`-h` {#h-1}\n示例 {#示例}\n示例 1：显示快照与 ZFS 数据集之间的差异 {#示例-1-显示快照与-zfs-数据集之间的差异}\nzfs diff -F tank/test@before tank/test\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zfs-diff(8) {#zfs-diff-8}

## 名称 {#名称}

`zfs-diff` — 显示两个 ZFS 快照之间的差异

## 概述 {#概述}

```sh,label=sh
zfs diff [-FHth] 快照 快照 | 文件系统
```

## 说明 {#说明}

显示给定文件系统的某个快照与该文件系统之后某个快照（或文件系统当前内容）之间的差异。第一列是一个指示变更类型的字符，其余各列分别指示路径名、新路径名（重命名时）、链接计数变化，以及可选的文件类型和/或变更时间。变更类型如下：

### `-` {#}

该路径已被移除

### `+` {#}

该路径已被创建

### `M` {#m}

该路径已被修改

### `R` {#r}

该路径已被重命名

### `-F` {#f}

以与 ls(1) 的 `-F` 选项相似的方式显示文件类型指示。

* `B`：块设备
* `C`：字符设备
* `/`：目录
* `>`：门
* `|`：命名管道
* `@`：符号链接
* `P`：事件端口
* `=`：套接字
* `F`：常规文件

### `-H` {#h}

提供更具可解析性的制表符分隔输出，不带标题行，也不带箭头。

### `-t` {#t}

在输出的第一列显示该路径的 inode 变更时间。

### `-h` {#h-1}

不对非 ASCII 路径进行 `\0ooo` 转义。

## 示例 {#示例}

### 示例 1：显示快照与 ZFS 数据集之间的差异 {#示例-1-显示快照与-zfs-数据集之间的差异}

以下示例展示了如何查看 ZFS 数据集的先前快照与其当前状态之间发生了哪些变化。使用 `-F` 选项显示受影响文件的类型信息。

```sh,label=sh
# zfs diff -F tank/test@before tank/test
M       /       /tank/test/
M       F       /tank/test/linked      (+1)
R       F       /tank/test/oldname -> /tank/test/newname
-       F       /tank/test/deleted
+       F       /tank/test/created
M       F       /tank/test/modified
```

## 参考文献 {#参考文献}

zfs-snapshot(8)

2022 年 7 月 11 日
