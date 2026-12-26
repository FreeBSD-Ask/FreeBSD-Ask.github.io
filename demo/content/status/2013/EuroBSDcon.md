+++
title = "2013 EuroBSDcon 开发者峰会特别篇"
template = "page.html"
weight = 54
date = 2026-12-24T10:58:57+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Status-Report-CN/edit/main/2013/EuroBSDcon.md"
nav_key = "status/2013/EuroBSDcon.md"
edit_path = "2013/EuroBSDcon.md"
updated = "2026-12-24T10:58:57+08:00"
prev = { title = "FreeBSD 2013 年 10-12 月状态报告", path = "@/status/2013/Q4.md" }
next = { title = "FreeBSD 2013 年 7-9 月状态报告", path = "@/status/2013/Q3.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "2013 EuroBSDcon 开发者峰会特别篇\n2013 EuroBSDcon 开发者峰会特别篇 原文：2013 EuroBSDcon Developer Summit 最后作者：FreeBSD 项目 引言 这份特别的状态报告总结了 2013 年 EuroBSDcon 开发者峰会各工作组的讨论内容。FreeBSD 项目在各种活动中组织开发者峰会，通常在主要的 BSD 会议上，以便开发者们能够面对面地讨论问题。 桌面 链接 ：总结 联系方式 ：Kris Moore 在桌面工作组中，Kris Moore 总结了过去几个月 PC BSD 领域的变化。基于新发布的 的构建仍在进行，基于 的未来构建也将很快推出。计划是跟踪 分支，直到其变成 。Kris 还描述了他们已切换到的滚动发布模型。该方法利用 freebsd update(8) 为基本系统（即内核和用户空间工具）提供滚动更新，与此同时， pkg(8) 用于软件包管理，尤其是桌面应用程序的软件包。还报告称，PC BSD 团队改善了他们工具的 ZFS 集成，包括安装程序。PC BSD 即将发布的版本还有另一大亮点：将加入 Gleb Kurtsou 的 PEFS，通过基于 PAM 的认证对用户主目录进行加密。 接下来，报告并讨论了当前推进中的项目。最近， 和 添加到 Ports 树中，其中包含所有 PC BSD 开发的工具和实用程序，前者是命令行版本，后者是具有 GUI 支持的版本。PC\n2013 EuroBSDcon 开发者峰会特别篇\n引言\n桌面\n开发者峰会专题\nDNS\n文档\n嵌入式平台\n网络\nPort 与软件包\n安全\n工具链和构建系统\nUSB\n厂商讨论\n虚拟化\nZFS\nFreeBSD 状态报告\n编辑日志\n目录\nFreeBSD 2026 年第三季度状态报告\nFreeBSD 2026 年第二季度状态报告\nFreeBSD 2026 年第一季度状态报告\nFreeBSD 2025 年第四季度状态报告\nFreeBSD 2025 年第三季度状态报告\nFreeBSD 2025 年第二季度状态报告\nFreeBSD 2025 年第一季度状态报告\nFreeBSD 2024 年第四季度状态报告\nFreeBSD 2024 年第三季度状态报告\nFreeBSD 2024 年第二季度状态报告\nFreeBSD 2024 年第一季度状态报告\nFreeBSD 2023 年第四季度状态报告\nFreeBSD 2023 年第三季度状态报告\nFreeBSD 2023 年第二季度状态报告\nFreeBSD 2023 年第一季度状态报告\nFreeBSD 2022 年第四季度状态报告\nFreeBSD 2022 年第三季度状态报告"
+++
# 2013 EuroBSDcon 开发者峰会特别篇 {#_2013-eurobsdcon-开发者峰会特别篇}

- 原文：[2013 EuroBSDcon Developer Summit](https://www.freebsd.org/status/report-2013-09-devsummit.html)
- 最后作者：FreeBSD 项目

## 引言 {#引言}

这份特别的状态报告总结了 2013 年 EuroBSDcon 开发者峰会各工作组的讨论内容。FreeBSD 项目在各种活动中组织开发者峰会，通常在主要的 BSD 会议上，以便开发者们能够面对面地讨论问题。

## 桌面 {#桌面}

**链接**：[总结](https://wiki.freebsd.org/201309DevSummit?action=AttachFile&do=get&target=DesktopWG-Summary.pdf)

**联系方式**：Kris Moore <[kmoore@FreeBSD.org](mailto:kmoore@FreeBSD.org)>

在桌面工作组中，Kris Moore 总结了过去几个月 PC-BSD 领域的变化。基于新发布的 `9.2-RELEASE` 的构建仍在进行，基于 `10-STABLE` 的未来构建也将很快推出。计划是跟踪 `10-STABLE` 分支，直到其变成 `11-STABLE`。Kris 还描述了他们已切换到的滚动发布模型。该方法利用 **freebsd-update(8)** 为基本系统（即内核和用户空间工具）提供滚动更新，与此同时，**pkg(8)** 用于软件包管理，尤其是桌面应用程序的软件包。还报告称，PC-BSD 团队改善了他们工具的 ZFS 集成，包括安装程序。PC-BSD 即将发布的版本还有另一大亮点：将加入 Gleb Kurtsou 的 PEFS，通过基于 PAM 的认证对用户主目录进行加密。

接下来，报告并讨论了当前推进中的项目。最近，`sysutils/pcbsd-utils` 和 `sysutils/pcbsd-utils-qt4` 添加到 Ports 树中，其中包含所有 PC-BSD 开发的工具和实用程序，前者是命令行版本，后者是具有 GUI 支持的版本。PC-BSD 开发者们还在开发一个“life-preserver” ZFS 命令行和 GUI 工具。该工具仍在密集开发中。这些工具的目的是利用 ZFS 的快照和复制功能作为备份解决方案。

最后，总结了 PC-BSD 10 的计划。PC-BSD 使用的 PBI 软件包格式正在修订，将更新为使用 **pkg(8)** 仓库构建 PBI，并为服务器 PBI 提供更好的集成。作为此项工作的一部分，将调查是否有可能在不实际安装的情况下运行 PBI。`pc-sysinstall` 将具有基于文本的前端。起初将是基础版本，但以后将提供一个命令行接口，通过 `pc-sysinstall` 后端安装。

---

## 开发者峰会专题 {#开发者峰会专题}

**链接**：[讲座播放列表](http://goo.gl/2EF30C)

**联系方式**：Gábor Páli <[pgj@FreeBSD.org](mailto:pgj@FreeBSD.org)>

自 2011 年起，FreeBSD 开发者峰会专题已成为 BSDCan 和 EuroBSDcon 会议的重要组成部分。它为开发者和社区成员提供了一个机会，介绍他们的最新项目，集思广益解决难题，培训与会者使用新工具，观察 FreeBSD 开发过程并讨论如何改进，分享他们的公司如何使用 FreeBSD，或协调活动。在欧洲的会议上，还可以听到谷歌编程之夏学生的报告。

在 2013 年 EuroBSDcon 会议上，我们有以下主题的讲座：ARM 超级页、SDIO 栈、移植 GlusterFS、无人值守加密内核崩溃转储、为压缩服务添加 Capsicum 支持、智能下载管理服务、LLDB、数据包转发改进、多路径 TCP 支持、基于 FreeBSD 的网络仿真环境，最后是将 Mirage 操作系统（用 OCaml 函数式语言编写）移植到 FreeBSD。讲座录音（带幻灯片和演示的音频）播放列表可以在上文条目的链接部分找到。

## DNS {#dns}

**链接**：[摘要](https://wiki.freebsd.org/201309DevSummit?action=AttachFile&do=get&target=20130928-eurobsdcon-dns-summary.pdf)

**联系方式**：Erwin Lansing <[erwin@FreeBSD.org](mailto:erwin@FreeBSD.org)>

FreeBSD 10 将不再包含 BIND，而是基于 **unbound(8)** 和 LDNS，这两个组件已导入到基本系统中，同时还导入了一个小型的 **host(1)** 替代工具。LDNS 还附带了 **drill(1)**，需要一个简单的包装器，让它与 **dig(1)** 命令行界面兼容。OpenSSH 可以使用 LDNS 来检查 SSH 指纹，这也意味着默认启用了 DNSSEC 验证。请注意，**unbound(8)** 将被隐藏，它仅作为本地解析器使用。对于其他用途，用户需要在 Ports 中安装其版本。

对于下一个主要版本 FreeBSD 11，将有更多时间来寻找 BIND 的替代方案，因此在工作组中也讨论了理想的 DNS 实现要求。基于讨论结果，我们希望有一个缓存、验证型解析器库，该库通过 Capsicum 隔离，支持每个用户的策略并与 Casper 守护进程集成，采用 BSD 许可，低占用，快速且线程安全。最重要的是标准化面向应用层的 API，以便能详细地向用户报告 DNSSEC 操作的详情。为此有许多提案，如 Hoffman 提出的 get-api，或为 `libval` 提出的 draft-hayatnagarkar-dns-ext-validator-api，但 IETF 成员目前正在制定该标准。我们希望联系这些人，确保 FreeBSD 11 成为标准的参考实现。

## 文档 {#文档}

**链接**：[摘要](https://wiki.freebsd.org/201309DevSummit?action=AttachFile&do=get&target=DocWGSummaryReport.pdf)

**联系方式**：Benedict Reuschling <[bcr@FreeBSD.org](mailto:bcr@FreeBSD.org)>

今年我们尝试了一些新方法，因此我们不再做大量讨论，而是集中精力做实际工作，并与参加工作组的成员一起修复 PR。结果发现这种方式并不那么奏效，因为我们有很多事情需要讨论，但最终一些问题还是得到了修复。

迫切需要创建一个新网页：它需要更加现代化，以跟上近期的趋势。网页应该提供动态内容，如博客列表、Twitter 动态等。目前的问题是，网站缺少许多基本功能，例如搜索功能无法正常工作。Isabelle Long 一直在努力将 DuckDuckGo 搜索引擎集成到网站中，并希望很快提交必要的更改。还有其他问题，例如，网站没有链接到 FreeBSD 论坛，而 FreeBSD 论坛已经成为用户的另一种支持选项。

然后，FreeBSD 基金会的代表加入了我们的工作组，向我们展示了他们正在进行的工作。他们展示了自己网站的设计提案。他们的建议是让 FreeBSD 基金会网站的外观与 FreeBSD 项目网站相似，以便这两个页面在视觉上可以连接。从他们展示的精美设计看，这可能需要大量基础设施工作，才能让我们的网站与基金会网站风格一致。因此，我们同意为新网站组建一个团队，由项目内部成员组成，以确保新设计能够满足各方的期望，如管理、功能性、安全性等。

另一个讨论话题是 FreeBSD 手册的印刷版工作。我们曾承诺在 BSDCan 大会前完成这项工作，但显然我们未能按时完成。Dru Lavigne 审查了整本手册，并确定了许多需要解决的问题（如过时内容、无关章节等），以便为印刷版准备更好的内容。我们需要更多的内容和审阅者，因此如果你在查看手册时发现某个章节过时，请联系文档团队。你不必立即提交补丁，只需提供几句或一段话来改进或添加对特定系统功能的描述。文档团队将负责将这些内容加入手册或相关文档中。

我们还讨论了为手册的特定章节指定维护者的想法，类似 Ports 中实行的政策。这样用户和相关 PR 可直接转发给他们，维护者则负责保持这些区域文档更新。我们的目标是减少文档团队的整体工作量。

最后，在厂商小组中提到，我们希望重构目前的文档翻译工作流程。当前我们使用标准编辑器逐句翻译，非常繁琐。此外，大多数翻译团队都很小，因此他们很难赶上英文文档的更新，导致翻译内容很快过时。我们与 Gavin Atkinson 简要讨论了是否能从 `doc` 树中移除那些非常过时的文档，例如仍反映 FreeBSD 5.x 版本的文档。总体目标是建立一套帮助跟踪翻译的系统，类似 PC-BSD 开发者的做法：我们知道 Kris Moore 编写了一些脚本，扩展 Pootle 等标准工具以提高效率。能够看到哪些句子已翻译，哪些还未翻译，哪些可以重用，将是巨大的进步。这些系统的另一个好处是，它们可以为普通贡献者提供一个界面，贡献的翻译可以由文档开发者审核和提交。

## 嵌入式平台 {#嵌入式平台}

**链接**：

[摘要](https://wiki.freebsd.org/201309DevSummit?action=AttachFile&do=get&target=Embedded-devsummit-201309.pdf)

[笔记](https://wiki.freebsd.org/201309DevSummit/Embedded)

[剑桥笔记](https://wiki.freebsd.org/201308DevSummit/Embedded)

**联系方式**：

Warner Losh <[imp@FreeBSD.org](mailto:imp@FreeBSD.org)>

Brooks Davis <[brooks@FreeBSD.org](mailto:brooks@FreeBSD.org)>

嵌入式平台的讨论开始于一个月前的剑桥，在那里，BrilliantService 公司展示了他们为头戴式增强现实显示器开发的 Viking 操作系统。接下来，我们讨论了开发板启动和与之相关的内核最小化问题。随后，围绕系统镜像创建以及如何使一些嵌入式平台成为 Tier-1 平台展开了长时间的讨论。最后，我们讨论了电源管理。

关于嵌入式平台（特别是树莓派）的 Tier-1 状态讨论确定了实现这一目标所需的一些因素。除了驱动程序改进和稳定化工作外，我们还需要将镜像作为当前发布构建流程产物的组成部分，或从这些产物派生出来。我们还需要构建软件包（Stacey Son 正致力于让 ARM 和 MIPS64 的软件包能够构建）。此外，我们还需要某种形式的二进制更新。最初，这可能通过 **freebsd-update(8)** 完成，但从长远来看，这可能过于缓慢，无法实际应用。该话题的进一步讨论是 EuroBSDCon 开发者峰会的一个主要议题。

电源管理的讨论范围很广，最终得出结论，我们确实需要更好的电源管理基础设施，但我们不完全清楚其具体形式。我们确实需要某种方式来表示电源管理总线/设备树，它们与我们设备基础设施中的传统附件模型不同。我们还需要更智能的调度，以便将所有中断从某些核心引开，从而让它们可以完全关闭。

在马耳他，我们讨论的第一个话题是尽力为外部工具链支持设定更好的目标和使用场景，争取到 FreeBSD 11 时完成这项工作，让任何受支持的架构都能用外部工具链构建。我们讨论了让没有本地工具链支持的架构在基于 QEMU 的软件包构建基础设施中运行的不同方法。到了 FreeBSD 11，我们还希望确保所有内容都有完善的文档，以便用户了解给定平台上支持和不支持的内容。

接下来，我们就 Alfred Perlstein 最近做的自动调优更改进行了长时间讨论。对于 1 GB 及以上内存的机器，这些更改非常好，但对于几乎没有内存的机器则效果不佳，因此 Adrian Chadd 自愿修复这一问题（详情请参见幻灯片）。

我们讨论了很多关于 FreeBSD 11 中 ARM 移植的内容，并为该领域设定了一些目标。以下是一些亮点：我们希望能够在任何 `armv6` 平台上启动一个内核——目前有一些技术障碍。我们希望在 11 版本中继续支持 `armv4` 和 `armv5`，直到有特别的理由不再支持它们。由于我们正在转向 Clang，外部工具链问题可能是最大的任务之一。此外，`armv6` 将增加硬件浮点支持，我们希望能够实现对称多处理（SMP）。我们还广泛讨论了发布工程中的一些任务：我们需要为流行的开发板（如 Raspberry Pi 和 BeagleBoard）提供镜像。在 10.1 版本发布时，我们希望在这方面取得一些进展。我们希望为 ARM 和 MIPS 构建软件包，并为 **freebsd-update(8)** 设置基础设施。还简要提到，目前 ARM 上没有良好的 GPU 支持，这一问题存在于 FreeBSD 端。我们需要制定一个尽可能少有缺点的策略，可能的方案是采用 Android ABI，并允许直接放入 Android 的二进制文件。这方面存在不少挑战。

此外，我们还讨论了 MIPS 和各种 FDT 问题。后者的关键问题是我们需要更好的时钟和电源支持，且设备树中有独立的域，需要相应对待。此外，不同版本之间的 GPIO 和 pinmux 不一致，我们需要解决这个问题。我们还讨论了 Arm64，在这一领域有很多工作要做。关键是要找出（在 FreeBSD 基金会的帮助下）厂商中谁对 Arm64 感兴趣，并与他们合作。由于基金会拥有与最大消费者相关的联系人和 NDA，因此它可能处于推动这一工作的最佳位置。与 Semihalf 公司和峰会上的 ARM 代表 Andrew Wafaa 一起，我们得出结论，Arm64 的支持离我们目前在内核中支持的功能并不遥远。事实证明，主要涉及如何组织源代码树和一些类似的细微问题。

## 网络 {#网络}

**链接**：[笔记](https://wiki.freebsd.org/201309DevSummit/Networking)

**联系方式**：

Lawrence Stewart <[lstewart@FreeBSD.org](mailto:lstewart@FreeBSD.org)>

Gleb Smirnoff <[glebius@FreeBSD.org](mailto:glebius@FreeBSD.org)>

André Oppermann 汇报了他目前在网络栈与驱动程序之间接口方面的工作。他计划发布一份关于栈-驱动边界的正式文档，并将 `ifnet` 结构分成由栈和驱动各自拥有的部分。所有驱动程序都将适应这一新结构，征求意见的通知将发布到相应的邮件列表。此更改正在项目的 `projects/ifq` Subversion 分支中实施，由 Ed Maste 代表赞助方 FreeBSD 基金会监督。André 即将完成他的 TCP-AO 工作，并正在将 IPsec 代码迁移到基于 **pfil(9)** 的内核模块中。Gleb Smirnoff 提出了实现轻量级引用计数以避免悬挂指针的问题，Alexander Chernikov 开始讨论路由性能。

网络栈工作组的另一个亮点是关于测试的讨论：大家一致认为，开发人员应与能够测试不同工作负载性能的公司沟通。Olivier Cochard-Labbé（来自 Orange）和 Alexander Chernikov（来自 Yandex）对此表示兴趣。Netflix 的员工（Lawrence Stewart、Adrian Chadd 和 Scott Long）则确认，他们可以访问一个以 TCP 为主的生产工作负载。此外，还提到 Netflix 希望半定期在加利福尼亚州洛斯加图斯举办专注于网络的开发者峰会。

## Port 与软件包 {#port-与软件包}

**链接**：

[摘要](https://wiki.freebsd.org/201309DevSummit?action=AttachFile&do=get&target=20130928-eurobsdcon-ports-summary.pdf)

[笔记](https://wiki.freebsd.org/201309DevSummit/Ports)

**联系方式**：Erwin Lansing <[erwin@FreeBSD.org](mailto:erwin@FreeBSD.org)>

我们有一场由 Allan Jude 主讲的完整报告，简要介绍了他们为 PC-BSD CDN（内容分发网络）所做的工作。例如，它使用 **rsync(1)** 的 `--delay-update` 标志来使更新操作更具原子性，使用了许多 ZFS 功能（如复制、快照管理），并实现了自动镜像选择。这是一次相当有趣的演讲，并介绍了一些我们可以借鉴并应用于 FreeBSD 软件包分发网络的有趣想法。接下来是 Jeremy Le Hen 的演讲，他谈到了栈保护（SSP）。在 FreeBSD 10.x 的 amd64 和 i386 平台上，SSP 将默认启用，但可以通过 `SSP_UNSAFE` 开关关闭。相反，它在 9.x 版本中默认没有启用，但可以通过另一个开关 `WITH_SSP_PORT` 启用。这将在 amd64 上生效，对 i386 没有影响。

Baptiste Daroussin 介绍了最近提交的分阶段安装。其他所有软件包系统都实现了这一功能，现在我们也实现了。它带来了许多改进，比如我们可以在软件包实际安装到文件系统之前，更早地捕获打包列表错误。如果一个 Port 在构建和打包时需要 root 权限，可以使用 `NEED_ROOT` 开关。此外，它还简化了构建工厂中使用的大多数逻辑，因为许多检查可以通过这种方式自动化，从而捕捉到损坏的 plist 并帮助消除特殊的 `post-install` 脚本。它为我们未来想要添加的一些新功能奠定了基础，例如实现子软件包。拥有子软件包让我们可以先构建软件包，将文件放入不同的小软件包中，然后单独安装它们。与其他所有选项不同，它默认关闭，Port 将逐步转换为这种格式——不过，最终我们可能会说，未转换为支持分阶段的 Port 将被删除。实际上，这将帮助我们找出树中哪些 Port 不再被使用。

随后，我们讨论了下一步的工作。我们已经讨论软件包集至少三年了，现在似乎终于能够实现它。我们将尝试创建一个安全分支，并恢复 Ports 安全团队，与安全官员 Dag-Erling Smørgrav 合作。我们计划在该安全分支中每季度发布一次，并为这些版本提供每周安全更新。这是一个持续了三年的计划，因为我们需要许多事情发生后才好推进，比如弃用 CVS、推出新样式二进制软件包、部署新构建集群。我们终于得到了所有这些，实际上现在可以使用 `pkg-test` 设置来实现它。所以，我们希望能在 11 月初开始第一个季度发布。

我们花了很长时间讨论删除对旧版二进制软件包的支持，因为现在已有 **pkg(8)**。保持与 **pkg_install(1)** 的兼容性阻碍了新特性的引入，例如上面提到的子软件包。我们无法真正添加这些新特性，因为旧工具不支持它们，且我们不能期望 Port 同时支持两种不同的软件包格式。我们不想让用户太过意外，但事实证明有一条简单的迁移路径。**pkg(8)** 还有许多优势，其中之一是它可以与各种第三方应用程序互操作，例如 puppet 和 chef。这仍然违反了 POLA（最小惊讶原则），因此需要谨慎处理实际切换的方式。我们应该给予用户充分警告，特别是在大型安装中，其中有自定义脚本来处理 Port 和软件包。切换的日期定在了六个月后，也就是 2014 年 4 月，这与 `8.3-RELEASE` 的生命周期结束日期非常吻合，`8.3-RELEASE` 是最后一个不包含 **pkg(8)** 的发布版本。所以，我们希望在明年的 BSDCan 上庆祝从 **pkg_install(1)** 切换过来的时刻。

最后，我们讨论了与软件包命名相关的问题。问题在于某些 Port 有相同的名称，并依赖于此，因此我们目前使用 `LATEST_LINK` 来解决这种行为。我们应该教育人们更好地利用 `PKGNAMESUFFIX` 来确保所有受影响的 Port 都有唯一的名称。为了鼓励这一点，我们应该设置自动化检查，对同名软件包发出警告。`PKGNAME` 必须在所有类别中唯一，因此当使用 **pkg-add(8)** 时，系统必须知道选择哪个软件包进行安装。这将改善选项的处理，增加软件包 flavors 并实现子软件包。

## 安全 {#安全}

**链接**：

[摘要](https://wiki.freebsd.org/201309DevSummit?action=AttachFile&do=get&target=201309+DevSummit+Security+Report.pdf)

[笔记](https://wiki.freebsd.org/201309DevSummit/Security)

**联系方式**：Dag-Erling Smørgrav <[des@FreeBSD.org](mailto:des@FreeBSD.org)>

在安全工作组中，我们的议程上有四项内容。首先，我们讨论了当前的 **/dev/random** 状况。一些已知的熵收集漏洞已经修复，例如从网络栈中提供大量零数据的问题。我们有一个可插拔的随机生成器框架，并提供了一些插件：Yarrow、RDRAND 与 Padlock。此外还有阻塞型插件、崩溃型插件，以及一些编码示例。对于 10，我们将改变做法，移除 RDRAND 和 Padlock 后端，将其输出传给 Yarrow，而不是直接交付给 **/dev/random**。如果需要，仍然可以通过内联汇编或在用户空间使用 OpenSSL 直接访问硬件随机数生成器，即 RDRAND、Padlock 等，但我们不再信任它们。除此之外，我们还希望在启动过程中尽早收集更多熵，因为我们希望摆脱 `initrandom` 脚本，这个脚本将大部分静态数据输入到 **/dev/random**，并假装它是熵，实际上它并不是。Pawel Jakub Dawidek 有一个一直在流传的补丁，并对此做了一些分析，最终我们得到了一些具体数字。该补丁将每个设备连接到 **/dev/random** 所需的时间作为输入，结果发现从每个设备中可以获得大约 4 位有效的熵。我们还应该让安装程序在新安装的系统上填充 **/entropy** 文件，这样在系统第一次启动时就能有熵源。此外，还有一个问题（尤其是在虚拟化和克隆中，这些做法变得越来越常见）是确保各克隆尽快产生差异。例如，我们讨论了让安装程序生成 SSH 密钥。但问题在于，如果你安装一个虚拟机并生成了 SSH 密钥，然后将其克隆，所有实例都会拥有相同的密钥。所以，当单个虚拟机启动时，如果在启动过程中没有足够的熵收集，那么密钥就会基于安装过程中安装程序提供的熵来生成，这几乎是同样糟糕的。设备附加补丁可以帮助解决这个问题。

接下来的议题是软件包签名。我们为 10 提供了一个短期解决方案，直到开发出更专业的解决方案。在这个设计中，软件包构建者没有密钥，而是在完成后将哈希值提交给签名服务器，签名服务器返回签名。我们将把指纹与基本系统一起放在 **/etc/pkg/fingerprints** 中。如果需要撤销或分发新密钥，只需发布新的 FreeBSD 安全公告（本来也该如此），并用 **freebsd-update(8)** 分发更新：将密钥从 `trusted` 目录移到 `revoked` 目录，再把新密钥加入 `trusted` 目录。启动时，**pkg(8)** 会查看这些目录，加载它找到的所有密钥，并只接受由至少一个有效密钥签名、且没有已撤销密钥签名的软件包。

软件包签名之后是 Sofian Brabez 介绍的缓解措施。他已准备好将 stackgap 优化和 `mmap()` 随机化包含在 10 中，但默认情况下是关闭的。Stackgap 随机化在栈顶部添加随机的空白空间，这样在缓冲区溢出时，攻击者就不能仅仅假设应用程序的实际栈布局。Stackgap 随机化的问题在于，像 Varnish 这样的程序线程很多，为避免栈空间耗尽只能用很小的栈，启用后反而会耗尽栈空间，因为 Stackgap 随机化会增大栈的大小。`mmap()` 随机化则在连续的映射之间插入一个随机间隙，目的是相同的。现在，栈保护（SSP）可以默认启用了。问题在于，如果默认启用，许多 Port 会出错。这是因为 GCC 在链接过程中会包含一个额外的目标文件，用于检查 canary 字，这显然干扰了某些 Port 的构建方式。现在，`libc` 是一个链接脚本，而不仅仅是一个 `.so` 文件，因此链接器将始终知道如何处理这个问题。我们还讨论了 `ldbase` 随机化，但尚未实现。它随机化运行时链接器加载库的位置。

议程上的最后一项是 VuXML 和 `portaudit`。我们在 VuXML 上有一些不足之处，其中之一是 `portaudit` 工具基于字符串匹配，这种方式不可靠，特别是当我们有重命名的 Port 或多个相同软件的不同版本时。此外，实际数据中也存在许多错误，尤其是一个常见的错误是将 `>=` 错写为 `>`。另外，审计工具没有验证基本系统的版本。我们有针对安全公告的 VuXML 条目，但由于这个原因它们没有被使用。一个原因是内核补丁级别不一定反映用户空间的补丁级别，因为 **freebsd-update(8)** 只在实际更新影响到内核时才更新内核补丁级别。因此，我们将开始在 Port 中包含 CPE 信息。CPE（公共平台枚举）是 NIST 的标准，用于唯一标识软件包、版本、变种，甚至是 Port 修订版。使用 CPE 的意义在于它是唯一的，且不与 Port 名称相关联，因此我们可以有多个 Port 使用相同的 CPE，而不会产生问题。我们将把它作为注释存储在 **pkg(8)** 软件包中。NIST 发布的 CPE 可以直接推送到 VuXML 中，我们不再需要自己做匹配。CPE 的规范包含了一个匹配算法，并附带参考实现。FreeBSD 10 将在 **/libexec** 下安装一个脚本，用于打印用户空间补丁级别。**freebsd-update(8)** 会更新这个脚本，因此也能验证用户空间补丁级别。

## 工具链和构建系统 {#工具链和构建系统}

**链接**：

[摘要](https://wiki.freebsd.org/201309DevSummit?action=AttachFile&do=get&target=toolchain-and-build-eurobsdcon2013.pdf)

[笔记](https://wiki.freebsd.org/201309DevSummit/ToolchainAndBuild)

[剑桥笔记](https://wiki.freebsd.org/201308DevSummit/ToolchainAndBuild)

[路线图](https://wiki.freebsd.org/GPLinBase)

**联系方式**：Brooks Davis <[brooks@FreeBSD.org](mailto:brooks@FreeBSD.org)>

关于工具链和构建系统的讨论始于一个月前在剑桥的会议。在那里，主要议题是源代码分析、替换 GCC 的进展，以及基本系统打包的讨论。关于这些以及其他话题的笔记可以在会议页面的 Wiki 上找到。

源代码分析有多个方向。我们讨论了在源代码树中添加注释，以支持各种高级分析工具。大家普遍认为，如果这些注释过时，可能会带来一些负面影响，但只要这些注释经过验证，它们是有用的。大多数提议的注释都需要某种 LLVM 支持，因此我们讨论了如何将 LLVM 分析集成到构建框架中。我们还讨论了将各种分析工具作为 Tinderbox 框架的一部分来运行的想法。

在替换 GCC 的背景下，我们讨论了 David Chisnall 停止在 Clang 是默认编译器的系统上构建 GCC 和 `libstdc++` 的计划（这一变化已实施）。此外，我们计划在 11 版本之前将所有现有平台迁移到 Clang 或外部 GCC。外部工具链支持目前与 Clang 配合正常工作，但尚不支持 GCC。

最后，Baptiste Daroussin 讨论了他关于将基本系统打包为软件包的提议，以取代当前的 tar 归档分发方式。完成这项工作后，就能以更便于操作的方式完成 **freebsd-update(8)** 所做的任务，包括升级和检测更改的文件。使用 **pkg(8)** 替代 **freebsd-update(8)** 目前还不是通用方案，因为软件包签名与增量支持是其可行前提。

在马耳他会议上，我们讨论了两个主要议题：基本系统中非宽松许可（GPL 许可）软件的总体状态，以及外部工具链支持的详细讨论。我们还决定，未来的会议应讨论如何使增量构建更具实用性，并应在未来的大会上专门召开工作组讨论内核构建系统。

会议的一半时间用于详细讲解 `GPLinBase` Wiki 页面（请参见链接）。有一些领域需要适量的工作，而 `binutils` 替换则需要较多的工作。实际上，我们相信我们在 ELF 工具链项目或 LLVM 中已拥有大部分所需的组件，但识别这些组件并与基本系统和 Port 一起测试，还需要一些时间。

接着，我们讨论了 Warner Losh 在为外部工具链基础设施添加对 GCC 支持和向 GCC 上游提交补丁的工作进展。幸运的是，我们对基本系统中 GCC 的大多数更改是 x86 现代化，这在新版本中已不再需要。实际上，我们有大约 2000 行的更改应该合并，还有几百行应添加到交叉工具链 Ports 中。除了创建一个现代化的交叉 GCC 外，外部工具链支持也需要工作，因为 Clang 和 GCC 对 `-B` 和可能的 `--sysroot` 的支持存在差异。关于外部工具链支持的进一步讨论发生在嵌入式会话中。

## USB {#usb}

**链接**：

[摘要](https://wiki.freebsd.org/201309DevSummit?action=AttachFile&do=get&target=DevSummitUSB2013Status.pdf)

[笔记](https://wiki.freebsd.org/201309DevSummit?action=AttachFile&do=get&target=DevSummitUSB2013.pdf)

**联系方式**：Hans-Petter Selasky <[hselasky@FreeBSD.org](mailto:hselasky@FreeBSD.org)>

在 USB 工作组中，Hans-Petter Selasky 总结了 FreeBSD 在过去一年中 USB 栈的变化。他提到没有出现严重的问题，同时 USB 驱动程序在设备和控制器方面都有所改进。他还指出，许多系统已经开始在 FreeBSD 内核之外使用 USB 栈，例如 DragonFly BSD。Hans-Petter 简要回顾了一些改进 USB 支持的想法：一是把更多 Linux USB 串行端口与以太网设备驱动导入用户空间，由其 **webcamd(8)** 守护进程访问；将 NDIS（以太网和无线）USB 封装移到用户空间；并通过基于 Cuse4BSD 的守护进程在字符设备级别实现 Linux USB 文件系统的仿真，也是在用户空间中。

总结之后，我们讨论了如何解决 USB 无线和以太网设备中遇到的分离问题，这是由 Adrian Chadd 提出的。此外，还讨论了一些 DWC OTG 问题，例如实现 DMA 支持的需求，并让所有设备速度都能得到更多测试，而不仅仅是以太网和 U 盘。

## 厂商讨论 {#厂商讨论}

**链接**：[摘要](https://wiki.freebsd.org/201309DevSummit?action=AttachFile&do=get&target=20130928-eurobsdcon-vendor-summary.pdf)

**联系方式**：Erwin Lansing <[erwin@FreeBSD.org](mailto:erwin@FreeBSD.org)>

首先，Justin Gibbs 代表 FreeBSD 基金会做了一次状态更新。一个主要变化是：过去我们只有一名兼职员工 Deb Goodkin，现在有两名全职技术人员参与一些当前项目，例如 Kostik Belousov，他仍在努力改善 X.org 支持。他们还帮助改善发布工程团队、安全团队等不同团队内部的衔接。我们还雇用了 Glen Barber 作为系统管理员，他与 FreeBSD 集群管理员一起监督项目的机器，且也在帮助发布工程。Ed Maste 受聘为兼职项目经理，负责监督基金会赞助项目的进展。我们希望能让更多的人参与其中，尤其是在行政和市场营销方面。

我们还听取了 Daichi Goto 关于他在日本的公司 BSD Consulting, Inc. 的演讲。他曾为一家公司提供咨询，试图用 FreeBSD 解决问题，但公司不允许他这么做，因为他们无法获得 FreeBSD 的商业支持。因此，他成立了自己的公司，专门为此提供支持，其中包括硬件认证。

围绕文档和网站现状也进行了讨论，尤其是在日本，许多人并不精通英语。随后我们花了很长时间深入讨论一些小型项目的推进，例如把更多 Infiniband 相关 bug 修复纳入发布版本。总的来说，除了安全修复，向后移植重大修复并为发布版本发布向后移植的勘误也很有用。然后我们讨论了 nanobsd 支持，让它对潜在用户更为显眼和可访问。接着，我们谈论了如何推广 ARM 和 MIPS 平台至 Tier-1，提供更多的翻译文档、用户评价和文档，吸引新用户并主动接触他们：如何撰写 PR，如何调试内核等。与此相关，还提到了 PR 筛选，目标是对每个新提交的 bug 报告在几天内给出回复。像往常一样，Java 也在讨论之中，似乎他们又倾向于在 1.8 中把 OpenJDK 作为默认版本。

## 虚拟化 {#虚拟化}

**链接**：

[摘要](https://wiki.freebsd.org/201309DevSummit?action=AttachFile&do=get&target=eurobsdcon_summary.pdf)

[笔记](https://wiki.freebsd.org/201309DevSummit/Virtualization)

**联系方式**：Peter Grehan <[grehan@FreeBSD.org](mailto:grehan@FreeBSD.org)>

在虚拟化工作组中，Peter Grehan 作了状态报告。在 FreeBSD 10 中，过去两年间投入了大量工作，我们正逐步将 Xen、PHVM、Hyper-V 驱动以及 **bhyve(4)** 客户机支持集成到 10.0-RELEASE 中。我们简要讨论了 Neel 长期推进的 **bhyve(4)** 内存过度提交工作，也希望它能进入 10 版本。这项工作更好地集成了客户机内存管理与 FreeBSD 虚拟内存子系统，使我们能够将客户机内存分页到交换空间。我们还讨论了 **bhyve(4)** 未来的工作方向：我们希望逐步摆脱用户空间启动加载程序，使用 Intel 提供的 BSD 许可的 UEFI 代码作为启动 ROM；我们希望在某个时候支持更多 Windows 客户机，并获得挂起和恢复客户机的能力，最终支持实时迁移。

## ZFS {#zfs}

**联系方式**：

Martin Matuška <[mm@FreeBSD.org](mailto:mm@FreeBSD.org)>

Matthew Ahrens <[mahrens@delphix.com](mailto:mahrens@delphix.com)>

首先，Justin Gibbs 概述了硬件厂商的一项新技术——叠瓦式介质（Shingled Media）。我们讨论了与此相关的一些性能问题，并提出了一些简单的想法，以确保系统能充分利用这一技术，或在不删除数据而仅覆盖数据时避免性能下降。最后我们得出结论，可能很难做得比这更好。

接着，我们报告了 ZFS 在 FreeBSD 和 Illumos 之外其他平台的情况。在 Linux 上，ZFS 基本上可以正常工作，且正在积极开发，已集成到内核中。在 Mac OS X 上，ZFS 还很不成熟，但有很多工作正在进行中。在 Oracle Solaris 上，ZFS 仍在开发中，但我们可能永远无法看到他们的源代码。

我们讨论了创建一个通用的跨平台 ZFS 代码库，供所有平台拉取代码。其目的是所有平台都能从这个代码库中获取平台无关的代码，从而更容易将所有更改同步到各平台。这个代码库不包括 ZPL 这类内容，因为 ZPL 需要与各平台特定的 VFS 层对接；但这样可减少 FreeBSD 与 Linux 中 Solaris 移植层的取巧成分，同时在 Illumos 中添加一点移植层。我们讨论了如何分阶段进行这项工作，并决定从一开始就尝试包括 Linux 开发人员，而不是仅仅做 Illumos 和 FreeBSD，然后再附加 Linux 层。

接下来，我们讨论了测试覆盖率和现有的测试。Spectra Logic 已完成 STF 测试套件的移植工作，现在可以在 FreeBSD 上使用，因此我们讨论了如何让它们更广泛地使用，并可能将它们纳入主源代码树。最终，这些测试将成为独立代码库的一部分，但可能需要一段时间才能实现。

然后，我们还讨论了 `zfsd`，这是 FMA 的替代工具。FMA 是 Solaris 中的技术，用于处理热备件和设备替换等问题。`zfsd` 是由 Spectra Logic 在 FreeBSD 上实现的替代工具。我们讨论了将 `zfsd` 纳入主代码库时遇到的一些问题，因为它使用了一些微妙的物理路径处理，尚不完全通用。
