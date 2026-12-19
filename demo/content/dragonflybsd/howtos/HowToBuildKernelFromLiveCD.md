+++
title = "如何使用 LiveCD 构建内核"
template = "page.html"
weight = 59
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToBuildKernelFromLiveCD.md"
nav_key = "dragonflybsd/howtos/HowToBuildKernelFromLiveCD"
edit_path = "howtos/HowToBuildKernelFromLiveCD.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "DragonFly BSD 的设备特定信息", path = "@/dragonflybsd/howtos/HowToDevice.md" }
next = { title = "如何获取核心转储", path = "@/dragonflybsd/howtos/HowToCreateACoreDump.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何使用 LiveCD 构建内核\n如何使用 LiveCD 构建内核 { 如何使用 livecd 构建内核} 译者注： 原文两处 按 make 语法应为 ，译文保留原文命令。 本文介绍在安装后、首次重启前构建内核的方法。这是按项目负责人 Matthew Dillon 的要求进行的。 我使用了一台双 PIII 450MHz 机器，构建了编译进 pf、vlan 与 ALTQ 功能的 SMP 内核。我使用了当时最新的 PREVIEW ISO（20061228）。不需要额外工具。我进行了全新安装。前提条件：你必须知道如何创建自定义内核配置并构建内核。 第 1 部分：挂载必要文件系统、复制内核源码、chroot { 第 1 部分 挂载必要文件系统、复制内核源码、chroot} 首先，用 CD 启动机器并进行常规安装；但在配置系统后不要重启，只需退出安装程序，并以 root 登录。然后应把根文件系统挂载到 /mnt 挂载点： mount /dev/ad0s1a /mnt 在 /mnt 中，你会得到硬盘安装的根。如果有足够空间，可以把 /usr/src sys.tar.bz2 复制到 /mnt ，或者挂载额外的“分区”。试试： cat /mnt/etc/fstab 你会得到类似输出： Device Mountpoint FStype Options Dump Pass /dev/ad0s1a / ufs rw 1 1 /dev/a\n如何使用 LiveCD 构建内核 {#如何使用-livecd-构建内核}\n第 1 部分：挂载必要文件系统、复制内核源码、chroot {#第-1-部分-挂载必要文件系统、复制内核源码、chroot}\n第 2 部分：解包内核源码、构建并安装新内核 {#第-2-部分-解包内核源码、构建并安装新内核}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何使用 LiveCD 构建内核 {#如何使用-livecd-构建内核}

> **译者注：** 原文两处 `KERNCONFDIR#/root` 按 make 语法应为 `KERNCONFDIR=/root`，译文保留原文命令。

本文介绍在安装后、首次重启前构建内核的方法。这是按项目负责人 Matthew Dillon 的要求进行的。

我使用了一台双 PIII-450MHz 机器，构建了编译进 pf、vlan 与 ALTQ 功能的 SMP 内核。我使用了当时最新的 PREVIEW ISO（20061228）。不需要额外工具。我进行了全新安装。前提条件：你必须知道如何创建自定义内核配置并构建内核。

## 第 1 部分：挂载必要文件系统、复制内核源码、chroot {#第-1-部分-挂载必要文件系统、复制内核源码、chroot}

首先，用 CD 启动机器并进行常规安装；但在配置系统后不要重启，只需退出安装程序，并以 root 登录。然后应把根文件系统挂载到 ***/mnt*** 挂载点：

    # mount /dev/ad0s1a /mnt

在 ***/mnt*** 中，你会得到硬盘安装的根。如果有足够空间，可以把 ***/usr/src-sys.tar.bz2*** 复制到 ***/mnt***，或者挂载额外的“分区”。试试：

    # cat /mnt/etc/fstab

你会得到类似输出：

    # Device                Mountpoint      FStype  Options         Dump    Pass#
    /dev/ad0s1a             /               ufs     rw              1       1
    /dev/ad0s1b             none            swap    sw              0       0
    /dev/ad0s1d             /var            ufs     rw              2       2
    /dev/ad0s1e             /tmp            ufs     rw              2       2
    /dev/ad0s1f             /usr            ufs     rw              2       2
    /dev/ad0s1g             /home           ufs     rw              2       2
    proc                    /proc           procfs  rw              0       0

要把新的 home 目录挂载到 ***/mnt/home***：

    # mount /dev/ad0s1g /mnt/home

然后把内核源码压缩包复制到硬盘：

    # cp /usr/src-sys.tar.bz2 /mnt/

这样就行了。但现在根是 CD 的顶层文件系统，这会干扰内核安装（FIXME）。幸运的是，我们可以告诉操作系统使用另一个挂载点（甚至文件夹）作为根，也就是让系统使用 /mnt 作为根。

    # chroot /mnt

现在你的 ***/*** 就是新安装的根。然后挂载所有剩余分区：

    # mount -a

第一部分完成。让我们构建新内核！

## 第 2 部分：解包内核源码、构建并安装新内核 {#第-2-部分-解包内核源码、构建并安装新内核}

进入 ***/usr***，解包位于 / 的内核源码压缩包：

    # cd /usr && tar xyfv /src-sys.tar.bz2

然后内核源码会在 ***/usr/src*** 中。现在创建自定义内核配置，我把它命名为 SMP，放在 ***/root***。配置完成后，进入更棘手的部分。为确保从开发角度看内核与用户态同步，通常必须先 `make buildworld` 再尝试 `make buildkernel`，并使用新构建 world（用户态）中的工具来构建新内核。但现在你没有进行 buildworld 所需的源文件；如果连接较慢，获取可能耗时很久，更不用说构建时间（是内核构建时间的 4 到 5 倍）。幸运的是，你可以用当前系统的工具链构建内核——CD 中的内核与用户态是同步的，对吧？![:)](../../assets/smileys/smile.png)

    # cd /usr/src && make nativekernel KERNCONFDIR#/root KERNCONFSMP

    <内核构建消息刷屏>

    # make installkernel KERNCONFDIR#/root KERNCONFSMP

注意：***nativekernel*** 目标随时可用，但内核与用户态必须同步；否则在较旧用户态之上构建内核可能使系统不可用。

完成。现在退出 chroot：

    # exit

然后重启。确保取出安装 CD。

提示：如果赶时间，可以在更快的机器上执行此操作，然后把硬盘装回原机器。不过要注意，SMP 内核无法在 UP 机器上启动。
