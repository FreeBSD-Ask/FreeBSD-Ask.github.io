+++
title = "zfs-clone(8)"
template = "page.html"
weight = 108
date = 2026-10-20T20:53:40+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs-clone.8.md"
nav_key = "openzfs/man/8/zfs-clone.8"
edit_path = "man/8/zfs-clone.8.md"
updated = "2026-10-20T20:53:40+08:00"
prev = { title = "zfs-bookmark(8)", path = "@/openzfs/man/8/zfs-bookmark.8.md" }
next = { title = "zfs-create(8)", path = "@/openzfs/man/8/zfs-create.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zfs-clone(8)\nzfs clone(8) { zfs clone 8} 名称 { 名称} — 克隆 ZFS 数据集的快照 概述 { 概述} 说明 { 说明} 有关详情，参见 zfsconcepts(7) 的 Clones 一节。目标数据集可以位于 ZFS 层次结构中的任意位置，并以与原始数据集相同的类型创建。 { o property value} 设置指定的属性；详情参见 。 { p} 创建所有不存在的父数据集。以此方式创建的数据集会按照从其父级继承的 属性自动挂载。如果多次指定 选项，父数据集会以 创建。如果目标文件系统或卷已经存在，操作会成功完成。 { u} 不挂载新创建的文件系统。 示例 { 示例} 示例 1：创建 ZFS 克隆 { 示例 1 创建 zfs 克隆} 以下命令创建一个可写文件系统，其初始内容与 相同。 示例 2：提升 ZFS 克隆 { 示例 2 提升 zfs 克隆} 以下命令演示如何使用克隆、克隆提升与重命名来测试对文件系统的更改，再用更改后的文件系统替换原始文件系统： 参考文献 { 参考文献} zfs promote(8)、zfs snapshot(8) 2022 年 7 月 11 日\nzfs-clone(8) {#zfs-clone-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-o property=value` {#o-property-value}\n`-p` {#p}\n`-u` {#u}\n示例 {#示例}\n示例 1：创建 ZFS 克隆 {#示例-1-创建-zfs-克隆}\nzfs clone pool/home/bob@yesterday pool/clone\n示例 2：提升 ZFS 克隆 {#示例-2-提升-zfs-克隆}\nzfs create pool/project/production\nzfs snapshot pool/project/production@today\nzfs clone pool/project/production@today pool/project/beta\nzfs promote pool/project/beta\nzfs rename pool/project/production pool/project/legacy\nzfs rename pool/project/beta pool/project/production\nzfs destroy pool/project/legacy\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zfs-clone(8) {#zfs-clone-8}

## 名称 {#名称}

`zfs-clone` — 克隆 ZFS 数据集的快照

## 概述 {#概述}

```sh,label=sh
zfs clone [-pu] [-o 属性=值]… 快照 文件系统|卷
```

## 说明 {#说明}

有关详情，参见 zfsconcepts(7) 的 Clones 一节。目标数据集可以位于 ZFS 层次结构中的任意位置，并以与原始数据集相同的类型创建。

### `-o property=value` {#o-property-value}

设置指定的属性；详情参见 `zfs create`。

### `-p` {#p}

创建所有不存在的父数据集。以此方式创建的数据集会按照从其父级继承的 `mountpoint` 属性自动挂载。如果多次指定 `-p` 选项，父数据集会以 `canmount=off` 创建。如果目标文件系统或卷已经存在，操作会成功完成。

### `-u` {#u}

不挂载新创建的文件系统。

## 示例 {#示例}

### 示例 1：创建 ZFS 克隆 {#示例-1-创建-zfs-克隆}

以下命令创建一个可写文件系统，其初始内容与 `pool/home/bob@yesterday` 相同。

```sh,label=sh
# zfs clone pool/home/bob@yesterday pool/clone
```

### 示例 2：提升 ZFS 克隆 {#示例-2-提升-zfs-克隆}

以下命令演示如何使用克隆、克隆提升与重命名来测试对文件系统的更改，再用更改后的文件系统替换原始文件系统：

```sh,label=sh
# zfs create pool/project/production
  向 /pool/project/production 填充数据
# zfs snapshot pool/project/production@today
# zfs clone pool/project/production@today pool/project/beta
  修改 /pool/project/beta 并进行测试
# zfs promote pool/project/beta
# zfs rename pool/project/production pool/project/legacy
# zfs rename pool/project/beta pool/project/production
  旧版本不再需要时即可销毁
# zfs destroy pool/project/legacy
```

## 参考文献 {#参考文献}

zfs-promote(8)、zfs-snapshot(8)

2022 年 7 月 11 日
