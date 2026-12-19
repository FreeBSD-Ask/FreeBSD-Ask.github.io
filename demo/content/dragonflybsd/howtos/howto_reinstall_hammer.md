+++
title = "如何重装 HAMMER"
template = "page.html"
weight = 67
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/howto_reinstall_hammer.md"
nav_key = "dragonflybsd/howtos/howto_reinstall_hammer"
edit_path = "howtos/howto_reinstall_hammer.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "DragonFly BSD 新内核开发者指南", path = "@/dragonflybsd/howtos/howtonewkerneldeveloper.md" }
next = { title = "HAMMER PFS 从属镜像", path = "@/dragonflybsd/howtos/hammer-pfs-slave-mirroring.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何重装 HAMMER\n如何重装 HAMMER { 如何重装 hammer} \\ 本指南不完整 \\ 场景 { 场景} 我有一块 250GB SATA 硬盘，安装了 DragonFlyBSD 2.3.2 32 位。 实际上我想重新分区硬盘，以便在 DragonFly 之外安装其他操作系统，因此需要缩小当前安装的大小。最重要的是，我希望系统保持现状。 虽然可以使用多种方法，但由于这是 HAMMER 安装，我会使用 HAMMER 的 mirror {read,write} 能力来重装。这假定你无法把 PFS 存储到另一块 HAMMER 磁盘，因此必须把物理数据压缩后存入文件，放到你拥有的任何共享上。这里我将使用 NFS 共享。 前置步骤 { 前置步骤} HAMMER 版本 { hammer 版本} 应检查 HAMMER 版本至少为 2（NORM 2.3——新目录项布局）。 smash64 hammer version / min=1 wip=3 max=2 current=2 description=\"2.3 New directory entry layout\" available versions: 1 NORM 2.0 First HAMMER release 2 NORM 2.3 New directory entry layout 如果不是，需要使用 hammer version upgrade。详情\n如何重装 HAMMER {#如何重装-hammer}\n场景 {#场景}\n前置步骤 {#前置步骤}\nHAMMER 版本 {#hammer-版本}\nLiveCD {#livecd}\n/boot 分区 {#boot-分区}\n数据备份 {#数据备份}\n新安装过程 {#新安装过程}\n启动 LiveCD {#启动-livecd}\n备份数据可访问性 {#备份数据可访问性}\n创建磁盘布局 {#创建磁盘布局}\n准备挂载点 {#准备挂载点}\n恢复数据 {#恢复数据}\n修复配置 {#修复配置}\n启动 {#启动}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何重装 HAMMER {#如何重装-hammer}

**\* 本指南不完整 \***

## 场景 {#场景}

我有一块 250GB SATA 硬盘，安装了 DragonFlyBSD 2.3.2 32 位。

实际上我想重新分区硬盘，以便在 DragonFly 之外安装其他操作系统，因此需要缩小当前安装的大小。最重要的是，我希望系统保持现状。

虽然可以使用多种方法，但由于这是 HAMMER 安装，我会使用 HAMMER 的 mirror-{read,write} 能力来重装。这假定你无法把 PFS 存储到另一块 HAMMER 磁盘，因此必须把物理数据压缩后存入文件，放到你拥有的任何共享上。这里我将使用 NFS 共享。

## 前置步骤 {#前置步骤}

### HAMMER 版本 {#hammer-版本}

应检查 HAMMER 版本至少为 2（NORM 2.3——新目录项布局）。

    smash64# hammer version /
    min=1 wip=3 max=2 current=2 description="2.3 - New directory entry layout"
    available versions:
        1   NORM    2.0 - First HAMMER release
        2   NORM    2.3 - New directory entry layout

如果不是，需要使用 hammer version-upgrade。详情见 [hammer(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=hammer&section=8)。

### LiveCD {#livecd}

需要 DragonFlyBSD LiveCD 来执行新安装的步骤。建议使用 2.4.0 或更高发行版。从[这里](http://www.dragonflybsd.org/mirrors/)下载 ISO。

### /boot 分区 {#boot-分区}

注意，如果 /boot 位于 ROOT HAMMER 文件系统之外，也应复制其数据，以便在新安装中恢复当前内核。内核与用户态不同步有时会出问题。特此警告。

## 数据备份 {#数据备份}

现在应准备好一个位置，用于存放将要生成的所有压缩文件。我们的情况是：

    smash64# df -h /mnt/pfs
    Filesystem                 Size   Used  Avail Capacity  Mounted on
    dualsmash:/home/data/pfs   364G   235G   111G    68%    /mnt/pfs
    smash64#

那么可以开始保存所有数据：

    smash64# cd /mnt/pfs

    smash64# hammer mirror-read / | gzip -3 -c > root.gz
    histogram range 0000000000000000 - 000000129a02c4b0
    Mirror-read: Mirror from 0000000000000000 to 000000129a02c4b0
    smash64#

    smash64# hammer mirror-read /var | gzip -3 -c > var.gz
    histogram range 0000000000000001 - 000000129a02c4f0
    Mirror-read: Mirror from 0000000000000001 to 000000129a02c4f0
    Mirror-read /var succeeded
    smash64#

    smash64# hammer mirror-read /tmp | gzip -3 -c > tmp.gz
    histogram range 0000000000000001 - 000000129a02c790
    Mirror-read: Mirror from 0000000000000001 to 000000129a02c790
    Mirror-read /tmp succeeded
    smash64#

    [....]

确保所用共享存储可供 LiveCD 访问。

## 新安装过程 {#新安装过程}

### 启动 LiveCD {#启动-livecd}

在要安装的机器上启动 LiveCD。可以在“LiveCD utilities”选项下运行安装程序，为 LiveCD 环境做一些基本配置，然后退出回到 shell。

### 备份数据可访问性 {#备份数据可访问性}

准备存放备份数据的共享：

    # mkdir /root/pfs
    # mount 192.168.3.1:/home/data/pfs /root/pfs
    # df -h /root/pfs
    Filesystem                   Size   Used  Avail Capacity  Mounted on
    192.168.3.1:/home/data/pfs   364G   247G    98G    72%    /root/pfs

### 创建磁盘布局 {#创建磁盘布局}

这部分很关键。这样做会丢失所选磁盘上的所有数据。

> **警告：** 不建议使用 fdisk。在还能用时请使用其他分区工具。

初始化磁盘并分区。之后必须手动分区磁盘，而用 fdisk 可能很不好玩。

    # fdisk -BI ad4
    # fdisk -i

    （这只是摘录）

    [....]

    Do you want to change our idea of what BIOS thinks ? [n] 
    Media sector size is 512
    Warning: BIOS sector numbering starts with sector 1
    Information from DOS bootblock is:
    The data for partition 1 is:
    sysid 165,(DragonFly/FreeBSD/NetBSD/386BSD)
        start 63, size 148990401 (72749 Meg), flag 0
            beg: cyl 0/ head 1/ sector 1;
            end: cyl 1023/ head 255/ sector 63
    Do you want to change it? [n] y
    Supply a decimal value for "sysid (165=DragonFly)" [0] 165
    Supply a decimal value for "start" [0] 63
    Supply a decimal value for "size" [0] 148990401
    Explicitly specify beg/end address ? [n] 
    Warning: ending cylinder wraps, using all 1's
    sysid 165,(DragonFly/FreeBSD/NetBSD/386BSD)
        start 63, size 148990401 (72749 Meg), flag 0
            beg: cyl 0/ head 1/ sector 1;
            end: cyl 1023/ head 255/ sector 63
    Are we happy with this entry? [n] y
    Do you want to change the active partition? [n] y
    Supply a decimal value for "active partition" [1] 1
    Are you happy with this choice [n] y

    [....]

    Information from DOS bootblock is:
    1: sysid 165,(DragonFly/FreeBSD/NetBSD/386BSD)
        start 63, size 148990401 (72749 Meg), flag 80 (active)
            beg: cyl 0/ head 1/ sector 1;
            end: cyl 1023/ head 255/ sector 63
    2: <UNUSED>
    3: <UNUSED>
    4: <UNUSED>
    Should we write new partition table? [n] y

现在有了分区，可以为新安装创建切片。

目前，推荐配置是把 ***/boot*** 放在 UFS 上，***/*** 可以是 HAMMER。

因此执行：

    # disklabel64 -r -w ad4s1 auto
    # disklabel64 -e ad4s1

    （做你想要的布局）

    # disklabel64 ad4s1
    #          size     offset    fstype   fsuuid
      a:     262144          0    4.2BSD    #     256.000MB
      b:    1048576     262144      swap    #    1024.000MB
      d:   73184440    1310720    HAMMER    #   71469.180MB

最后，创建文件系统：

    # newfs /dev/ad4s1a
    /dev/ad4s1a: media size 256.00MB
    Warning: Block size restricts cylinders per group to 94.
    /dev/ad4s1a:    524288 sectors in 128 cylinders of 1 tracks, 4096 sectors
            256.0MB in 2 cyl groups (94 c/g, 188.00MB/g, 16256 i/g)
    super-block backups (for fsck -b #) at:
     32, 385056

    # newfs_hammer -L ROOT /dev/ad4s1d
    Volume 0 DEVICE /dev/ad4s1d     size  69.79GB
    initialize freemap volume 0
    ---------------------------------------------
    1 volume total size  69.79GB version 2
    boot-area-size:       64.00MB
    memory-log-size:     256.00MB
    undo-buffer-size:    104.00MB
    total-pre-allocated: 120.00MB
    fsid:                738615f8-a702-11de-8ec9-011617eff231

    [....]

### 准备挂载点 {#准备挂载点}

现在设置实际恢复数据所用的挂载点。

你需要：

    # mkdir /root/target
    # mount_hammer /dev/ad4s1d /root/target
    # mkdir /root/target/boot
    # mkdir /root/target/pfs
    # mount /dev/ad4s1a /root/target/boot

必须创建一个中间从 PFS 才能恢复/挂载。PFS#0 不能降级为从，因此这里别无选择。

## 恢复数据 {#恢复数据}

开始把数据恢复到物理介质：

    # gunzip -c /root/pfs/usr.gz | hammer mirror-write /root/target/pfs/usr
    PFS slave /root/target/pfs/usr does not exist.
    Do you want to create a new slave PFS? (yes|no) y
    Creating PFS #1 succeeded!
    [....]

    # gunzip -c /root/pfs/var.gz | hammer mirror-write /root/target/pfs/var
    PFS slave /root/target/pfs/var does not exist.
    Do you want to create a new slave PFS? (yes|no) yes
    Creating PFS #2 succeeded!
    对所有备份的 PFS 依次如此。
    [....]

现在需要把 **/** 恢复到中间 PFS，然后用 cpdup 复制到目标目录：

    # gunzip -c /root/pfs/root.gz | hammer mirror-write /root/target/pfs/rootcopy
    PFS slave /root/target/pfs/rootcopy does not exist.
    Do you want to create a new slave PFS? (yes|no) y
    Creating PFS #6 succeeded!
    [....]
    # cpdup -vv -I /root/target/pfs/rootcopy/ /root/target/
    # cd /root/target/pfs/rootcopy/boot && cpdup . /root/target/boot

## 修复配置 {#修复配置}

下一步是把所有从 PFS 设为主 PFS，并清除临时的 rootcopy。

此外，还要为 /usr/obj、/var/tmp 与 /var/crash 创建 PFS。

    # hammer pfs-destroy /root/target/pfs/rootcopy/
    You have requested that PFS#6 () be destroyed
    This will irrevocably destroy all data on this PFS!!!!!
    [....]
    # rm /root/target/pfs/rootcopy 

    # hammer pfs-upgrade /root/target/pfs/usr
    pfs-upgrade of PFS#3 () succeeded
    # hammer pfs-upgrade /root/target/pfs/tmp
    pfs-upgrade of PFS#2 () succeeded
    # hammer pfs-upgrade /root/target/pfs/home
    pfs-upgrade of PFS#4 () succeeded
    # hammer pfs-upgrade /root/target/pfs/var
    pfs-upgrade of PFS#1 () succeeded
    # hammer pfs-master /root/target/pfs/var.tmp
    Creating PFS #7 succeeded!
    # hammer pfs-master /root/target/pfs/var.crash
    Creating PFS #8 succeeded!
    # hammer pfs-master /root/target/pfs/usr.obj
    Creating PFS #9 succeeded!

最后，修改 /etc/fstab 以匹配新的切片条目。

## 启动 {#启动}

新安装后可能出现的问题。
