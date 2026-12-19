+++
title = "为什么你应该将所有东西从 Linux 迁移到 BSD"
template = "page.html"
weight = 31
date = 2026-12-17T19:50:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/why-you-should-migrate-everything-from-linux-to-bsd.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/why-you-should-migrate-everything-from-linux-to-bsd"
edit_path = "2023-nian-9-yue-yi-qian/why-you-should-migrate-everything-from-linux-to-bsd.md"
updated = "2026-12-17T19:50:55+08:00"
prev = { title = "FreeBSD OCI 容器简介", path = "@/articles/2025-01/oci-containers-on-freebsd.md" }
next = { title = "选择 FreeBSD 而非 GNU/Linux 的技术性原因", path = "@/articles/2023-nian-9-yue-yi-qian/technical-reasons-to-choose-freebsd-over-gnu.md" }
font_preload = [5, 6, 7, 8, 9, 10, 13, 14, 27, 28, 29, 30, 257]
critical_text = "为什么你应该将所有东西从 Linux 迁移到 BSD\n为什么你应该将所有东西从 Linux 迁移到 BSD { 为什么你应该将所有东西从 linux 迁移到 bsd} 原文：Why you should migrate everything from Linux to BSD 和 Why you should migrate everything from Linux to BSD part 2。 最后更新时间：2023 10 30 作为操作系统，GNU/Linux 已经变得相当混乱：项目本身支离破碎，内核里塞满臃肿的东西，但最主要的原因是企业利益的操纵。从 GNU/Linux 迁移到 BSD，在某些情况下确实有技术上的理由，但本文不讨论这些。它更像是对 Linux 现状的一份“分析”，说得更准确些，是一篇带着强烈个人观点的吐槽文章。 引言 { 引言} 过去，我总是倾向于按技术优劣来选择操作系统和工具。然而，如今微软、苹果、谷歌等公司频频侵犯用户隐私、做出有争议的举动，我认为只看技术已经不足以决定该用什么了。 像 Microsoft Windows 10、Apple MacOS 和谷歌的安卓 这样的专有操作系统，早已因行为不端而名声在外。 长期以来，我一直是 GNU/Linux 和 BSD 这类开源替代方案的支持者，也相信它们在许多技术领域更胜一筹。同时，我一直很反对 传统的 BSD 与 Linux 之争，始终认为不同的开源项目应当互\n为什么你应该将所有东西从 Linux 迁移到 BSD {#为什么你应该将所有东西从-linux-迁移到-bsd}\n引言 {#引言}\nLinux 是碎片化的 {#linux-是碎片化的}\nLinux 正受到企业利益的强烈影响 {#linux-正受到企业利益的强烈影响}\nBSD 才是理想选择 {#bsd-才是理想选择}\n许可问题 {#许可问题}\n是时候全面迁移到 BSD 了 {#是时候全面迁移到-bsd-了}\n其他相关链接 {#其他相关链接}\n分裂问题 {#分裂问题}\n关于被劫持的问题 {#关于被劫持的问题}\n关于“理性人在哪里”的问题 {#关于-理性人在哪里-的问题}\n关于许可的问题 {#关于许可的问题}\n关于迁移的问题 {#关于迁移的问题}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 为什么你应该将所有东西从 Linux 迁移到 BSD {#为什么你应该将所有东西从-linux-迁移到-bsd}

