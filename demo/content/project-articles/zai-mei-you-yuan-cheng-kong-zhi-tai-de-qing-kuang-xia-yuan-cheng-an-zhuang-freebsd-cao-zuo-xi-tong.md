+++
title = "在没有远程控制台的情况下远程安装 FreeBSD 操作系统"
template = "page.html"
weight = 34
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/zai-mei-you-yuan-cheng-kong-zhi-tai-de-qing-kuang-xia-yuan-cheng-an-zhuang-freebsd-cao-zuo-xi-tong.md"
nav_key = "project-articles/zai-mei-you-yuan-cheng-kong-zhi-tai-de-qing-kuang-xia-yuan-cheng-an-zhuang-freebsd-cao-zuo-xi-tong"
edit_path = "zai-mei-you-yuan-cheng-kong-zhi-tai-de-qing-kuang-xia-yuan-cheng-an-zhuang-freebsd-cao-zuo-xi-tong.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "问题报告处理指南", path = "@/project-articles/wen-ti-bao-gao-chu-li-zhi-nan.md" }
next = { title = "串口和 UART 教程", path = "@/project-articles/chuan-xing-he-uart-jiao-cheng.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "在没有远程控制台的情况下远程安装 FreeBSD 操作系统\n在没有远程控制台的情况下远程安装 FreeBSD 操作系统 { 在没有远程控制台的情况下远程安装 freebsd 操作系统} 原文：Remote Installation of the FreeBSD Operating System Without a Remote Console 摘要 { 摘要} 本文记录在远程系统的控制台不可用时如何远程安装 FreeBSD 操作系统。本文的主要思路源自与 Martin Matuska 的合作，Paweł Jakub Dawidek 提供了宝贵意见。 1. 背景 { 1 背景} 世界上有许多服务器托管服务商，官方支持 FreeBSD 的却寥寥无几。它们通常只支持在自己提供的服务器上安装某种 Linux® 发行版。 有时，只要你提出请求，这些公司会为你安装你想要的 Linux® 发行版。我们可以借这条途径尝试安装 FreeBSD。在另一些情况下，它们可能提供一个应急用的救援系统，这同样可以为我们所用。 本文介绍远程安装具备 RAID 1 与 ZFS 功能的 FreeBSD 所需的基本安装与配置步骤。 2. 介绍 { 2 介绍} 本节概述本文的目的，并进一步说明文中涉及的内容。本文的说明适用于使用不支持 FreeBSD 的托管机房服务的人。 1. 正如背景一节所述，许多有信誉的服务器托管公司都提供某种救援系统，该系统从其局域网启动，可通过 SSH\n在没有远程控制台的情况下远程安装 FreeBSD 操作系统 {#在没有远程控制台的情况下远程安装-freebsd-操作系统}\n摘要 {#摘要}\n1. 背景 {#_1-背景}\n2. 介绍 {#_2-介绍}\n2.1. 要求 {#_2-1-要求}\n3. 准备——mfsBSD {#_3-准备——mfsbsd}\nfetch https://mfsbsd.vx.sk/release/mfsbsd-2.1.tar.gz\ntar xvzf mfsbsd-2.1.tar.gz\ncd mfsbsd-2.1/\n3.1. mfsBSD 的配置 {#_3-1-mfsbsd-的配置}\n3.1.1. **conf/interfaces.conf** 方式 {#_3-1-1-conf-interfaces-conf-方式}\n3.1.2. **conf/rc.conf** 方式 {#_3-1-2-conf-rc-conf-方式}\n3.2. 构建 mfsBSD 映像 {#_3-2-构建-mfsbsd-映像}\nmdconfig -a -t vnode -u 10 -f FreeBSD-10.1-RELEASE-amd64-disc1.iso\nmount_cd9660 /dev/md10 /cdrom\nmkdir DIST\ntar -xvf /cdrom/usr/freebsd-dist/base.txz -C DIST\ntar -xvf /cdrom/usr/freebsd-dist/kernel.txz -C DIST\nmake BASE=DIST\n3.3. 启动 mfsBSD {#_3-3-启动-mfsbsd}\nscp disk.img root@192.168.0.2:.\ndd if=/root/disk.img of=/dev/sda bs=1m\n4. 安装 FreeBSD 操作系统 {#_4-安装-freebsd-操作系统}\n4.1. 硬盘准备 {#_4-1-硬盘准备}\ndd if=/dev/zero of=/dev/ad0 count=2\nfdisk -BI /dev/ad0\nfdisk -BI /dev/ad1\nbsdlabel -wB /dev/ad0s1\nbsdlabel -wB /dev/ad1s1\nbsdlabel -e /dev/ad0s1\nbsdlabel /dev/ad0s1 > /tmp/bsdlabel.txt && bsdlabel -R /dev/ad1s1 /tmp/bsdlabel.txt\ngmirror label root /dev/ad[01]s1a\ngmirror label var /dev/ad[01]s1d\ngmirror label usr /dev/ad[01]s1e\ngmirror label -F swap /dev/ad[01]s1b\nnewfs /dev/mirror/root\nnewfs /dev/mirror/var\nnewfs /dev/mirror/usr\n4.2. 系统安装 {#_4-2-系统安装}\nmount /dev/mirror/root /mnt\nmkdir /mnt/var /mnt/usr\nmount /dev/mirror/var /mnt/var\nmount /dev/mirror/usr /mnt/usr\n4.3. 安装后步骤 {#_4-3-安装后步骤}\nchroot /mnt\n5. ZFS {#_5-zfs}\nzpool create tank mirror /dev/ad[01]s1f\nzfs create tank/ports\nzfs create tank/src\nzfs set compression=gzip tank/ports\nzfs set compression=on tank/src\nzfs set mountpoint=/usr/ports tank/ports\nzfs set mountpoint=/usr/src tank/src\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 在没有远程控制台的情况下远程安装 FreeBSD 操作系统 {#在没有远程控制台的情况下远程安装-freebsd-操作系统}

- 原文：[Remote Installation of the FreeBSD Operating System Without a Remote Console](https://docs.freebsd.org/en/articles/remote-install/)

## 摘要 {#摘要}

本文记录在远程系统的控制台不可用时如何远程安装 FreeBSD 操作系统。本文的主要思路源自与 Martin Matuska 的合作，Paweł Jakub Dawidek 提供了宝贵意见。

## 1. 背景 {#_1-背景}

世界上有许多服务器托管服务商，官方支持 FreeBSD 的却寥寥无几。它们通常只支持在自己提供的服务器上安装某种 Linux® 发行版。

有时，只要你提出请求，这些公司会为你安装你想要的 Linux® 发行版。我们可以借这条途径尝试安装 FreeBSD。在另一些情况下，它们可能提供一个应急用的救援系统，这同样可以为我们所用。

本文介绍远程安装具备 RAID-1 与 ZFS 功能的 FreeBSD 所需的基本安装与配置步骤。

## 2. 介绍 {#_2-介绍}

本节概述本文的目的，并进一步说明文中涉及的内容。本文的说明适用于使用不支持 FreeBSD 的托管机房服务的人。

1. 正如[背景](#_1-背景)一节所述，许多有信誉的服务器托管公司都提供某种救援系统，该系统从其局域网启动，可通过 SSH 访问。它们提供这类支持，通常是为了帮助客户修复损坏的操作系统。本文会说明，借助这些救援系统可以安装 FreeBSD。
2. 本文的下一节介绍如何在本地机器上配置并构建精简的 FreeBSD。该版本最终会从 ramdisk 在远程机器上运行，从而让我们能用 `sysinstall` 工具从 FTP 镜像安装完整的 FreeBSD 操作系统。
3. 本文其余部分介绍安装过程本身，以及 ZFS 文件系统的配置。

### 2.1. 要求 {#_2-1-要求}

若要顺利完成，你必须：

- 有一台可联网且能通过 SSH 访问的操作系统
- 理解 FreeBSD 的安装过程
- 熟悉 [sysinstall(8)](https://man.freebsd.org/cgi/man.cgi?query=sysinstall&sektion=8&format=html) 工具
- 手头有 FreeBSD 安装 ISO 映像或 CD

## 3. 准备——mfsBSD {#_3-准备——mfsbsd}

在把 FreeBSD 安装到目标系统之前，需要先构建一个从硬盘启动的精简 FreeBSD 操作系统映像。这样就能从网络访问新系统，后续安装也无需远程访问系统控制台即可完成。

mfsBSD 工具集可用来构建极小的 FreeBSD 映像。正如 mfsBSD 这个名字所示（“mfs”意为“内存文件系统”），生成的映像完全运行在 ramdisk 中。得益于这一特性，对硬盘的操作不再受限，因此可以安装完整的 FreeBSD 操作系统。mfsBSD 的[主页](https://mfsbsd.vx.sk/)给出了指向该工具集最新版本的链接。

请注意，mfsBSD 的内部实现及其各部分如何配合，超出本文范围。有兴趣的读者请查阅 mfsBSD 的原始文档以了解更多细节。

下载并解压最新版本的 mfsBSD，然后切换到存放 mfsBSD 脚本的目录：

```sh,label=sh
# fetch https://mfsbsd.vx.sk/release/mfsbsd-2.1.tar.gz
# tar xvzf mfsbsd-2.1.tar.gz
# cd mfsbsd-2.1/
```

### 3.1. mfsBSD 的配置 {#_3-1-mfsbsd-的配置}

在启动 mfsBSD 之前，必须先设置几项重要的配置选项。其中最关键的自然是网络设置。配置网络选项最合适的做法，取决于我们是否事先知道要用的网络接口类型，以及需要为硬件加载哪个网络接口驱动。下面分别说明这两种情形下如何配置 mfsBSD。

另一项重要的设置是 `root` 密码。这可以通过编辑 **conf/loader.conf** 完成，请留意其中附带的注释。

#### 3.1.1. **conf/interfaces.conf** 方式 {#_3-1-1-conf-interfaces-conf-方式}

无法确定所装网卡型号时，可以利用 mfsBSD 的自动检测功能。只要在 **conf/interfaces.conf** 中设置下列选项，mfsBSD 的启动脚本就能根据接口的 MAC 地址检测出应使用的正确驱动：

```ini,label=ini
mac_interfaces="ext1"
ifconfig_ext1_mac="00:00:00:00:00:00"
ifconfig_ext1="inet 192.168.0.2/24"
```

不要忘记在 **conf/rc.conf** 中添加 `defaultrouter` 信息：

```ini,label=ini
defaultrouter="192.168.0.1"
```

#### 3.1.2. **conf/rc.conf** 方式 {#_3-1-2-conf-rc-conf-方式}

若能确定网络接口驱动，用 **conf/rc.conf** 配置网络选项更为方便。该文件的语法与 FreeBSD 标准的 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 文件相同。

例如，如果你知道系统中会有 [re(4)](https://man.freebsd.org/cgi/man.cgi?query=re&sektion=4&format=html) 网络接口，可以在 **conf/rc.conf** 中设置以下选项：

```ini,label=ini
defaultrouter="192.168.0.1"
ifconfig_re0="inet 192.168.0.2/24"
```

### 3.2. 构建 mfsBSD 映像 {#_3-2-构建-mfsbsd-映像}

构建 mfsBSD 映像的过程相当直接。

第一步是把 FreeBSD 安装 CD 或安装 ISO 映像挂载到 **/cdrom**。为便于示例，本文假定你已下载 FreeBSD 10.1-RELEASE ISO。用 [mdconfig(8)](https://man.freebsd.org/cgi/man.cgi?query=mdconfig&sektion=8&format=html) 工具把该 ISO 映像挂载到 **/cdrom** 目录很容易：

```sh,label=sh
# mdconfig -a -t vnode -u 10 -f FreeBSD-10.1-RELEASE-amd64-disc1.iso
# mount_cd9660 /dev/md10 /cdrom
```

由于较新的 FreeBSD 发行版不再包含常规的分发集，需要从 ISO 映像中的分发归档里提取 FreeBSD 分发文件：

```sh,label=sh
# mkdir DIST
# tar -xvf /cdrom/usr/freebsd-dist/base.txz -C DIST
# tar -xvf /cdrom/usr/freebsd-dist/kernel.txz -C DIST
```

接下来构建可启动的 mfsBSD 映像：

```sh,label=sh
# make BASE=DIST
```

> **注意**
>
>上述 `make` 必须在 mfsBSD 目录树的顶层目录（如 **~/mfsbsd-2.1/**）中运行。

### 3.3. 启动 mfsBSD {#_3-3-启动-mfsbsd}

现在 mfsBSD 映像已经就绪，需要把它上传到运行实时救援系统或预装 Linux® 发行版的远程系统。最适合这项任务的工具是 scp：

```sh,label=sh
# scp disk.img root@192.168.0.2:.
```

要让 mfsBSD 映像正确启动，必须把它写入该机器的第一个（可启动）设备。假设 **sda** 是第一个可启动磁盘设备，可用下面的例子完成：

```sh,label=sh
# dd if=/root/disk.img of=/dev/sda bs=1m
```

如果一切顺利，映像此时应位于第一个设备的 MBR 中，可以重启机器了。用 [ping(8)](https://man.freebsd.org/cgi/man.cgi?query=ping&sektion=8&format=html) 工具观察机器是否正常启动。机器重新上线后，应该就能以 `root` 用户、用配置好的密码通过 [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html) 访问它。

## 4. 安装 FreeBSD 操作系统 {#_4-安装-freebsd-操作系统}

mfsBSD 已成功启动，此时应该可以通过 [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html) 登录。本节介绍如何创建切片并写入标签、为 RAID-1 配置 `gmirror`，以及如何使用 `sysinstall` 安装 FreeBSD 操作系统的最小发行版。

### 4.1. 硬盘准备 {#_4-1-硬盘准备}

第一项任务是为 FreeBSD 分配磁盘空间，也就是创建切片与分区。显然，当前运行的系统完全加载在内存中，因此操作硬盘不会遇到问题。完成这项任务，既可以用 `sysinstall`，也可以用 [fdisk(8)](https://man.freebsd.org/cgi/man.cgi?query=fdisk&sektion=8&format=html) 配合 [bsdlabel(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdlabel&sektion=8&format=html)。

首先把所有系统盘标记为空。对每块硬盘重复执行以下命令：

```sh,label=sh
# dd if=/dev/zero of=/dev/ad0 count=2
```

接着用你惯用的工具创建切片并写入标签。虽然用 `sysinstall` 被认为更简单，但用 [fdisk(8)](https://man.freebsd.org/cgi/man.cgi?query=fdisk&sektion=8&format=html) 和 [bsdlabel(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdlabel&sektion=8&format=html) 这类标准的基于文本的 UNIX® 工具功能更强，可能也更少出错，本节也会介绍这种做法。前一种做法在 FreeBSD 手册的 [安装 FreeBSD](https://docs.freebsd.org/en/books/handbook/#install-steps) 一章中有详细说明。正如引言所述，本文要演示如何搭建具备 RAID-1 与 ZFS 功能的系统。我们的方案包括一套以 [gmirror(8)](https://man.freebsd.org/cgi/man.cgi?query=gmirror&sektion=8&format=html) 做镜像、容量较小的 **/**（根）、**/usr** 与 **/var** 文件系统，其余磁盘空间则交给以 [zpool(8)](https://man.freebsd.org/cgi/man.cgi?query=zpool&sektion=8&format=html) 做镜像的 ZFS 文件系统。请注意，ZFS 文件系统要在 FreeBSD 操作系统安装成功并启动之后再配置。

下面的例子说明如何创建切片与标签、在每个分区上初始化 [gmirror(8)](https://man.freebsd.org/cgi/man.cgi?query=gmirror&sektion=8&format=html)，以及如何在每个镜像分区上创建 UFS2 文件系统：

```sh,label=sh
# fdisk -BI /dev/ad0
# fdisk -BI /dev/ad1
# bsdlabel -wB /dev/ad0s1
# bsdlabel -wB /dev/ad1s1
# bsdlabel -e /dev/ad0s1
# bsdlabel /dev/ad0s1 > /tmp/bsdlabel.txt && bsdlabel -R /dev/ad1s1 /tmp/bsdlabel.txt
# gmirror label root /dev/ad[01]s1a
# gmirror label var /dev/ad[01]s1d
# gmirror label usr /dev/ad[01]s1e
# gmirror label -F swap /dev/ad[01]s1b
# newfs /dev/mirror/root
# newfs /dev/mirror/var
# newfs /dev/mirror/usr
```

- `fdisk -BI /dev/ad0`：创建覆盖整块磁盘的切片，并初始化该磁盘第 0 扇区中的引导代码。对系统中的每块硬盘都重复执行这条命令。
- `bsdlabel -wB /dev/ad0s1`：为每块磁盘写入标准标签，其中包含引导代码。
- `bsdlabel -e /dev/ad0s1`：此时手动编辑该磁盘的标签。创建分区的方法参见 [bsdlabel(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdlabel&sektion=8&format=html) 手册页。分区 `a` 用于 **/**（根）文件系统，`b` 用于交换分区，`d` 用于 **/var**，`e` 用于 **/usr**，最后的 `f` 稍后供 ZFS 使用。
- `bsdlabel -R`：把刚创建的标签导入第二块硬盘，使两块硬盘的标签完全相同。
- `gmirror label root`、`gmirror label var`、`gmirror label usr`：在每个分区上初始化 [gmirror(8)](https://man.freebsd.org/cgi/man.cgi?query=gmirror&sektion=8&format=html)。
- `gmirror label -F swap`：注意交换分区用了 `-F`，这会让 [gmirror(8)](https://man.freebsd.org/cgi/man.cgi?query=gmirror&sektion=8&format=html) 认为该设备在断电或系统故障之后仍处于一致状态。
- `newfs`：在每个镜像分区上创建 UFS2 文件系统。

### 4.2. 系统安装 {#_4-2-系统安装}

这是最关键的一部分。本节介绍如何把 FreeBSD 的最小发行版真正安装到上一节准备好的硬盘上。为此，需要挂载所有文件系统，`sysinstall` 才能把 FreeBSD 的内容写入硬盘：

```sh,label=sh
# mount /dev/mirror/root /mnt
# mkdir /mnt/var /mnt/usr
# mount /dev/mirror/var /mnt/var
# mount /dev/mirror/usr /mnt/usr
```

完成后启动 [sysinstall(8)](https://man.freebsd.org/cgi/man.cgi?query=sysinstall&sektion=8&format=html)。在主菜单中选择 **Custom** 安装方式。选择 **Options** 并按 `Enter`。用方向键把光标移到 `Install Root` 项，按 `Space` 将其改为 **/mnt**。按 `Enter` 提交更改，再按 `q` 退出 **Options** 菜单。

> **警告**
>
>请注意，这一步非常重要，若跳过这一步，`sysinstall` 将无法安装 FreeBSD。

进入 **Distributions** 菜单，用方向键把光标移到 `Minimal`，按 `Space` 勾选。本文选用 Minimal 发行版是为了节省网络流量，因为系统本身将通过 ftp 安装。选择 `Exit` 退出该菜单。

> **注意**
>
>**Partition** 与 **Label** 菜单会被跳过，此时它们已无用处。

在 **Media** 菜单中选择 `FTP`。选择最近的镜像，让 `sysinstall` 假定网络已经配置好。随后你会回到 **Custom** 菜单。

然后选择最后一项 **Commit** 执行系统安装。安装结束后退出 `sysinstall`。

### 4.3. 安装后步骤 {#_4-3-安装后步骤}

此时 FreeBSD 操作系统应已安装完成，但过程还没有结束。还需要执行一些安装后步骤，让 FreeBSD 日后能够启动，并且能够登录系统。

现在必须 [chroot(8)](https://man.freebsd.org/cgi/man.cgi?query=chroot&sektion=8&format=html) 进入刚安装好的系统以完成安装。执行以下命令：

```sh,label=sh
# chroot /mnt
```

为实现目标，请执行以下步骤：

- 把 `GENERIC` 内核复制到 **/boot/kernel** 目录：

```sh,label=sh
  # cp -Rp /boot/GENERIC/* /boot/kernel
```

- 创建 **/etc/rc.conf**、**/etc/resolv.conf** 和 **/etc/fstab** 文件。不要忘记正确设置网络信息，并在 **/etc/rc.conf** 中启用 sshd。**/etc/fstab** 的内容与下面类似：

```ini,label=ini
  # Device                Mountpoint      FStype  Options         Dump    Pass#
  /dev/mirror/swap        none            swap    sw              0       0
  /dev/mirror/root        /               ufs     rw              1       1
  /dev/mirror/usr         /usr            ufs     rw              2       2
  /dev/mirror/var         /var            ufs     rw              2       2
  /dev/cd0                /cdrom          cd9660  ro,noauto       0       0
```

- 创建 **/boot/loader.conf**，内容如下：

```ini,label=ini
  geom_mirror_load="YES"
  zfs_load="YES"
```

- 执行以下命令，使 ZFS 在下次启动时可用：

```sh,label=sh
  # sysrc zfs_enable="YES"
```

- 用 [adduser(8)](https://man.freebsd.org/cgi/man.cgi?query=adduser&sektion=8&format=html) 工具向系统添加其他用户。不要忘记把用户加入 `wheel` 组，这样重启后才能取得 root 权限。
- 再仔细检查一遍你的所有设置。

系统此时应已准备好下次启动。用 [reboot(8)](https://man.freebsd.org/cgi/man.cgi?query=reboot&sektion=8&format=html) 命令重启系统。

## 5. ZFS {#_5-zfs}

如果你的系统顺利通过了重启，此时应该可以登录了。欢迎来到全新安装的 FreeBSD，整个过程都是远程完成的，没有使用远程控制台！

剩下唯一的一步是配置 [zpool(8)](https://man.freebsd.org/cgi/man.cgi?query=zpool&sektion=8&format=html) 并创建若干 [zfs(8)](https://man.freebsd.org/cgi/man.cgi?query=zfs&sektion=8&format=html) 文件系统。创建和管理 ZFS 非常简单。首先创建一个镜像池：

```sh,label=sh
# zpool create tank mirror /dev/ad[01]s1f
```

接着创建一些文件系统：

```sh,label=sh
# zfs create tank/ports
# zfs create tank/src
# zfs set compression=gzip tank/ports
# zfs set compression=on tank/src
# zfs set mountpoint=/usr/ports tank/ports
# zfs set mountpoint=/usr/src tank/src
```

就这些。如果你想深入了解 FreeBSD 上的 ZFS，请参考 FreeBSD Wiki 的 [ZFS](https://wiki.freebsd.org/ZFS) 一节。
