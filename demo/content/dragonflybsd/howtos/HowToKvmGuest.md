+++
title = "如何安装 KVM 客户机"
template = "page.html"
weight = 62
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToKvmGuest.md"
nav_key = "dragonflybsd/howtos/HowToKvmGuest"
edit_path = "howtos/HowToKvmGuest.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "如何调试 vkernel", path = "@/dragonflybsd/howtos/HowToDebugVKernels.md" }
next = { title = "如何使用 UHIDD", path = "@/dragonflybsd/howtos/HowToUseUHIDD.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何安装 KVM 客户机\n如何安装 KVM 客户机 { 如何安装 kvm 客户机} 以下是在 KVM 宿主机上安装 DragonFly BSD 客户机的方法： 1. 在 Linux 宿主机上安装 kvm 84 或更高版本 2. 下载 DragonFly BSD ISO，例如 dfly 2.2.1 REL.iso 3. 创建客户机，配置 cpu(2)、内存（1024m+）、磁盘（ide）、cdrom（ide）、网卡（e1000） 4. 使用 DragonFly BSD ISO 以 选项启动客户机，否则屏幕会 一团糟 ！ 5. 照常安装 DragonFly BSD 6. 设置网络与 sshd，确保能登录客户机 7. 关闭 DragonFly BSD 客户机 8. 照常重启 DragonFly BSD 客户机（不带 选项） 9. 通过 ssh 登录 DragonFly BSD 客户机 客户机中可能遇到时钟同步或抖动问题——如果是这样，以下内容可能有帮助： 有几种 cputimer。可以通过可调参数（/boot/loader.conf）禁用它们： （禁用 TSC cputimer，默认启用）； （禁用 HPET 与 ACPI cputimer，默认启用）。 如果它们全部启用（默认）且全部正常，优先级关系是 TSC \\ HPET \\ ACPI。 如果它们全部禁用，剩下的只有 i8254。\n如何安装 KVM 客户机 {#如何安装-kvm-客户机}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何安装 KVM 客户机 {#如何安装-kvm-客户机}

以下是在 KVM 宿主机上安装 DragonFly BSD 客户机的方法：

1.  在 Linux 宿主机上安装 kvm-84 或更高版本
2.  下载 DragonFly BSD ISO，例如 dfly-2.2.1_REL.iso
3.  创建客户机，配置 cpu(2)、内存（1024m+）、磁盘（ide）、cdrom（ide）、网卡（e1000）
4.  使用 DragonFly BSD ISO 以 `-no-kvm` 选项启动客户机，否则屏幕会***一团糟***！
5.  照常安装 DragonFly BSD
6.  设置网络与 sshd，确保能登录客户机
7.  关闭 DragonFly BSD 客户机
8.  照常重启 DragonFly BSD 客户机（不带 `-no-kvm` 选项）
9.  通过 ssh 登录 DragonFly BSD 客户机

客户机中可能遇到时钟同步或抖动问题——如果是这样，以下内容可能有帮助：

http://lists.dragonflybsd.org/pipermail/users/2013-October/090184.html

有几种 cputimer。可以通过可调参数（/boot/loader.conf）禁用它们：`hw.tsc_cputimer_enable="0"`（禁用 TSC cputimer，默认启用）；`debug.acpi.disabled="hpet timer"`（禁用 HPET 与 ACPI cputimer，默认启用）。

如果它们全部启用（默认）且全部正常，优先级关系是 TSC \> HPET \> ACPI。

如果它们全部禁用，剩下的只有 i8254。
