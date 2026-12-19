+++
title = "选择 FreeBSD 而非 GNU/Linux 的技术性原因"
template = "page.html"
weight = 32
date = 2026-12-18T03:36:43Z
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/technical-reasons-to-choose-freebsd-over-gnu.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/technical-reasons-to-choose-freebsd-over-gnu"
edit_path = "2023-nian-9-yue-yi-qian/technical-reasons-to-choose-freebsd-over-gnu.md"
updated = "2026-12-18T03:36:43Z"
prev = { title = "为什么你应该将所有东西从 Linux 迁移到 BSD", path = "@/articles/2023-nian-9-yue-yi-qian/why-you-should-migrate-everything-from-linux-to-bsd.md" }
next = { title = "GPL 之殇", path = "@/articles/2023-nian-9-yue-yi-qian/the-problems-with-the-gpl.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "选择 FreeBSD 而非 GNU/Linux 的技术性原因\n选择 FreeBSD 而非 GNU/Linux 的技术性原因 { 选择 freebsd 而非 gnu linux 的技术性原因} 原文： 最后更新日期：2023 10 27 我的主工作站和所有服务器都以 FreeBSD 为日常系统。我从大约 1999 年起使用 FreeBSD，因为我觉得它是个了不起的操作系统。本文讨论选择 FreeBSD 而非 GNU/Linux 发行版的若干技术原因。 完整的操作系统 { 完整的操作系统} 在 FreeBSD 上，你立刻就会注意到自己面对的是“完整的操作系统”：所有组件都以统一的方式开发。这意味着，如果某个组件的改动会影响整个系统，开发者就能在动手前更容易地通盘考虑，同时规划并开发受影响的组件。BSD 内核、init 系统、用户空间工具、Ports 和包管理器，全都由项目成员开发，集成在同一个系统里。举例来说，FreeBSD 上的 top 命令（参见 “ZFS ARC Stats” 部分）就集成了 ZFS ARC（自适应替换缓存）的信息。 内核和基本系统与第三方应用完全分离。基本系统配置放在 ，第三方配置则全放在 。凡是能配置、能调优的内容，man 手册里都有说明。 从 工具（被 init 调用来控制自动启动过程的命令脚本），到各种命令脚本、sysctl 内核管理工具，再到各种系统配置，所有东西都组织得很好，也有完善的文档。 FreeBSD 是完\n选择 FreeBSD 而非 GNU/Linux 的技术性原因 {#选择-freebsd-而非-gnu-linux-的技术性原因}\n完整的操作系统 {#完整的操作系统}\n文档 {#文档}\n安全 {#安全}\n安装时的安全选项 {#安装时的安全选项}\nsysctl -d security.bsd\n漏洞统计 {#漏洞统计}\n稳定性 {#稳定性}\nPorts 集合 {#ports-集合}\n滚动发布的第三方软件包 {#滚动发布的第三方软件包}\nPoudriere {#poudriere}\nZFS {#zfs}\n启动环境 {#启动环境}\nBSD init {#bsd-init}\nservice sshd enable\nservice sshd start\nservice sshd onestart\nJail {#jail}\nBastille {#bastille}\nCapsicum {#capsicum}\nDTrace {#dtrace}\nbhyve {#bhyve}\n防火墙 {#防火墙}\n调优 {#调优}\nGEOM {#geom}\nLinux 二进制兼容层 {#linux-二进制兼容层}\n安全事件审计 {#安全事件审计}\n结语 {#结语}\n推荐阅读 {#推荐阅读}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 选择 FreeBSD 而非 GNU/Linux 的技术性原因 {#选择-freebsd-而非-gnu-linux-的技术性原因}

- 原文：<https://unixsheikh.com/articles/technical-reasons-to-choose-freebsd-over-linux.html>
- 最后更新日期：2023-10-27

>我的主工作站和所有服务器都以 FreeBSD 为日常系统。我从大约 1999 年起使用 FreeBSD，因为我觉得它是个了不起的操作系统。本文讨论选择 FreeBSD 而非 GNU/Linux 发行版的若干技术原因。

## 完整的操作系统 {#完整的操作系统}

在 FreeBSD 上，你立刻就会注意到自己面对的是“完整的操作系统”：所有组件都以统一的方式开发。这意味着，如果某个组件的改动会影响整个系统，开发者就能在动手前更容易地通盘考虑，同时规划并开发受影响的组件。BSD 内核、init 系统、用户空间工具、Ports 和包管理器，全都由项目成员开发，集成在同一个系统里。举例来说，FreeBSD 上的 [top](https://www.freebsd.org/cgi/man.cgi?query=top) 命令（参见 “ZFS ARC Stats” 部分）就集成了 ZFS [ARC](https://en.wikipedia.org/wiki/Adaptive_replacement_cache)（自适应替换缓存）的信息。

内核和基本系统与第三方应用完全分离。基本系统配置放在 `/etc`，第三方配置则全放在 `/usr/local/etc`。凡是能配置、能调优的内容，man 手册里都有说明。

从 `rc` 工具（被 [init](https://www.freebsd.org/cgi/man.cgi?query=init) 调用来控制自动启动过程的命令脚本），到各种[命令脚本](https://www.freebsd.org/cgi/man.cgi?query=rc)、[sysctl](https://www.freebsd.org/cgi/man.cgi?query=sysctl) 内核管理工具，再到各种[系统配置](https://www.freebsd.org/cgi/man.cgi?query=rc.conf)，所有东西都组织得很好，也有完善的文档。

FreeBSD 是完整的操作系统，不像 Linux 发行版那样是“拼凑”起来的，所以一切都经过深思熟虑，背后是多年的经验。发生变化时，也是为了整个社区变得更好，并且吸收了真实使用场景和行业中大量问题的反馈。

相比之下，我最喜欢的 Linux 发行版之一 Debian GNU/Linux 做事有自己的一套 [Debian 方式](https://wiki.debian.org/DontBreakDebian)，这是发行版特有的。Debian 方式体现为一套特定的配置管理工具和补丁，让第三方软件符合 Debian 的设置方式。这在一定程度上统一了 Debian 里的做法，可惜也破坏了上游配置，处理起来可能非常麻烦。某样东西出了问题，或者上游文档与 Debian 上的实际设置对不上时，就格外麻烦。另一个问题是，一些第三方软件，甚至 Debian 的核心组件（如 systemd），无法被改造成“Debian 方式”。结果就是系统里有些部分按“Debian 方式”运行，有些部分则不是。Debian GNU/Linux 已经整合了 systemd，但默认网络部分仍是 Debian 特有的。有时你得禁用并删除 Debian 特有的配置，systemd 的功能才能正常工作。这一切都源于一个由许多不同项目、互不匹配的组件拼凑起来的系统。

另一方面，另一个我喜欢的 Linux 发行版 Arch Linux 希望第三方软件保持上游原样，除非绝对必要，否则不做修改。这很好，因为上游文档与软件保持一致。这虽然有助于整体系统管理，但事实仍然不变：Linux 内核、用户空间工具以及其他所有组件，都是由不同实体开发的。完全不同的项目之间若起冲突，例如 Linux 内核与 systemd 开发者之间的冲突，就可能让操作系统无法正常运行。FreeBSD 不会出现这种问题，因为它是完整的操作系统。

我从来不喜欢的 Ubuntu Linux 发行版则更糟。它基于“Debian unstable”，沿用了大量 Debian 工具和配置，同时又有“Ubuntu 方式”，对 Debian 的东西做了改动。在这之上还加了一层 GUI，也就是号称改进用户体验的工具层，有时会让 Ubuntu 以莫名其妙的方式崩溃。

## 文档 {#文档}

有人不把文档算作选用某项技术的技术理由，但文档本就是它所介绍的技术的一部分。糟糕的文档、过时的文档和缺失的文档，都应算作 Bug。

FreeBSD 的文档随系统一同分发，因此不必去网上搜索。基本系统的 man 手册质量极高，专为 FreeBSD 编写，你需要的大部分信息都能在系统中直接找到。

FreeBSD 还有 [FreeBSD 手册](https://docs.freebsd.org/en/books/handbook/)，从安装到日常使用，各个方面都有覆盖。安装时也可以把手册一并装到本地。手册偶尔会有过时的章节，因为这本书是许多人持续工作的成果，但总体而言，它定期更新，写得也很好。

## 安全 {#安全}

通常被攻破的并不是操作系统本身，而是运行在操作系统上的程序。在某些情况下，被攻破的程序还能与操作系统交互，进而危及操作系统。保障操作系统安全，就是要尽量确保计算机资源只由获授权的人用于获授权的用途。

FreeBSD 的默认配置偏重性能，不像 OpenBSD 那样默认就安全；不过 FreeBSD 提供了许多工具和选项，帮你保护系统免受攻击者侵害。

在本文中无法列出 FreeBSD 的全部安全选项和功能，因为 FreeBSD 的安全问题足以写满一本书。如果你想更深入地了解 FreeBSD 提供的部分安全功能，我强烈推荐 Michael W. Lucas 所著的《Absolute FreeBSD》。

不过，我可以提及几项关键内容。

### 安装时的安全选项 {#安装时的安全选项}

在安装 FreeBSD 时，安装程序提供了一组可启用或禁用的选项：

- 隐藏其他用户 ID（UID）的进程
- 隐藏其他组 ID（GID）的进程
- 隐藏 jail 内的进程
- 隐藏消息缓冲区
- 禁用进程调试
- 随机化进程 ID
- 禁用 syslogd 网络功能
- 禁用 Sendmail
- 安全控制台
- 不可执行的栈和栈保护

FreeBSD 其他大部分内核级安全设置都在 `security.bsd` 这棵 sysctl 树里，每隔几个月还会新增一些。你可以运行命令 `sysctl -d security.bsd`，显示当前 FreeBSD 安装中可用的选项。

```sh,label=sh
# sysctl -d security.bsd
security.bsd: BSD security policy
security.bsd.stack_guard_page: Specifies the number of guard pages for a stack that grows
security.bsd.unprivileged_get_quota: Unprivileged processes may retrieve quotas for other uids and gids
security.bsd.hardlink_check_gid: Unprivileged processes cannot create hard links to files owned by other groups
security.bsd.hardlink_check_uid: Unprivileged processes cannot create hard links to files owned by other users
security.bsd.unprivileged_idprio: Allow non-root users to set an idle priority
security.bsd.unprivileged_proc_debug: Unprivileged processes may use process debugging facilities
security.bsd.conservative_signals: Unprivileged processes prevented from sending certain signals to processes whose credentials have changed
security.bsd.see_jail_proc: Unprivileged processes may see subjects/objects with different jail ids
security.bsd.see_other_gids: Unprivileged processes may see subjects/objects with different real gid
security.bsd.see_other_uids: Unprivileged processes may see subjects/objects with different real uid
security.bsd.unprivileged_read_msgbuf: Unprivileged processes may read the kernel message buffer
security.bsd.unprivileged_mlock: Allow non-root users to call mlock(2)
security.bsd.suser_enabled: processes with uid 0 have privilege
security.bsd.map_at_zero: Permit processes to map an object at virtual address 0.
```

### 漏洞统计 {#漏洞统计}

下面是 FreeBSD 与 Linux 的漏洞统计。FreeBSD 的安全问题通常较少，这不一定意味着 FreeBSD 比 Linux 更安全（尽管我确实认为它更安全），也可能是因为关注 Linux 的人多得多。不过，大多数 Linux 发行版的攻击面都比 FreeBSD 大得多。

```
+---------+---------+-------+
| 年份    | FreeBSD | Linux |
+---------|---------|-------|
| 1999    | 18      | 19    |
| 2000    | 27      | 5     |
| 2001    | 36      | 22    |
| 2002    | 31      | 15    |
| 2003    | 14      | 19    |
| 2004    | 15      | 51    |
| 2005    | 17      | 133   |
| 2006    | 27      | 90    |
| 2007    | 9       | 62    |
| 2008    | 15      | 71    |
| 2009    | 11      | 102   |
| 2010    | 8       | 123   |
| 2011    | 10      | 83    |
| 2012    | 10      | 115   |
| 2013    | 13      | 189   |
| 2014    | 18      | 130   |
| 2015    | 6       | 86    |
| 2016    | 6       | 217   |
| 2017    | 23      | 454   |
| 2018    | 29      | 177   |
| 2019    | 18      | 170   |
| 2020    | 31      | 126   |
| 2021    | 25      | 158   |
| 2022    | 1       | 73    |
|---------|---------|-------|
| 总计    | 430     | 2780  |
+---------+---------+-------+
```

有关具体漏洞的详细信息，可以访问 CVE Details 网站查看 [FreeBSD](https://www.cvedetails.com/vendor/6/Freebsd.html) 和 [Linux](https://www.cvedetails.com/product/47/Linux-Linux-Kernel.html?vendor_id=33) 的数据。

### 稳定性 {#稳定性}

FreeBSD 的工程与版本管理实践非常出色。FreeBSD 从创意产生到公开发布经历多个步骤：

1. 当有人提出新想法并进行开发时，首先会经过同行技术审查。
2. 然后进入“current”分支做集成测试；视复杂度和潜在影响，进入“stable”分支的迁移窗口会相应调整。
3. 接着进入“stable”分支，供更广泛的用户群测试。Beta 测试通常就在这个阶段进行，社区参与也更广泛。
4. 最后进入“release candidate”（RC）测试，通常经过三轮，之后才成为正式的“release”版本。

会发布软件补丁以修复漏洞和缺陷。

这意味着，只要你看懂了发布说明和升级说明，就可以相当确信系统会继续正常工作。

正因如此，FreeBSD 通常是非常可靠、稳健的操作系统。

## Ports 集合 {#ports-集合}

[FreeBSD Ports 集合](https://www.freebsd.org/cgi/man.cgi?query=ports) 是一项了不起的工程成就。NetBSD 的 [pkgsrc（包源码）](https://en.wikipedia.org/wiki/Pkgsrc) 和 OpenBSD 的 [Ports 集合](https://en.wikipedia.org/wiki/Ports_collection#OpenBSD_ports) 都起源于 FreeBSD 的 Ports 系统。

FreeBSD 也提供二进制包（就像 Debian Linux、Arch Linux 一样），由 [pkg](https://www.freebsd.org/cgi/man.cgi?query=pkg) 包管理器处理；但它还能从源码编译软件，让用户在编译时按需配置。Arch Linux 的 [Build System](https://wiki.archlinux.org/title/Arch_Build_System) 其实在很大程度上受 FreeBSD Ports 系统启发。不过，在 FreeBSD Ports 系统中，你可以在 `make` 时选择最相关的编译选项；而在 Arch Linux 上，通常得手动编辑和修改包维护者提供的 [PKGBUILD](https://wiki.archlinux.org/title/PKGBUILD) 脚本（基本上，默认设置就是你该接受的）。

FreeBSD Ports 集合用 [Makefiles](https://en.wikipedia.org/wiki/Makefile)，通过 `make` 命令自动完成软件的编译、安装和卸载。一个 port 由若干文件组成，这些文件包含自动下载、解压、打补丁、配置、编译和安装应用所需的全部信息；在目标应用的 ports 目录中执行 `make install` 或 `make install clean` 之类的命令后，几乎无需用户干预。如果该 port 依赖其他应用或库，这些依赖会在安装前自动装好。

大多数 port 都配有默认选项，一般认为适合大多数用户。不过，Ports 系统的一大优势是：你可以在安装前通过 `make config` 更改这些配置选项。该命令会弹出一个文本界面，让用户勾选想要的选项。

截至本文发布时，Ports 集合中可用的 port 已超过 30,000 个。

## 滚动发布的第三方软件包 {#滚动发布的第三方软件包}

关于第三方软件包，你可以从两个分支中选择：一个叫“quarterly”，另一个叫“latest”。

Quarterly 是 Ports 分支的名称：每个季度初（1 月、4 月、7 月和 10 月），从版本控制系统的 HEAD 分支切出这些分支。它也是由这些分支生成的二进制包集的名称。

Quarterly 分支让用户安装和升级 port 与软件包时更可预测、更稳定。这主要是靠只允许上游的非功能性更新实现的。Quarterly 分支以接收安全修复为目标，但也可能包含版本更新，或者回移的提交、错误修复以及 Ports 兼容性或框架更改——这取决于上游怎么做。

如果你选择“latest”分支，FreeBSD 在第三方软件包方面就成了滚动发布（rolling release），类似 Arch Linux，能拿到最前沿的软件。

## Poudriere {#poudriere}

Poudriere 是一个用于创建和测试 FreeBSD 软件包的工具。它利用 [FreeBSD jail](https://en.wikipedia.org/wiki/FreeBSD_jail) 系统搭建隔离的编译环境。这些 jail 可用于为任何版本的 FreeBSD 构建二进制包。包构建完成后，其布局与官方镜像完全一致。这些包可供 FreeBSD 的 `pkg` 二进制包管理工具使用。

借助 Poudriere，你可以轻松搭建自己的二进制包仓库，里面的包完全按你的规格和需求构建。

Poudriere 可以批量构建整个 ports 树、特定的子集，或者单个 port 及其依赖。它会自动构建包、生成构建日志、提供签名的 `pkg` 仓库，还能在向 FreeBSD Bug 跟踪系统提交补丁之前测试 port 构建，也可以用不同选项测试不同的构建组合。Poudriere 在干净的 jail 环境中构建，能用上 `zfs` 的特定功能。这意味着不污染宿主环境、不残留文件、不会误删东西，也不会改动现有配置文件。

Poudriere 的设置和使用都很简单，因为它没有依赖，而且能在任何受支持的 FreeBSD 版本上运行。

## ZFS {#zfs}

与 Linux 不同，[ZFS](https://github.com/openzfs/zfs) 文件系统在 FreeBSD 上是一等公民。这不仅意味着可以把根文件系统装在 ZFS 上，而且安装程序开箱即支持，还意味着许多基本系统工具都与 ZFS 紧密集成，并在构建时启用了支持。在 FreeBSD 上运行 ZFS 与在 Linux 上运行 ZFS 大不相同。在 FreeBSD 上，你有更多工具，可以专门排查 ZFS 性能问题或其他相关问题。

ZFS 的一些重要特性包括：

- 为长期数据存储而设计，存储规模可无限扩展，保证零数据丢失，且高度可配置。
- 对所有数据和元数据进行分层校验，确保整个存储系统在使用时可以被验证，确认数据正确存储，或在数据损坏时进行修复。校验和存储在块的父块中，而非存储在块本身中。这与许多文件系统形成对比，后者的校验和（如果存在）与数据存储在一起，如果数据丢失或损坏，校验和也可能丢失或不正确。
- 可以存储用户指定数量的数据或元数据副本，也可以只对选定的数据类型这样做，以提高重要文件和结构在数据损坏后的恢复能力。
- 在某些情况下，如果出现错误或不一致，可自动回滚文件系统和数据的最近更改。
- 检测到数据不一致或写入失败时，凡是能够重建的数据错误，都会自动（通常静默地）自我修复。数据可以通过以下方式重建：每个块的父块中存储的错误检测与纠正校验和；磁盘上的数据多副本（包括校验和）；记录在 SLOG（ZIL）上的写入意图，针对断电后本应发生却未发生的写入；RAID/RAIDZ 磁盘和卷的奇偶校验数据；镜像磁盘和卷的数据副本。
- 原生支持标准 RAID 级别以及 ZFS 特有的 RAID 布局（RAIDZ）。为提高效率，RAIDZ 级别只在必要的磁盘上条带化数据（许多 RAID 系统会不加区分地在所有设备上条带化），校验和还能把不一致或损坏数据的重建范围限制在有缺陷的块上。
- 原生支持分层存储和缓存设备，这通常是卷管理器的任务。由于 ZFS 也理解文件系统，它能利用文件相关的信息来优化分层存储管理，而单独的卷管理器做不到。
- 原生支持快照和备份/复制，通过整合卷和文件处理实现高效操作。相关工具在底层提供，使用时需外部脚本和软件。
- 原生支持数据压缩和去重，尽管去重主要在内存中进行且占用内存较多。
- 高效重建 RAID 阵列——RAID 控制器通常需要重建整个磁盘，但 ZFS 可结合磁盘和文件知识，仅重建实际丢失或损坏的数据，大大加快重建速度。
- 不受 RAID 硬件更换的影响，而许多其他系统会受影响。在许多系统上，如果独立 RAID 硬件（比如 RAID 卡）坏了，或者数据被搬到另一个 RAID 系统，文件系统就会缺少原先 RAID 硬件上的信息，而这些信息对管理 RAID 阵列至关重要。除非能找到几乎相同的硬件作为“垫脚石”，否则这可能导致数据彻底丢失。ZFS 自己管理 RAID，因此 ZFS 池可以迁移到其他硬件，也可以重装操作系统，RAIDZ 结构和数据仍会被 ZFS 识别，马上就能用。
- 能识别出那些本该在缓存里、最近却被丢弃的数据，从而让 ZFS 根据后续使用重新评估缓存策略，实现非常高的缓存命中率（ZFS 缓存命中率通常大于 80%）。
- 对可能拖慢数据处理的数据，可以采用替代的缓存策略。例如，把可能拖慢存储系统的同步写入转成异步写入，方法是写到一块快速的独立缓存设备上（称为 SLOG，有时也叫 ZIL，即 ZFS Intent Log）。
- 高度可调：许多内部参数都能配置，以达到最佳效果。
- 可用于高可用性集群和计算，尽管并非专门为此设计。

当然，在 Linux 上运行 ZFS 也能获得这些功能。然而，有一个很大的区别：没有任何一个 Linux 发行版能接近 FreeBSD 对 ZFS 的集成水平。

## 启动环境 {#启动环境}

由于与 ZFS 紧密集成，FreeBSD 还支持启动环境（Boot Environments）。借助启动环境，你可以安装多个核心操作系统版本，并选择启动哪一个。启动环境就是工作系统的可启动克隆或快照。有了它，你可以进行“无忧升级”或改动系统，不用担心弄坏系统，因为随时可以回滚、丢弃改动。

这也意味着你可以在新的 ZFS 启动环境中更新 FreeBSD 系统，而不必碰正在运行的系统。你还可以在 FreeBSD Jail 里升级并测试结果，甚至能把 ZFS 启动环境复制或迁移到另一台机器。

FreeBSD 提供 [bectl](https://www.freebsd.org/cgi/man.cgi?query=bectl) 工具，管理启动环境很方便。

## BSD init {#bsd-init}

FreeBSD 使用传统的 BSD 风格 [init](https://www.freebsd.org/cgi/man.cgi?query=init)。在 BSD 风格 init 中，没有运行级别（run-levels），`/etc/inittab` 文件也不存在。相反，启动由 [rc](https://www.freebsd.org/cgi/man.cgi?query=rc) 脚本控制。

`/etc/rc.d/` 中的脚本用于基本系统自带的应用程序，如 `cron`、`sshd`、`syslog` 等。`/usr/local/etc/rc.d/` 中的脚本用于用户安装的第三方应用程序，如 NGINX 或 Postfix。

如前所述，由于 FreeBSD 是作为完整操作系统开发的，用户安装的第三方应用程序不属于基本系统。第三方应用程序通过包或 ports 安装。为了与基本系统保持分离，用户安装的应用程序会安装在 `/usr/local/` 下。因此，用户安装的可执行文件位于 `/usr/local/bin/`，而配置文件位于 `/usr/local/etc/`。

在 BSD init 系统中，启用服务的方法是向 `/etc/rc.conf` 添加服务条目。默认设置位于 `/etc/defaults/rc.conf`，而 `/etc/rc.conf` 中的设置会覆盖默认值。

例如，以下条目在 `/etc/rc.conf` 中启用 `sshd`：

```sh,label=sh
sshd_enable="YES"
```

你可以手动添加该条目，也可以运行：


```sh,label=sh
# service sshd enable
```

这将自动编辑 `/etc/rc.conf` 并添加该条目。

你也可以手动启动服务：

```sh,label=sh
# service sshd start
```

如果某个服务尚未启用，但你还是想启动它，可以在命令行运行：

```sh,label=sh
# service sshd onestart
```

关于 init 系统的更多内容，可以参阅 [Wikipedia](https://en.wikipedia.org/wiki/Init)。

## Jail {#jail}

FreeBSD 的 [Jail](https://docs.freebsd.org/en/books/handbook/jails/) 系统是另一项了不起的工程成就。

Jail 机制于 2000 年 3 月 14 日随 FreeBSD 4.0 引入。

FreeBSD jail 是一种 [操作系统级虚拟化](https://en.wikipedia.org/wiki/OS-level_virtualization)，它能让你在多个独立的迷你系统（称为 jail）中安装基于 FreeBSD 的系统。运行在 jail 中的系统共享相同的内核和系统资源，因此开销非常小。

FreeBSD jail 源于一家小型共享环境托管商的需求：R&D Associates, Inc. 的所有者 Derrick T. Woolworth 希望把自家服务与客户服务清楚分开，主要出于安全和管理便利。[Poul-Henning Kamp](https://en.wikipedia.org/wiki/Poul-Henning_Kamp) 给出的方案没有新增一层细粒度的配置选项，而是把系统（包括文件和资源）划分成隔间，只有对的人才能访问对的隔间。

通过 FreeBSD jail，可以创建各种虚拟环境，每个都有自己的工具集和配置。这提供了一种安全的软件测试方式。例如，可以在不同的 jail 中运行不同版本或尝试不同配置的 Web 服务器软件包。由于 jail 范围有限，即使 jail 内的 root 配置出错或误操作，也不会危及系统其余部分的完整性。因为 jail 之外的内容并没有被修改，删掉 jail 里的目录树副本就能丢弃改动。

不过，FreeBSD jail 并不实现真正的虚拟化；它无法让 jail 中的系统运行与基本系统不同版本的内核。

FreeBSD jail 能有效提升服务器安全性，因为它把 jail 环境与系统其余部分（其他 jail 和基本系统）隔离开来。

### Bastille {#bastille}

[Bastille](https://bastillebsd.org/) 是一个开源系统，用于在 FreeBSD 上自动部署和管理容器化应用。

Bastille 以 FreeBSD jail 作为容器平台，并加上模板自动化，用来创建类似 Docker 的容器化软件集合。

模板负责安装、配置、启用和启动软件，提供了一种自动化构建容器化堆栈的方法。

## Capsicum {#capsicum}

Capsicum 是由 [剑桥大学计算机实验室](https://www.cl.cam.ac.uk/) 开发的沙箱框架，由谷歌、FreeBSD 基金会和美国国防高级研究计划局资助。

Capsicum 扩展了 POSIX API，新增多个操作系统原语，在类 UNIX 系统上支持对象能力安全：

- Capabilities（能力）—— 经过细化的文件描述符，权限粒度很细
- Capability mode —— 进程沙箱，拒绝访问全局命名空间
- Process descriptors —— 以能力为中心的进程 ID 替代方案
- Anonymous shared memory objects —— 对 POSIX 共享内存 API 的扩展，支持与文件描述符（能力）关联的匿名交换对象
- `rtld-elf-cap` —— 修改过的 ELF 运行时链接器，用于构建沙箱化应用
- `libcapsicum` —— 创建和使用能力及沙箱化组件的库
- `libuserangel` —— 沙箱化应用或组件与用户天使（如 Power Boxes）交互的库
- `chromium-capsicum` —— Google Chromium 浏览器的一个版本，使用能力模式和能力机制，为高风险网页渲染提供有效沙箱保护

FreeBSD 上的 Capsicum 由 Robert Watson 和 Jonathan Anderson 开发，自 FreeBSD 10.0 起开箱即用。FreeBSD 的实现是参考实现，不仅为 Capsicum API 和语义提供参考，还为移植到其他平台（例如 Linux 版 Capsicum 和 DragonFlyBSD 版 Capsicum）提供了起点源码。

更多关于 FreeBSD 上 Capsicum 的信息，请参见：

- [FreeBSD 上的 Capsicum](https://www.cl.cam.ac.uk/research/security/capsicum/freebsd.html)
- [Capsicum：UNIX 上的实用能力](https://papers.freebsd.org/2010/rwatson-capsicum.files/rwatson-capsicum-paper.pdf)（PDF）
- [Capsicum 与 Casper：解决安全问题的童话](https://www.youtube.com/watch?v=Kwce64dqY1w)（YouTube）
- [Capsicum 技术](https://wiki.freebsd.org/Capsicum)

## DTrace {#dtrace}

[DTrace](https://www.freebsd.org/cgi/man.cgi?query=dtrace) 是一个全面的动态追踪框架，移植自 Solaris。DTrace 提供强大的基础设施，让管理员、开发者和支持人员能简明地回答关于操作系统和用户程序行为的各种问题。

DTrace 可以提供运行系统的全局概览，例如活跃进程使用的内存、CPU 时间、文件系统和网络资源。DTrace 还可以提供细粒度信息，例如某个函数调用时的参数日志，或者访问特定文件的进程列表。

更多 DTrace 使用信息请参见 [DTrace 单行命令教程](https://wiki.freebsd.org/DTrace/Tutorial) 和 [DTrace 示例](https://wiki.freebsd.org/DTrace/Examples)。

## bhyve {#bhyve}

[bhyve](https://www.freebsd.org/cgi/man.cgi?query=bhyve) 是 FreeBSD 原生的虚拟机管理程序（hypervisor），用于在虚拟机中运行客户操作系统。可以通过命令行参数指定虚拟 CPU 数量、客户机内存大小和 I/O 连接等。

bhyve 支持多种客户操作系统的虚拟化，包括 FreeBSD 9 及以上版本、OpenBSD、NetBSD、Linux、illumos、DragonFly、Windows Vista 及更高版本，以及 Windows Server 2008 及更高版本。目前的开发工作旨在扩大对 x86-64 架构下其他操作系统的支持。

bhyve 自 FreeBSD 10.0-RELEASE 起成为基本系统的一部分。

bhyve 需要处理器支持英特尔扩展页表（EPT）、AMD 快速虚拟化索引（RVI）或嵌套页表（NPT）。运行 Linux 客户机或带多个 vCPU 的 FreeBSD 客户机，需要支持 VMX 无限制模式（UG）。较新的处理器，尤其是英特尔酷睿 i3/i5/i7 和英特尔至强 E3/E5/E7 系列，支持这些功能。UG 支持始于 Intel 的 Westmere 微架构。

## 防火墙 {#防火墙}

FreeBSD 强调自由选择，因此基本系统内置了三种不同的防火墙：PF、IPFW 和 IPFILTER（也称为 IPF）。

自 FreeBSD 5.3 起，移植版的 OpenBSD PF 防火墙就作为基本系统的集成部分发布。PF 是一款功能完整的防火墙，可选支持 ALTQ（Alternate Queuing），以提供服务质量（QoS）。PF 的过滤语法与 IPF 类似，但做了一些修改，使其更清晰。网络地址转换（NAT）和服务质量（QoS）已集成到 PF 中，其中 QoS 是通过导入 ALTQ 排队软件并与 PF 配置关联实现的。PF 还增加了 pfsync 和 CARP（用于故障切换和冗余）、authpf（会话认证）以及 ftp-proxy（简化复杂的 FTP 防火墙设置）等功能。此外，PF 支持对称多处理（SMP）和状态跟踪选项（STO）。

PF 的日志功能也是其创新特性之一。日志可以在 `pf.conf` 中按规则配置，由 PF 产生，再通过名为 `pflog` 的伪网络接口传送；要把数据从内核态交给用户态程序，这是唯一的途径。可以用 `tcpdump` 等标准工具监控日志。

IPFW 是为 FreeBSD 编写的状态防火墙，支持 IPv4 和 IPv6。它由多个组件构成：内核防火墙规则处理器及其集成的包计数功能、日志功能、NAT、[dummynet](https://www.freebsd.org/cgi/man.cgi?query=dummynet) 流量整形器、转发功能、桥接功能以及 ipstealth 功能。

FreeBSD 在 `/etc/rc.firewall` 中提供了示例规则集，为常见场景定义了几种防火墙类型，以帮助新手生成合适的规则集。IPFW 提供功能强大的语法，高级用户可以利用它构建满足特定环境安全需求的自定义规则集。

IPF 是一款跨平台开源防火墙，已移植到 FreeBSD、NetBSD、OpenBSD 和 Solaris 等多个操作系统。IPF 是内核侧的防火墙和 NAT 机制，可由用户空间程序控制和监控。防火墙规则可以用 `ipf` 设置或删除，NAT 规则可以用 `ipnat` 设置或删除，IPF 内核部分的运行时统计可以用 `ipfstat` 打印，`ipmon` 则能把 IPF 的操作记录到系统日志文件。

IPF 最初采用“最后匹配的规则生效”的处理逻辑，而且只使用无状态规则。此后，IPF 又加入了 quick 和 keep state 选项。

## 调优 {#调优}

FreeBSD 有五百多个系统变量，可通过 [sysctl](https://www.freebsd.org/cgi/man.cgi?query=sysctl) 工具读取和设置。这些变量可以用来修改正在运行的 FreeBSD 系统，涵盖 TCP/IP 协议栈和虚拟内存系统的许多高级选项；对经验丰富的系统管理员来说，它们能显著提升性能。

## GEOM {#geom}

FreeBSD 的 [GEOM](https://docs.freebsd.org/en/books/handbook/geom/) 是 FreeBSD 操作系统的主要存储框架，提供访问存储层的标准方式。GEOM 采用模块化设计，GEOM 模块可以接入框架。例如，`geom_mirror` 模块为系统提供 RAID1 或镜像功能。已有许多模块可用，FreeBSD 开发者还一直在积极开发新模块。

由于 GEOM 的模块化设计，模块可以堆叠，形成一条 GEOM 层链。例如，在 `geom_mirror` 模块之上可以再叠加 `geom_eli` 等加密模块，从而得到镜像且加密的卷。每个模块都有消费者和提供者。提供者是 GEOM 模块的数据来源，通常是物理硬盘，有时也可能是内存盘之类的虚拟磁盘。GEOM 模块本身提供一个输出设备，其他 GEOM 模块（称为消费者）可以使用这个提供者，组成相互连接的模块链。

## Linux 二进制兼容层 {#linux-二进制兼容层}

FreeBSD 提供对 Linux 的二进制兼容层。这能让用户在 FreeBSD 系统上安装并运行许多 Linux 二进制文件，无需先修改它们。在某些特定情况下，Linux 二进制文件在 FreeBSD 上甚至可能比在 Linux 上表现更好。

并非所有 Linux 特有的操作系统功能都在 FreeBSD 上受支持。例如，如果 Linux 二进制文件大量使用 i386 特定调用（如启用虚拟 8086 模式），就无法在 FreeBSD 上运行。

## 安全事件审计 {#安全事件审计}

FreeBSD 支持安全事件审计。事件审计能对各类安全相关的系统事件（包括登录、配置更改、文件和网络访问）进行可靠、细粒度且可配置的日志记录。这些日志对实时系统监控、入侵检测和事后分析都极有价值。FreeBSD 实现了 Sun 发布的基本安全模块（BSM）应用编程接口（API）和文件格式，并且能与 Solaris 和 Mac OS X 的审计实现互操作。

## 结语 {#结语}

本文并不是关于使用 FreeBSD 而非 GNU/Linux 的技术原因的详尽列表。还有许多其他原因我没有涉及。然而，这些是我认为最突出的几个特性。

我在第一台 PC 上用过 Microsoft [MS-DOS](https://en.wikipedia.org/wiki/MS-DOS)，后来又用了 Microsoft Windows 3.0。从那时起直到 Microsoft Windows XP，我在微软操作系统上做了很多 PC 和服务器相关的工作，但我很讨厌这件事。这非常耗时，因为微软的操作系统既不安全、不稳定，又相当糟糕。

大约在 1997 年，一位朋友建议我试试 Linux，我就照做了。我运行的第一个 Linux 发行版是 [Red Hat Linux](https://en.wikipedia.org/wiki/Red_Hat_Linux)。用那台旧调制解调器下载它花了一个多星期，期间电话线几乎整天都占着 :)

用了几年 Red Hat Linux，又试过其他 Linux 发行版之后，我最终选了 Debian，主要是因为当时它出色的包管理器 [apt-get](https://en.wikipedia.org/wiki/APT_%28software%29)，以及它的稳定性（稳定分支只接收安全和错误修复）。Debian 成了我最喜欢的 Linux 发行版，无论个人使用，还是在工作站和服务器上用于工作，我都用它。

1998 年，[我发现了 FreeBSD](https://unixdigest.com/articles/freebsd-is-an-amazing-operating-system.html)，并从 1999 年左右起在个人和工作环境中使用它，工作站和服务器都涵盖。此后我试过许多其他操作系统，如今也使用 [OpenBSD](https://www.openbsd.org/)、[Arch Linux](https://www.archlinux.org/)、[Artix Linux](https://artixlinux.org/)、[Void Linux](https://voidlinux.org/) 和 [Alpine Linux](https://www.alpinelinux.org/)。

我按不同任务使用不同操作系统，并且在特定场景下偏好某些系统。

目前，我在桌面工作站和多台服务器上都以 FreeBSD 为主力系统。除非你有非用 Linux 不可的特定需求，否则你会发现 FreeBSD 更接近真正的 UNIX。如果你需要 ZFS，那绝对该用 FreeBSD。

总之，下次想折腾操作系统时，不妨试试 [FreeBSD](https://www.freebsd.org/)。它还有很棒的社区，许多人都乐于助人、态度友好。

### 推荐阅读 {#推荐阅读}

Michael W. Lucas 写了一本关于 FreeBSD 的佳作，名为《Absolute FreeBSD》。如果你对 FreeBSD 感兴趣，我强烈推荐。
