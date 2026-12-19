+++
title = "swapcache"
template = "page.html"
weight = 12
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/swapcache.md"
nav_key = "dragonflybsd/howtos/swapcache"
edit_path = "howtos/swapcache.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "Web 浏览器", path = "@/dragonflybsd/howtos/WebBrowsers.md" }
next = { title = "与 Linux 的比较", path = "@/dragonflybsd/user/Comparison_with_Linux.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "swapcache\nswapcache { swapcache} 本页由我自己设置 SSD 作为 swapcache 的笔记整理而成。我使用的是 Intel 40 GB X25 V SATA II MLC。 为新驱动器格式化 { 为新驱动器格式化} 安装驱动器后，应能从 dmesg 中找到它。如果是 Intel，只需 grep INTEL： dmesg grep INTEL ad6: 38166MB at ata3 master SATA150 所以新驱动器是 ad6。现在设置驱动器。 警告： 如果选错设备，你可能会、甚至一定会毁掉该磁盘上的所有数据。 dd if=/dev/zero of=/dev/ad6 bs=1k count=1 fdisk BI ad6 disklabel64 B w r ad6s1 auto disklabel64 e ad6s1 现在应进入编辑器并看到 disklabel 数据。按向下箭头键把光标移到屏幕底部。应看到一些示例标签： EXAMPLE a: 4g 0 4.2BSD a: 4.2BSD 在最后一行之后添加 SSD 设置，参见 swapcache(8) 的 WARNINGS 部分，了解在驱动器上留出空间以实现适当磨损均衡。对于 40GB 驱动器，缓存最大应为 32GB。 添加此行： b: 32g 0 swap 现在保存文件。 将磁盘加入 fstab { 将磁盘加入 \nswapcache {#swapcache}\n为新驱动器格式化 {#为新驱动器格式化}\n将磁盘加入 fstab {#将磁盘加入-fstab}\n设置 swapcache 开机启动 {#设置-swapcache-开机启动}\n激活 swapcache {#激活-swapcache}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# swapcache {#swapcache}

本页由我自己设置 SSD 作为 swapcache 的笔记整理而成。我使用的是 Intel 40 GB X25-V SATA II MLC。

## 为新驱动器格式化 {#为新驱动器格式化}

安装驱动器后，应能从 dmesg 中找到它。如果是 Intel，只需 grep INTEL：

    # dmesg | grep  INTEL
    ad6: 38166MB <INTEL SSDSA2M040G2GC 2CV102HB> at ata3-master SATA150

所以新驱动器是 ad6。现在设置驱动器。

> **警告：** 如果选错设备，你可能会、甚至一定会毁掉该磁盘上的所有数据。

    # dd if=/dev/zero of=/dev/ad6 bs=1k count=1
    # fdisk -BI ad6
    # disklabel64 -B -w -r ad6s1 auto
    # disklabel64 -e ad6s1

现在应进入编辑器并看到 disklabel 数据。按向下箭头键把光标移到屏幕底部。应看到一些示例标签：

    # EXAMPLE
    #a:          4g          0    4.2BSD
    #a:          *           *    4.2BSD

在最后一行之后添加 SSD 设置，参见 [swapcache(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=swapcache&section8) 的 WARNINGS 部分，了解在驱动器上留出空间以实现适当磨损均衡。对于 40GB 驱动器，缓存最大应为 32GB。

添加此行：

    b:  32g 0   swap

现在保存文件。

## 将磁盘加入 fstab {#将磁盘加入-fstab}

编辑 /etc/fstab，注释掉任何现有交换分区。只需在行前加 \#。

    #/dev/serno/JPC550HN25.s1b          none            swap    sw              0       0

把你的新设备加入 fstab：

    /dev/ad6s1b          none            swap    sw              0       0

## 设置 swapcache 开机启动 {#设置-swapcache-开机启动}

要在启动时启用 swapcache，编辑 /etc/sysctl.conf 并添加：

    vm.swapcache.read_enable=1
    vm.swapcache.meta_enable=1

其他 sysctl 选项（如 vm.swapcache.data_enable）见 [swapcache(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=swapcache&section=8)。

## 激活 swapcache {#激活-swapcache}

此时最简单的方法就是重启机器。
