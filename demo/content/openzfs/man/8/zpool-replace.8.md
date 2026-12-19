+++
title = "zpool-replace(8)"
template = "page.html"
weight = 161
date = 2026-10-20T12:32:47+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-replace.8.md"
nav_key = "openzfs/man/8/zpool-replace.8"
edit_path = "man/8/zpool-replace.8.md"
updated = "2026-10-20T12:32:47+08:00"
prev = { title = "zpool-reopen(8)", path = "@/openzfs/man/8/zpool-reopen.8.md" }
next = { title = "zpool-resilver(8)", path = "@/openzfs/man/8/zpool-resilver.8.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-replace(8)\nzpool replace(8) { zpool replace 8} 名称 { 名称} — 在 ZFS 存储池中用新设备替换旧设备 概述 { 概述} 说明 { 说明} 用 替换 。这等同于附加 、等待其完成 resilver，然后分离 。任何正在进行的 scrub 都会被取消。 的大小必须大于或等于镜像或 raidz 配置中所有设备的最小尺寸。 如果池不具备冗余，则必须指定 。如果未指定 ，它默认为 。这种替换形式在现有磁盘故障并被物理更换后很有用。在这种情况下，新磁盘可能与旧设备具有相同的 路径，即使它实际上是另一块磁盘。ZFS 能够识别这一点。 { f} 强制使用 ，即使它看起来正在使用中。并非所有设备都能以这种方式覆盖。 { o property value} 设置给定的池属性。可设置的有效属性列表参见 zpoolprops(7) 手册页。目前唯一支持的属性是 。 { s} 对 进行顺序重建，以尽快恢复冗余。顺序重建过程中不验证校验和，因此 resilver 完成时会启动一次 scrub。顺序重建不支持 raidz 配置。 { w} 等待替换完成后再返回。 参考文献 { 参考文献} zpool detach(8)、zpool initialize(8)、zpool online(8)、zpool resilver(8) 2022 年 7 月 11 日\nzpool-replace(8) {#zpool-replace-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-f` {#f}\n`-o property=value` {#o-property-value}\n`-s` {#s}\n`-w` {#w}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-replace(8) {#zpool-replace-8}

## 名称 {#名称}

`zpool-replace` — 在 ZFS 存储池中用新设备替换旧设备

## 概述 {#概述}

```sh,label=sh
zpool replace [-fsw] [-o property=value] 池名 设备 [新设备]
```

## 说明 {#说明}

用 `new-device` 替换 `device`。这等同于附加 `new-device`、等待其完成 resilver，然后分离 `device`。任何正在进行的 scrub 都会被取消。

`new-device` 的大小必须大于或等于镜像或 raidz 配置中所有设备的最小尺寸。

如果池不具备冗余，则必须指定 `new-device`。如果未指定 `new-device`，它默认为 `device`。这种替换形式在现有磁盘故障并被物理更换后很有用。在这种情况下，新磁盘可能与旧设备具有相同的 `/dev` 路径，即使它实际上是另一块磁盘。ZFS 能够识别这一点。

### `-f` {#f}

强制使用 `new-device`，即使它看起来正在使用中。并非所有设备都能以这种方式覆盖。

### `-o property=value` {#o-property-value}

设置给定的池属性。可设置的有效属性列表参见 zpoolprops(7) 手册页。目前唯一支持的属性是 `ashift`。

### `-s` {#s}

对 `new-device` 进行顺序重建，以尽快恢复冗余。顺序重建过程中不验证校验和，因此 resilver 完成时会启动一次 scrub。顺序重建不支持 raidz 配置。

### `-w` {#w}

等待替换完成后再返回。

## 参考文献 {#参考文献}

zpool-detach(8)、zpool-initialize(8)、zpool-online(8)、zpool-resilver(8)

2022 年 7 月 11 日