- 原文：[Why you should migrate everything from Linux to BSD](https://unixdigest.com/articles/why-you-should-migrate-everything-from-linux-to-bsd.html) 和 [Why you should migrate everything from Linux to BSD - part 2](https://unixdigest.com/articles/why-you-should-migrate-everything-from-linux-to-bsd-part-2.html)。
- 最后更新时间：2023-10-30

作为操作系统，GNU/Linux 已经变得相当混乱：项目本身支离破碎，内核里塞满臃肿的东西，但最主要的原因是企业利益的操纵。从 GNU/Linux 迁移到 BSD，在某些情况下确实有技术上的理由，但本文不讨论这些。它更像是对 Linux 现状的一份“分析”，说得更准确些，是一篇带着强烈个人观点的吐槽文章。

## 引言 {#引言}

过去，我总是倾向于按技术优劣来选择操作系统和工具。然而，如今微软、苹果、谷歌等公司频频侵犯用户隐私、做出有争议的举动，我认为只看技术已经不足以决定该用什么了。

像 [Microsoft Windows 10](https://en.wikipedia.org/wiki/Windows_10#Privacy_and_data_collection)、[Apple MacOS](https://gist.github.com/iosecure/357e724811fe04167332ef54e736670d) 和[谷歌的安卓](https://en.wikipedia.org/wiki/Android_%28operating_system%29#Security_and_privacy) 这样的专有操作系统，早已因行为不端而名声在外。

长期以来，我一直是 GNU/Linux 和 BSD 这类开源替代方案的支持者，也相信它们在许多技术领域更胜一筹。同时，我一直很反对 [传统的 BSD 与 Linux 之争](https://unixdigest.com/articles/the-typical-discussions-about-bsd-vs-linux.html)，始终认为不同的开源项目应当互帮互助、合作共赢，终端用户也该只从技术角度、而非个人偏好来争论这些问题。

只要有机会，无论私下还是工作中，我都会建议别人改用开源操作系统。对方愿意听时，我就帮他们把工作站上的 Microsoft Windows 迁移到 BSD 或 Linux，服务器端也一样。这件事一直很成功，说实话，我还没遇到过不满意的个人或公司。

然而，GNU/Linux 世界的情况正在变化：越来越多的企业想控制 Linux 作为操作系统的发展方向。遗憾的是，GNU/Linux 的结构和组织方式让它很容易受到这类影响。它仍然是开源的，问题也远没有专有替代方案那么严重，但内核和 systemd 里已经慢慢引入了一些“默认开启、要你自己去关”的功能。

你仍然可以选择关掉这些功能，照样过自己的日子。但作为开源爱好者和关心隐私的人，也许更好的做法是把系统迁移到一个不必操心“鬼祟软件”和企业利益的地方，那里只有社区驱动的热情（Linux 世界从前正是如此）。

作为系统管理员，我不希望每次升级系统都要担心冒出“惊喜”，也不希望手头维护一份间谍软件清单，每次用系统都得记得关掉。

有些 Linux 发行版出于隐私和技术两方面的考虑，选择使用 [systemd 之外的 init 方案](https://en.wikipedia.org/wiki/Category:Linux_distributions_without_systemd)。但鉴于内核开发的现状，再加上越来越多第三方应用（哪怕并不需要）也开始依赖 systemd，问题正蔓延到操作系统的其他部分，我认为这场仗越来越难打。

从社区和安全两个角度看，我认为 GNU/Linux 的未来并不光明。如果考虑替代方案，我建议尽可能把系统迁移到更理智一些的东西上，比如某个 BSD 衍生版。

## Linux 是碎片化的 {#linux-是碎片化的}

1983 年，Richard Stallman 在 Usenet 上宣布打算着手编写 GNU 项目。到 1987 年 6 月，项目已经积累并开发出一批自由开源软件：汇编器、接近完成的可移植优化 C 编译器（GCC）、编辑器（GNU Emacs），以及 `ls`、`grep`、`awk`、`make`、`ld` 等各种 Unix 工具。

1991 年，Linus Torvalds 在 GNU 项目之外开发出 Linux 内核，1992 年 12 月又以 GNU 通用公共许可证第 2 版发布。它和 GNU 项目已经开发好的操作系统工具结合在一起，就成了 GNU/Linux 操作系统，也就是人们常说的“Linux”。

随后出现了 Linux 发行版。不同的项目把 Linux 内核、GNU 工具和库、额外的第三方软件、文档、X Window 系统、窗口管理器和桌面环境拼凑在一起，组成各自的发行版。各发行版的目标不同：有的侧重桌面，有的主攻服务器，还有的想提供多用途操作系统。

当年，这些组件和项目都由开源爱好者和社区开发，驱动他们的是对编程和开源的激情。

如今情况已不同。可以参考我另一篇文章 [systemd 背后的真正动机](https://unixdigest.com/articles/the-real-motivation-behind-systemd.html)。

Linus Torvalds 多次明确表示，他并不关心“Linux 世界”发生了什么，唯一在乎的是内核开发。2020 年 1 月 6 日，他在 [realworldtech.com](https://www.realworldtech.com/forum/?threadid=189711&curpostid=189841) 的“Moderated Discussions”论坛里回答用户提问时，顺带发表了一段令人瞠目结舌的评论，针对的是一年前那场对 [ZFS on Linux](https://zfsonlinux.org/) 项目影响很大的内核维护争议。

答完用户真正问的问题后，Torvalds 又对 ZFS 文件系统发表了一通非常错误、非常有害的言论。他说：

> 它（ZFS）从来都更像一个噱头，而不是别的什么。

就这么一句话，Linus Torvalds 就把全球最强大、最流行的文件系统之一超过十五年的开发，说成了“噱头”。

ZFS 被誉为“文件系统的最终之选”。它把文件系统和逻辑卷管理器合为一体，最初由 Sun Microsystems 设计。ZFS 稳定、快速、安全，而且面向未来。它可扩展，能广泛防护数据损坏，支持超大容量：最大文件大小 16 EB（艾字节），最大存储 256 千万亿泽字节（译注：原文为 256 Quadrillion Zettabytes，单位表述疑有误），文件系统（数据集）和文件数量都不受限。它还支持高效数据压缩、快照与写时复制克隆、持续完整性检查与自动修复、RAID-Z、原生 NFSv4 ACL，而且可以非常精确地配置。

ZFS 的两大实现——Oracle 版和 [OpenZFS](https://en.wikipedia.org/wiki/OpenZFS) 项目版——极其相似，这让 ZFS 在类 UNIX 系统中广泛可用。

如维基百科文章所述，OpenZFS 是一个伞形项目，旨在把使用 ZFS 文件系统并致力于改进它的个人和公司汇聚到一起，同时推动 ZFS 以开源方式得到更广泛的使用和开发。OpenZFS 汇集了来自 Illumos、Linux、FreeBSD 和 macOS 平台的开发者，以及众多公司。该项目的总体目标包括：让人们更好地认识开源 ZFS 实现的质量、实用性和可获得性；鼓励围绕改进开源 ZFS 变体的持续努力进行公开交流；确保各 ZFS 发行版的可靠性、功能性和性能保持一致。

[OpenZFS on Linux](https://github.com/zfsonlinux/zfs/commits/master) 是该项目的 Linux 部分，目前有 345 名活跃贡献者、超过 5,600 次提交，而且几乎每天都有新提交。

全球一些最大的 CDN 和数据存储服务，都在 FreeBSD 或 Linux 上运行 ZFS。

还有一次，Linus Torvalds 接受 [TFiR: open source and Emerging Tech YouTube 频道](https://www.youtube.com/watch?v=mysM-V5h9z8) 采访，谈桌面 Linux，又发表了一番惊人言论：Linux 仍未准备好进入桌面，也许 [Chrome OS](https://en.wikipedia.org/wiki/Chrome_OS) 才是这个问题的答案。

这些言论，加上 Linus Torvalds 的其他许多说法，表明 Linux 作为操作系统既没有明确方向，也没有清晰的管理，因为内核开发与 Linux 世界的其余部分彼此隔绝。

一般来说，Linus Torvalds 对企业利益的迅速渗透持相当开放的态度，他对安全性的看法也令人担忧。

2009 年，Linus Torvalds 承认内核开发已经失控：

> 我们越来越臃肿、越来越庞大。是的，这是个问题……呃，我很想说我们有计划……我是说，有时想想挺难过：我们肯定不是十五年前我设想的那种精简、小巧、超高效的内核……内核又大又臃肿，指令缓存的占用很吓人。我是说，这毫无疑问。每次加一个新功能，情况只会更糟。

2014 年的 LinuxCon 上，他说他认为臃肿问题已经好转，因为现代 PC 快多了！

> 这二十年我们一直在把内核撑大，但硬件发展得更快。

这种态度很成问题。

软件臃肿后，不仅更不安全、更容易出错，运行速度也会慢得多。以为硬件变快问题就会消失，这种想法很不成熟。如今我们需要优化软件以降低功耗，需要节约能源、减少污染。

2007 年，内核开发者 Con Kolivas 在接受“为什么我退出”采访时说：

> 内核开发和 Linux 如果有一个最大的问题，那就是开发过程与普通用户完全脱节。你知道的，就是占 Linux 用户群 99.9% 的那些人。与内核开发者沟通，靠的是 Linux 内核邮件列表。说得客气点，Linux 内核邮件列表（lkml）差不多是最吓人的交流论坛了。大多数人根本不敢往列表发邮件，生怕因为经验不足、Bug 报告不当、显得愚蠢或其他什么原因挨骂……我认为大多数内核开发者压根不知道用户空间的问题有多严重。

事实上，Linux 作为操作系统，就是把来自互不相干的项目的一堆应用程序拼在一起。如果你对此不太了解，可以看看 [Linux From Scratch](https://www.linuxfromscratch.org/lfs/view/stable/) 是怎么构建的。

另一篇值得一读、能说明这些问题的文章是 [Linux maintains bugs: The real reason ifconfig on Linux is deprecated](https://blog.farhan.codes/2018/06/25/linux-maintains-bugs-the-real-reason-ifconfig-on-linux-is-deprecated/)，也可以 [PDF](https://unixdigest.com/includes/files/linux-maintains-bugs-the-real-reason-ifconfig-on-linux-is-deprecated.pdf) 形式阅读。

所有这些都与 BSD 衍生版截然不同，也就是 [FreeBSD](https://www.freebsd.org/)、[OpenBSD](https://www.openbsd.org/)、[NetBSD](https://www.netbsd.org/) 和 [DragonFly BSD](https://www.dragonflybsd.org/)，因为每个项目都完全独立——可以说是“内部开发”。内核、标准 C 库、用户空间工具等，都属于操作系统的基本系统，而不是从一堆外部来源拼凑出来的。

2005 年的一次采访中，[OpenBSD 创始人 Theo de Raadt](https://en.wikipedia.org/wiki/Theo_de_Raadt) 这样说：

> 我相信大家现在都知道，Linux 只是内核，而 OpenBSD 是完整的 Unix 系统：内核、设备驱动、库、用户空间、开发环境、文档，以及你继续开发所需的所有工具。也就是说，仅从功能完整性来看，它的运作方式根本不像 Linux 发行版，完全不像。
>
> 当我们发现系统必须修改（出于安全或其他原因）时，可以从用户空间改起，经过库，一路改到内核，强制把改动落实下去。接口想怎么改就怎么改。我们可以快速行动。有时改动甚至会破坏原有的可执行文件；但如果必要，我们可以选择这么做。
>
> 这给了我们极大的灵活性，可以快速前进。如果某个设计有误，而修复它又不止涉及内核，我们会在正确的地方修改所有需要的部分，把问题解决掉。我们不需要在不该动的地方打补丁来绕开问题。

## Linux 正受到企业利益的强烈影响 {#linux-正受到企业利益的强烈影响}

Linux 发行版是一堆工具的组合，而这些工具由不同的人群编写，彼此的利益和优先事项往往相互冲突。GNU/Linux 操作系统又如此碎片化，整个项目被商业利益推来推去，正迅速失控。

即便是最优秀的 GNU/Linux 发行版，如 Debian GNU/Linux 和 Arch Linux，虽仍主要由开源社区驱动，也无法幸免。它们不仅依赖高度碎片化的工具，部分开发者还受雇于一些大型商业公司。

我在文章 [The real motivation behind systemd](https://unixdigest.com/articles/the-real-motivation-behind-systemd.html) 中写过，开发 systemd 的主要原因是 Red Hat 在嵌入式设备上的财务利益，主要是美国军方和汽车工业。systemd 最初是作为一款新的 init 系统发布的，但它慢慢长成了 Poettering 所说的“为 Linux 操作系统提供基础构建模块的软件套件”。

在一次对红帽 CEO Jim Whitehurst 的 [采访](https://linux.slashdot.org/story/17/10/30/0237219/interviews-red-hat-ceo-jim-whitehurst-answers-your-questions) 中，他表示：

> 我们与全球最大的嵌入式供应商合作，尤其是在电信和汽车行业，这些行业最看重稳定性和可靠性。他们很容易就适应了 systemd。

我对 systemd 的“init”部分没有异议，但 systemd 早已不只是 init 系统。它最大的问题在于：推动它持续开发的是公司的财务利益，而不是开源社区的利益。因此，恕我直言，像 Debian 和 Arch Linux 这样的主要 Linux 发行版采纳 systemd，是个很大的错误。由于 systemd 的复杂性，它们几乎把自己送进了“供应商锁定”的境地。

这纯属推测，但我也得承认，我怀疑 systemd 是往 Linux 操作系统里引入安全漏洞的一个平台。当然，这些漏洞看起来都像普通的“编程错误”，可其中一些与 [OpenSSL Heartbleed 漏洞](https://en.wikipedia.org/wiki/Heartbleed) 颇为相似。而在开源软件里，用“编程错误”来制造 [后门和其他问题](https://www.youtube.com/watch?v=fwcl17Q0bpk)，是众所周知的策略。自 2015 年以来，systemd 有 [大量已确认、公开挂着、仍未修复的 Bug](https://github.com/systemd/systemd/issues?page=1&q=is%3Aissue+is%3Aopen+label%3A%22bug+%F0%9F%90%9B%22)，可开发者不去修，反而不断往 systemd 里添加新功能。

另一家深刻影响 Linux 世界的公司是谷歌。谷歌开发了安卓和 Chrome OS，两者都是基于 Linux 内核的操作系统。Chrome OS 衍生自 Chromium OS，并以 Google Chrome 浏览器作为主要用户界面。

Chrome OS 被视为微软的竞争对手：它直接与 Microsoft Windows 竞争，又因为依赖云计算，间接冲击微软的文字处理和电子表格应用。而这正是 Chrome OS 的核心问题之一：它高度依赖谷歌的云基础设施。

谷歌已成为最具争议的 [公司之一](https://en.wikipedia.org/wiki/Google#Criticism_and_controversy)。它本质上是一家广告公司，因操控搜索结果和极强的用户跟踪能力而闻名——这主要拜“现代”网站开发者所赐，他们无知地往自己网站里塞 Google Analytics。

[Linus Tech Tips](https://www.youtube.com/watch?v=YNp4OqdxHWI) 在 2019 年 8 月发布的一个 YouTube 视频中，Linus Sebastian 演示了互联网跟踪如何运作，以及它如何影响你搜索商品时报出的价格。

请注意，该视频最初由 Private Internet Access 赞助，而 Kape Technologies 后来收购了这家公司；Kape 以通过自家软件散布恶意软件、手段下作而闻名。**不要使用 Private Internet Access！**

Cloudflare 是另一家影响着开发各领域的美国网络基础设施公司。它提供的服务实际上位于网站访问者与 Cloudflare 用户的托管服务提供商之间，充当网站的反向代理。因此，Cloudflare 成了互联网最大的毒瘤之一。

systemd 开发者已经把 Cloudflare、Quad9 和谷歌集成进 systemd-resolved 的核心，如今你得手动去关掉它们（opt-out）。

Red Hat（IBM）借 systemd 不断扩大影响力，已成功把大多数主要 Linux 发行版引向一个与许多管理员和用户期望相反的方向。

## BSD 才是理想选择 {#bsd-才是理想选择}

[伯克利软件发行版](https://en.wikipedia.org/wiki/BSD_%28operating_system%29)（BSD）原本是一个基于 Research Unix 的操作系统，由加州大学伯克利分校的计算机系统研究小组（CSRG）开发和发布。今天，BSD 通常指它的衍生系统，如 [FreeBSD](https://www.freebsd.org/)、[OpenBSD](https://www.openbsd.org/)、[NetBSD](https://www.netbsd.org/) 和 [DragonFly BSD](https://www.dragonflybsd.org/)。这些项目是真正的操作系统，而不只是内核，它们也不是“发行版”。

Linux 发行版，例如 Debian 和 Arch Linux，得把所有必需的软件凑到一起，才能构建出完整的 Linux 操作系统。它们需要 [Linux 内核](https://www.kernel.org/)、[GNU 工具和库](https://www.gnu.org/gnu/linux-and-gnu.html)、[init 系统](https://en.wikipedia.org/wiki/Init)，以及一定数量的第三方应用，才能形成一个可用的操作系统。

相比之下，BSD 系统既是内核，也是完整的操作系统。例如，FreeBSD 同时提供 FreeBSD 内核和 FreeBSD 操作系统，且作为一个单一项目维护。

BSD 不属于任何个人或公司。它由全球一群技术精湛、全心投入的贡献者共同创建和发布。

企业也会使用 BSD，并为其做贡献。公司可以开发自己的 BSD 版本，例如索尼电脑娱乐公司为 PlayStation 3、PlayStation 4 和 PlayStation Vita 游戏主机所做的版本。但 BSD 本身就是完整的操作系统，而且每个 BSD 项目都由开源爱好者和社区维护、开发，而不是像 Red Hat 这样的公司，所以 BSD 项目是真正独立的。

BSD 这样组织，带来的一个结果是：你的操作系统里不会出现那些离谱的、默认开启、要你手动关闭的“间谍软件”设置。

相反，BSD 项目由技术娴熟、充满热情、关心操作系统设计、安全和隐私的人开发和推动。因此你会发现，连通过包管理器安装的第三方软件也常被打上补丁，去掉这些问题，例如 [OpenBSD 在 Firefox 中禁用 DNS over HTTPS](https://undeadly.org/cgi?action=article;sid=20190911113856)。

这一切还带来另一大好处：BSD 项目周围的社区成员往往经验丰富、乐于助人，而且大多很友善。

不同的 Linux 发行版，如 Debian 和 Arch Linux，甚至当年的 Red Hat Linux，都是非常优秀的项目。项目由热情而非利润驱动时，质量往往更高；一旦改由利润驱动，质量常常就会下滑。这很自然，因为利润驱动的动机与热情驱动完全不同。

微软 Windows 能在桌面端取得成功，并不是因为人们认为 Windows 是个优秀的操作系统。我见过的任何理智、有经验的系统管理员或 IT 支持人员都不会这么认为。真正的功臣是微软极具攻击性的营销策略。

虽然 BSD 项目确实会从公司获得代码和偶尔的资金支持，但推动它们的是热情，而不是利润。这主要意味着决策经过深思熟虑，不会为了利润在隐私或安全上妥协，而不像如今的 Linux。

## 许可问题 {#许可问题}

GPL 对开发者要求更严格，是一种 [开源反模式](https://www.youtube.com/watch?v=Pm8P4oCIY3g&t=37m05s)：它强制公开所有修改过的源代码，还阻碍其他开源项目整合进来。例如，GPLv2 就妨碍了 [DTrace](https://en.wikipedia.org/wiki/DTrace) 和 [ZFS](https://en.wikipedia.org/wiki/ZFS) 集成进 Linux。

另一方面，BSD 开发者没有这种限制。制造商开发新设备时，可以选择 BSD 而不是 Linux 作为操作系统；这样一来，如果想保留代码修改，他们就可以不公开。

GPL 听起来似乎更好：凭什么让公司白白“偷走”我们的开源代码、做成专有产品，什么都不回馈？但事情没那么简单。

更多信息请参见我的文章 [GPL 的一些问题](https://unixdigest.com/articles/some-of-the-problems-with-the-gpl.html)。

## 是时候全面迁移到 BSD 了 {#是时候全面迁移到-bsd-了}

大约在 1998 年，我开始把家里、公司和客户的所有服务器与桌面操作系统从 Microsoft Windows 换成 Linux，先是用 Red Hat Linux，后来改用 Debian。之所以这样做，是因为我做了大约十年微软 Windows 服务器和工作站的支持工作，发现 Linux 更安全、更稳定，而且是开源的，调试和控制起来往往也容易得多。

1999 年末，[我发现了 FreeBSD](https://unixdigest.com/articles/freebsd-is-an-amazing-operating-system.html)，后来又陆续在服务器和工作站上部署 FreeBSD 和 OpenBSD。

那时候，Linux 对硬件的支持通常比 BSD 好，所以我用 Linux 多于 BSD。硬件很贵，买的时候也不总能按自己想运行的系统来挑。今天不一样了，BSD 系统一般都能很好地支持现代硬件。

我仍然喜欢 Linux，但我不想再担心 Lennart Poettering（现为微软员工）接下来会搞出什么垃圾。我也不想再操心内核里塞进来的各种臃肿功能，比如内核 [强行适配 DRM](https://patchwork.kernel.org/patch/10084131/)。我基本上不想再担心下一个问题会是什么。默认的选项和决定都应该是合理的，而不是默认开启、要你事后去关！

最后但同样重要的是，BSD 系统不只是让你不必担心这些问题，它们本身就是非常优秀的操作系统！

可以看看我其他一些关于 BSD 的文章和教程：

- [FreeBSD 是一款了不起的操作系统](https://unixdigest.com/articles/freebsd-is-an-amazing-operating-system.html)
- [选择 FreeBSD 而非 GNU/Linux 的技术原因](https://unixdigest.com/articles/technical-reasons-to-choose-freebsd-over-linux.html)
- [OpenBSD 很棒](https://unixdigest.com/articles/openbsd-is-fantastic.html)
- [如何设置 FreeBSD 并打造美化桌面 - 第 1 部分 - 基础设置](https://unixdigest.com/tutorials/how-to-setup-freebsd-with-a-riced-desktop-part-1-basic-setup.html)
- [如何设置 FreeBSD 并打造美化桌面 - 第 2 部分 - Xfce](https://unixdigest.com/tutorials/how-to-setup-freebsd-with-a-riced-desktop-part-2-xfce.html)
- [如何设置 FreeBSD 并打造美化桌面 - 第 3 部分 - i3](https://unixdigest.com/tutorials/how-to-setup-freebsd-with-a-riced-desktop-part-3-i3.html)
- [OpenBSD 路由器指南](https://openbsdrouterguide.net/)

## 其他相关链接 {#其他相关链接}

- [FreeBSD 提交者 Allan Jude 讨论 FreeBSD 的优势以及他在维护数百万服务器中所扮演的角色](https://www.hostingadvice.com/blog/freebsd-project-under-the-hood/)（自 2016 年与 Allan Jude 的访谈以来，FreeBSD 已经有了显著发展）
- [为什么选择 FreeBSD？](https://www.freebsd.org/advocacy/whyusefreebsd.html)
- [FreeBSD 不是 Linux 发行版](https://www.youtube.com/watch?v=ps67ECyh0sM)（YouTube）
- [The FreeBSD Journal](https://www.freebsdfoundation.org/journal/browser-based-edition/)
- [The OpenBSD Journal](https://undeadly.org/)
- [BSD 家族树](https://svnweb.freebsd.org/base/head/share/misc/bsd-family-tree?view=co)
- [EuroBSDcon YouTube 播放列表](https://www.youtube.com/user/EuroBSDcon/playlists)

>我发布这篇文章的[第一部分](https://unixdigest.com/articles/why-you-should-migrate-everything-from-linux-to-bsd.html)后，它又被贴到了 Hacker News、Reddit 和 Lobsters 上，一位叫“harryruhr”的人也在他的博客上写了回应，标题是 [“是否应该从 Linux 迁移到 BSD？这取决于情况。”](https://fediverse.blog/~/AllGoodThings/should-you-migrate-from-linux-to-bsd-it-depends)。回应中，harryruhr 提出了几个错误论点，我觉得有必要回应一下。

## 分裂问题 {#分裂问题}

针对我提出的“Linux 是分裂的”观点，harryruhr 写道：

> 是的，确实分裂。但如今 BSD 也一样。单说三个“传统”BSD——FreeBSD、NetBSD 和 OpenBSD——它们在技术和目标上就彼此差异很大。此外还有“新”的 BSD 分支，如 Dragonfly、MidnightBSD、HardenedBSD 等。Distrowatch.com 列出了 18 个不同的 BSD“发行版”。作者极力称赞的 ZFS 文件系统，只在 FreeBSD 及其近亲上可用，而且基于“ZFS on Linux”，在 NetBSD 或 OpenBSD 上并没有。

这根本不对。FreeBSD 是最早从 Sun Microsystems 移植 ZFS 的独立操作系统之一。ZFS on Linux 出现得晚得多，后来演变成 OpenZFS，而 OpenZFS 如今已成为所有 [FOSS](https://en.wikipedia.org/wiki/Free_and_open-source_software) ZFS 贡献者之间的重要协作项目。来自 Linux、FreeBSD、NetBSD、Illumos 等平台的开发者，现在都在为这个项目贡献代码。

Linux 之所以分裂，是因为内核、GNU 工具、库以及其他所有部分都是完全独立的项目。这些项目之间实际上毫无关系，而你要得到一个完整的 Linux 操作系统，又必须把它们以某种形式“粘”在一起——各 Linux 发行版干的正是这件事。

GNU 项目甚至从 1990 年起就在开发自己的内核 [GNU Hurd](https://en.wikipedia.org/wiki/GNU_Hurd)，最初是打算用它取代 Unix 内核。Linux 内核只是一个便捷途径：Hurd 内核当时还没完成，人们需要尽快有一个可用的操作系统。

BSD 根本不存在分裂问题：它们各自都是完整的操作系统，也都是独立项目，各有内核、基础工具等等。这些项目目标不同，同属 BSD 内核的家族树，偶尔也共享代码，但除此之外彼此独立。如果 FreeBSD 或 NetBSD 停止开发，OpenBSD 丝毫不会受影响，反之亦然。

Dragonfly BSD 也是如此。Matthew Dillon 在 1994 到 2003 年间是 FreeBSD 开发者。2003 年他分叉了 FreeBSD，因为他认为 FreeBSD 采用的线程和对称多处理技术会导致性能和维护问题。其他 FreeBSD 开发者不同意他的看法，于是他创建了 DragonflyBSD。但 DragonflyBSD 如今也已经是完全独立的操作系统和项目。

所有这些 BSD 项目仍然是完整、独立的操作系统。它们不是由来自不同项目的独立组件拼凑而成的。

至于 MidnightBSD、HardenedBSD 以及类似项目，它们同样与分裂无关。这些项目大多基于 FreeBSD：拿 FreeBSD 配上不同的应用，或者给内核打补丁等等。这和分裂没有关系。

如果 BSD 项目像 GNU/Linux 那样分裂，那么 BSD 内核应该由一个独立项目开发，基础工具再由另一个独立项目开发。只有把这些独立、分裂的部分“粘”在一起，系统才能工作。

这就是 GNU/Linux 操作系统的分裂特性与 BSD 操作系统之间的区别。

## 关于被劫持的问题 {#关于被劫持的问题}

针对我提出的“Linux 被劫持了”这一观点，harryruhr 写道：

> 作者说，大型“有争议”的公司在影响 Linux 的发展。这也许是事实，但 FreeBSD 的情况真的更好吗？
>
> FreeBSD 社区一有机会就自豪地宣称，Netflix 用 FreeBSD 来分发内容。此外，Netflix 还是 FreeBSD 内核最大的商业贡献者之一。可在 FreeBSD 桌面上，仍然无法原生观看 Netflix。如果这一点，再加上他们散布 DRM 内容，都还不能让 Netflix 算作最有争议的公司之一，那我就不知道什么算“有争议”了。当然，还有几十个基于 FreeBSD 的商业和专有产品，它们不让用户享受自由软件的好处。

确实，Netflix 是 FreeBSD 最大的商业贡献者之一，但这与 Linux 世界里的“劫持”毫无关系。Netflix 在 FreeBSD 上做的所有改进都会回馈给项目，所有性能优化也都已贡献回来，这对 FreeBSD 极有益。

但 Netflix 并没有试图影响 FreeBSD 项目，也没有试图“劫持”FreeBSD。他们也没有开发一个新的 init 系统，事后却宣称[它其实不是 init 系统](https://unixdigest.com/includes/files/gnomeasia2014.pdf)，而是一个“**永远未完成、永远不完整、却一直在跟踪技术进展**”的东西，不断膨胀、不断扩张。

Netflix 的一名员工 drewg123 在 Hacker News 上提供了如下[相关信息](https://news.ycombinator.com/item?id=22106424)：

> 在 Netflix，我所在的较大工作组里至少有七名 FreeBSD 提交者，还有一名核心团队成员（我肯定漏掉了一些人，抱歉！）。我们还（以特定合同）聘用了许多其他提交者和核心团队成员。
>
> 与雅虎不同，我们要对 Netflix 的商业目标负责：在提升流媒体用户体验的同时，维持或降低内容分发成本。这些目标常常与 FreeBSD 的目标高度一致，我们也做出了大量贡献（async sendfile、kTLS、未映射的 mbufs、epoch 稳定化、NUMA 工作、RACK TCP、BBR TCP、TCP pacing，以及许多我一时想不起来的东西）。

至于 Netflix 提供的服务、那些只能用其专有应用播放的所谓 DRM 内容，以及其他基于 FreeBSD 的专有项目，都对 FreeBSD 没有影响，也与“劫持”毫无关系。这些项目没有一个影响到 FreeBSD。

所以可以说，FreeBSD 的情况确实好得多。

## 关于“理性人在哪里”的问题 {#关于-理性人在哪里-的问题}

针对我提出的“BSD 是理想选择”（我最初的标题是“BSD 是理性人所在之地”，缘由是 systemd 在 Linux 世界的广泛采用）的观点，harryruhr 写道：

> 作者说：“BSD 项目维护整个操作系统，而不仅仅是内核。”确实，BSD 不只是内核，还有用户空间程序。但 BSD 操作系统自带多少“用户空间”程序，完全由 BSD 开发者决定。通常只带最基本的工具，其余得用 Ports 和软件包，这与在 Linux 发行版里用包没什么不同。例如 FreeBSD 的基本系统连 Xorg 都没有，你得用“pkg install xorg”从软件包装。原本属于集成系统的一部分被移出基本系统、变成单个包，这种情况也并不少见。

我觉得这种说法有点诱导性。

在 FreeBSD 上，Xorg 不在基本系统里，只能从第三方项目安装；但这件事不能拿来和 GNU/Linux 操作系统的碎片化现实相提并论，两者毫无关系。

我的文章讲的是 GNU/Linux 操作系统与各 BSD 操作系统相比所体现的碎片化特性，而不是基本安装里带了多少第三方应用。

harryruhr 接着写道：

> 最“完整”的系统确实是 OpenBSD，它不仅自带 X（Xenocara），还有自己的 MTA（OpenSMTPd）和 Web 服务器（OpenBSD httpd），这使 OpenBSD 基本系统很适合做承担基本任务的服务器。当然，除了 xterm、xcalc 和三种窗口管理器（twm、fvwm、cwm）之外，也没带多少“图形化”程序。如果你想要网页浏览器或像样的邮件程序，就得从软件包安装。

OpenBSD 中的 X、OpenSMTPd、httpd 以及其他应用程序，与操作系统本身没有关系。无论把这些应用放进基本系统还是留在外面，都不改变一个事实：即使没有这些部分，OpenBSD 仍是一个完整的操作系统。

这些应用程序并不会让 OpenBSD 比 FreeBSD“更像一个操作系统”。它们只是让 OpenBSD 的基本安装自带更多应用而已。

OpenBSD 项目之所以把更多应用纳入基本安装，是因为它极其重视安全。开发者想把这些应用和基本安装放在一起，以掌控它们的开发方式和运行方式。于是，这些应用就成了 OpenBSD 的组成部分。

FreeBSD 或 NetBSD 也可以在基本安装里提供大量应用，但对这些项目来说，这样做没有意义。

事实是，这些应用并不影响操作系统的完整性。反过来，如果没有内核，或者没有“用户空间”工具，那就什么都没有了。这就是 GNU/Linux 的现实！

## 关于许可的问题 {#关于许可的问题}

harryruhr 接着写道：

> 关于“BSD 还是 GPL”的讨论，和这些许可证本身一样古老。支持也好，反对也好，都有合理的论点。就我个人而言，只要是自由软件，我并不在意。至于说 GPL 会让软件受利润而非善意驱动，这个论点并不令人信服。

我认为，真正关心“自由软件”的人——也就是关心开源软件能自由分发和开发的人——应当更深入地想想这个问题。三十多年的经验表明：当靠利润驱动的公司依赖某款 GPL 授权软件、却又无法掌控它时，它们会变得多么善于操纵。

而采用 BSD 许可证，公司不必靠政治手段或操纵来影响软件开发，直接拿走软件、想怎么用就怎么用。

## 关于迁移的问题 {#关于迁移的问题}

最后，harryruhr 针对使用 BSD 而非 Linux 的理由写道：

> 但除了“只用自由软件”这一理由之外，其他理由应该纯粹是技术性的。像“BSD 是完整系统，Linux 只是内核”或者“Linux 受利润驱动，BSD 受善意驱动”这类过时的论点，实际上已经站不住脚了。

通常，我会完全同意“选择某个操作系统的理由应该只有技术原因”这一观点。然而，现实已经不再如此；我提出的论点并不过时，恰恰相反。

也请看看我的文章：[以政治理由批评技术是否合理？](https://unixdigest.com/articles/is-criticizing-tech-on-political-grounds-valid.html)

微软 Windows 10 可能是某些特定应用或硬件的唯一可用操作系统，但这并不意味着你就该为了用它而在重大隐私问题上作如此大的妥协，再用一个技术理由为这个决定开脱。垃圾终究有个限度。

最近 [Linux 内核强行引入 DRM](https://patchwork.kernel.org/patch/10084131/)，再加上 Linus Torvalds 几次脱离现实的言论，以及他对 Linux 世界许多重要问题的完全无视——他显然不在意公司如何影响内核开发——Linux 内核的未来看起来并不乐观，无论从隐私还是安全角度看都是如此。

除非你愿意每次 Linux 内核发布都靠打补丁来解决问题，否则你需要一个可行的替代方案。这个方案里，开发内核的人对项目要走的路有清晰认识，而这条路不会拿隐私、安全或其他重要问题做妥协。

当然，任何项目中总会有分歧，但 FreeBSD 开发者之间的分歧，和那些为了利润而试图或多或少“劫持”项目的公司并不相同。

