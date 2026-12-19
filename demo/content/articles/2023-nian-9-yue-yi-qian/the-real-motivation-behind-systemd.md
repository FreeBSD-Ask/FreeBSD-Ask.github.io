+++
title = "systemd 背后的真正动机"
template = "page.html"
weight = 108
date = 2026-12-17T19:50:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/the-real-motivation-behind-systemd.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/the-real-motivation-behind-systemd"
edit_path = "2023-nian-9-yue-yi-qian/the-real-motivation-behind-systemd.md"
updated = "2026-12-17T19:50:55+08:00"
prev = { title = "OpenBSD 太棒了", path = "@/articles/2023-nian-9-yue-yi-qian/openbsd-is-fantastic.md" }
next = { title = "systemd 在任何地方都不安全", path = "@/articles/2023-nian-9-yue-yi-qian/systemd-isnt-safe-to-run-anywhere.md" }
font_preload = [5, 6, 8, 9, 11, 13, 14, 27, 28, 29, 30, 257]
critical_text = "systemd 背后的真正动机\nsystemd 背后的真正动机 { systemd 背后的真正动机} 原文： 最后发布日期：2023 10 28 在这篇文章中，我们将深入探讨 systemd 开发背后的真实动机，并展望 GNU/Linux 作为操作系统的一些未来前景。 2022 10 31 更新： 情况并未改善，这并不令人意外。微软如今在 systemd 开发中扮演主导角色，又推进其可信启动的美丽新世界，还掌控了大量开源基础设施。这一切正在慢慢演变成一场“暗中接管”Linux 世界的局面，而这是无人希望看到的。现在的确是回归社区驱动开发的时候了。 引言 { 引言} 起初，systemd 只是一款新的 init 系统，我个人并不觉得有问题。然而，如今的 systemd 在我看来已变成特洛伊木马一类的东西，这才是我对它不满的原因。这是红帽（IBM）的一次尝试：改变 Linux 世界，好让一切更好地服务于它的公司利益。 Linux 内核、GNU 工具以及各大独立的 Linux 发行版，最初都是社区驱动的项目；但如今 Linux 世界的大部分开发都由公司利益驱动，推动者是在英特尔、微软、红帽、谷歌、Facebook 等公司担任要职的开发者。 Linux 基金会 目前资助 Linus Torvalds，让他全职投入 Linux 内核开发。他依旧掌舵，但 Linux 基金会正慢慢变成“微软的影子”，就像开源倡议组织（OSI）\nsystemd 背后的真正动机 {#systemd-背后的真正动机}\n引言 {#引言}\n事实 1：systemd 来自红帽 {#事实-1-systemd-来自红帽}\n事实 2：开发 systemd 的主要原因是红帽在嵌入式设备上的商业利益 {#事实-2-开发-systemd-的主要原因是红帽在嵌入式设备上的商业利益}\n事实 3：不，这不是传说，systemd 确实是个庞大的单体 {#事实-3-不-这不是传说-systemd-确实是个庞大的单体}\n事实 4：隐私问题 {#事实-4-隐私问题}\n事实 5：红帽想成为下一个 Microsoft Windows {#事实-5-红帽想成为下一个-microsoft-windows}\n事实 6：红帽需要其他主要 Linux 发行版的配合 {#事实-6-红帽需要其他主要-linux-发行版的配合}\n后果 {#后果}\n最后评论 {#最后评论}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# systemd 背后的真正动机 {#systemd-背后的真正动机}

- 原文：<https://unixsheikh.com/articles/the-real-motivation-behind-systemd.html>
- 最后发布日期：2023-10-28

>在这篇文章中，我们将深入探讨 systemd 开发背后的真实动机，并展望 GNU/Linux 作为操作系统的一些未来前景。

