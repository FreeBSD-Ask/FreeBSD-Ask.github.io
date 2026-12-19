+++
title = "采访 FreeBSD 基金会执行董事 Deb Goodkin"
template = "page.html"
weight = 104
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/interview-with-deb-goodkin-executive-director-of-the-freebsd-foundation.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/interview-with-deb-goodkin-executive-director-of-the-freebsd-foundation"
edit_path = "2023-nian-9-yue-yi-qian/interview-with-deb-goodkin-executive-director-of-the-freebsd-foundation.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "升级到 FreeBSD 13.2 的十大理由", path = "@/articles/2023-nian-9-yue-yi-qian/top-ten-reasons-to-upgrade-to-freebsd-13.2.md" }
next = { title = "我们使用开源的 FreeBSD 作为企业操作系统的 5 个原因", path = "@/articles/2023-nian-9-yue-yi-qian/5-reasons-we-use-open-source-freebsd-as-our-enterprise-os.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "采访 FreeBSD 基金会执行董事 Deb Goodkin\n采访 FreeBSD 基金会执行董事 Deb Goodkin { 采访 freebsd 基金会执行董事 deb goodkin} 原文链接： 译者：ykla & ChatGPT 致力于开源：“FreeBSD 是以民主方式运作的开源项目中规模最大、历史最悠久的之一。” 我们采访了 FreeBSD 基金会执行董事 Deb Goodkin，请她谈谈 FreeBSD 这个自由、开源的类 Unix 操作系统。三十年过去，FreeBSD 提供了什么，有哪些成功故事，未来又将走向何方？ devmio: 我们的读者可能对 FreeBSD 不太熟悉，请你简要介绍一下它。 Deb Goodkin: FreeBSD 是以民主方式运作的开源项目中规模最大、历史最悠久的之一。它是自由、类 Unix 的操作系统，源自 Research Unix，经 Berkeley 软件发行版（BSD）传承而来——BSD 也被称为“伯克利 Unix”。该项目在 30 年多以前的 1993 年 6 月 19 日正式定名 FreeBSD。与其他开源操作系统不同，FreeBSD 基础系统是一个集成式操作系统发行版，由单一团队作为一个整体开发并发布。目前有 400 多名活跃开发者和数千名贡献者共同支持 FreeBSD 项目。FreeBSD 可在 32 位和 64 位 Intel / AMD x86、32 位和 64 位 Arm、RI\n采访 FreeBSD 基金会执行董事 Deb Goodkin {#采访-freebsd-基金会执行董事-deb-goodkin}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 采访 FreeBSD 基金会执行董事 Deb Goodkin {#采访-freebsd-基金会执行董事-deb-goodkin}


- 原文链接：<https://devm.io/open-source/freebsd-open-source-goodkin>
- 译者：ykla & ChatGPT

  
>**致力于开源：“[FreeBSD](https://www.freebsd.org/) 是以民主方式运作的开源项目中规模最大、历史最悠久的之一。”**

我们采访了 FreeBSD 基金会执行董事 Deb Goodkin，请她谈谈 FreeBSD 这个自由、开源的类 Unix 操作系统。三十年过去，FreeBSD 提供了什么，有哪些成功故事，未来又将走向何方？

**devmio:** 我们的读者可能对 FreeBSD 不太熟悉，请你简要介绍一下它。

**Deb Goodkin:** FreeBSD 是以民主方式运作的开源项目中规模最大、历史最悠久的之一。它是自由、类 Unix 的操作系统，源自 Research Unix，经 Berkeley 软件发行版（BSD）传承而来——BSD 也被称为“伯克利 Unix”。该项目在 30 年多以前的 1993 年 6 月 19 日正式定名 FreeBSD。与其他开源操作系统不同，FreeBSD 基础系统是一个集成式操作系统发行版，由单一团队作为一个整体开发并发布。目前有 400 多名活跃开发者和数千名贡献者共同支持 FreeBSD 项目。FreeBSD 可在 32 位和 64 位 Intel / AMD x86、32 位和 64 位 Arm、RISC-V、PowerPC CPU，以及 Amazon AWS、Microsoft Azure 和 Google Cloud Platform 等云服务商上运行。已部署的系统数以千万计。

FreeBSD 的独特之处，在于它遵循“最少惊讶原则”。沿着“不破坏正常运行的事物”这条开发路线，它没有充分理由就不会更改。这样，用户在早期版本中学到的知识和经验，到后续版本仍然管用。

许可证也是 FreeBSD 吸引力的关键一环。该操作系统采用不限制复制与分发的 BSD 许可证，比其他开源替代方案限制更少。这种许可自由允许包含并分发纯二进制的发行版，使 FreeBSD 特别适合嵌入式平台。

**devmio:** 今年夏天，开源的 FreeBSD 操作系统迎来 30 岁生日。未来几年，开发者可以期待这个项目带来什么？

**Deb Goodkin:** 开发者和用户会看到桌面与硬件支持方面的改进，上手 FreeBSD 会更容易。我们正着力改善新用户体验：改进文档和入门说明，并通过 FreeBSD 视频和操作指南等，为想学 FreeBSD 的人提供更多教育与培训机会。我们也在努力把更多测试能力自动化，以便快速测试变更，降低引入新错误的风险。

>**FreeBSD 以“最少惊讶原则”为特点。沿着“不破坏正常运行的事物”这条开发路线，它没有充分理由就不会更改。**

**devmio:** 你认为 FreeBSD 为什么能有这样的持久力？技术或开源社区生态中的哪些因素保证了它的受欢迎程度？

**Deb Goodkin:** 这个项目之所以长寿，有多方面原因。其中最重要的两个因素是 BSD 许可证和扁平的开发模式。如前所述，限制较少的许可证对想在 FreeBSD 上构建产品和服务、又不想担心 GPL 之类问题的人很有吸引力。扁平开发模式意味着没有层层管理者拖慢更改进入代码树的过程。项目的标准仍然很高，但提交自己的更改反而可能更容易。

同样地，FreeBSD 是最早建立领导体系和组织体系的开源项目之一，这些措施帮助它得以长久存在。例如，它率先使用版本控制和 Bug 报告系统来简化开发流程。它也是第一个通过选举产生核心领导团队、而非由一人领导的项目。核心团队负责从确定项目战略方向到解决冲突的一切事务。

前面提到的“最少惊讶原则”，也让 FreeBSD 对个人和公司都有吸引力：他们要靠稳定性和便于升级来维护自己的产品和服务，而这些产品和服务又以某种方式包含了 FreeBSD。

最后，FreeBSD 社区容易接近、待人友好，有着浓厚的指导文化。事实上，许多最初的开发者仍然参与其中，并乐于帮助他人踏上 FreeBSD 之旅。

**devmio:** FreeBSD 技术在实际应用中有哪些最有趣的用例？

**Deb Goodkin:** 因为性能高、安全性好、网络功能先进，FreeBSD [无处不在](https://en.wikipedia.org/wiki/List_of_products_based_on_FreeBSD)。互联网服务器、嵌入式设备、防火墙等众多领域都有它的身影，这里仅举几例。不过，一些值得注意的应用案例包括：

- 倍福
倍福依托成熟的 PC 控制技术，构建开放式自动化系统。其产品 TwinCat/BSD 用于驱动技术、自动化软件、无控制柜自动化和机器视觉硬件等领域。TwinCat/BSD 把倍福专有的 TwinCat 运行时与 FreeBSD 结合在一起。他们最初用的并不是 FreeBSD；由于 Windows CE 即将停止支持，倍福需要一个非 GPL、稳定又安全、能支持全系列硬件的操作系统，FreeBSD 正好符合要求。

- CHERI/Morello
CHERI 是“Clean Slate Trustworthy Secure Research and Development”（CTSRD - 发音为“custard”）项目的一部分。这是一个由 [SRI International 计算机科学实验室](https://www.csl.sri.com/) 和 [剑桥大学计算机实验室](https://www.cst.cam.ac.uk/) 联合开展的研究项目，得到 DARPA（CHERI 属于 DARPA 的 CRASH、MRC 和 SSITH 计划）、Google 和 Arm 的支持。CHERI 旨在防范 C、C++ 等系统编程语言中的内存安全漏洞。通过改变架构接口，CHERI 在硬件层面强制执行内存保护。FreeBSD 是他们所原型化的完整软件栈的一部分。如今，通过 Arm 的 Morello 处理器设计，CHERI 只能限量获得。在英国政府“Digital Security by Design”计划的协调下，CHERI 与 Morello 共同营造出一个不断壮大的硬件内存安全生态。应用案例包括 CHERI WASM、Cloud Native CHERI 和 AutoCHERI。

- Netflix
FreeBSD 支撑着 Netflix 全球内容分发网络 Open Connect 的各个组成部分；这个网络把 Netflix 的电视节目和电影送到全球会员手中。借助这些由 FreeBSD 驱动的 Open Connect 设备，Netflix 用单路 x86 服务器和内核 TLS 加密，就实现了惊人的性能（单台 OCA 达 400 Gb/s）。

>**这个社区容易接近、待人友好，有着浓厚的指导文化。事实上，许多最初的开发者仍然参与其中，并乐于帮助他人踏上 FreeBSD 之旅。**

**devmio:** 你认为开发者圈子里对 FreeBSD 存在哪些误解？

**Deb Goodkin:** 是的。很多人以为 FreeBSD 只是又一个 Linux 发行版。两者确有相似之处，但 FreeBSD 直接源自 Unix；Linux 则是作为 Minix 的开源替代品而建立的，Minix 当时是专有的类 Unix 操作系统。

有些人认为 FreeBSD 对变化不像其他开源操作系统那样开放。不过，FreeBSD 一直在随着技术变化而演进。无论是转向 Git 还是着力改进开发者工具，项目一直在审视技术格局，判断什么最符合操作系统与社区的目标。

我们也有长期贡献者仍在参与项目，同时不断吸引新开发者。除了制作培训资料和入门指南，FreeBSD 基金会还在各种活动中招募新人，提供实习机会，并参与 Google Summer of Code，帮助社区持续壮大。

**devmio:** 对想开始使用 FreeBSD 或参与其发展的开发者，你有什么建议？

**Deb Goodkin:** 对想开始使用 FreeBSD 的人，[FreeBSD 基金会网站上有许多资源](https://freebsdfoundation.org/freebsd-project/resources/)，包括安装指南、操作指南、FreeBSD Fridays 系列中一小时的入门讲座，以及社区创作内容的链接，比如 [RoboNuggie 的 YouTube 频道](https://www.youtube.com/c/robonuggie)。如果你想更深入地参与开发，我们最常推荐的做法是从给文档提交一处修改开始，浏览 [PR（问题报告）](https://www.freebsd.org/support/bugreports/) 列表并修复一些 bug，或者帮忙维护、添加 Port。我们还建议看看项目的新手页面。最后，FreeBSD 的 [邮件列表](https://www.freebsd.org/community/mailinglists/)、IRC 和 [Discord](https://wiki.freebsd.org/Discord) 频道里，也有许多与社区互动的机会。

>**因为性能高、安全性好、网络功能先进，FreeBSD 无处不在。互联网服务器、嵌入式设备、防火墙等众多领域都能见到它。**

**devmio:** 你认为最近开始的其他开源项目在 30 年后会蓬勃发展吗？

**Deb Goodkin:** 考虑到当今技术演进的速度，这个问题很难回答。我首先想到的是 RISC-V 开源指令集架构（ISA）。创建一种开放的 RISC 架构，让任何人都能把软件移植到任何微处理器，并能免费开发硬件，这本身就是开创性的。FreeBSD 项目是第一家正式在源码树中支持 RISC-V 架构的操作系统供应商；作为 RISC-V International 的成员，FreeBSD 基金会也认可让 FreeBSD 进入这一技术领域的重要性。

非常感谢你回答我们的问题！

---

Deb Goodkin 是 FreeBSD 基金会的执行董事，这是一个致力于支持 FreeBSD 项目和社区的非营利组织。早年，她曾在存储相关公司担任工程职务，包括 IBM、Maxtor 和 Connor Peripherals。Deb 自 2005 年以来一直在该基金会工作。她拥有加利福尼亚大学圣地亚哥分校的计算机工程学士学位（BSCE）和圣塔克拉拉大学的电子工程硕士学位（MSEE）。
