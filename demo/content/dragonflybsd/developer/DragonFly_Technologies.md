+++
title = "DragonFly 技术"
template = "page.html"
weight = 19
date = 2026-12-16T11:01:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/DragonFly_Technologies.md"
nav_key = "dragonflybsd/developer/DragonFly_Technologies"
edit_path = "developer/DragonFly_Technologies.md"
updated = "2026-12-16T11:01:26+08:00"
prev = { title = "DragonFly BSD 许可证", path = "@/dragonflybsd/developer/DragonFly_BSD_License.md" }
next = { title = "内核模块调试", path = "@/dragonflybsd/developer/KmodDebugging.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFly 技术\nDragonFly 技术 { dragonfly 技术} 本页列出 DragonFly 的发明、新 DragonFly 工具，或新技术在 DragonFly 中的实现。 battd——电池状态监控守护进程 checkpt——进程检查点的恢复/继续支持（序列化进程状态，以便之后在兼容系统上恢复） devfs——动态设备文件系统 diskinfo——报告块介质设备 dma——DragonFly Mail Agent dntpd——网络时间协议客户端守护进程 ECC detection——在受支持的系统上检测内存故障 getdevpath——设备标签名称与路径映射 HAMMER——面向大型与多卷、具有历史数据保留的文件系统。 jscan——扫描日志文件的工具 mount udf——挂载 UDF 文件系统 mountctl——控制已挂载文件系统上的日志等功能 pctrack——转储内核记录的程序计数器跟踪数据 pkg radd——即使本地没有 pkgsrc 树，也允许安装 pkgsrc 二进制包 pkg search——打印软件包信息 rconfig——远程配置客户端/服务器 rcrun（及家族）——用于管理启动脚本（rcenable/rcdisable） resident——使动态二进制驻留内存 syslink——连接两个进程之间的一对文件描述符 varsym——变体符号链接 vkern\nDragonFly 技术 {#dragonfly-技术}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFly 技术 {#dragonfly-技术}

本页列出 DragonFly 的发明、新 DragonFly 工具，或新技术在 DragonFly 中的实现。

- [battd](https://leaf.dragonflybsd.org/cgi/web-man?command=battd&section8)——电池状态监控守护进程

- [checkpt](https://leaf.dragonflybsd.org/cgi/web-man?command=checkpt&section1)——进程检查点的恢复/继续支持（序列化进程状态，以便之后在兼容系统上恢复）

- [devfs](https://leaf.dragonflybsd.org/cgi/web-man?command=devfs&section5)——动态设备文件系统

- [diskinfo](https://leaf.dragonflybsd.org/cgi/web-man?command=diskinfo&section8)——报告块介质设备

- [dma](https://leaf.dragonflybsd.org/cgi/web-man?command=dma&section8)——DragonFly Mail Agent

- [dntpd](https://leaf.dragonflybsd.org/cgi/web-man?command=dntpd&section8)——网络时间协议客户端守护进程

- [ECC detection](https://leaf.dragonflybsd.org/cgi/web-man?command=ecc&section4)——在受支持的系统上检测内存故障

- [getdevpath](https://leaf.dragonflybsd.org/cgi/web-man?command=getdevpath&section8)——设备标签名称与路径映射

- [HAMMER](https://leaf.dragonflybsd.org/cgi/web-man?command=HAMMER&5)——面向大型与多卷、具有历史数据保留的文件系统。

- [jscan](https://leaf.dragonflybsd.org/cgi/web-man?command=jscan&section8)——扫描日志文件的工具

- [mount_udf](https://leaf.dragonflybsd.org/cgi/web-man?command=mount_udf&section8)——挂载 UDF 文件系统

- [mountctl](https://leaf.dragonflybsd.org/cgi/web-man?command=mountctl&section8)——控制已挂载文件系统上的日志等功能

- [pctrack](https://leaf.dragonflybsd.org/cgi/web-man?command=pctrack&section8)——转储内核记录的程序计数器跟踪数据

- [pkg_radd](https://leaf.dragonflybsd.org/cgi/web-man?command=pkg_radd&section1)——即使本地没有 pkgsrc 树，也允许安装 pkgsrc 二进制包

- [pkg_search](https://leaf.dragonflybsd.org/cgi/web-man?command=pkg_search&section1)——打印软件包信息

- [rconfig](https://leaf.dragonflybsd.org/cgi/web-man?command=rconfig&section8)——远程配置客户端/服务器

- [rcrun](https://leaf.dragonflybsd.org/cgi/web-man?command=rcstart)（及家族）——用于管理启动脚本（rcenable/rcdisable）

- [resident](https://leaf.dragonflybsd.org/cgi/web-man?command=resident&section8)——使动态二进制驻留内存

- [syslink](https://leaf.dragonflybsd.org/cgi/web-man?command=syslink&section2)——连接两个进程之间的一对文件描述符

- [varsym](https://leaf.dragonflybsd.org/cgi/web-man?command=varsym&section1)——变体符号链接

- [vkernel](https://leaf.dragonflybsd.org/cgi/web-man?command=vkernel&section7)——虚拟内核基础设施，允许内核作为用户态进程运行

- [vknetd](https://leaf.dragonflybsd.org/cgi/web-man?command=vknetd&section8)——创建适合 vkernel 使用的虚拟桥接网络

- [wmake](https://leaf.dragonflybsd.org/cgi/web-man?command=wmake&section1)——在 buildworld 环境中构建 DragonFly 源代码
