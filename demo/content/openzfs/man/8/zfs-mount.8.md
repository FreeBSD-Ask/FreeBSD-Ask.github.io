+++
title = "zfs-mount(8)"
template = "page.html"
weight = 116
date = 2026-10-20T12:32:47+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs-mount.8.md"
nav_key = "openzfs/man/8/zfs-mount.8"
edit_path = "man/8/zfs-mount.8.md"
updated = "2026-10-20T12:32:47+08:00"
prev = { title = "zfs-load-key(8)", path = "@/openzfs/man/8/zfs-load-key.8.md" }
next = { title = "zfs-mount-generator(8)", path = "@/openzfs/man/8/zfs-mount-generator.8.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "zfs-mount(8)\nzfs mount(8) { zfs mount 8} 名称 { 名称} — 管理 ZFS 文件系统的挂载状态 是 的历史别名。 概述 { 概述} 说明 { 说明} { zfs mount j} 显示当前已挂载的所有 ZFS 文件系统。 、 { j、 json} 以 JSON 格式显示所有已挂载的文件系统。 { zfs mount oflv o options a r filesystem filesystem} 将 ZFS 文件系统挂载到其 属性所描述的路径上，如果该路径存在且为空。如果 设为 ，则应改用 挂载该文件系统。 { o} 执行 overlay 挂载。允许挂载到非空的 。详情参见 。 { a} 挂载所有可用的 ZFS 文件系统。如果进行了相应配置，它会作为启动过程的一部分被自动调用。 { r} 挂载指定的文件系统及其所有子文件系统。 { filesystem} 挂载指定的文件系统。 { o options} 可选的、以逗号分隔的挂载选项列表，仅在本次挂载期间临时生效。详情参见 zfsprops(7) 的“临时挂载点属性”一节。 { l} 挂载加密文件系统时加载其密钥。这相当于在挂载每个加密根之前对其执行 。注意，如果文件系统的 为 ，这会导致终端在提示输入密钥后进入交互式阻塞。在支持 PAM 的系统上，pam zfs key(8) 可以在用户登录时自动完成此过程。 { \nzfs-mount(8) {#zfs-mount-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`zfs mount [-j]` {#zfs-mount-j}\n`-j`、`--json` {#j、-json}\n`zfs mount [-Oflv] [-o options] -a|-R filesystem|filesystem` {#zfs-mount-oflv-o-options-a-r-filesystem-filesystem}\n`-O` {#o}\n`-a` {#a}\n`-R` {#r}\n`filesystem` {#filesystem}\n`-o options` {#o-options}\n`-l` {#l}\n`-v` {#v}\n`-f` {#f}\n`zfs unmount [-fu] -a|filesystem|mountpoint` {#zfs-unmount-fu-a-filesystem-mountpoint}\n`-a` {#a-1}\n`-f` {#f-1}\n`-u` {#u}\n`filesystem|mountpoint` {#filesystem-mountpoint}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zfs-mount(8) {#zfs-mount-8}

## 名称 {#名称}

`zfs-mount` — 管理 ZFS 文件系统的挂载状态

`zfs-unmount(8)` 是 `zfs-mount(8)` 的历史别名。

## 概述 {#概述}

```sh,label=sh
zfs mount [-j]
```

```sh,label=sh
zfs mount [-Oflv] [-o 选项] -a|-R 文件系统|文件系统
```

```sh,label=sh
zfs unmount [-fu] -a|文件系统|挂载点
```

## 说明 {#说明}

### `zfs mount [-j]` {#zfs-mount-j}

显示当前已挂载的所有 ZFS 文件系统。

#### `-j`、`--json` {#j、-json}

以 JSON 格式显示所有已挂载的文件系统。

### `zfs mount [-Oflv] [-o options] -a|-R filesystem|filesystem` {#zfs-mount-oflv-o-options-a-r-filesystem-filesystem}

将 ZFS 文件系统挂载到其 `mountpoint` 属性所描述的路径上，如果该路径存在且为空。如果 `mountpoint` 设为 `legacy`，则应改用 `mount(8)` 挂载该文件系统。

#### `-O` {#o}

执行 overlay 挂载。允许挂载到非空的 `mountpoint`。详情参见 `mount(8)`。

#### `-a` {#a}

挂载所有可用的 ZFS 文件系统。如果进行了相应配置，它会作为启动过程的一部分被自动调用。

#### `-R` {#r}

挂载指定的文件系统及其所有子文件系统。

#### `filesystem` {#filesystem}

挂载指定的文件系统。

#### `-o options` {#o-options}

可选的、以逗号分隔的挂载选项列表，仅在本次挂载期间临时生效。详情参见 zfsprops(7) 的“临时挂载点属性”一节。

#### `-l` {#l}

挂载加密文件系统时加载其密钥。这相当于在挂载每个加密根之前对其执行 `zfs load-key`。注意，如果文件系统的 `keylocation` 为 `prompt`，这会导致终端在提示输入密钥后进入交互式阻塞。在支持 PAM 的系统上，pam_zfs_key(8) 可以在用户登录时自动完成此过程。

#### `-v` {#v}

报告挂载进度。

#### `-f` {#f}

尝试强制挂载所有文件系统，包括通常无法挂载的文件系统（例如遮蔽数据集）。

### `zfs unmount [-fu] -a|filesystem|mountpoint` {#zfs-unmount-fu-a-filesystem-mountpoint}

卸载当前已挂载的 ZFS 文件系统。

#### `-a` {#a-1}

卸载所有可用的 ZFS 文件系统。它在关机过程中被自动调用。

#### `-f` {#f-1}

强制卸载文件系统，即使它当前正在使用中。Linux 不支持此选项。

#### `-u` {#u}

卸载此命令卸载的所有加密根的密钥。

#### `filesystem|mountpoint` {#filesystem-mountpoint}

卸载指定的文件系统。该命令也可以接受系统上某个 ZFS 文件系统挂载点的路径。

## 参考文献 {#参考文献}

pam_zfs_key(8)

2024 年 10 月 12 日
