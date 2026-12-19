+++
title = "zfs_prepare_disk(8)"
template = "page.html"
weight = 134
date = 2026-10-20T06:09:22+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs_prepare_disk.8.md"
nav_key = "openzfs/man/8/zfs_prepare_disk.8"
edit_path = "man/8/zfs_prepare_disk.8.md"
updated = "2026-10-20T06:09:22+08:00"
prev = { title = "zfs_ids_to_path(8)", path = "@/openzfs/man/8/zfs_ids_to_path.8.md" }
next = { title = "zgenhostid(8)", path = "@/openzfs/man/8/zgenhostid.8.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zfs_prepare_disk(8)\nzfs prepare disk(8) { zfs prepare disk 8} 名称 { 名称} — 在磁盘加入存储池之前运行的特殊脚本 说明 { 说明} 是一个可选脚本，由 libzfs 在把磁盘加入存储池之前调用。你可以修改该脚本，以运行使磁盘做好加入池准备所需的任何命令。例如，可以在 中添加命令行，用来更新磁盘固件或检查磁盘健康状况。 是可选的，不需要时可以移除。libzfs 会在 处查找该脚本。 属性 { 属性} 会接收以下环境变量： { pool name} 池的名称。 { vdev path} 磁盘的路径（如 ）。 { vdev prepare} 磁盘为加入池而做准备的原因（ 、 、 或 ）。如果你只希望脚本在某些操作下运行，这会很有用。 { vdev upath} 磁盘底层设备之一的路径。对于多路径（multipath）设备，它会返回该磁盘的某个 路径。如果设备不是 device mapper 设备，则 只返回与 相同的值。 { vdev enc sysfs path} 磁盘机箱的 sysfs 路径（如果可用）。 注意，其中一些变量的值可能为空。例如，在创建池时 为空。 环境变量 { 环境变量} 在受限的 下运行。 退出状态 { 退出状态} 成功时应返回 0，否则返回非零值。如果返回非零值，该磁盘将不会被加入池中。 2023 年 8 月 30 日\nzfs_prepare_disk(8) {#zfs-prepare-disk-8}\n名称 {#名称}\n说明 {#说明}\n属性 {#属性}\n`POOL_NAME` {#pool-name}\n`VDEV_PATH` {#vdev-path}\n`VDEV_PREPARE` {#vdev-prepare}\n`VDEV_UPATH` {#vdev-upath}\n`VDEV_ENC_SYSFS_PATH` {#vdev-enc-sysfs-path}\n环境变量 {#环境变量}\n退出状态 {#退出状态}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zfs_prepare_disk(8) {#zfs-prepare-disk-8}

## 名称 {#名称}

`zfs_prepare_disk` — 在磁盘加入存储池之前运行的特殊脚本

## 说明 {#说明}

`zfs_prepare_disk` 是一个可选脚本，由 libzfs 在把磁盘加入存储池之前调用。你可以修改该脚本，以运行使磁盘做好加入池准备所需的任何命令。例如，可以在 `zfs_prepare_disk` 中添加命令行，用来更新磁盘固件或检查磁盘健康状况。`zfs_prepare_disk` 是可选的，不需要时可以移除。libzfs 会在 `@zfsexecdir@/openzfs/zfs_prepare_disk` 处查找该脚本。

### 属性 {#属性}

`zfs_prepare_disk` 会接收以下环境变量：

#### `POOL_NAME` {#pool-name}

池的名称。

#### `VDEV_PATH` {#vdev-path}

磁盘的路径（如 `/dev/sda`）。

#### `VDEV_PREPARE` {#vdev-prepare}

磁盘为加入池而做准备的原因（`create`、`add`、`replace` 或 `autoreplace`）。如果你只希望脚本在某些操作下运行，这会很有用。

#### `VDEV_UPATH` {#vdev-upath}

磁盘底层设备之一的路径。对于多路径（multipath）设备，它会返回该磁盘的某个 `/dev/sd*` 路径。如果设备不是 device mapper 设备，则 `VDEV_UPATH` 只返回与 `VDEV_PATH` 相同的值。

#### `VDEV_ENC_SYSFS_PATH` {#vdev-enc-sysfs-path}

磁盘机箱的 sysfs 路径（如果可用）。

注意，其中一些变量的值可能为空。例如，在创建池时 `POOL_NAME` 为空。

## 环境变量 {#环境变量}

`zfs_prepare_disk` 在受限的 `$PATH` 下运行。

## 退出状态 {#退出状态}

`zfs_prepare_disk` 成功时应返回 0，否则返回非零值。如果返回非零值，该磁盘将不会被加入池中。

2023 年 8 月 30 日
