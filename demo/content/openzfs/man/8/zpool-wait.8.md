+++
title = "zpool-wait(8)"
template = "page.html"
weight = 169
date = 2026-10-20T20:53:40+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-wait.8.md"
nav_key = "openzfs/man/8/zpool-wait.8"
edit_path = "man/8/zpool-wait.8.md"
updated = "2026-10-20T20:53:40+08:00"
prev = { title = "zpool-upgrade(8)", path = "@/openzfs/man/8/zpool-upgrade.8.md" }
next = { title = "zpool_influxdb(8)", path = "@/openzfs/man/8/zpool_influxdb.8.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-wait(8)\nzpool wait(8) { zpool wait 8} 名称 { 名称} — 等待 ZFS 存储池中的活动停止 概述 { 概述} 说明 { 说明} 等待指定池中所有指定类型的后台活动停止。活动可能因为已完成而停止，也可能因为被用户暂停或取消，或因为池已被导出或销毁而停止。如果未指定任何活动，该命令会等待下列所有类型的后台活动都停止。如果没有指定类型的活动正在进行，该命令会立即返回。 以下是 的可能取值，以及各自等待的内容： — 等待检查点被丢弃 — 等待 属性变为 — 等待所有初始化停止 — 等待所有设备替换停止 — 等待设备移除停止 — 等待 resilver 停止 — 等待 scrub 停止 — 等待手动 trim 停止 — 等待向 RAID Z vdev 的附加操作完成 — 等待元数据 condense 操作完成 如果提供了 ，则每 秒打印一次每种活动剩余的工作量（以字节为单位）。 { h} 脚本模式。不显示表头，字段之间用单个制表符而不是任意数量的空格分隔。 { p} 以可解析的（精确）数值显示数字。 { t u d} 显示时间戳。为 指定 ，以内部时间表示的可打印形式显示，参见 time(1)；指定 ，使用标准日期格式显示，参见 date(1)。 参考文献 { 参考文献} zpool checkpoint(8)、zpool condense(8)、zpool init\nzpool-wait(8) {#zpool-wait-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-H` {#h}\n`-p` {#p}\n`-T u|d` {#t-u-d}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-wait(8) {#zpool-wait-8}

## 名称 {#名称}

`zpool-wait` — 等待 ZFS 存储池中的活动停止

## 概述 {#概述}

```sh,label=sh
zpool wait [-Hp] [-T u|d] [-t 活动[,活动]…] 池名 [间隔]
```

## 说明 {#说明}

等待指定池中所有指定类型的后台活动停止。活动可能因为已完成而停止，也可能因为被用户暂停或取消，或因为池已被导出或销毁而停止。如果未指定任何活动，该命令会等待下列所有类型的后台活动都停止。如果没有指定类型的活动正在进行，该命令会立即返回。

以下是 `activity` 的可能取值，以及各自等待的内容：

* `discard` — 等待检查点被丢弃
* `free` — 等待 `freeing` 属性变为 `0`
* `initialize` — 等待所有初始化停止
* `replace` — 等待所有设备替换停止
* `remove` — 等待设备移除停止
* `resilver` — 等待 resilver 停止
* `scrub` — 等待 scrub 停止
* `trim` — 等待手动 trim 停止
* `raidz_expand` — 等待向 RAID-Z vdev 的附加操作完成
* `condense` — 等待元数据 condense 操作完成

如果提供了 `interval`，则每 `interval` 秒打印一次每种活动剩余的工作量（以字节为单位）。

### `-H` {#h}

脚本模式。不显示表头，字段之间用单个制表符而不是任意数量的空格分隔。

### `-p` {#p}

以可解析的（精确）数值显示数字。

### `-T u|d` {#t-u-d}

显示时间戳。为 `-T` 指定 `u`，以内部时间表示的可打印形式显示，参见 time(1)；指定 `d`，使用标准日期格式显示，参见 date(1)。

## 参考文献 {#参考文献}

zpool-checkpoint(8)、zpool-condense(8)、zpool-initialize(8)、zpool-remove(8)、zpool-replace(8)、zpool-resilver(8)、zpool-scrub(8)、zpool-status(8)、zpool-trim(8)

2026 年 5 月 26 日
