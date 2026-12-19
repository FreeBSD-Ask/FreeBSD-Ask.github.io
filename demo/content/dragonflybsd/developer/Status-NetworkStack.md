+++
title = "网络栈（状态）"
template = "page.html"
weight = 32
date = 2026-12-16T19:01:17+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/Status-NetworkStack.md"
nav_key = "dragonflybsd/developer/Status-NetworkStack"
edit_path = "developer/Status-NetworkStack.md"
updated = "2026-12-16T19:01:17+08:00"
prev = { title = "标准符合性项目", path = "@/dragonflybsd/developer/StandardsConformanceProject.md" }
next = { title = "KTR 及相关工具的计划增强详情", path = "@/dragonflybsd/developer/ktrenhancements.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 32, 257]
critical_text = "网络栈（状态）\n网络栈（状态） { 网络栈 状态} 待办 { 待办} 并行 TCP 并行路由 并行 IPv6 已完成 { 已完成} 并行 IPv4 选择性确认选项（SACK）RFC 2018 高级 TCP 拥塞算法 关于一些基础算法与背景，见 RFC 2581。 Eifel 检测 RFC 3522、RFC 4015 一种使用 TCP 时间戳选项检测不必要且代价高昂的丢失恢复的算法。 在无线 LAN 环境中很有用，因为这种情况可能更常发生。 Limited Transmit RFC 3042 改进 TCP 的丢失恢复。这对繁忙的 Web 服务器有帮助。 Early Retransmit IETF 草案 加速短传输，例如许多 Web 请求。 D SACK（重复 SACK）RFC 2883 SACK 选项的扩展。 Appropriate Byte Counting RFC 3465 一种增大 TCP 拥塞窗口的算法，可提高吞吐量并防御乐观 ACK 攻击。 评论 { 评论} 06:44 有人知道 df 最多能有多少个同时 TCP 网络连接吗？ 06:45 取决于机器有多少内存 06:46 粗略估计是 mem/1000 06:46 对于非活动连接 06:46 mem 以字节计？ 06:46 对于活动连接，更像是 mem/32K 06:46 是的 06:47 所以接受的连接会分配更多内存？ 06:47 活动连\n网络栈（状态） {#网络栈-状态}\n待办 {#待办}\n已完成 {#已完成}\n评论 {#评论}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 网络栈（状态） {#网络栈-状态}

### 待办 {#待办}

- 并行 TCP

- 并行路由

- 并行 IPv6

### 已完成 {#已完成}

- 并行 IPv4

- 选择性确认选项（SACK）[RFC 2018](http://www.ietf.org/rfc/rfc2018.txt)

- 高级 TCP 拥塞算法

  关于一些基础算法与背景，见 [RFC 2581](http://www.ietf.org/rfc/rfc2581.txt)。

- Eifel 检测 [RFC 3522](http://www.ietf.org/rfc/rfc3522.txt)、[RFC 4015](http://www.ietf.org/rfc/rfc4015.txt)

      一种使用 TCP 时间戳选项检测不必要且代价高昂的丢失恢复的算法。
      在无线 LAN 环境中很有用，因为这种情况可能更常发生。

- Limited Transmit [RFC 3042](http://www.ietf.org/rfc/rfc3042.txt)

      改进 TCP 的丢失恢复。这对繁忙的 Web 服务器有帮助。

- Early Retransmit [IETF 草案](ftp://ftp.ietf.org/internet-drafts/draft-allman-tcp-early-rexmt-04.txt)

      加速短传输，例如许多 Web 请求。

- D-SACK（重复 SACK）[RFC 2883](http://www.ietf.org/rfc/rfc2883.txt)

      SACK 选项的扩展。

- Appropriate Byte Counting [RFC 3465](http://www.ietf.org/rfc/rfc3465.txt)

      一种增大 TCP 拥塞窗口的算法，可提高吞吐量并防御乐观 ACK 攻击。

### 评论 {#评论}

    06:44 <dt_> 有人知道 df 最多能有多少个同时 TCP 网络连接吗？
    06:45 <hsu> 取决于机器有多少内存
    06:46 <hsu> 粗略估计是 mem/1000
    06:46 <hsu> 对于非活动连接
    06:46 <dt_> mem 以字节计？
    06:46 <hsu> 对于活动连接，更像是 mem/32K
    06:46 <hsu> 是的
    06:47 <dt_> 所以接受的连接会分配更多内存？
    06:47 <hsu> 活动连接的大部分内存都在 sockbuf 中
    06:47 <hsu> 那使其他一切相形见绌
    06:48 <hsu> 不过，一些大型网络服务器有数百万个非活动连接
    06:48 <dt_> 谢谢 hsu
    06:48 <hsu> 1K 与 32K 这两个除数差别很大
    06:49 <hsu> 注意：这是 kmem，而且过度简化，假定你把所有 kmem 都用于网络连接，不需要用于其他东西，比如文件系统缓冲区
    06:49 <dt_> 仍比 Windows 好得多，NT 4.0 限制为 12,800，w2k 限制为 25,600 个活动连接
    06:49 <hsu> 但大致量级是准确的
    06:49 <dt_> 尽管有内存限制
    06:49 <hsu> 哦，在 dfly 上你可以有远多于那个的连接
    06:49 <hsu> 不过你必须提高一些 sysctl 限制
    06:50 <hsu> 例如 kern.ipc.maxsockets
    06:50 <hsu> 以及 kern.ipc.nmbufs
    06:51 <hsu> 另外，如果把 kern.ipc.maxsockbuf 降到比如 8K，那么大约可以有 kmem/8K 个活动连接
    06:52 <hsu> 基本上，你受每个连接占用内存量的限制，而不是 CPU 资源
    06:52 <hsu> 对于非活动连接，tcpcb 状态约为 1K
    06:52 <dt_> 那些 sysctl 可以随时调整吗？新连接会随之改变吗？
    06:52 <hsu> 对于活动连接，sockbuf 中的数据量占主导，因此取决于你对 kern.ipc.maxsockbuf 的设置
    06:52 <hsu> 可以
    06:52 <dt_> 太棒了
    06:53 <hsu> 如果你在内存超过 4GB 的 64 位处理器上，会有帮助
    06:53 <hsu> 以前，4GB 限制相当难以克服
    06:54 <hsu> 现在，只需把主板插满，就能提高容量
    06:54 <hsu> 哦，你可能还需要提高 kern.maxfilesperproc
    06:54 <hsu> 如果你的网络服务器全部在一个进程里
    06:54 <hsu> 服务
    06:55 <hsu> 最后，如果使用 sendfile，就不必担心 sockbuf 内存，因为可以在连接之间共享文件缓冲区
    06:56 <hsu> 适用于 Web 服务器发送静态文件内容的情况

***注意：DragonFlyBSD 尚未移植到任何 64 位架构。***

> **译者注：** 该说明反映原文写作时的状态；DragonFly 现已在 amd64 上运行。
