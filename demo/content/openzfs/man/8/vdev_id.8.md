+++
title = "vdev_id(8)"
template = "page.html"
weight = 102
date = 2026-10-20T20:34:13+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/vdev_id.8.md"
nav_key = "openzfs/man/8/vdev_id.8"
edit_path = "man/8/vdev_id.8.md"
updated = "2026-10-20T20:34:13+08:00"
prev = { title = "pam_zfs_key(8)", path = "@/openzfs/man/8/pam_zfs_key.8.md" }
next = { title = "zdb(8)", path = "@/openzfs/man/8/zdb.8.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "vdev_id(8)\nvdev id(8) { vdev id 8} 名称 { 名称} — 为 JBOD 磁盘生成易于使用的名称 概述 { 概述} 说明 { 说明} vdev id 是一个 udev 辅助工具，它通过解析 vdev id.conf(5) 将存储拓扑中的物理路径映射为通道名称。通道名称与磁盘机箱插槽编号组合，生成一个反映磁盘物理位置的别名。在更换故障磁盘之类的任务中，这一点尤其有用。如果默认编号不能令人满意，还可以对插槽编号进行重映射。磁盘别名将以符号链接的形式创建在 中。 当前支持的拓扑有 sas direct、sas expander、sas switch 和 scsi。还支持一种多路径模式，该模式下通过检查驱动程序所报告的第一个处于运行状态的组件磁盘来处理 dm mpath 设备。在多路径模式下，通往给定机箱的每条路径都应在配置文件中包含一个同名的通道定义。 vdev id 还支持使用配置文件关键字 ，基于 层次结构中现有的 udev 链接创建别名。详情参见 vdev id.conf(5)。 选项 { 选项} { d device} 要分类的设备节点，例如 。 { c config file} 指定备用配置文件的路径。默认值为 。 { g sas direct sas expander sas switch scsi} 标识决定物理路径如何映射到通道的物理拓扑： 和 ：通道由 PCI\nvdev_id(8) {#vdev-id-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n选项 {#选项}\n`-d device` {#d-device}\n`-c config_file` {#c-config-file}\n`-g sas_direct|sas_expander|sas_switch|scsi` {#g-sas-direct-sas-expander-sas-switch-scsi}\n`-m` {#m}\n`-p phys_per_port` {#p-phys-per-port}\n`-h` {#h}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# vdev_id(8) {#vdev-id-8}

## 名称 {#名称}

`vdev_id` — 为 JBOD 磁盘生成易于使用的名称

## 概述 {#概述}

```sh,label=sh
vdev_id -d 设备 -c 配置文件 -g sas_direct|sas_expander|sas_switch|scsi -m -p 每端口 PHY 数量
```

## 说明 {#说明}

vdev_id 是一个 udev 辅助工具，它通过解析 vdev_id.conf(5) 将存储拓扑中的物理路径映射为通道名称。通道名称与磁盘机箱插槽编号组合，生成一个反映磁盘物理位置的别名。在更换故障磁盘之类的任务中，这一点尤其有用。如果默认编号不能令人满意，还可以对插槽编号进行重映射。磁盘别名将以符号链接的形式创建在 `/dev/disk/by-vdev` 中。

当前支持的拓扑有 sas_direct、sas_expander、sas_switch 和 scsi。还支持一种多路径模式，该模式下通过检查驱动程序所报告的第一个处于运行状态的组件磁盘来处理 dm-mpath 设备。在多路径模式下，通往给定机箱的每条路径都应在配置文件中包含一个同名的通道定义。

vdev_id 还支持使用配置文件关键字 `alias`，基于 `/dev` 层次结构中现有的 udev 链接创建别名。详情参见 vdev_id.conf(5)。

## 选项 {#选项}

### `-d device` {#d-device}

要分类的设备节点，例如 `/dev/sda`。

### `-c config_file` {#c-config-file}

指定备用配置文件的路径。默认值为 `/etc/zfs/vdev_id.conf`。

### `-g sas_direct|sas_expander|sas_switch|scsi` {#g-sas-direct-sas-expander-sas-switch-scsi}

标识决定物理路径如何映射到通道的物理拓扑：

* `sas_direct` 和 `scsi`：通道由 PCI 插槽和 HBA 端口号唯一标识
* `sas_expander`：通道由设备路径中最右侧扩展器的 SAS 地址唯一标识
* `sas_switch`：通道由 SAS 交换机端口号唯一标识

### `-m` {#m}

仅处理 dm-multipath 设备。如果指定此选项，则检查驱动程序所提供的 dm-multipath 设备中第一个处于运行状态的组件磁盘，以此确定物理路径。

### `-p phys_per_port` {#p-phys-per-port}

指定与某个 SAS HBA 端口或 SAS 交换机端口关联的 PHY 设备数量。vdev_id 内部使用该值来判断设备连接到哪个 HBA 端口或交换机端口。默认值为 `4`。

### `-h` {#h}

打印用法摘要。

## 参考文献 {#参考文献}

vdev_id.conf(5)

2021 年 5 月 26 日
