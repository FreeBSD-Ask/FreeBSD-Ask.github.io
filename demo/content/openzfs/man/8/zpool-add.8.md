+++
title = "zpool-add(8)"
template = "page.html"
weight = 138
date = 2026-10-20T21:05:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-add.8.md"
nav_key = "openzfs/man/8/zpool-add.8"
edit_path = "man/8/zpool-add.8.md"
updated = "2026-10-20T21:05:09+08:00"
prev = { title = "zpool(8)", path = "@/openzfs/man/8/zpool.8.md" }
next = { title = "zpool-attach(8)", path = "@/openzfs/man/8/zpool-attach.8.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-add(8)\nzpool add(8) { zpool add 8} 名称 { 名称} — 向 ZFS 存储池添加 vdev 概述 { 概述} 说明 { 说明} 将指定的虚拟设备添加到给定的池中。 规格说明参见 zpoolconcepts(7) 的“虚拟设备（vdevs）”一节。 选项的行为以及执行的设备检查，参见 子命令。 { f} 强制使用 ，即使它们看起来已被占用、ashift 值冲突或指定的冗余级别冲突。并非所有设备都能以这种方式覆盖。 { g} 显示 的 GUID，而不是通常的设备名称。这些 GUID 可在 zpool detach/offline/remove/replace 命令中用来替代设备名称。 { l} 显示 的实际路径，解析所有符号链接。这可用于查找当前的块设备名称，而不受打开它时使用的 路径影响。 { n} 显示将要使用的配置，但不实际添加 。实际的池创建仍可能因权限不足或设备共享而失败。 { p} 显示 的实际路径，而不是仅显示路径的最后一个组件。可与 标志配合使用。 { o property value} 设置给定的池属性。可设置的属性列表参见 zpoolprops(7) 手册页。目前唯一支持的属性是 。 { allow ashift mismatch} 禁用 ashift 验证，允许池中 ashift 值不匹配。添加扇区大小不同的顶级 vdev 将禁止未来的设备移除\nzpool-add(8) {#zpool-add-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-f` {#f}\n`-g` {#g}\n`-L` {#l}\n`-n` {#n}\n`-P` {#p}\n`-o property=value` {#o-property-value}\n`--allow-ashift-mismatch` {#allow-ashift-mismatch}\n`--allow-in-use` {#allow-in-use}\n`--allow-replication-mismatch` {#allow-replication-mismatch}\n示例 {#示例}\n示例 1：向 ZFS 存储池添加镜像 {#示例-1-向-zfs-存储池添加镜像}\nzpool add tank mirror sda sdb\n示例 2：向 ZFS 存储池添加缓存设备 {#示例-2-向-zfs-存储池添加缓存设备}\nzpool add pool cache sdc sdd\nzpool iostat -v pool 5\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-add(8) {#zpool-add-8}

## 名称 {#名称}

`zpool-add` — 向 ZFS 存储池添加 vdev

## 概述 {#概述}

```sh,label=sh
zpool add [-fgLnP] [--allow-in-use --allow-replication-mismatch --allow-ashift-mismatch] [-o property=value] 池名 vdev …
```

## 说明 {#说明}

将指定的虚拟设备添加到给定的池中。`vdev` 规格说明参见 zpoolconcepts(7) 的“虚拟设备（vdevs）”一节。`-f` 选项的行为以及执行的设备检查，参见 `zpool create` 子命令。

### `-f` {#f}

强制使用 `vdev`，即使它们看起来已被占用、ashift 值冲突或指定的冗余级别冲突。并非所有设备都能以这种方式覆盖。

### `-g` {#g}

显示 `vdev` 的 GUID，而不是通常的设备名称。这些 GUID 可在 zpool detach/offline/remove/replace 命令中用来替代设备名称。

### `-L` {#l}

显示 `vdev` 的实际路径，解析所有符号链接。这可用于查找当前的块设备名称，而不受打开它时使用的 `/dev/disk` 路径影响。

### `-n` {#n}

显示将要使用的配置，但不实际添加 `vdev`。实际的池创建仍可能因权限不足或设备共享而失败。

### `-P` {#p}

显示 `vdev` 的实际路径，而不是仅显示路径的最后一个组件。可与 `-L` 标志配合使用。

### `-o property=value` {#o-property-value}

设置给定的池属性。可设置的属性列表参见 zpoolprops(7) 手册页。目前唯一支持的属性是 `ashift`。

### `--allow-ashift-mismatch` {#allow-ashift-mismatch}

禁用 ashift 验证，允许池中 ashift 值不匹配。添加扇区大小不同的顶级 vdev 将禁止未来的设备移除操作，参见 zpool-remove(8)。

### `--allow-in-use` {#allow-in-use}

即使 `vdev` 可能已在另一个池中使用，也允许添加。

### `--allow-replication-mismatch` {#allow-replication-mismatch}

允许将冗余级别冲突的 `vdev` 添加到池中。

## 示例 {#示例}

### 示例 1：向 ZFS 存储池添加镜像 {#示例-1-向-zfs-存储池添加镜像}

以下命令向池 `tank` 添加两块镜像磁盘，假设该池已经由双盘镜像组成。新增空间可立即供池内的任何数据集使用。

```sh,label=sh
# zpool add tank mirror sda sdb
```

### 示例 2：向 ZFS 存储池添加缓存设备 {#示例-2-向-zfs-存储池添加缓存设备}

以下命令向 ZFS 存储池添加两块用作缓存设备的磁盘：

```sh,label=sh
# zpool add pool cache sdc sdd
```

添加完成后，缓存设备会逐渐被主内存中的内容填满。根据你的缓存设备大小，填满可能需要一个多小时。容量和读取情况可使用 `iostat` 子命令监控，如下所示：

```sh,label=sh
# zpool iostat -v pool 5
```

## 参考文献 {#参考文献}

zpool-attach(8)、zpool-import(8)、zpool-initialize(8)、zpool-online(8)、zpool-remove(8)

2024 年 3 月 8 日
