+++
title = "使用新内核启动"
template = "page.html"
weight = 29
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/NewkernelBoot.md"
nav_key = "dragonflybsd/developer/NewkernelBoot"
edit_path = "developer/NewkernelBoot.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "NetMP", path = "@/dragonflybsd/developer/NetMP.md" }
next = { title = "回归测试", path = "@/dragonflybsd/developer/RegressionTest.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "使用新内核启动\n使用新内核启动 { 使用新内核启动} 在此描述 Development/NewkernelBoot。 在 VMware 上安装多个内核 如果你使用可启动 CD 在机器上安装了 DragonFly BSD，这些信息会很有帮助。现在你修改了内核，希望用这个修改过的内核启动机器。下面介绍相当直接的安装方法： 在虚拟机设置中“向当前安装的机器添加另一块硬盘”。 在 VMware 中加载可启动 CD，你应从 CD 启动。 启动虚拟机，并像第一次在虚拟机上安装 DragonFly 时那样以“installer”登录。 进入“install DragonFly BSD”选项。它会询问分区，你应能看到新加磁盘对应的那个分区，通常是“ad1”。记住这个名称，稍后挂载磁盘时需要。 选择该分区并继续格式化磁盘。 格式化完成后，它会询问是否继续安装；按 Esc 退出安装。 现在你有了一个已格式化的磁盘，可以在其上安装自己的内核。 重启机器（ 不要从 CD 启动 ），你应看到两个启动选项，目前只有一个可用。选择“default”，然后以 root 登录。 现在需要挂载新分区。 如果格式化时名称是“ad1”，那么 “disklabel ad1s1” 会显示创建的所有分区。 mount /dev/ad1s1a /mnt mkdir /mnt/var mkdir /mnt/usr mkdir /mnt/tmp m\n使用新内核启动 {#使用新内核启动}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 使用新内核启动 {#使用新内核启动}

在此描述 Development/NewkernelBoot。

------------------------------------------------------------------------

**在 VMware 上安装多个内核**

如果你使用可启动 CD 在机器上安装了 DragonFly BSD，这些信息会很有帮助。现在你修改了内核，希望用这个修改过的内核启动机器。下面介绍相当直接的安装方法：

- 在虚拟机设置中“向当前安装的机器添加另一块硬盘”。

- 在 VMware 中加载可启动 CD，你应从 CD 启动。

- 启动虚拟机，并像第一次在虚拟机上安装 DragonFly 时那样以“installer”登录。

- 进入“install DragonFly BSD”选项。它会询问分区，你应能看到新加磁盘对应的那个分区，通常是“ad1”。记住这个名称，稍后挂载磁盘时需要。

- 选择该分区并继续格式化磁盘。

- 格式化完成后，它会询问是否继续安装；按 Esc 退出安装。

- 现在你有了一个已格式化的磁盘，可以在其上安装自己的内核。

- 重启机器（***不要从 CD 启动***），你应看到两个启动选项，目前只有一个可用。选择“default”，然后以 root 登录。

- 现在需要挂载新分区。

- 如果格式化时名称是“ad1”，那么 **“disklabel ad1s1”** 会显示创建的所有分区。

- mount /dev/ad1s1a /mnt

- mkdir /mnt/var

- mkdir /mnt/usr

- mkdir /mnt/tmp

- mkdir /mnt/home

- mount /dev/ad1s1d /mnt/var

- mount /dev/ad1s1e /mnt/usr

- mount /dev/ad1s1f /mnt/tmp

- mount /dev/ad1s1g /mnt/home

- 现在可以在此分区上安装 DragonFly 了。

- cd /usr/src 或你的源代码所在位置。

- make world DESTDIR=/mnt

- cd etc

- make distribution DESTDIR=/mnt

- cp /etc/fstab /mnt/etc

- make buildkernel KERNCONF=GENERIC

- make installkernel KERNCONF=GENERIC DESTDIR=/mnt

- 你已把内核安装到这个新分区。

- 重启系统。

- 现在选择另一个选项（默认是“Drive 1”），你应看到自己的内核启动。

------------------------------------------------------------------------
