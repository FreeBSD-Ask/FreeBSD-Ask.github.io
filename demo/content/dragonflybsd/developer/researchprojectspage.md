+++
title = "DragonFly 研究项目"
template = "page.html"
weight = 110
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/researchprojectspage.md"
nav_key = "dragonflybsd/developer/researchprojectspage"
edit_path = "developer/researchprojectspage.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "DragonFly 项目", path = "@/dragonflybsd/developer/ProjectsPage.md" }
font_preload = [5, 6, 7, 8, 9, 13, 15, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFly 研究项目\nDragonFly 研究项目 { dragonfly 研究项目} 本页是主 ProjectsPage 的分支，用于收录更奇特的项目与概念。需要注意：如果你决定实现其中一个项目，即使做得非常出色，也完全可能永远不会被合并到主源码存储库。如果你希望工作被合并，请在投入大量精力之前，先在公共邮件列表上与整个 DragonFly 社区讨论你的计划。 欢迎在本页添加项目，或对现有项目想法添加你的见解。 内核项目 { 内核项目} 构建系统中的代码生成钩子 { 构建系统中的代码生成钩子} 定义良好的内核构建代码生成机制 这需要讨论 磁盘上/线路上的结构代码生成 + CAPS { 磁盘上 线路上的结构代码生成 caps} 某种程度上类似于 Google Protocol Buffers 等。 接受数据、元数据或操作的规范化定义，并为其生成结构、序列化例程与访问器例程 必须能够生成与现有磁盘格式二进制兼容的结构（包括瑕疵） 应能神奇地创建与 32/64 位无关的格式，或者修正序列化器/反序列化器 访问器例程与线程安全？是让你把这些对象挂在你存放同步对象的地方，还是允许你包含它们？ 可选版本化？ 潜在用途：…… HAMMER、UFS、HAMMER 镜像流、消息传递…… CAPS（DragonFly 的消息传递系统，已存在但在撰写本文时尚未可用）具有带序列化/反序列化的线路格式。这套代码生成序列化方案应\nDragonFly 研究项目 {#dragonfly-研究项目}\n内核项目 {#内核项目}\n构建系统中的代码生成钩子 {#构建系统中的代码生成钩子}\n磁盘上/线路上的结构代码生成 + CAPS {#磁盘上-线路上的结构代码生成-caps}\n异步系统调用框架 {#异步系统调用框架}\n内核虚拟机 {#内核虚拟机}\n分配器元疯狂 {#分配器元疯狂}\n可选加入的用户态线程调度器 {#可选加入的用户态线程调度器}\n让 XIO 的使用普及 {#让-xio-的使用普及}\n评估/改进上下文切换性能 {#评估-改进上下文切换性能}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFly 研究项目 {#dragonfly-研究项目}

本页是主 [ProjectsPage](@/dragonflybsd/developer/ProjectsPage.md) 的分支，用于收录更奇特的项目与概念。需要注意：如果你决定实现其中一个项目，即使做得非常出色，也完全可能永远不会被合并到主源码存储库。如果你希望工作被合并，请在投入大量精力之前，先在公共邮件列表上与整个 DragonFly 社区讨论你的计划。

欢迎在本页添加项目，或对现有项目想法添加你的见解。

## 内核项目 {#内核项目}

### 构建系统中的代码生成钩子 {#构建系统中的代码生成钩子}

- 定义良好的内核构建代码生成机制
- 这需要讨论

### 磁盘上/线路上的结构代码生成 + CAPS {#磁盘上-线路上的结构代码生成-caps}

- 某种程度上类似于 Google Protocol Buffers 等。
- 接受数据、元数据或操作的规范化定义，并为其生成结构、序列化例程与访问器例程
- 必须能够生成与现有磁盘格式二进制兼容的结构（包括瑕疵）
- 应能神奇地创建与 32/64 位无关的格式，或者修正序列化器/反序列化器
- 访问器例程与线程安全？是让你把这些对象挂在你存放同步对象的地方，还是允许你包含它们？
- 可选版本化？
- 潜在用途：…… HAMMER、UFS、HAMMER 镜像流、消息传递……
- CAPS（DragonFly 的消息传递系统，已存在但在撰写本文时尚未可用）具有带序列化/反序列化的线路格式。这套代码生成序列化方案应适用于 CAPS，或未来可能在 DragonFly 中实现的任何消息传递基础设施。
- CAPS 参考：[1](http://www.shiningsilence.com/dbsdlog/2003/11/25/139.html#more-139) [2](http://www.shiningsilence.com/dbsdlog/2004/03/07/293.html#more-293) [3](http://www.shiningsilence.com/dbsdlog/2004/04/24/365.html#more-365)
- 消息传递参考：[1](https://leaf.dragonflybsd.org/mailarchive/commits/2006-07/msg00172.html)

### 异步系统调用框架 {#异步系统调用框架}

- 最好实现为一种消息传递接口：内核传入消息，线程取出并执行，通过 kevent 通知返回
- 需要经过深思熟虑的提案

### 内核虚拟机 {#内核虚拟机}

- 在内核中为各种目的运行操作码虚拟机？这能实现什么？

### 分配器元疯狂 {#分配器元疯狂}

- 现代通用分配器通常针对不同大小的分配使用 2–3 种或更多不同的分配策略。
- 现代通用分配器*非常努力*地为所有情况优化：大量分配/释放、大量分配/少量释放、短运行应用、长运行应用、内部与外部碎片等。
- 或许可以开发一个框架，根据程序的分配行为把简单的分配器匹配给程序；该框架使用多种简单分配器，整体表现优于现代复杂的通用分配器。
- 分析程序的内存分配与使用行为，以确定要使用的最优分配器类型。
- 短运行应用只是想要设置成本极低的东西，等等。
- 在后续执行时分派给最高效的分配器实现。
- 也许分配器可以导出其大小范围以及一组标志，说明它们适合什么；分析过程可以根据应用行为构建一组标志。
- 这可以按线程以无锁方式完成，并在 atexit() 时按权重合并。
- 这项工作的范围可能适合作为一篇学位论文。
- 这样的框架可能不会取代基本系统分配器，但如果足够轻量，可能可以增强（和/或并入）它。
- 对于明确已知在某种配置下运行更好的应用，可以预置标志，pkgsrc 可以让这些应用链接到最佳的替代元分配器。

### 可选加入的用户态线程调度器 {#可选加入的用户态线程调度器}

- 该主题已有大量研究，其他操作系统也有实现。
- 参考：[1](https://leaf.dragonflybsd.org/mailarchive/kernel/2007-03/msg00038.html)

### 让 XIO 的使用普及 {#让-xio-的使用普及}

- XIO 可以广泛地应用于 I/O 栈
- 确定 XIO 的最佳用例，并创建要针对的路径列表。
- 逐一处理已识别的内核路径，把现有的 I/O 机制转换为 XIO。
- 参考：[1](http://www.shiningsilence.com/dbsdlog/2004/03/30/331.html#more-331)

### 评估/改进上下文切换性能 {#评估-改进上下文切换性能}

- 上下文切换发生时，虚拟标记的 L1 缓存与非标记的 TLB 都必须刷新。
- 这些缓存的刷新有多昂贵？要考虑重新加载缓存花费了多少周期。
- 小地址空间（Small-Address Spaces）[1](http://www.l4ka.org/publications/2002/smallspaces.pdf) 可以通过使用分段来复用虚拟地址空间，从而克服这种上下文切换成本。
