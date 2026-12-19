+++
title = "OpenBSD 太棒了"
template = "page.html"
weight = 107
date = 2026-12-18T05:13:48+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/openbsd-is-fantastic.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/openbsd-is-fantastic"
edit_path = "2023-nian-9-yue-yi-qian/openbsd-is-fantastic.md"
updated = "2026-12-18T05:13:48+08:00"
prev = { title = "关于 BSD 与 Linux 的典型讨论", path = "@/articles/2023-nian-9-yue-yi-qian/the-typical-discussions-about-bsd-vs-linux.md" }
next = { title = "systemd 背后的真正动机", path = "@/articles/2023-nian-9-yue-yi-qian/the-real-motivation-behind-systemd.md" }
font_preload = [5, 6, 8, 9, 11, 13, 27, 28, 29, 30, 31, 257]
critical_text = "OpenBSD 太棒了\nOpenBSD 太棒了 { openbsd 太棒了} 原地址： 译者：ykla & ChatGPT 最后更新日期：2023 10 26 我从 2004 年左右开始使用 OpenBSD，工作和个人环境都用。它是一个免费、跨平台、基于 4.4BSD 的类 UNIX 操作系统。今天我想分享一些使用体会。 准备这篇文章时，我发现很难恰如其分地评价 OpenBSD 的开发者。原因在于 OpenBSD 非常独特，也确实相当了不起。它的精彩之处大多藏在设计细节和开发者特有的编码风格里，表面上并不显眼。得了解一些幕后的东西，才能真正欣赏 OpenBSD。 OpenBSD 安装起来又快又简单，你会惊讶于这个系统多么简洁、设计多么出色。项目从一开始就投入大量精力把每件事做对，一丝不苟地遵循 UNIX 哲学。 OpenBSD 的基本系统自带许多应用，装好就能用；不过默认只启用安全功能，别的都不开，需要的服务得自己启用。所有配置文件采用同一种语法风格，非常易读，因此很容易理解和配置。每个选项在手册页里都有详细说明，OpenBSD 项目把缺少文档视为“一个 Bug”。每个专业程序员都该学这一点。 缺少文档或文档有误，对运行中的系统来说和其他 Bug 一样危险。原因在于，安全问题有时就出在配置错误上。如果你不知道如何配置系统，又怎能确定它没有以某种让攻击者易于得手的方式运行？互联网上很多垃圾邮件，都来自被攻击\nOpenBSD 太棒了 {#openbsd-太棒了}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# OpenBSD 太棒了 {#openbsd-太棒了}

- 原地址：<https://unixsheikh.com/articles/openbsd-is-fantastic.html>
- 译者：ykla & ChatGPT
- 最后更新日期：2023-10-26

我从 2004 年左右开始使用 OpenBSD，工作和个人环境都用。它是一个免费、跨平台、基于 4.4BSD 的类 UNIX 操作系统。今天我想分享一些使用体会。

准备这篇文章时，我发现很难恰如其分地评价 OpenBSD 的开发者。原因在于 OpenBSD 非常独特，也确实相当了不起。它的精彩之处大多藏在设计细节和开发者特有的编码风格里，表面上并不显眼。得了解一些幕后的东西，才能真正欣赏 OpenBSD。

OpenBSD 安装起来又快又简单，你会惊讶于这个系统多么简洁、设计多么出色。项目从一开始就投入大量精力把每件事做对，一丝不苟地遵循 UNIX 哲学。

OpenBSD 的基本系统自带许多应用，装好就能用；不过默认只启用安全功能，别的都不开，需要的服务得自己启用。所有配置文件采用同一种语法风格，非常易读，因此很容易理解和配置。每个选项在手册页里都有详细说明，OpenBSD 项目把缺少文档视为“一个 Bug”。每个专业程序员都该学这一点。

缺少文档或文档有误，对运行中的系统来说和其他 Bug 一样危险。原因在于，安全问题有时就出在配置错误上。如果你不知道如何配置系统，又怎能确定它没有以某种让攻击者易于得手的方式运行？互联网上很多垃圾邮件，都来自被攻击者攻陷的配置不当的邮件服务器。

OpenBSD 内核和基本系统的每一行代码，都由程序员做安全审计和审查；所有代码都按一套严格的准则和原则编写，力求消除各种常见的编码错误，因为许多安全漏洞其实就是编码失误。

但这还不是全部。让 OpenBSD 如此出色的另一点，是开发中持续投入的安全缓解工作；OpenBSD 开发者在这个领域做了一些非常棒的前沿工程。

安全缓解措施是一类技术手段，用来防止攻击者在操作系统上运行恶意代码，或利用软件中的安全漏洞和弱点。

假设你在用某个软件，比如浏览器，而它有一个可被利用的安全漏洞，攻击者就有可能入侵你的计算机。攻击者能在你的机器上造成多大破坏，取决于操作系统的底层安全性。

OpenBSD 在内核和基本系统中内置了许多缓解技术，让攻击者非常头疼。这意味着，一开始就很难用常见的攻击手法取得对系统的未授权访问（这些手法在 Microsoft Windows、Linux、Mac OS 等许多其他操作系统上往往有效）。这也意味着，即便攻击者不顾这些缓解措施，仍然成功访问了系统，他们能造成的损害也有限。

