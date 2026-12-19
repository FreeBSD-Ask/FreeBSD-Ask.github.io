+++
title = "ZFS 池破坏实验"
template = "page.html"
weight = 69
date = 2026-12-17T15:12:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2024-07/zfs-po-huai.md"
nav_key = "articles/2024-07/zfs-po-huai"
edit_path = "2024-07/zfs-po-huai.md"
updated = "2026-12-17T15:12:15+08:00"
prev = { title = "通过将 ZFS 池构建为镜像结构，消除异常数据的影响", path = "@/articles/2024-07/zfs.md" }
next = { title = "FreeBSD ports 开发技术研究", path = "@/articles/2024-07/ports.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 59, 139, 166, 257]
critical_text = "ZFS 池破坏实验\nZFS 池破坏实验 { zfs 池破坏实验} 原文：ZFS プールを 壊 してみた 作者：みんみん 最后更新于 2022 12 08 引言 { 引言} ZFS 文件系统本身就内置了校验和机制，读取数据时会不断核对校验和与数据是否一致，检查数据有没有损坏。 执行命令 后，会读出所有已写入的数据，逐一与校验和核对。如果 scrub 发现错误，只要配置具备冗余性（如镜像或 RAID Z 等），错误就会自动修复。 在这里，我们故意在 ZFS 管理范围之外改写数据，制造校验和不一致，从而引发数据错误。 本实验在 FreeBSD 上进行。如果在 Ubuntu 等 Linux 系统上使用 ZFS，分区创建和磁盘设备名会有所不同，但 ZFS 操作的命令是一样的。 为实验磁盘创建分区 { 为实验磁盘创建分区} 首先创建实验用的 ZFS 池。这里用 USB 磁盘 da1 做实验。 准备一块带 GPT 标签的磁盘。 创建一个 4GB 的分区。 确认创建好的分区。 创建 ZFS 池 { 创建 zfs 池} 通常，创建 ZFS 池时会用 等选项启用压缩，以节省磁盘空间；但本次实验要写入零数据，所以不指定。因为一旦启用压缩，数据会被压缩，就不会按原始大小实际写入了。 确认创建好的 ZFS 池。 写入虚拟数据 { 写入虚拟数据} Scrub 只检查已写入数据部分的完整性。为了破坏已写入的数据，先创建一个内容为零\nZFS 池破坏实验 {#zfs-池破坏实验}\n引言 {#引言}\n为实验磁盘创建分区 {#为实验磁盘创建分区}\n创建 ZFS 池 {#创建-zfs-池}\n写入虚拟数据 {#写入虚拟数据}\n故意破坏数据以制造不一致 {#故意破坏数据以制造不一致}\n检查是否损坏 {#检查是否损坏}\n修复损坏部分并确认 {#修复损坏部分并确认}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# ZFS 池破坏实验 {#zfs-池破坏实验}

- 原文：[ZFS プールを 壊 してみた](https://qiita.com/belgianbeer/items/477de8ddc64787442c0b)
- 作者：みんみん
- 最后更新于 2022-12-08

## 引言 {#引言}

ZFS 文件系统本身就内置了校验和机制，读取数据时会不断核对校验和与数据是否一致，检查数据有没有损坏。

执行命令 `zpool scrub` 后，会读出所有已写入的数据，逐一与校验和核对。如果 scrub 发现错误，只要配置具备冗余性（如镜像或 RAID-Z 等），错误就会自动修复。

在这里，我们故意在 ZFS 管理范围之外改写数据，制造校验和不一致，从而引发数据错误。

本实验在 FreeBSD 上进行。如果在 Ubuntu 等 Linux 系统上使用 ZFS，分区创建和磁盘设备名会有所不同，但 ZFS 操作的命令是一样的。


## 为实验磁盘创建分区 {#为实验磁盘创建分区}

首先创建实验用的 ZFS 池。这里用 USB 磁盘 da1 做实验。

准备一块带 GPT 标签的磁盘。

```sh,label=sh
$ gpart create -s gpt da1
```

创建一个 4GB 的分区。

```sh,label=sh
$ gpart add -t freebsd-zfs -a 4k -s 4g -l ttt da1
```

确认创建好的分区。

```sh,label=sh
$ gpart show da1
=>       40  312581728  da1  GPT  (149G)
         40    8388608    1  freebsd-zfs  (4.0G)
    8388648  304193120       - free -  (145G)

$ gpart show -l da1
=>       40  312581728  da1  GPT  (149G)
         40    8388608    1  ttt  (4.0G)
    8388648  304193120       - free -  (145G)
```

## 创建 ZFS 池 {#创建-zfs-池}

通常，创建 ZFS 池时会用 `-O compression=lz4` 等选项启用压缩，以节省磁盘空间；但本次实验要写入零数据，所以不指定。因为一旦启用压缩，数据会被压缩，就不会按原始大小实际写入了。

```sh,label=sh
$ zpool create -O atime=off ztest gpt/ttt
```

确认创建好的 ZFS 池。

```sh,label=sh
$ zpool status ztest
  pool: ztest
 state: ONLINE
config:

        NAME        STATE     READ WRITE CKSUM
        ztest       ONLINE       0     0     0
          gpt/ttt   ONLINE       0     0     0

errors: No known data errors
```

## 写入虚拟数据 {#写入虚拟数据}

Scrub 只检查已写入数据部分的完整性。为了破坏已写入的数据，先创建一个内容为零的文件。

进入 ZFS 池内的目录。

```sh,label=sh
$ cd /ztest
```

使用 `dd` 命令从 `/dev/zero` 读取虚拟数据（即零数据）并填充整个池。

```sh,label=sh
$ dd if=/dev/zero of=dummy bs=4m
dd: dummy: No space left on device
928+0 records in
927+1 records out
3891134464 bytes transferred in 157.300331 secs (24736976 bytes/sec)
$
```

可以看到，池已被填满。这里为了查看块数，特意加了 `-b` 选项。

```sh,label=sh
$ df -b /ztest
Filesystem 512-blocks    Used Avail Capacity  Mounted on
ztest         7601024 7601024     0   100%    /ztest
```

## 故意破坏数据以制造不一致 {#故意破坏数据以制造不一致}

池已填满后，我们来故意制造 ZFS 校验和错误。通过 ZFS 本身修改是破坏不了数据的，所以这里绕过 ZFS，从外部直接向磁盘写入垃圾数据。

首先导出池。

```sh,label=sh
$ zpool export ztest
```

接着在该分区的任意位置写入一个区块的垃圾数据。

```sh,label=sh
$ dd if=/dev/random of=/dev/gpt/ttt count=1 oseek=4000000
1+0 records in
1+0 records out
512 bytes transferred in 0.382043 secs (1340 bytes/sec)
$
```


## 检查是否损坏 {#检查是否损坏}

导入池并尝试读取之前创建的文件

```sh,label=sh
$ zpool import ztest
$ cat /ztest/dummy > /dev/null
cat: /ztest/dummy: Input/output error
$
```

如上所示，发生了错误。池的状态如下，乍一看似乎没有错误。

```sh,label=sh
$ zpool status ztest
  pool: ztest
 state: ONLINE
config:

        NAME        STATE     READ WRITE CKSUM
        ztest       ONLINE       0     0     0
          gpt/ttt   ONLINE       0     0     0

errors: No known data errors
$
```

尝试执行 scrub。

```sh,label=sh
$ zpool scrub ztest
$ zpool status ztest
  pool: ztest
 state: ONLINE
  scan: scrub in progress since Mon Aug 29 18:17:33 2022
        3.62G scanned at 412M/s, 550M issued at 61.1M/s, 3.62G total
        0B repaired, 14.81% done, 00:00:51 to go
config:

        NAME        STATE     READ WRITE CKSUM
        ztest       ONLINE       0     0     0
          gpt/ttt   ONLINE       0     0     0

errors: No known data errors
$ 
```

等待 scrub 结束后，用 status 确认。

```sh,label=sh
$ zpool status ztest
  pool: ztest
 state: ONLINE
status: One or more devices has experienced an error resulting in data
        corruption.  Applications may be affected.
action: Restore the file in question if possible.  Otherwise restore the
        entire pool from backup.
   see: https://openzfs.github.io/openzfs-docs/msg/ZFS-8000-8A
  scan: scrub repaired 0B in 00:01:05 with 1 errors on Mon Aug 29 18:18:32 2022
config:

        NAME        STATE     READ WRITE CKSUM
        ztest       ONLINE       0     0     0
          gpt/ttt   ONLINE       0     0     2

errors: 1 data errors, use '-v' for a list
$
```

可以看到，CKSUM 出现了错误。实际损坏的文件可以用 `-v` 选项确认。

```sh,label=sh
$ zpool status -v ztest
  pool: ztest
 state: ONLINE
status: One or more devices has experienced an error resulting in data
        corruption.  Applications may be affected.
action: Restore the file in question if possible.  Otherwise restore the
        entire pool from backup.
   see: https://openzfs.github.io/openzfs-docs/msg/ZFS-8000-8A
  scan: scrub repaired 0B in 00:01:05 with 1 errors on Mon Aug 29 18:18:32 2022
config:

        NAME        STATE     READ WRITE CKSUM
        ztest       ONLINE       0     0     0
          gpt/ttt   ONLINE       0     0     2

errors: Permanent errors have been detected in the following files:

        /ztest/dummy
$
```


重新读取 `/ztest/dummy` 时，错误依旧存在。

```sh,label=sh
$ cat /ztest/dummy > /dev/null
cat: /ztest/dummy: Input/output error
$
```

## 修复损坏部分并确认 {#修复损坏部分并确认}

接下来，往损坏的位置重新写入 0，试着把数据恢复原状。

```sh,label=sh
$ zpool export ztest
$ dd if=/dev/zero of=/dev/gpt/ttt count=1 oseek=4000000
1+0 records in
1+0 records out
512 bytes transferred in 0.382715 secs (1338 bytes/sec)
$
```

这样应该已经把原数据写回去了，再读取一次。

```sh,label=sh
$ zpool import ztest
$ cat /ztest/dummy > /dev/null
$
```

如上所示，读取成功且没有错误。虽然 `zpool status` 中的错误信息依然存在，但 CKSUM 的错误计数已经变为 0。

```sh,label=sh
$ zpool status ztest
  pool: ztest
 state: ONLINE
status: One or more devices has experienced an error resulting in data
        corruption.  Applications may be affected.
action: Restore the file in question if possible.  Otherwise restore the
        entire pool from backup.
   see: https://openzfs.github.io/openzfs-docs/msg/ZFS-8000-8A
  scan: scrub repaired 0B in 00:01:05 with 1 errors on Mon Aug 29 18:18:32 2022
config:

        NAME        STATE     READ WRITE CKSUM
        ztest       ONLINE       0     0     0
          gpt/ttt   ONLINE       0     0     0

errors: 1 data errors, use '-v' for a list
$
```

重新执行 scrub

```sh,label=sh
$ zpool scrub ztest
```

scrub 完成后，检查池的状态。

```sh,label=sh
$ zpool status ztest
  pool: ztest
 state: ONLINE
  scan: scrub repaired 0B in 00:01:05 with 0 errors on Mon Aug 29 18:34:27 2022
config:

        NAME        STATE     READ WRITE CKSUM
        ztest       ONLINE       0     0     0
          gpt/ttt   ONLINE       0     0     0

errors: No known data errors
$
```

如上所示，错误已消失。
