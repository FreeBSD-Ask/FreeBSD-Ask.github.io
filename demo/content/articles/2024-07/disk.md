+++
title = "通过替换 ZFS 镜像池中的磁盘来扩容"
template = "page.html"
weight = 67
date = 2026-12-17T15:12:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2024-07/disk.md"
nav_key = "articles/2024-07/disk"
edit_path = "2024-07/disk.md"
updated = "2026-12-17T15:12:15+08:00"
prev = { title = "使用 BIOS 引导和 UEFI 引导的 GPT 分区的区别和制作方法", path = "@/articles/2024-07/uefi.md" }
next = { title = "通过将 ZFS 池构建为镜像结构，消除异常数据的影响", path = "@/articles/2024-07/zfs.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 40, 42, 59, 139, 257]
critical_text = "通过替换 ZFS 镜像池中的磁盘来扩容\n通过替换 ZFS 镜像池中的磁盘来扩容 { 通过替换 zfs 镜像池中的磁盘来扩容} 原文链接：ZFS ミラープールのディスク 交換 による 容量増設 作者：みんみん 上次更新于 2023 年 07 月 16 日 引言 { 引言} 自家服务器的硬盘使用量已经超过 80%[1]，而且这批硬盘已经用了 10 多年，想想还是换掉更稳妥，于是买了新硬盘换上。本文记录的就是实际更换的过程。 另外，笔者的服务器操作系统是 FreeBSD，但即便是在 Linux 上使用 ZFS，ZFS 相关操作也是一样的（笔者在 Linux 上也用 ZFS）。 服务器存储结构 { 服务器存储结构} 目标服务器的操作系统是 FreeBSD，存储方面接了一块系统用的固态硬盘（256GB）和两块数据用的硬盘（2TB），全部由 ZFS 构成。这两块硬盘为了保护数据组成了 ZFS 镜像（mirror），所以虽然是两块，容量却只相当于一块。这次要把这两块 2TB 硬盘分别换成 6TB。 更换前的检查 { 更换前的检查} 动手更换之前，先确认当前状态。用 查看硬盘使用量等，结果如下： zroot 是系统用的 SSD，zvol0 则是这次要更换的硬盘，可以看出 ZFS 镜像的用量已经达到 82%。 可以通过 或 命令查看更详细的配置： 由此可见，镜像由 ndisk1 和 ndisk2 两个硬盘分区组成。三块存储设备分别是 ad\n通过替换 ZFS 镜像池中的磁盘来扩容 {#通过替换-zfs-镜像池中的磁盘来扩容}\n引言 {#引言}\n服务器存储结构 {#服务器存储结构}\n更换前的检查 {#更换前的检查}\n镜像结构下的硬盘更换步骤 {#镜像结构下的硬盘更换步骤}\n更换硬盘与数据同步 {#更换硬盘与数据同步}\nZFS 镜像中硬盘更换时的注意事项 {#zfs-镜像中硬盘更换时的注意事项}\n更换第一块硬盘 {#更换第一块硬盘}\n创建更换用的分区 {#创建更换用的分区}\n同步第一块硬盘的数据 {#同步第一块硬盘的数据}\n第二块硬盘的同步 {#第二块硬盘的同步}\ngpart create -s gpt ada2\ngpart show ada2\ngpart add -t freebsd-zfs -a 4k -l sdisk2 ada2\ngpart show ada2\ngpart show -l ada2\n```\n容量的扩展 {#容量的扩展}\n交换完成后 {#交换完成后}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 通过替换 ZFS 镜像池中的磁盘来扩容 {#通过替换-zfs-镜像池中的磁盘来扩容}

- 原文链接：[ZFS ミラープールのディスク 交換 による 容量増設](https://qiita.com/belgianbeer/items/8df197588462cd7f6b45)
- 作者：みんみん
- 上次更新于 2023 年 07 月 16 日

## 引言 {#引言}

自家服务器的硬盘使用量已经超过 80%[1]，而且这批硬盘已经用了 10 多年，想想还是换掉更稳妥，于是买了新硬盘换上。本文记录的就是实际更换的过程。

另外，笔者的服务器操作系统是 FreeBSD，但即便是在 Linux 上使用 ZFS，ZFS 相关操作也是一样的（笔者在 Linux 上也用 ZFS）。

## 服务器存储结构 {#服务器存储结构}

目标服务器的操作系统是 FreeBSD，存储方面接了一块系统用的固态硬盘（256GB）和两块数据用的硬盘（2TB），全部由 ZFS 构成。这两块硬盘为了保护数据组成了 ZFS 镜像（mirror），所以虽然是两块，容量却只相当于一块。这次要把这两块 2TB 硬盘分别换成 6TB。

## 更换前的检查 {#更换前的检查}

动手更换之前，先确认当前状态。用 `zpool list` 查看硬盘使用量等，结果如下：

```sh,label=sh
$ zpool list
NAME    SIZE  ALLOC   FREE  CKPOINT  EXPANDSZ   FRAG    CAP  DEDUP  HEALTH  ALTROOT
zroot   228G  16.8G   211G        -         -    12%     7%  1.00x  ONLINE  -
zvol0  1.81T  1.49T   333G        -         -     5%    82%  1.00x  ONLINE  -
$
```

zroot 是系统用的 SSD，zvol0 则是这次要更换的硬盘，可以看出 ZFS 镜像的用量已经达到 82%。

可以通过 `zpool list -v` 或 `zpool status` 命令查看更详细的配置：

```sh,label=sh
$ zpool list -v zvol0
NAME             SIZE  ALLOC   FREE  CKPOINT  EXPANDSZ   FRAG    CAP  DEDUP    HEALTH  
zvol0           1.81T  1.49T   333G        -         -     5%    82%  1.00x    ONLINE  -
  mirror-0      1.81T  1.49T   333G        -         -     5%  82.1%      -    ONLINE
    gpt/ndisk2      -      -      -        -         -      -      -      -    ONLINE
    gpt/ndisk1      -      -      -        -         -      -      -      -    ONLINE
$
```

```sh,label=sh
$ zpool status zvol0
  pool: zvol0
 state: ONLINE
  scan: scrub repaired 0B in 05:36:58 with 0 errors on Tue Jan 17 08:40:57 2023
config:

        NAME            STATE     READ WRITE CKSUM
        zvol0           ONLINE       0     0     0
          mirror-0      ONLINE       0     0     0
            gpt/ndisk2  ONLINE       0     0     0
            gpt/ndisk1  ONLINE       0     0     0

errors: No known data errors
$
```

由此可见，镜像由 ndisk1 和 ndisk2 两个硬盘分区组成。三块存储设备分别是 ada0（SSD）、ada1（硬盘）、ada2（硬盘）。硬盘的分区信息如下：

```sh,label=sh
$ gpart show ada1 ada2
=>        40  3907029088  ada1  GPT  (1.8T)
          40  3907029088     1  freebsd-zfs  (1.8T)

=>        40  3907029088  ada2  GPT  (1.8T)
          40  3907029088     1  freebsd-zfs  (1.8T)

$ gpart show -l ada1 ada2
=>        40  3907029088  ada1  GPT  (1.8T)
          40  3907029088     1  ndisk1  (1.8T)

=>        40  3907029088  ada2  GPT  (1.8T)
          40  3907029088     1  ndisk2  (1.8T)

$
```

可以看出，ada1、ada2 都是 GPT，ada1 的 ZFS 分区命名为 ndisk1，ada2 的则命名为 ndisk2。

## 镜像结构下的硬盘更换步骤 {#镜像结构下的硬盘更换步骤}

不限于 ZFS，凡是镜像（RAID 1）结构的硬盘，要两块都换掉，大致有两种做法：

- 使用新的硬盘构建镜像，然后从现有镜像中复制数据，复制完成后再更换硬盘。或者先更换硬盘，再从原硬盘复制数据。
- 更换其中一块硬盘，利用镜像功能同步数据，完成后再更换另一块硬盘并重新同步数据。

第一种方法只需复制一次数据，但要同时接上 3 块或 4 块硬盘，得留意 SATA 接口够不够。硬盘也可以用 USB 连接，不过 USB 2.0 速度慢、复制耗时长，所以最好用 USB 3.0。

笔者选择了后一种，即一块一块更换。这样换硬盘时另说，至少在同步期间（虽然性能会下降）服务器还能照常使用，这是一大优点。

## 更换硬盘与数据同步 {#更换硬盘与数据同步}

### ZFS 镜像中硬盘更换时的注意事项 {#zfs-镜像中硬盘更换时的注意事项}

更换 ZFS 镜像中的硬盘时，有一点很重要：**更换前最好不要对 ZFS 池执行操作，例如 `zpool detach zvol0 gpt/ndisk2`**。因为用 `zpool detach` 把 ndisk2 从池中分离后，ndisk2 上的数据就会被视为已擦除。万一在与新硬盘同步数据期间，ndisk1 读取出错，就再也换不回 ndisk2 重新同步了 [2]。如果只是断电拆下 ndisk2，ndisk2 上的数据仍与 ndisk1 相同，万一出问题还能用 ndisk2 重来。

### 更换第一块硬盘 {#更换第一块硬盘}

首先更换第一块硬盘，即拆下包含 ndisk2 分区的硬盘。关机并切断电源后，取下旧硬盘并连接新硬盘，然后重新开机。

启动后，检查 zvol0 的状态：

```sh,label=sh
$ zpool list
NAME    SIZE  ALLOC   FREE  CKPOINT  EXPANDSZ   FRAG    CAP  DEDUP    HEALTH  ALTROOT
zroot   228G  16.8G   211G        -         -    12%     7%  1.00x    ONLINE  -
zvol0  1.81T  1.49T   333G        -         -     5%    82%  1.00x  DEGRADED  -
$
```

```sh,label=sh
$ zpool status zvol0
  pool: zvol0
 state: DEGRADED
status: One or more devices could not be opened.  Sufficient replicas exist for
        the pool to continue functioning in a degraded state.
action: Attach the missing device and online it using 'zpool online'.
   see: https://openzfs.github.io/openzfs-docs/msg/ZFS-8000-2Q
  scan: scrub repaired 0B in 05:36:58 with 0 errors on Tue Jan 17 08:40:57 2023
config:

        NAME                      STATE     READ WRITE CKSUM
        zvol0                     DEGRADED     0     0     0
          mirror-0                DEGRADED     0     0     0
            12897545936258916783  UNAVAIL      0     0     0  was /dev/gpt/ndisk2
            gpt/ndisk1            ONLINE       0     0     0

errors: No known data errors
$
```

两块硬盘本应组成镜像，但一侧的 gpt/ndisk2 不见了，只剩一块，所以 HEALTH 和 STATE 都显示为 DEGRADED（降级）。另外，在 `zpool status` 中，表示构成的 `config:` 部分里 gpt/ndisk2 消失了，取而代之的是一个 ID（“12897545936258916783”），行尾还标着 “was /dev/gpt/ndisk2”。这个 ID 后面会用到。

### 创建更换用的分区 {#创建更换用的分区}

准备更换用的硬盘：先用 GPT 初始化，再创建一个 ZFS 分区。

首先，用 GPT 初始化硬盘：

```sh,label=sh
$ gpart show ada1
gpart: No such geom: ada1.
$ gpart create -s gpt ada1
ada1 created
$ gpart show ada1
=>         40  11721045088  ada1  GPT  (5.5T)
           40  11721045088        - free -  (5.5T)

$
```

接下来分配 ZFS 用的分区。为了与旧分区区分，新分区命名为 `sdisk1`。

```sh,label=sh
$ gpart add -t freebsd-zfs -a 4k -l sdisk1 ada1
ada1p1 added
$ gpart show ada1
=>         40  11721045088  ada1  GPT  (5.5T)
           40  11721045088     1  freebsd-zfs  (5.5T)

$ gpart show -l ada1
=>         40  11721045088  ada1  GPT  (5.5T)
           40  11721045088     1  sdisk1  (5.5T)

$
```

### 同步第一块硬盘的数据 {#同步第一块硬盘的数据}

新分区准备好了，接下来用 `sdisk1` 替换旧的 `ndisk2`。这一操作用 `zpool replace` 完成。

通常，`zpool replace` 的旧设备参数应指定池中现有的设备，但这次硬盘已经被拆下，该设备不存在了。这种情况下，就指定 `zpool status zvol0` 中显示的 ID。

```sh,label=sh
$ zpool replace zvol0 12897545936258916783 gpt/sdisk1
$
```

这样，就开始从 ndisk1 向 sdisk1 同步镜像数据。

同步在后台进行，如前所述，这期间服务器可以照常使用。数据量约有 1.5TB，同步要花不少时间；这期间看不到状态，多少会让人不安。好在 ZFS 可以用 `zpool status` 查看进度，从而大致估算结束时间。

```sh,label=sh
$ zpool status zvol0
  pool: zvol0
 state: DEGRADED
status: One or more devices is currently being resilvered.  The pool will
        continue to function, possibly in a degraded state.
action: Wait for the resilver to complete.
  scan: resilver in progress since Sat Jan 28 14:25:44 2023
        12.8G scanned at 596M/s, 600K issued at 27.3K/s, 1.49T total
        0B resilvered, 0.00% done, no estimated completion time
config:

        NAME                        STATE     READ WRITE CKSUM
        zvol0                       DEGRADED     0     0     0
          mirror-0                  DEGRADED     0     0     0
            replacing-0             DEGRADED     0     0     0
              12897545936258916783  UNAVAIL      0     0     0  was /dev/gpt/ndisk2
              gpt/sdisk1            ONLINE       0     0     0
            gpt/ndisk1              ONLINE       0     0     0

errors: No known data errors
$
```

`status:` 处会显示 `One or more devices is currently being resilvered`，说明正在 resilver（即同步）[3]。`action:` 处提示等待 resilver 结束。`scan:` 处会显示已处理的数据量和预计时间；但同步刚开始时，如 `no estimated completion time` 所示，还无法估算完成时间，所以不予显示。

稍等片刻，预计时间会逐渐显示出来，但根据经验，这个阶段的估算完全靠不住。

例如，刚开始时，你可能会看到类似下面的输出：

```sh,label=sh
$ zpool status zvol0
===== <省略> =====
  scan: resilver in progress since Sat Jan 28 14:25:44 2023
        265G scanned at 664M/s, 6.51G issued at 16.3M/s, 1.49T total
        6.51G resilvered, 0.43% done, 1 days 02:27:43 to go
===== <省略> =====
$
```

再等一段时间后查看，显示距离完成还有约 14 小时：

```sh,label=sh
$ zpool status zvol0
===== <省略> =====
  scan: resilver in progress since Sat Jan 28 14:25:44 2023
        289G scanned at 488M/s, 18.6G issued at 31.4M/s, 1.49T total
        18.6G resilvered, 1.22% done, 13:38:30 to go
===== <省略> =====
$
```

一小时后查看时，预计时间已降到 6 小时左右，但第一块硬盘的同步最终花了约 15 个半小时。

以下是第一块硬盘同步完成时，检查 `zpool list` 和 `zpool status` 的结果：

```sh,label=sh
$ zpool list -v zvol0
NAME             SIZE  ALLOC   FREE  CKPOINT  EXPANDSZ   FRAG    CAP  DEDUP    HEALTH  ALTROOT
zvol0           1.81T  1.49T   333G        -         -     5%    82%  1.00x    ONLINE  -
  mirror-0      1.81T  1.49T   333G        -         -     5%  82.1%      -    ONLINE
    gpt/sdisk1      -      -      -        -         -      -      -      -    ONLINE
    gpt/ndisk1      -      -      -        -         -      -      -      -    ONLINE
$
```

```sh,label=sh
$ zpool status zvol0
  pool: zvol0
 state: ONLINE
  scan: resilvered 1.49T in 15:34:45 with 0 errors on Sun Jan 29 06:00:29 2023
config:

        NAME            STATE     READ WRITE CKSUM
        zvol0           ONLINE       0     0     0
          mirror-0      ONLINE       0     0     0
            gpt/sdisk1  ONLINE       0     0     0
            gpt/ndisk1  ONLINE       0     0     0

errors: No known data errors
$
```

HEALTH 和 STATE 都显示为 ONLINE，且没有出现任何错误，可以确认第一块硬盘的同步已经顺利完成。

### 第二块硬盘的同步 {#第二块硬盘的同步}

第二块硬盘的更换和同步步骤与第一块完全相同，因此这里只展示相关命令的执行和结果。

更换第二块硬盘并启动后。

```sh,label=sh
$ zpool status zvol0
  pool: zvol0
 state: DEGRADED
status: One or more devices could not be opened.  Sufficient replicas exist for
        the pool to continue functioning in a degraded state.
action: Attach the missing device and online it using 'zpool online'.
   see: https://openzfs.github.io/openzfs-docs/msg/ZFS-8000-2Q
  scan: resilvered 1.49T in 15:34:45 with 0 errors on Sun Jan 29 06:00:29 2023
config:

        NAME                      STATE     READ WRITE CKSUM
        zvol0                     DEGRADED     0     0     0
          mirror-0                DEGRADED     0     0     0
            gpt/sdisk1            ONLINE       0     0     0
            13953654332474917058  UNAVAIL      0     0     0  was /dev/gpt/ndisk1

errors: No known data errors
$
```

准备用于镜像的分区

```sh,label=sh
# gpart create -s gpt ada2
ada2 created
# gpart show ada2
=>         40  11721045088  ada2  GPT  (5.5T)
           40  11721045088        - free -  (5.5T)

# gpart add -t freebsd-zfs -a 4k -l sdisk2 ada2
ada2p1 added
# gpart show ada2
=>         40  11721045088  ada2  GPT  (5.5T)
           40  11721045088     1  freebsd-zfs  (5.5T)

# gpart show -l ada2
=>         40  11721045088  ada2  GPT  (5.5T)
           40  11721045088     1  sdisk2  (5.5T)

#

```

第二台同步开始

```sh,label=sh
$ zpool replace zvol0 13953654332474917058 gpt/sdisk2
$ zpool status zvol0
  pool: zvol0
 state: DEGRADED
status: One or more devices is currently being resilvered.  The pool will
        continue to function, possibly in a degraded state.
action: Wait for the resilver to complete.
  scan: resilver in progress since Sun Jan 29 13:38:15 2023
        12.8G scanned at 692M/s, 492K issued at 25.9K/s, 1.49T total
        0B resilvered, 0.00% done, no estimated completion time
config:

        NAME                        STATE     READ WRITE CKSUM
        zvol0                       DEGRADED     0     0     0
          mirror-0                  DEGRADED     0     0     0
            gpt/sdisk1              ONLINE       0     0     0
            replacing-1             DEGRADED     0     0     0
              13953654332474917058  UNAVAIL      0     0     0  was /dev/gpt/ndisk1
              gpt/sdisk2            ONLINE       0     0     0

errors: No known data errors
```

第二块的同步大约用了 14 个小时。

```sh,label=sh
$ zpool status zvol0
  pool: zvol0
 state: ONLINE
  scan: resilvered 1.49T in 14:11:00 with 0 errors on Mon Jan 30 03:49:15 2023
config:

        NAME            STATE     READ WRITE CKSUM
        zvol0           ONLINE       0     0     0
          mirror-0      ONLINE       0     0     0
            gpt/sdisk1  ONLINE       0     0     0
            gpt/sdisk2  ONLINE       0     0     0

errors: No known data errors
$
```

## 容量的扩展 {#容量的扩展}

换盘和同步虽然顺利结束，但还有事要做：目前只是换了硬盘，2TB → 6TB 的扩容并没有生效。

再看 `zvol0` 的容量，SIZE 仍是 1.81T，与更换前一样。但仔细看，EXPANDSZ 显示为 3.62T，也就是说还能再扩 3.62TB。

```sh,label=sh
$ zpool list zvol0
NAME    SIZE  ALLOC   FREE  CKPOINT  EXPANDSZ   FRAG    CAP  DEDUP    HEALTH  ALTROOT
zvol0  1.81T  1.49T   333G        -     3.62T     5%    82%  1.00x    ONLINE  -
$
```

控制扩容的就是 ZFS 池的 `autoexpand` 属性。先看当前值，默认为 `off`。

```sh,label=sh
$ zpool get autoexpand zvol0
NAME   PROPERTY    VALUE   SOURCE
zvol0  autoexpand  off     default
$
```

将 `autoexpand` 设置为 `on`。

```sh,label=sh
$ zpool set autoexpand=on zvol0
$ zpool get autoexpand zvol0
NAME   PROPERTY    VALUE   SOURCE
zvol0  autoexpand  on      local
$
```

但是，仅将 `autoexpand` 设置为 `on` 并不会改变容量。

```sh,label=sh
$ zpool list zvol0
NAME    SIZE  ALLOC   FREE  CKPOINT  EXPANDSZ   FRAG    CAP  DEDUP    HEALTH  ALTROOT
zvol0  1.81T  1.49T   333G        -     3.62T     5%    82%  1.00x    ONLINE  -
$
```

要扩展容量，需要在设置了 `autoexpand=on` 之后，执行 `zpool online -e`。

```sh,label=sh
$ zpool online -e zvol0
missing device name
usage:
        online [-e] <pool> <device> ...
$
```

忘了指定设备名，果然报错了 😅。不过 `zpool online` 本来就必须指定设备名，这倒理所当然；我倒是觉得用 `-e` 选项时不给设备名也可以。总之，`zpool online -e` 只要指定池内任意一个设备名就能正常执行。

重新指定设备名并执行后，容量扩展到了 5.45TB [4]。

```sh,label=sh
$ zpool online -e zvol0 gpt/sdisk1
$ zpool list zvol0
NAME    SIZE  ALLOC   FREE  CKPOINT  EXPANDSZ   FRAG    CAP  DEDUP    HEALTH  ALTROOT
zvol0  5.45T  1.49T  3.97T        -         -     1%    27%  1.00x    ONLINE  -
$
```

这次是换完硬盘才修改 `autoexpand` 属性；如果在更换前就设好，第二块硬盘同步完成时容量就会自动扩展。另外，`autoexpand` 不只适用于镜像，在 RAIDZ 等结构中也同样可用。

**2023-07-16 补充**：有人指出，用 `zpool online -e` 扩容时其实不需要设置 `autoexpand` 属性。`autoexpand` 本来是用来自动扩容的设置。

## 交换完成后 {#交换完成后}

换了新硬盘后传输速度提高，能明显感到整体性能的提升。CPU 虽然已经用了 10 多年，但主要用途是文件服务器，看来还能再用一阵子。

---

1. ZFS 采用 Copy on Write 方式更新数据，因此空闲空间不足时，性能往往比其他文件系统下降得厉害（在硬盘上尤其明显），所以把容量用到极限并非上策。至于用到多少会掉多少性能，取决于工作集，没法一概而论；但即便是其他文件系统认为无碍的空闲空间，在 ZFS 中也可能导致性能下降。
2. 即使执行了 detach，我觉得用 `zpool import -D` 应该也能恢复 `ndisk2` 的数据，不过我没有试过。
3. 我是在使用 ZFS 后才知道“resilver”这个词，原本它是指磨光银饰品，在 ZFS 中则表示 RAID 恢复中。
4. 硬盘的 TB 是按十进制容量表示的，因此 6TB 是 6,000,000,000,000 字节，而二进制的 1TB 为 1,099,511,627,776 字节，所以实际容量为 5.45TB。
