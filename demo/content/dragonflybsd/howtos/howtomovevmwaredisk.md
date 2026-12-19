+++
title = "如何将 VMware 磁盘迁移到 VirtualBox"
template = "page.html"
weight = 71
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/howtomovevmwaredisk.md"
nav_key = "dragonflybsd/howtos/howtomovevmwaredisk"
edit_path = "howtos/howtomovevmwaredisk.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "HAMMER 文件系统时间滑块工具", path = "@/dragonflybsd/howtos/howtoslide.md" }
next = { title = "如何移植到 DragonFly", path = "@/dragonflybsd/howtos/howtoporttodragonfly.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何将 VMware 磁盘迁移到 VirtualBox\n如何将 VMware 磁盘迁移到 VirtualBox { 如何将 vmware 磁盘迁移到 virtualbox} 译者注： 原文的 fstab 片段缺少最后一列（Dump/Pass ），loader.conf 示例缺少结尾引号；译文按原文保留，未补值。 场景 { 场景} 我此前在 Windows XP 宿主机的 VMware Workstation 6.5 中安装了 DragonFly BSD。后来升级到 Windows 7，并决定改用 VirtualBox 4.04。我安装了 VirtualBox 4.04，但需要一种把 DragonFly BSD 客户机迁移到 VirtualBox 的方法。幸运的是，把 VMware VMDK 镜像迁移到 VirtualBox 相当简单。只需打开 VirtualBox，在存储设置中搜索磁盘镜像，选择要导入的主 VMDK 镜像。我的问题正是从这里开始的，而这里给出的也正是把 VMware 磁盘迁移到 VirtualBox、以及在服务器之间迁移磁盘的解决办法。我要感谢邮件列表中所有帮助我解决这个问题的人。你可以搜索 2011 年 2 月 20 日至 24 日的邮件存档找到这些邮件。 用新导入的磁盘镜像启动 VirtualBox { 用新导入的磁盘镜像启动 virtualbox} 做了一些小的配置更改后，我启动了 VirtualBox 中的 Dr\n如何将 VMware 磁盘迁移到 VirtualBox {#如何将-vmware-磁盘迁移到-virtualbox}\n场景 {#场景}\n用新导入的磁盘镜像启动 VirtualBox {#用新导入的磁盘镜像启动-virtualbox}\n找到问题并让系统重新启动 {#找到问题并让系统重新启动}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何将 VMware 磁盘迁移到 VirtualBox {#如何将-vmware-磁盘迁移到-virtualbox}

> **译者注：** 原文的 fstab 片段缺少最后一列（Dump/Pass#），loader.conf 示例缺少结尾引号；译文按原文保留，未补值。

## 场景 {#场景}

我此前在 Windows XP 宿主机的 VMware Workstation 6.5 中安装了 DragonFly BSD。后来升级到 Windows 7，并决定改用 VirtualBox 4.04。我安装了 VirtualBox 4.04，但需要一种把 DragonFly BSD 客户机迁移到 VirtualBox 的方法。幸运的是，把 VMware VMDK 镜像迁移到 VirtualBox 相当简单。只需打开 VirtualBox，在存储设置中搜索磁盘镜像，选择要导入的主 VMDK 镜像。我的问题正是从这里开始的，而这里给出的也正是把 VMware 磁盘迁移到 VirtualBox、以及在服务器之间迁移磁盘的解决办法。我要感谢邮件列表中所有帮助我解决这个问题的人。你可以搜索 2011 年 2 月 20 日至 24 日的邮件存档找到这些邮件。

## 用新导入的磁盘镜像启动 VirtualBox {#用新导入的磁盘镜像启动-virtualbox}

做了一些小的配置更改后，我启动了 VirtualBox 中的 DragonFly BSD 客户机。进到常规的 F1 启动菜单，选择默认启动项。我的问题从这里开始。片刻之后，我遇到错误消息：`Mounting root from hammer:serno/000000000000000000001.s1d tryroot serno/0000000000000000000001.s1d no disk named 'serno/00000000000000000000001.s1d' hammer_mountroot: can't find devvp boot mount failed: 6`，然后只剩 mountroot 提示符。我尝试了 hammer:ad0s1、hammer:ad0s1a、hammer:ad0s1d 以及 ad0s1，都无济于事。我也试过 ufs:ad0s1a，但只是得到另一个错误。于是我把问题发布到 users@crater.dragonflybsd.org。很快得到帮助，有人建议我使用 Live DragonFlyBSD ISO 挂载磁盘。

## 找到问题并让系统重新启动 {#找到问题并让系统重新启动}

用 DragonFlyBSD ISO 启动后，我可以以 root 登录。以下就是我做的：先执行 `ls -l /dev/serno/*`、`ls -l /dev/ad*`，记下 /dev/serno/ 与 /dev/ad* 下可用的设备。然后用 `mount_hammer /dev/ad0s1d /mnt` 与 `mount -t ufs /dev/ad0s1a /mnt/boot` 挂载设备，并用 `cat` 检查 /etc/fstab 与 /boot/loader.conf。我的旧 /etc/fstab 如下：

    # Device Mountpoint FStype Options Dump Pass#
    /dev/serno/00000000000000000001.s1a /boot ufs rw 1
    /dev/serno/00000000000000000001.s1b none swap sw 0
    /dev/serno/00000000000000000001.s1d / hammer rw 1
    /pfs/var /var null rw 0 0
    /pfs/tmp /tmp null rw 0 0
    /pfs/usr /usr null rw 0 0
    /pfs/home /home null rw 0 0
    /pfs/usr.obj /usr/obj null rw 0 0
    /pfs/var.crash /var/crash null rw 0 0
    /pfs/var.tmp /var/tmp null rw 0 0
    proc /proc procfs rw 0 0

但 /dev/serno/\* 下没有与这些设备匹配的磁盘。于是我把 /dev/serno/\* 下现有的设备与正确的序列号对应起来，并用 sed 命令把正确的设备写入 fstab。我还得对 /boot/loader.conf 做同样的事，这就是必须把 boot 挂载到 /mnt/boot 的原因。我的 loader.conf 反映出启动切片没有标记正确的设备。以下是更正为正确序列号磁盘切片前的 /boot/loader.conf：

    cat /mnt/boot/loader.conf
    vfs.root.mountfrom="hammer:serno/00000000000000000001.s1d"

我也用 sed 命令更改设备，例如：

    vfs.root.mountfrom="hammer:serno/VB36e5d6cd7-BBL0e84e.s1d

做出这些更改后，我卸载 /mnt 下的设备：

    umount /mnt/boot
    umount /mnt

然后重启。重启后，我那套装在 VMware Workstation 里的 DragonFly BSD 环境，现在已经运行在 VirtualBox 4.04 上了。这些说明应该也很容易套用到在服务器或工作站之间移动的硬盘上。
