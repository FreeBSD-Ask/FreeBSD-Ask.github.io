+++
title = "NetMP"
template = "page.html"
weight = 28
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/NetMP.md"
nav_key = "dragonflybsd/developer/NetMP"
edit_path = "developer/NetMP.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "检查点特性", path = "@/dragonflybsd/developer/CheckpointFeatures.md" }
next = { title = "使用新内核启动", path = "@/dragonflybsd/developer/NewkernelBoot.md" }
font_preload = [5, 6, 7, 9, 13, 15, 27, 28, 29, 30, 31, 257]
critical_text = "NetMP\nNetMP { netmp} 这到底是怎么回事？ 新的 sockbuf { 新的 sockbuf} 为什么要改变 sockbuf 实现？请看这里。 新的 sockbuf 代码位于 的 分支。 更新 ：已把 sockbuf 分支切换为 Matthew Dillon 的新半无锁 sockbuf 实现。仍在考虑另一种链表实现（M CORAL，只有跟踪过 IRC 讨论的人可能才觉得有意义），这种实现不经过 cupholder 所增加的间接层。 Cupholder 优点： 现在有可工作的代码 动态大小 实现简单 Cupholder 缺点： 额外的内存引用 更大的缓存占用 M CORAL 优点： 动态大小 M CORAL 缺点： 代码复杂 释放带有附加 cluster 的 mbuf 可能有问题 环形缓冲区优点： 缓存高效 代码非常直接 环形缓冲区缺点： 每个套接字产生 8K 开销（我想可以做成动态大小；但不确定那样代码复杂度如何） 我的计划是暂时使用 cupholder 实现，之后再重新考虑。无论如何，API 基本兼容。 XXX ：本节其余部分涉及环形缓冲区实现。 如果想做一些测试，可以遵循这些说明。一些模块与少数用户态工具尚不知道新的 sockbuf，因此请只按上述邮件所述构建内核。 已知问题： NFS 偶尔认为服务器已宕机。几乎立即恢复，但仍影响 nativekernel 时间 HTTP \nNetMP {#netmp}\n新的 sockbuf {#新的-sockbuf}\ntcpcb {#tcpcb}\nUDP inpcb {#udp-inpcb}\nsocket {#socket}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# NetMP {#netmp}

[这到底是怎么回事？](https://leaf.dragonflybsd.org/mailarchive/kernel/2008-04/msg00093.html)

## 新的 sockbuf {#新的-sockbuf}

为什么要改变 sockbuf 实现？请看[这里](https://leaf.dragonflybsd.org/mailarchive/kernel/2008-05/msg00003.html)。

新的 sockbuf 代码位于 http://repo.or.cz/w/dragonfly/netmp.git 的 `sockbuf` 分支。

**更新**：已把 sockbuf 分支切换为 Matthew Dillon 的新半无锁 sockbuf 实现。仍在考虑另一种链表实现（M_CORAL，只有跟踪过 IRC 讨论的人可能才觉得有意义），这种实现不经过 cupholder 所增加的间接层。

Cupholder 优点：

- 现在有可工作的代码

- 动态大小

- 实现简单

Cupholder 缺点：

- 额外的内存引用

- 更大的缓存占用

M_CORAL 优点：

- 动态大小

M_CORAL 缺点：

- 代码复杂

- 释放带有附加 cluster 的 mbuf 可能有问题

环形缓冲区优点：

- 缓存高效

- 代码非常直接

环形缓冲区缺点：

- 每个套接字产生 8K 开销（我想可以做成动态大小；但不确定那样代码复杂度如何）

我的计划是暂时使用 cupholder 实现，之后再重新考虑。无论如何，API 基本兼容。

**XXX**：本节其余部分涉及环形缓冲区实现。

如果想做一些测试，可以遵循[这些说明](https://leaf.dragonflybsd.org/mailarchive/kernel/2008-06/msg00085.html)。一些模块与少数用户态工具尚不知道新的 sockbuf，因此请只按上述邮件所述构建内核。

已知问题：

- NFS 偶尔认为服务器已宕机。几乎立即恢复，但仍影响 nativekernel 时间

- HTTP 加速器甚至无法编译

- smbfs 可能已损坏，完全未测试

- ncp、ipx、Xerox NS 已损坏；不会修复，因为：不再相关、没有用户、无法测试（更新：Jonathan Stuart 除外，他[关心](https://leaf.dragonflybsd.org/mailarchive/kernel/2008-06/msg00113.html) IPX）。

- sctp 很“特殊”。Thomas Nikolajsen [自愿](https://leaf.dragonflybsd.org/mailarchive/kernel/2008-06/msg00121.html)在 2.0 发行后处理 SCTP，这正好，因为在我们为 2.0 分支之前，我不打算放入新的 sockbuf 代码

- Unix 域套接字也没有充分测试

- -\>rbytes、-\>wbytes 回绕未测试

- 基于 5 月 6 日的快照；需要与 CVS HEAD 合并

预期可工作的部分：ftp/http/ssh/nfs/dns/ping

## tcpcb {#tcpcb}

关于访问 tcpcb 问题的概述见[此消息](https://leaf.dragonflybsd.org/mailarchive/kernel/2008-06/msg00055.html)。

现在总是通过协议线程访问 tcpcb。工作始于[这里](https://leaf.dragonflybsd.org/mailarchive/commits/2008-06/msg00123.html)，[后来](https://leaf.dragonflybsd.org/mailarchive/commits/2008-07/msg00055.html)修订，我随后不久[修复](https://leaf.dragonflybsd.org/mailarchive/commits/2008-07/msg00104.html)了最后已知缺陷。

## UDP inpcb {#udp-inpcb}

见从[这里](https://leaf.dragonflybsd.org/mailarchive/kernel/2008-06/msg00057.html)开始的子线程。

## socket {#socket}

请先阅读[这封邮件](https://leaf.dragonflybsd.org/mailarchive/kernel/2008-08/msg00037.html)；不用说，我的分析并非完全无瑕。考虑到 Matt 的[建议](https://leaf.dragonflybsd.org/mailarchive/kernel/2008-08/msg00040.html)，工作已在 netmp 存储库的 socket 分支中持续推进（见上文）。也请参阅该线程其余部分。其余 socket 字段（除 -\>so_oobmark 外）在[这里](https://leaf.dragonflybsd.org/mailarchive/kernel/2008-08/msg00065.html)讨论。
