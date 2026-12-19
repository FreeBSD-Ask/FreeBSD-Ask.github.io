+++
title = "FreeBSD 7.3-RELEASE 发行说明"
template = "page.html"
weight = 327
date = 2026-12-16T23:17:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/7.3R/relnotes.md"
nav_key = "relnotes/7.3R/relnotes"
edit_path = "7.3R/relnotes.md"
updated = "2026-12-16T23:17:27+08:00"
prev = { title = "FreeBSD 7.4-RELEASE 发布计划", path = "@/relnotes/7.4R/schedule.md" }
next = { title = "FreeBSD 7.3-RELEASE 发行公告", path = "@/relnotes/7.3R/announce.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 32, 257]
critical_text = "FreeBSD 7.3-RELEASE 发行说明\nFreeBSD 7.3 RELEASE 发行说明 { freebsd 7 3 release 发行说明} 发行亮点 { 发行亮点} 7.3 RELEASE 的亮点如下： ZFS 文件系统已更新至版本 13。更改包括普通用户执行 ZFS 操作、L2ARC、位于独立磁盘上的 ZFS 意图日志（slog）、稀疏卷等。 修复了 malloc(3) 实现与线程库交互中的锁处理错误。 修复了 sched ule(4) 调度器中的死锁。 新增 sysctl 变量 ，默认值为 （允许）。它控制 FreeBSD 是否允许在地址 处映射对象，该地址属于用户可控的虚拟地址空间部分。禁用此项可在一定程度上阻止将恶意代码注入该位置并触发内核空指针解引用的攻击。 新增引导加载程序 ，它支持 GPT 和 ZFS。还新增了 ，这是类似于 loader(8) 但支持 ZFS 的最终引导加载程序。 [amd64, i386] 优化了更改页缓存属性时的 CPU 缓存刷新：对于支持自窥探（self snooping）的 CPU 不做任何操作，并在可能时使用 代替完整的缓存失效。 新增适用于 AMD SB600/SB7xx 看门狗定时器的 amdsbwd(4) 驱动。 [amd64, i386] 新增用于硬件性能监控计数器支持的 hwpmc(4) 驱动。 DRM 现在支持 Radeon HD 4200（RS880）、477\nFreeBSD 7.3-RELEASE 发行说明 {#freebsd-7-3-release-发行说明}\n发行亮点 {#发行亮点}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 7.3-RELEASE 发行说明 {#freebsd-7-3-release-发行说明}

## 发行亮点 {#发行亮点}

7.3-RELEASE 的亮点如下：

- **ZFS** 文件系统已更新至版本 13。更改包括普通用户执行 ZFS 操作、L2ARC、位于独立磁盘上的 ZFS 意图日志（slog）、稀疏卷等。
- 修复了 [malloc(3)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=3&format=html) 实现与线程库交互中的锁处理错误。
- 修复了 [sched_ule(4)](https://man.freebsd.org/cgi/man.cgi?query=sched_ule&sektion=4&format=html) 调度器中的死锁。
- 新增 sysctl 变量 `security.bsd.map_at_zero`，默认值为 `1`（允许）。它控制 FreeBSD 是否允许在地址 `0` 处映射对象，该地址属于用户可控的虚拟地址空间部分。禁用此项可在一定程度上阻止将恶意代码注入该位置并触发内核空指针解引用的攻击。
- 新增引导加载程序 `gptzfsboot`，它支持 GPT 和 ZFS。还新增了 `zfsloader`，这是类似于 [loader(8)](https://man.freebsd.org/cgi/man.cgi?query=loader&sektion=8&format=html) 但支持 ZFS 的最终引导加载程序。
- [amd64, i386] 优化了更改页缓存属性时的 CPU 缓存刷新：对于支持自窥探（self-snooping）的 CPU 不做任何操作，并在可能时使用 `CLFLUSH` 代替完整的缓存失效。
- 新增适用于 AMD SB600/SB7xx 看门狗定时器的 **amdsbwd(4)** 驱动。
- [amd64, i386] 新增用于硬件性能监控计数器支持的 [hwpmc(4)](https://man.freebsd.org/cgi/man.cgi?query=hwpmc&sektion=4&format=html) 驱动。
- **DRM** 现在支持 Radeon HD 4200（RS880）、4770（RV740）和 R6/7xx 3D，以及 Intel G41 芯片。
- 新增适用于 Atheros AR8131/AR8132 PCIe 以太网控制器的 [alc(4)](https://man.freebsd.org/cgi/man.cgi?query=alc&sektion=4&format=html) 驱动。
- [sparc64] 新增 [cas(4)](https://man.freebsd.org/cgi/man.cgi?query=cas&sektion=4&format=html) 驱动，以支持 Sun Cassini/Cassini+ 和 National Semiconductor DP83065 Saturn 千兆以太网设备。
- 新增适用于 [mfi(4)](https://man.freebsd.org/cgi/man.cgi?query=mfi&sektion=4&format=html) 设备的用户空间工具 [mfiutil(8)](https://man.freebsd.org/cgi/man.cgi?query=mfiutil&sektion=8&format=html)。
- 新增适用于 [mpt(4)](https://man.freebsd.org/cgi/man.cgi?query=mpt&sektion=4&format=html) 设备的用户空间工具 [mptutil(8)](https://man.freebsd.org/cgi/man.cgi?query=mptutil&sektion=8&format=html)。
- [yp(8)](https://man.freebsd.org/cgi/man.cgi?query=yp&sektion=8&format=html) 工具现在支持 `shadow.byname` 和 `shadow.byuid` 映射。这些功能需要特权端口访问。
- 新增 [service(8)](https://man.freebsd.org/cgi/man.cgi?query=service&sektion=8&format=html) 命令，作为 rc.d 脚本的便捷接口。
- **ISC BIND** 已更新至版本 9.4-ESV。
- **sendmail** 已从版本 8.14.3 更新至版本 8.14.4。
- 支持的 **GNOME** 桌面环境（[`x11/gnome2`](http://www.FreeBSD.org/cgi/url.cgi?ports/x11/gnome2/pkg-descr)）版本已更新至 2.28.2。
- 支持的 **KDE** 桌面环境（[`x11/kde4`](http://www.FreeBSD.org/cgi/url.cgi?ports/x11/kde4/pkg-descr)）版本已更新至 4.3.5。
- FreeBSD 发行 ISO 镜像的文件名现在以“FreeBSD-”开头。

更多详细信息，请参阅[详细发行说明](@/relnotes/7.3R/relnotes-detailed.md)。

当前正在开发的所有平台列表可在[支持的平台](https://www.freebsd.org/platforms/)页面找到。