**2022-10-31 更新：** 情况并未改善，这并不令人意外。微软如今在 systemd 开发中扮演主导角色，又推进其[可信启动的美丽新世界](https://0pointer.net/blog/brave-new-trusted-boot-world.html)，还掌控了大量开源基础设施。这一切正在慢慢演变成一场“暗中接管”Linux 世界的局面，而这是无人希望看到的。现在的确是回归[社区驱动开发](https://en.wikipedia.org/wiki/Community-driven_development)的时候了。

## 引言 {#引言}

起初，systemd 只是一款新的 init 系统，我个人并不觉得有问题。然而，如今的 systemd 在我看来已变成[特洛伊木马](https://en.wikipedia.org/wiki/Trojan_horse_%29computing%29)一类的东西，这才是我对它不满的原因。这是[红帽](https://en.wikipedia.org/wiki/Red_Hat)（IBM）的一次尝试：改变 Linux 世界，好让一切更好地服务于它的公司利益。

Linux 内核、GNU 工具以及各大独立的 Linux 发行版，最初都是社区驱动的项目；但如今 Linux 世界的大部分开发都由公司利益驱动，推动者是在英特尔、微软、红帽、谷歌、Facebook 等公司担任要职的开发者。

[Linux 基金会](https://www.linuxfoundation.org/) 目前资助 Linus Torvalds，让他全职投入 Linux 内核开发。他依旧掌舵，但 Linux 基金会正慢慢变成“微软的影子”，就像[开源倡议组织（OSI）](https://opensource.org/)一样，后者的资金也主要来自微软。

微软发起“we love Linux（我们爱 Linux）”活动后，一名微软董事获得了 Linux 基金会的一个董事席位。后来变成两名，现在是三名。这看起来是一场缓慢的暗中接管：基金会里已经没有一个真正的社区成员，几乎全是公司员工。此外，微软在“Linux 基金会技术顾问委员会”也有重大影响，其董事正试图把 Linux 托管到微软的 GitHub 上。

红帽最初发布 systemd，是把它当作一个替代 init 系统。随后它突然变成“**提供 Linux 操作系统基础构建模块的软件套件**”。红帽接着发起一场运动，影响其他所有主要 Linux 发行版，施压它们采用 systemd。

他们的做法是：systemd 开发者找上若干第三方项目，试图说服它们依赖 systemd。例如 Lennart Poettering 在 [GNOME 邮件列表](https://mail.gnome.org/archives/desktop-devel-list/2011-May/msg00427.html)的尝试，以及红帽开发者 "keszybz" 在 [tmux 项目](https://github.com/tmux/tmux/issues/428)的尝试。这些尝试大多以技术问题的形式提出，但 GNOME 邮件列表（及其他地方）的长篇邮件往来表明，事实并非如此。

这个讨论串的主题是 GNOME 是否应当[只做基于 Linux 的操作系统](https://mail.gnome.org/archives/desktop-devel-list/2011-May/msg00439.html)，随后有人提出了几条[重要的](http://mail.gnome.org/archives/desktop-devel-list/2011-May/msg00437.html)[反对意见](http://mail.gnome.org/archives/desktop-devel-list/2011-May/msg00432.html)。

红帽还采取了其他策略：从 GNOME 和 Debian 等其他 Linux 发行版挖来开发者，再让这些人去推广 systemd。

所有这些在开源 Linux 社区掀起轩然大波。Debian 开发者 Joey Hess、Debian 技术委员会成员 Russ Allbery 与 Ian Jackson，以及 systemd 软件包维护者 Tollef Fog Heen 纷纷辞职。四人都曾在 Debian 公共邮件列表和个人博客中说明理由：围绕 systemd 在 Debian 与开源社区中的整合，争论不断，他们承受了巨大的压力，日常维护几乎无法进行。

2014 年 12 月，一群自称“资深 Unix 管理员”的人宣布从 Debian 分支出 Devuan，打算提供一个不含 systemd 的 Debian 衍生系统。Devuan 1.0.0 于 2017 年 5 月 26 日发布。

> 我们认为，这一局面也是 GNOME 项目议程接管 Debian 的长期过程的结果。考虑到它如今传播之广，以及 Debian 作为通用操作系统和发行版基础系统的重要性，事关 GNU/Linux 的未来：所有基础发行版可能被完全同质化并锁定。

Lennart Poettering 的最新发明 [systemd-homed](https://systemd.io/HOME_DIRECTORY/)，被宣传为处理用户主目录的新方式，实际上只是向消除 `/etc` 更进一步，而这是红帽梦寐以求的事情。

观看 [FOSSDEM 2020 视频](https://www.youtube.com/watch?v=ZYOHvzv2T64)：Poettering 介绍 systemd-homed 时，站在 Linux 是多用户系统的立场批评全盘加密的处理方式。可同时，他又把 systemd-homed 面对的至少五种不同挑战斥为“无关紧要”，理由是笔记本电脑实际上只有一个人用。

事实上，即使在内核开发中，Linux 世界的主要开发也几乎完全被大公司把持。它已不再主要是社区驱动的开发。Linux 已成为许多公司眼中的大生意，它们确实想尽可能控制开发进程。

下面让我们看一些无可争议的事实。

## 事实 1：systemd 来自红帽 {#事实-1-systemd-来自红帽}

Lennart Poettering 和 Kay Sievers 在 2010 年启动 systemd 项目时，二人均为红帽员工。最初，systemd 只是作为新的 init 系统发布，但它逐渐演变成 Poettering 所描述的“**提供 Linux 操作系统基础构建模块的软件套件**”。这是设计使然，而非偶然。

官方给出的 systemd 开发理由是：

> 他们希望改进用来表达依赖关系的软件框架，让系统启动期间更多的处理工作能够并发或并行执行，并减少 shell 的计算开销。

## 事实 2：开发 systemd 的主要原因是红帽在嵌入式设备上的商业利益 {#事实-2-开发-systemd-的主要原因是红帽在嵌入式设备上的商业利益}

红帽的主要业务在嵌入式设备，而 systemd 在设计上所针对的主要需求正是嵌入式设备，例如推进移除 `/etc` 的工作。

在与红帽 CEO Jim Whitehurst 的[采访](https://linux.slashdot.org/story/17/10/30/0237219/interviews-red-hat-ceo-jim-whitehurst-answers-your-questions)中，他表示：

> 我们与全球最大的嵌入式供应商合作，尤其是电信和汽车行业，这些行业最看重的是稳定性和可靠性。他们很容易就适应了 systemd。

Mentor Automotive 发布了[2015 年活动的演示文稿](https://unixdigest.com/includes/files/agl-systemd-2015.pdf)，其中相当清楚地说明了 systemd 为嵌入式汽车市场带来的诸多好处。他们之所以能“轻松适应 systemd”，是因为 systemd 本就是为满足这些需求而设计的。

自 2002 年以来，美国军方一直是红帽[最大的客户](https://unixdigest.com/includes/files/Army-RedHat-Whitepaper-February-2014.pdf)，也是红帽许多决策背后的主要动力来源之一。

2012 年，Lennart Poettering 将 systemd 的许可证从 GPL 改为 LGPL，以更好地适应嵌入式市场，[具体提交记录](https://github.com/systemd/systemd/commit/5430f7f2bc7330f3088b894166bf3524a067e3d8)。

## 事实 3：不，这不是传说，systemd 确实是个庞大的单体 {#事实-3-不-这不是传说-systemd-确实是个庞大的单体}

2013 年 1 月，Lennart Poettering 在博客文章 [The Biggest Myths](https://0pointer.net/blog/projects/the-biggest-myths.html)（也可下载 [PDF](https://unixdigest.com/includes/files/the-biggest-myths.pdf)）中反对将 systemd 称为“单体”，而许多人正是这么看它的。Lennart 表示：

> 一个包含 69 个独立二进制文件的软件包，很难说是单体。然而，与以往方案不同的是，我们在单个 tar 包里发布了更多组件，并在上游用同一个仓库维护它们，采用统一的发布周期。

然而事实上，许多所谓“独立”的二进制程序，其功能离开其他 systemd 组件就根本无法工作。例如，systemd-networkd 的手册页明确指出：若把选项 `UseDNS` 设为 `true`，就会使用 DHCP 服务器下发的 DNS 服务器，并且优先于任何静态配置的服务器。这对应 `/etc/resolv.conf` 中的 `nameserver` 选项。但手册页没有提到的是，这个设置（以及其他多个设置）没有 systemd-resolved 就不起作用。其他 systemd 组件之间的集成甚至更紧密。

## 事实 4：隐私问题 {#事实-4-隐私问题}

systemd-resolved 把 Cloudflare、Quad9 和谷歌的 DNS 服务器硬编码为备用服务器。即使你把它们关掉，也可能因为 Bug 而照样被使用（确实发生过一次）。

## 事实 5：红帽想成为下一个 Microsoft Windows {#事实-5-红帽想成为下一个-microsoft-windows}

这是红帽的另一大动机，Lennart Poettering 在 [FUDCON + GNOME Asia Beijing 2014](https://unixdigest.com/includes/files/gnomeasia2014.pdf) 的演示文稿可以说明这一点。翻到第 15 页，再慢慢往后翻到第 19 页，最后你会看到项目目标：

- 把 Linux 从一堆零散部件变成有竞争力的通用操作系统。
- 构建互联网的下一代操作系统。
- 统一发行版之间无意义的差异。
- 把创新带回核心操作系统。

再看接下来几页幻灯片列出的红帽目标市场：

- 桌面
- 服务器
- 容器
- 嵌入式
- 移动
- 云
- 集群

不同 systemd 模块新增的功能，大多只是为了让 GNOME 这样的桌面系统用起来像 Microsoft Windows。

## 事实 6：红帽需要其他主要 Linux 发行版的配合 {#事实-6-红帽需要其他主要-linux-发行版的配合}

红帽清楚，如果他们的长期计划要成功开发出“互联网的下一代操作系统”，就必须设法影响其他主要 Linux 发行版。原因在于：如果 Debian、Ubuntu、Arch Linux 等主要发行版拒绝 systemd，红帽的计划就无法推进。太多第三方项目根本不会理会红帽希望事情怎么运作。

这一点非常重要，因为许多开源项目在开发时都会考虑 [POSIX](https://en.wikipedia.org/wiki/POSIX) 兼容性。它们尽量确保项目能在多个类 UNIX 系统上编译和运行。这不符合红帽的利益。只要你必须考虑 [Solaris](https://en.wikipedia.org/wiki/Oracle_Solaris)、[FreeBSD](https://www.freebsd.org/)、[OpenBSD](https://www.openbsd.org/)、[NetBSD](https://www.netbsd.org/) 等其他操作系统，Linux 的功能就会被“拖后腿”，没法和 Microsoft Windows 相比。比如自动挂载与卸载、简单的权限提升等功能。

对红帽来说还有另一个问题：如果其他主要 Linux 发行版拒绝 systemd，他们就很难把与 systemd 相关的改动和代码送进内核。但当其他主要发行版也采用 systemd 后，这就容易多了。

## 后果 {#后果}

从政治角度看，systemd 的主要问题之一，是它的持续开发由公司利益驱动，而不是自由开源 Linux 社区的利益。

从技术角度看，systemd 已经深深渗透到许多开源项目中，逐渐成了硬依赖（全然不顾其他开源操作系统的存在）。结果是，许多应用离开 systemd 就无法运行。这不仅让这类软件很难在 FreeBSD 等系统上运行，也严重影响了仍保留“init 自由”的 Linux 发行版。所谓“init 自由”，就是恢复对 PID1 的一种合理做法，尊重可移植性、多样性和自由选择。

因此，systemd 破坏了可移植性，无视向后兼容，还替换了现有服务。许多 Linux 发行版为了得到一个能用的操作系统，放弃了原先的 init 系统，改用 systemd。systemd 的代码超过 130 万行，可能因此带来大量安全问题或 Bug。相比之下，[sinit](https://core.suckless.org/sinit/) 的代码不到 200 行，只做一件事，而且做得很好。

另一个重大问题是前面提到的 systemd-resolved 的硬编码 DNS 服务器。

Lennart Poettering [解释](https://github.com/systemd/systemd/issues/494) 说，硬编码这些值是出于防备：万一配置文件灾难性损坏，或者网络上没有 DHCP（备用 DNS 可以改，但需要重新编译）。然而，这是“嵌入式开发者”的立场。如果应用里出现 Bug，导致你明明已禁用这些 DNS 服务器却仍在使用，或者出现 [竞争条件类 Bug](https://github.com/systemd/systemd/issues/4175)，你就可能面临严重的隐私问题。此外，把 Cloudflare、Quad9 和谷歌的 DNS 服务器硬编码进 systemd 代码，本身就非常有问题。这些公司不仅以侵犯用户隐私闻名，NSA 还曾渗透谷歌的数据中心（由 [斯诺登文件](https://www.washingtonpost.com/world/national-security/nsa-infiltrates-links-to-yahoo-google-data-centers-worldwide-snowden-documents-say/2013/10/30/e51d661e-4166-11e3-8b74-d89d714ca4dd_story.html)披露）。这类设置绝不该是“退出式”（opt-out，必须记得手动关掉），而应是“选择加入式”（opt-in），更绝不能作为默认选项。

这些问题通常的处理方式，加上 Lennart Poettering 极其傲慢的态度，表明他完全无视用户隐私，也无视开源 Linux 社区的利益。

## 最后评论 {#最后评论}

令我惊讶的是，Debian 邮件列表上的最初讨论居然只集中在 SysVinit、Upstart 和 systemd 上。没有人认真看过 [runit](http://smarden.org/runit/) 或 [s6](https://skarnet.org/software/s6/)。这些系统不仅更符合 Unix 哲学，而且更安全，也更容易理解。

Casper Ti. Vectors 在 Gentoo 论坛上的帖子 [s6/s6-rc vs systemd, or why you probably do not need systemd](https://forums.gentoo.org/viewtopic-t-1105854.html) 也表明，s6 是更好的方案，在很多方面优于 systemd。

许多人误以为 systemd 的每个组件都是独立的，但事实并非如此。看看代码和文档，就会发现这些所谓模块之间存在[紧密集成](https://systemd.io/PORTABILITY_AND_STABILITY/#general-portability-of-systemds-apis)。

企业政治、权术和操控手段不应在 Linux 世界有立足之地。公司可以使用开源代码、贡献代码，也可以用盈利为项目提供资金支持；但绝不应像如今的红帽等公司那样，在 Linux 世界掌握如此巨大的控制权。

幸好有真正独立的社区驱动项目，否则我们只能剩下 Microsoft Windows 这样的垃圾系统。顺带一提，可以看看以下内容：

- [致 Linux 世界的公开信](https://lkml.org/lkml/2014/8/12/459)（Christopher Barry）。也可见 [这里](https://unixdigest.com/includes/files/open-letter-to-the-linux-world-christopher-barry.txt)（TXT）。
- [OpenBSD 非常棒](https://unixdigest.com/articles/openbsd-is-fantastic.html)
- [FreeBSD 是一个出色的操作系统](https://unixdigest.com/articles/freebsd-is-an-amazing-operating-system.html)
- [选择 FreeBSD 而非 GNU/Linux 的技术理由](https://unixdigest.com/articles/technical-reasons-to-choose-freebsd-over-linux.html)
- [一些优秀的 GNU/Linux 发行版](https://unixdigest.com/articles/some-of-the-great-gnu-linux-distributions.html)
- [Lennart Poettering：BSD 已不再重要](https://linuxfr.org/nodes/86687/comments/1249943)。也可见 [这里](https://unixdigest.com/includes/files/bsd-is-not-relevant-any-more.pdf)（PDF）。