下面列出 OpenBSD 内置并默认启用的一些安全创新：

- 在 i386/amd64/sparc64 架构中，内核强制执行 W^X。
- 自 6.0 版本起，用户空间强制执行 W^X。
- 默认启用针对 SROP（sigreturn(2) 导向编程）的缓解措施。
- 为可自重定位的静态二进制提供静态 PIE。
- 栈保护。
- 基本系统的大部分组件都按政策降权并隔离；不满足这一要求，新功能不会被启用。
- 只使用 bcrypt 密码散列，轮数根据系统性能自动选择。
- 默认在基本系统、软件包和 Ports 上启用 PIE。
- 启动时对 C 共享库重新排序，即重新链接 libc.so，让目标文件的顺序随机化。
- 对大部分用户空间实施系统级沙箱（pledge(2)），包括 X 服务器的特权部分和大多数面向网络的守护进程。
- arc4random(3) 为 rand(3)、random(3) 和 drand48(3) 提供底层支持，基本系统和 Ports 树都经过审计。软件必须主动选择，才会得到确定性的、有缺陷的 POSIX 行为。

这份清单还在 OpenBSD 的 [创新列表](https://www.openbsd.org/innovations.html) 上继续。得益于 OpenBSD 开发者的工作，其中许多创新已被其他操作系统采用并实现。

OpenBSD 是一个健壮可靠的操作系统，配置好之后几乎不用怎么打理。如果你在运行任何关键业务软件，它实际上是唯一能让你晚上睡得着觉的操作系统。

OpenBSD 维护了许多基本系统组件的可移植版本，包括：

- LibreSSL，SSL 和 TLS（传输层安全）协议的免费实现，从 OpenSSL 1.0.1g 分支分叉而来。
- OpenBGPD，一个免费的 Border Gateway Protocol 4（BGP-4）实现。
- OpenOSPFD，一个免费的 Open Shortest Path First（OSPF）路由协议实现。
- OpenNTPD，ntp.org 的网络时间协议（NTP）守护进程的简单替代品。
- OpenSMTPD，免费的 Simple Mail Transfer Protocol（SMTP）守护进程，支持 IPv4/IPv6、PAM、Maildir 和虚拟域。
- httpd，HTTP 服务器，5.6 版起首次包含。
- OpenSSH，一个免费的 Secure Shell（SSH）协议实现。
- OpenIKED，一个免费的 Internet Key Exchange（IKEv2）协议实现。
- Common Address Redundancy Protocol（CARP），Cisco 有专利的 HSRP/VRRP 服务器冗余协议的免费替代品。
- PF，支持 NAT、PAT、QoS 和流量规范化的 IPv4/IPv6 有状态防火墙。
- Unbound，一个 DNS 验证解析器。
- dhcpd，一个动态主机配置协议（DHCP）服务器。
- pfsync，用于 PF 防火墙的状态同步协议，借助 CARP 实现高可用性。
- spamd，带灰名单的垃圾邮件过滤器，设计上与 PF 防火墙互操作。
- sndio，小巧的音频和 MIDI 框架。
- Xenocara，一个定制的 X.Org 构建基础设施。
- cwm，一个堆叠式窗口管理器。
- tmux，一个虚拟控制台复用器。
- X.Org 服务器。
- Clang 编译器。
- GNU 编译器套件。
- Perl 编程语言。
- NSD DNS 服务器。
- Ncurses 终端处理库。
- GNU Binutils 工具集。
- GNU Debugger。
- Awk 文本处理工具。

这些都在操作系统的基本系统里，属于 OpenBSD 标准安装的一部分。基本系统的所有组件都带有 OpenBSD 专属的补丁、改动和改进，以提升安全性。

除了上述功能之外，截至撰写本文时，OpenBSD 还通过 OpenBSD [软件包管理器](https://www.openbsd.org/faq/faq15.html) 提供了超过 10,000 个可安装的第三方应用。

Ports 里的软件来自第三方，因此不会经历 OpenBSD 本身所受的那种安全审计。OpenBSD 项目也没有足够的资源，确保 Ports 达到与基本系统相同水平的健壮性和安全性。

OpenBSD 有三种[分支类型](https://www.openbsd.org/faq/faq5.html#Flavors)，我使用 [stable](https://www.openbsd.org/stable.html) 和 [current](https://www.openbsd.org/faq/current.html) 两个分支。路由器与防火墙用 stable 分支，桌面和服务器（主要用于 Web 开发）用 current 分支。尽管 current 分支是活跃开发所在之处，开发者仍非常谨慎，不会引入可能给系统带来问题的新功能。我用 current 分支已有多年，从未遇到任何问题。不过，正如网站上所说，有时会有激进的改动进入 current 分支，因而可能出现各种麻烦。current 分支大致相当于[滚动发布](https://en.wikipedia.org/wiki/Rolling_release)模式。

如果你想找一个既安全又好用的类 UNIX 操作系统，可以到 [OpenBSD 项目网站](https://www.openbsd.org/) 了解更多信息。
