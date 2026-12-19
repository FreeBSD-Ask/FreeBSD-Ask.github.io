+++
title = "FreeBSD 8.0-RELEASE 发行说明"
template = "page.html"
weight = 313
date = 2026-12-16T23:17:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/8.0R/relnotes.md"
nav_key = "relnotes/8.0R/relnotes"
edit_path = "8.0R/relnotes.md"
updated = "2026-12-16T23:17:27+08:00"
prev = { title = "FreeBSD 8.1-RELEASE 详细发行说明", path = "@/relnotes/8.1R/relnotes-detailed.md" }
next = { title = "FreeBSD 8.0-RELEASE 发行公告", path = "@/relnotes/8.0R/announce.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 32, 257]
critical_text = "FreeBSD 8.0-RELEASE 发行说明\nFreeBSD 8.0 RELEASE 发行说明 { freebsd 8 0 release 发行说明} 发行亮点 { 发行亮点} 8.0 RELEASE 的亮点如下： 实现了名为“vimage”的新虚拟化容器。这是一个带有 FreeBSD 网络栈虚拟化实例的 Jail，可使用 jail(8) 命令创建。 FreeBSD netisr 框架经过重新实现，以支持并行线程。它是一套内核网络分发接口，允许设备驱动（及其他数据包来源）将数据包导向协议，进行直接分发或延迟处理。新实现最多支持每个 CPU 一个 netisr 线程，SMP 机器上的多项基准测试显示其性能较旧版本有显著提升。 FreeBSD TTY 层已替换为新的实现，对 SMP 有更好的支持，并具备稳健的资源处理。tty 现在拥有自己的互斥锁，与基于 Giant 锁的旧实现相比，预期可提升可扩展性。 [amd64, i386] FreeBSD Linux 仿真层已更新至 2.6.16 版本，默认的 Linux 基础架构 Port 现在是 （Fedora 10）。 FreeBSD 内核现在包含 Trusted BSD MAC（强制访问控制）支持。默认不加载任何 MAC 策略模块。 FreeBSD USB 子系统经过重新实现，以支持现代设备并提供更好的 SMP 可扩展性。新实现包括无 Giant 锁的设备驱动、Linux 兼容层、\nFreeBSD 8.0-RELEASE 发行说明 {#freebsd-8-0-release-发行说明}\n发行亮点 {#发行亮点}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 8.0-RELEASE 发行说明 {#freebsd-8-0-release-发行说明}

## 发行亮点 {#发行亮点}

8.0-RELEASE 的亮点如下：

- 实现了名为“vimage”的新虚拟化容器。这是一个带有 FreeBSD 网络栈虚拟化实例的 Jail，可使用 [jail(8)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8&format=html) 命令创建。

- FreeBSD netisr 框架经过重新实现，以支持并行线程。它是一套内核网络分发接口，允许设备驱动（及其他数据包来源）将数据包导向协议，进行直接分发或延迟处理。新实现最多支持每个 CPU 一个 netisr 线程，SMP 机器上的多项基准测试显示其性能较旧版本有显著提升。

- FreeBSD TTY 层已替换为新的实现，对 SMP 有更好的支持，并具备稳健的资源处理。tty 现在拥有自己的互斥锁，与基于 Giant 锁的旧实现相比，预期可提升可扩展性。

- [amd64, i386] FreeBSD Linux 仿真层已更新至 2.6.16 版本，默认的 Linux 基础架构 Port 现在是 `emulators/linux_base-f10`（Fedora 10）。

- FreeBSD `GENERIC` 内核现在包含 Trusted BSD MAC（强制访问控制）支持。默认不加载任何 MAC 策略模块。

- FreeBSD USB 子系统经过重新实现，以支持现代设备并提供更好的 SMP 可扩展性。新实现包括无 Giant 锁的设备驱动、Linux 兼容层、[usbconfig(8)](https://man.freebsd.org/cgi/man.cgi?query=usbconfig&sektion=8&format=html) 实用工具、对拆分事务和等时事务的完整支持等。

- FreeBSD CAM SCSI 子系统（[cam(4)](https://man.freebsd.org/cgi/man.cgi?query=cam&sektion=4&format=html)）现在包含对符合 ATA/SATA/AHCI 规范的设备的实验性支持。

- [VFS(9)](https://man.freebsd.org/cgi/man.cgi?query=VFS&sektion=9&format=html) 子系统中用于路径名查找的共享 vnode 锁定已得到改进。

- **ZFS** 文件系统已更新至第 13 版。变更包括普通用户执行 ZFS 操作、L2ARC、独立磁盘上的 ZFS 意图日志（slog）、稀疏卷等。

- FreeBSD NFS 子系统现在在客户端和服务器上均支持 `RPCSEC_GSS` 认证。

- FreeBSD NFS 子系统现在包含一个实验性的新实现，支持 NFSv2、NFSv3 和 NFSv4。

- 无线网络支持层（net80211）现在在支持的网络设备上支持多个 BSS 实例。

- FreeBSD L2 地址转换表经过重新实现，以减少并行处理中的锁争用并简化路由逻辑。

- 新增了 IGMPv3 和 SSM（源特定多播），包括 IPv6 SSM 和 MLDv2。

- [ipsec(4)](https://man.freebsd.org/cgi/man.cgi?query=ipsec&sektion=4&format=html) 子系统现在支持 NAT-Traversal（RFC 3948）。

- FreeBSD 基本系统中已启用 GCC 栈保护（也称为 ProPolice）。

- 支持的 **GNOME** 桌面环境版本（`x11/gnome2`）已更新至 2.26.3。

- 支持的 **KDE** 桌面环境版本（`x11/kde4`）已更新至 4.3.1。

更多详情，请参阅[详细发行说明](@/relnotes/8.0R/relnotes-detailed.md)。

当前正在开发的所有平台列表可以在[支持的平台](https://www.freebsd.org/platforms/index.html)页面找到。
