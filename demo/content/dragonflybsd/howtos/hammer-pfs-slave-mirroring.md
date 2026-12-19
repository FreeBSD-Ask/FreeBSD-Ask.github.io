+++
title = "HAMMER PFS 从属镜像"
template = "page.html"
weight = 68
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/hammer-pfs-slave-mirroring.md"
nav_key = "dragonflybsd/howtos/hammer-pfs-slave-mirroring"
edit_path = "howtos/hammer-pfs-slave-mirroring.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "如何重装 HAMMER", path = "@/dragonflybsd/howtos/howto_reinstall_hammer.md" }
next = { title = "如何恢复 HAMMER 文件系统上的数据", path = "@/dragonflybsd/howtos/howtorecoverdataonhammerfs.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "HAMMER PFS 从属镜像\nHAMMER PFS 从属镜像 { hammer pfs 从属镜像} 场景 { 场景} 我有两块 500 GB 硬盘，都使用 HAMMER 文件系统。我想在一块硬盘上创建主 PFS，在另一块硬盘上创建从 PFS。我希望把数据持续从主 PFS 镜像到从 PFS。这有助于避免非正常关机后漫长的 与 RAID 奇偶校验重写，也能让我拥有类似 RAID 1 的设置。 准备磁盘 { 准备磁盘} 在本例中我们将使用 ad4s1h 与 ad6s1h，但你的磁盘很可能不同。要找到磁盘，可以浏览 dmesg。 $ dmesg less 然后按 /，根据控制器类型输入“ad”或“da”（不带引号）。 创建磁盘标签 { 创建磁盘标签} 如果磁盘是全新的，在创建切片/分区之前需要先格式化为 GPT 或 MBR。以下是创建 disklabel 并在每块磁盘上添加切片/分区的一些资源。 加密（可选） { 加密 可选} 此步骤不是必需的，但如果想加密数据，必须现在做。可以用密码、密钥或两者加密磁盘；下面各展示一个示例： 内核模块 { 内核模块} 需要加载适当的内核模块才能创建与挂载加密卷。 只有在安装时未选择加密系统任何部分时才需要此步骤。 echo 'dm target crypt load=\"YES\"' /boot/loader.conf kldload dm target crypt 密码（启动时会提示输\nHAMMER PFS 从属镜像 {#hammer-pfs-从属镜像}\n场景 {#场景}\n准备磁盘 {#准备磁盘}\n创建磁盘标签 {#创建磁盘标签}\n加密（可选） {#加密-可选}\n内核模块 {#内核模块}\n密码（启动时会提示输入密码） {#密码-启动时会提示输入密码}\n用密码创建加密容器 {#用密码创建加密容器}\n用密码打开加密容器 {#用密码打开加密容器}\n密钥文件（可移动介质上的密钥文件不在本指南范围内。） {#密钥文件-可移动介质上的密钥文件不在本指南范围内。}\n创建密钥文件并用它创建加密容器 {#创建密钥文件并用它创建加密容器}\n用密钥文件打开加密容器 {#用密钥文件打开加密容器}\n定位序列号 {#定位序列号}\n用你选择的编辑器编辑 /etc/crypttab 并添加以下行： {#用你选择的编辑器编辑-etc-crypttab-并添加以下行}\n密码 {#密码}\n密钥文件 {#密钥文件}\n注意 {#注意}\n创建 HAMMER 文件系统 {#创建-hammer-文件系统}\n在磁盘 1 上创建主 PFS {#在磁盘-1-上创建主-pfs}\n在磁盘 2 上创建从 PFS。 {#在磁盘-2-上创建从-pfs。}\n从磁盘 1 的 PFS 复制内容到磁盘 2 的 PFS 以启用镜像。 {#从磁盘-1-的-pfs-复制内容到磁盘-2-的-pfs-以启用镜像。}\n启用持续镜像。 {#启用持续镜像。}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# HAMMER PFS 从属镜像 {#hammer-pfs-从属镜像}

## 场景 {#场景}

我有两块 500 GB 硬盘，都使用 HAMMER 文件系统。我想在一块硬盘上创建主 PFS，在另一块硬盘上创建从 PFS。我希望把数据持续从主 PFS 镜像到从 PFS。这有助于避免非正常关机后漫长的 `fsck` 与 RAID 奇偶校验重写，也能让我拥有类似 RAID 1 的设置。

## 准备磁盘 {#准备磁盘}

在本例中我们将使用 ad4s1h 与 ad6s1h，但你的磁盘很可能不同。要找到磁盘，可以浏览 dmesg。

    $ dmesg | less

然后按 /，根据控制器类型输入“ad”或“da”（不带引号）。

### 创建磁盘标签 {#创建磁盘标签}

如果磁盘是全新的，在创建切片/分区之前需要先格式化为 GPT 或 MBR。以下是创建 disklabel 并在每块磁盘上添加切片/分区的一些资源。

[https://www.dragonflybsd.org/docs/handbook/UnixBasics/](@/dragonflybsd/handbook/UnixBasics.md)

<https://www.dragonflybsd.org/~labthug/handbook/disks-adding.html>

### 加密（可选） {#加密-可选}

此步骤不是必需的，但如果想加密数据，必须现在做。可以用密码、密钥或两者加密磁盘；下面各展示一个示例：

#### 内核模块 {#内核模块}

需要加载适当的内核模块才能创建与挂载加密卷。*只有在安装时未选择加密系统任何部分时才需要此步骤。*

    # echo 'dm_target_crypt_load="YES"' >> /boot/loader.conf
    # kldload dm_target_crypt

#### 密码（启动时会提示输入密码） {#密码-启动时会提示输入密码}

##### 用密码创建加密容器 {#用密码创建加密容器}

    # cryptsetup luksFormat /dev/ad4s1h
    # cryptsetup luksFormat /dev/ad6s1h

##### 用密码打开加密容器 {#用密码打开加密容器}

    # cryptsetup luksOpen /dev/ad4s1h crypt-master
    # cryptsetup luksOpen /dev/ad6s1h crypt-slave

#### 密钥文件（可移动介质上的密钥文件不在本指南范围内。） {#密钥文件-可移动介质上的密钥文件不在本指南范围内。}

##### 创建密钥文件并用它创建加密容器 {#创建密钥文件并用它创建加密容器}

    # mkdir /root/keys && chmod 700 /root/keys
    # dd if=/dev/urandom of=/root/keys/data.key bs=512 count=4
    # chmod 400 /root/keys/data.key
    # cryptsetup luksFormat /dev/ad4s1h /root/keys/data.key
    # cryptsetup luksFormat /dev/ad6s1h /root/keys/data.key

##### 用密钥文件打开加密容器 {#用密钥文件打开加密容器}

    # cryptsetup luksOpen /dev/ad4s1h --key-file /root/keys/data.key crypt-master
    # cryptsetup luksOpen /dev/ad6s1h --key-file /root/keys/data.key crypt-slave

#### 定位序列号 {#定位序列号}

定位磁盘分区/切片的序列号。要找到 serno，可以查看 dmesg，并与 /dev/serno 中的条目匹配。定位后把它们加入 /etc/crypttab。（如果无法复制粘贴，可以执行以下操作，然后删除不需要的内容）

    # ls /dev/serno >> /etc/crypttab

#### 用你选择的编辑器编辑 /etc/crypttab 并添加以下行： {#用你选择的编辑器编辑-etc-crypttab-并添加以下行}

##### 密码 {#密码}

    crypt-master /dev/serno/WD-WCC3F0PLTCZD.s1h none none
    crypt-slave  /dev/serno/WD-WCC6Y1AEVTK0.s1h none none

##### 密钥文件 {#密钥文件}

    crypt-master /dev/serno/WD-WCC3F0PLTCZD.s1h /root/keys/data.key none
    crypt-slave  /dev/serno/WD-WCC6Y1AEVTK0.s1h /root/keys/data.key none

#### 注意 {#注意}

如果选择加密数据镜像，必须在新创建的加密卷上创建 HAMMER 文件系统，而不是在切片/分区本身。因此下面不用 /dev/ad4s1h 与 /dev/ad6s1h，而分别使用 /dev/mapper/crypt-master 与 /dev/mapper/crypt-slave。

## 创建 HAMMER 文件系统 {#创建-hammer-文件系统}

    newfs_hammer -L DATA /dev/ad4s1h
    newfs_hammer -L DATA /dev/ad6s1h

## 在磁盘 1 上创建主 PFS {#在磁盘-1-上创建主-pfs}

磁盘 1 与磁盘 2 上的 HAMMER 文件系统在 **/etc/fstab** 中按以下内容挂载。

    /dev/ad4s1h             /Backup1        hammer  rw              2       2
    /dev/ad6s1h             /Backup2        hammer  rw              2       2

进入磁盘 1 上的 HAMMER 文件系统。我们要创建一个名为 `test` 的主 PFS，并用 null 挂载它。如果 HAMMER 文件系统下没有名为 `pfs` 的目录，应先创建它。

    # pwd
    /Backup1
    # mkdir pfs

如果 HAMMER 文件系统下已有 pfs 目录，可以跳过上述步骤，直接继续。

    # hammer pfs-master /Backup1/pfs/test
    Creating PFS #3 succeeded!
    /Backup1/pfs/test
    sync-beg-tid=0x0000000000000001
    sync-end-tid=0x000000013f644ce0
    shared-uuid=9043570e-b3d9-11de-9bef-011617202aa6
    unique-uuid=9043574c-b3d9-11de-9bef-011617202aa6
    label=""
    prune-min=00:00:00
    operating as a MASTER
    snapshots dir for master defaults to <fs>/snapshots

现在主 PFS `test` 已创建。记下它的 `shared-uuid`，因为创建用于镜像的从 PFS 时需要它。之后可以在磁盘 1 的 HAMMER 文件系统下挂载该 PFS。

    # mkdir /Backup1/test

现在编辑 **/etc/fstab**，包含以下行。

    /Backup1/pfs/test      /Backup1/test    null    rw              0       0

现在挂载 PFS：

    # mount -a
    # mount |grep test
    /Backup1/pfs/@@-1:00003 on /Backup1/test (null, local)

## 在磁盘 2 上创建从 PFS。 {#在磁盘-2-上创建从-pfs。}

注意必须使用主 PFS 的 `shared-uuid` 才能启用镜像。

    # hammer pfs-slave /Backup2/pfs/test shared-uuid=9043570e-b3d9-11de-9bef-011617202aa6
    Creating PFS #3 succeeded!
    /Backup2/pfs/test
    sync-beg-tid=0x0000000000000001
    sync-end-tid=0x0000000000000001
    shared-uuid=9043570e-b3d9-11de-9bef-011617202aa6
    unique-uuid=97d77f53-b3da-11de-9bef-011617202aa6
    slave
    label=""
    prune-min=00:00:00
    operating as a SLAVE
    snapshots directory not set for slave

从 PFS 不会挂载，但可以在根 HAMMER 文件系统中创建指向它的符号链接。

    # ln -s /Backup2/pfs/test /Backup2/test
    # ls -l /Backup2/test
    lrwxr-xr-x  1 root  wheel  17 Oct  8 12:07 /Backup2/test -> /Backup2/pfs/test

（此步骤可选，PFS 可以通过原始魔法符号链接 /Backup2/pfs/test 读取。）

## 从磁盘 1 的 PFS 复制内容到磁盘 2 的 PFS 以启用镜像。 {#从磁盘-1-的-pfs-复制内容到磁盘-2-的-pfs-以启用镜像。}

从 PFS 只有在首次 `mirror-copy` 操作后才可访问。

    # touch /Backup1/test/test-file
    # ls /Backup1/test/
    test-file
    # sync

我们执行“sync”，使文件创建操作从内核内存刷新出去。镜像只对从内核内存刷新出去的操作生效。从 PFS 只有在首次镜像操作后才可访问。

    # hammer mirror-copy /Backup1/test /Backup2/pfs/test
    histogram range 000000013f6425fd - 000000013f644d60
    Mirror-read: Mirror from 0000000000000002 to 000000013f644d60
    Mirror-read /Backup1/test succeeded

    # ls /Backup2/test/
    test-file

## 启用持续镜像。 {#启用持续镜像。}

如果连接丢失，hammer mirror-stream 会自动重启，因此只需在启动时启动一次。可以通过 crontab 中的 @reboot 条目实现。

    @reboot root hammer mirror-stream /Backup1/test /Backup2/test
