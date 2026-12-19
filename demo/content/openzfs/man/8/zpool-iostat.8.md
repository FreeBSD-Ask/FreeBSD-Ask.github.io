+++
title = "zpool-iostat(8)"
template = "page.html"
weight = 153
date = 2026-10-20T20:34:13+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-iostat.8.md"
nav_key = "openzfs/man/8/zpool-iostat.8"
edit_path = "man/8/zpool-iostat.8.md"
updated = "2026-10-20T20:34:13+08:00"
prev = { title = "zpool-initialize(8)", path = "@/openzfs/man/8/zpool-initialize.8.md" }
next = { title = "zpool-labelclear(8)", path = "@/openzfs/man/8/zpool-labelclear.8.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "zpool-iostat(8)\nzpool iostat(8) { zpool iostat 8} 名称 { 名称} — 显示 ZFS 存储池的逻辑 I/O 统计信息 概述 { 概述} 说明 { 说明} 显示给定池/vdev 的逻辑 I/O 统计信息。物理 I/O 统计信息可通过 iostat(1) 观察。如果写入位置相邻，它们可能会合并为一次更大的操作。根据 vdev 冗余级别的不同，还可能产生额外的 I/O。要过滤输出，可以传入一个池名列表、某个池及其中的 vdev 列表，或任意池中任意 vdev 的列表。如果未指定任何对象，则显示系统中每个池的统计信息。指定 时，统计信息每隔 秒打印一次，直到被终止。如果指定了 标志，表头只显示一次，否则会周期性显示。如果指定了 ，则打印 份报告后命令退出。无论是否传入 与 ，第一份报告始终是自启动以来的平均每秒统计信息。不过，可以用 标志抑制这一行为。另请注意，报告中打印的 、 、 等单位以 1024 为基数。要获得原始值，请使用 标志。 { c 脚本1 脚本2} 在每个 vdev 上运行一个（或多个）脚本，并将输出作为新的一列包含在 的输出中。用户可以运行其 目录或系统 目录中的任何脚本。脚本名不得包含斜杠（ ）字符。可以通过设置 环境变量来覆盖默认搜索路径。特权用户只有在设置了 环境变量时才能运行 。如果某个脚本需要使用特权命令（如 smartctl(8)），建议你在\nzpool-iostat(8) {#zpool-iostat-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-c 脚本1[,脚本2,…]` {#c-脚本1-脚本2}\n`VDEV_PATH` {#vdev-path}\n`VDEV_UPATH` {#vdev-upath}\n`VDEV_ENC_SYSFS_PATH` {#vdev-enc-sysfs-path}\n`-T u|d` {#t-u-d}\n`-g` {#g}\n`-H` {#h}\n`-L` {#l}\n`-n` {#n}\n`-p` {#p}\n`-P` {#p-1}\n`-r` {#r}\n`-v` {#v}\n`-y` {#y}\n`-w` {#w}\n`total_wait` {#total-wait}\n`disk_wait` {#disk-wait}\n`syncq_wait` {#syncq-wait}\n`asyncq_wait` {#asyncq-wait}\n`scrub` {#scrub}\n`rebuild` {#rebuild}\n`-l` {#l-1}\n`total_wait` {#total-wait-1}\n`disk_wait` {#disk-wait-1}\n`syncq_wait` {#syncq-wait-1}\n`asyncq_wait` {#asyncq-wait-1}\n`scrub` {#scrub-1}\n`trim` {#trim}\n`rebuild` {#rebuild-1}\n`-q` {#q}\n`syncq_read/write` {#syncq-read-write}\n`asyncq_read/write` {#asyncq-read-write}\n`scrubq_read` {#scrubq-read}\n`trimq_write` {#trimq-write}\n`rebuildq_write` {#rebuildq-write}\n示例 {#示例}\n示例 13：向 ZFS 池添加缓存设备 {#示例-13-向-zfs-池添加缓存设备}\nzpool add pool cache sdc sdd\nzpool iostat -v pool 5\n示例 16：添加输出列 {#示例-16-添加输出列}\nzpool status -c vendor,model,size\nzpool iostat -vc size\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-iostat(8) {#zpool-iostat-8}

## 名称 {#名称}

`zpool-iostat` — 显示 ZFS 存储池的逻辑 I/O 统计信息

## 概述 {#概述}

```sh,label=sh
zpool iostat [[[-c 脚本] [-lq]]|-rw] [-T u|d] [-ghHLnpPvy] [[池名…]|[池名 vdev…]|vdev…] [间隔 [次数]]
```

## 说明 {#说明}

显示给定池/vdev 的逻辑 I/O 统计信息。物理 I/O 统计信息可通过 iostat(1) 观察。如果写入位置相邻，它们可能会合并为一次更大的操作。根据 vdev 冗余级别的不同，还可能产生额外的 I/O。要过滤输出，可以传入一个池名列表、某个池及其中的 vdev 列表，或任意池中任意 vdev 的列表。如果未指定任何对象，则显示系统中每个池的统计信息。指定 `interval` 时，统计信息每隔 `interval` 秒打印一次，直到被终止。如果指定了 `-n` 标志，表头只显示一次，否则会周期性显示。如果指定了 `count`，则打印 `count` 份报告后命令退出。无论是否传入 `interval` 与 `count`，第一份报告始终是自启动以来的平均每秒统计信息。不过，可以用 `-y` 标志抑制这一行为。另请注意，报告中打印的 `K`、`M`、`G` 等单位以 1024 为基数。要获得原始值，请使用 `-p` 标志。

### `-c 脚本1[,脚本2,…]` {#c-脚本1-脚本2}

在每个 vdev 上运行一个（或多个）脚本，并将输出作为新的一列包含在 `zpool iostat` 的输出中。用户可以运行其 `~/.zpool.d` 目录或系统 `/etc/zfs/zpool.d` 目录中的任何脚本。脚本名不得包含斜杠（`/`）字符。可以通过设置 `ZPOOL_SCRIPTS_PATH` 环境变量来覆盖默认搜索路径。特权用户只有在设置了 `ZPOOL_SCRIPTS_AS_ROOT` 环境变量时才能运行 `-c`。如果某个脚本需要使用特权命令（如 smartctl(8)），建议你在 `/etc/sudoers` 中授予该用户访问权限。

如果不带脚本名传入 `-c`，则会打印所有脚本的列表。`-c` 还会启用详细模式（`-v`）。

脚本输出应采用 `name=value` 的形式。列名被设为 `name`，值被设为 `value`。可以使用多行输出多列。第一行不符合 `name=value` 格式的输出会不带列标题显示，其后不再显示任何输出。这可用于打印错误消息。空白或 NULL 值会打印为 `-`，以便输出能被 AWK 处理。

在运行每个脚本之前会设置以下环境变量：

#### `VDEV_PATH` {#vdev-path}

vdev 的完整路径。

#### `VDEV_UPATH` {#vdev-upath}

vdev 的底层路径（`/dev/sd*`）。用于 device mapper、多路径或分区的 vdev。

#### `VDEV_ENC_SYSFS_PATH` {#vdev-enc-sysfs-path}

vdev 所在机箱（如有）的 sysfs 路径。

### `-T u|d` {#t-u-d}

显示时间戳。指定 `u` 使用时间内部表示的可打印形式，参见 time(1)。指定 `d` 使用标准日期格式，参见 date(1)。

### `-g` {#g}

显示 vdev 的 GUID 而非通常的设备名。这些 GUID 可以在 zpool detach/offline/remove/replace 命令中代替设备名使用。

### `-H` {#h}

脚本模式。不显示表头，并改用单个制表符而不是任意数量的空格分隔字段。

### `-L` {#l}

显示 vdev 的真实路径，解析所有符号链接。无论打开设备时使用的是 `/dev/disk/` 下的哪个路径，都可以用它查找当前的块设备名。

### `-n` {#n}

传入时只打印一次表头。

### `-p` {#p}

以可解析（精确）值显示数字。时间值以纳秒为单位。

### `-P` {#p-1}

显示 vdev 的完整路径，而不是只有路径的最后一个组成部分。可以与 `-L` 标志配合使用。

### `-r` {#r}

打印叶 vdev 的 I/O 请求大小直方图。其中包括单个 I/O（ind）与聚合 I/O（agg）的直方图。这些统计信息可用于观察 I/O 聚合的效果。请注意，TRIM I/O 可能超过 16M，但会按 16M 计算。

### `-v` {#v}

详细统计信息。除池范围的统计信息外，还会报告池中各个 vdev 的使用统计信息。

### `-y` {#y}

通常输出的第一行报告自启动以来的统计信息：抑制该行。

### `-w` {#w}

显示延迟直方图：

#### `total_wait` {#total-wait}

总 I/O 时间（排队时间 + 磁盘 I/O 时间）。

#### `disk_wait` {#disk-wait}

磁盘 I/O 时间（读写磁盘的时间）。

#### `syncq_wait` {#syncq-wait}

I/O 在同步优先级队列中花费的时间。不包含磁盘时间。

#### `asyncq_wait` {#asyncq-wait}

I/O 在异步优先级队列中花费的时间。不包含磁盘时间。

#### `scrub` {#scrub}

I/O 在 scrub 队列中花费的时间。不包含磁盘时间。

#### `rebuild` {#rebuild}

I/O 在重建队列中花费的时间。不包含磁盘时间。

### `-l` {#l-1}

包含平均延迟统计信息：

#### `total_wait` {#total-wait-1}

平均总 I/O 时间（排队时间 + 磁盘 I/O 时间）。

#### `disk_wait` {#disk-wait-1}

平均磁盘 I/O 时间（读写磁盘的时间）。

#### `syncq_wait` {#syncq-wait-1}

I/O 在同步优先级队列中花费的平均时间。不包含磁盘时间。

#### `asyncq_wait` {#asyncq-wait-1}

I/O 在异步优先级队列中花费的平均时间。不包含磁盘时间。

#### `scrub` {#scrub-1}

在 scrub 队列中的平均排队时间。不包含磁盘时间。

#### `trim` {#trim}

在 trim 队列中的平均排队时间。不包含磁盘时间。

#### `rebuild` {#rebuild-1}

在重建队列中的平均排队时间。不包含磁盘时间。

### `-q` {#q}

包含活动队列统计信息。每个优先级队列都有待处理（`pend`）与活动（`activ`）的 I/O 请求。待处理请求正在等待发往磁盘，活动请求已发往磁盘并正在等待完成。这些统计信息按优先级队列细分：

#### `syncq_read/write` {#syncq-read-write}

同步优先级队列中的当前条目数。

#### `asyncq_read/write` {#asyncq-read-write}

异步优先级队列中的当前条目数。

#### `scrubq_read` {#scrubq-read}

scrub 队列中的当前条目数。

#### `trimq_write` {#trimq-write}

trim 队列中的当前条目数。

#### `rebuildq_write` {#rebuildq-write}

重建队列中的当前条目数。

所有队列统计信息都是对队列中条目数的瞬时测量。如果指定了间隔，则测量值取自该间隔的末尾。

## 示例 {#示例}

### 示例 13：向 ZFS 池添加缓存设备 {#示例-13-向-zfs-池添加缓存设备}

以下命令向 ZFS 存储池添加两块磁盘用作缓存设备：

```sh,label=sh
# zpool add pool cache sdc sdd
```

添加后，缓存设备会逐渐填满来自主内存的内容。视缓存设备的大小而定，填满可能需要一个多小时。可以使用 `iostat` 子命令监控容量与读取情况，如下所示：

```sh,label=sh
# zpool iostat -v pool 5
```

### 示例 16：添加输出列 {#示例-16-添加输出列}

可以使用 `-c` 向 `zpool status` 与 `zpool iostat` 的输出添加额外的列。

```sh,label=sh
# zpool status -c vendor,model,size
   NAME     STATE  READ WRITE CKSUM vendor  model        size
   tank     ONLINE 0    0     0
   mirror-0 ONLINE 0    0     0
   U1       ONLINE 0    0     0     SEAGATE ST8000NM0075 7.3T
   U10      ONLINE 0    0     0     SEAGATE ST8000NM0075 7.3T
   U11      ONLINE 0    0     0     SEAGATE ST8000NM0075 7.3T
   U12      ONLINE 0    0     0     SEAGATE ST8000NM0075 7.3T
   U13      ONLINE 0    0     0     SEAGATE ST8000NM0075 7.3T
   U14      ONLINE 0    0     0     SEAGATE ST8000NM0075 7.3T

# zpool iostat -vc size
              capacity     operations     bandwidth
pool        alloc   free   read  write   read  write  size
----------  -----  -----  -----  -----  -----  -----  ----
rpool       14.6G  54.9G      4     55   250K  2.69M
  sda1      14.6G  54.9G      4     55   250K  2.69M   70G
----------  -----  -----  -----  -----  -----  -----  ----
```

## 参考文献 {#参考文献}

iostat(1)、smartctl(8)、zpool-list(8)、zpool-status(8)

2024 年 1 月 29 日
