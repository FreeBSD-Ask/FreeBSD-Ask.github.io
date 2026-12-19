+++
title = "为什么要为开源项目选用类 BSD 许可证？"
template = "page.html"
weight = 39
date = 2026-12-15T21:43:42+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/wei-shen-me-yao-wei-kai-yuan-xiang-mu-xuan-yong-lei-bsd-xu-ke-zheng.md"
nav_key = "project-articles/wei-shen-me-yao-wei-kai-yuan-xiang-mu-xuan-yong-lei-bsd-xu-ke-zheng"
edit_path = "wei-shen-me-yao-wei-kai-yuan-xiang-mu-xuan-yong-lei-bsd-xu-ke-zheng.md"
updated = "2026-12-15T21:43:42+08:00"
prev = { title = "IPsec VPN", path = "@/project-articles/ipsec-vpn.md" }
next = { title = "编写 GEOM 类", path = "@/project-articles/bian-xie-geom-class.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "为什么要为开源项目选用类 BSD 许可证？\n为什么要为开源项目选用类 BSD 许可证？ { 为什么要为开源项目选用类 bsd 许可证} 原文：Why you should use a BSD style license for your Open Source Project 摘要 { 摘要} 本文主张为软件与数据选用 BSD 风格的许可证，并特别建议以 BSD 风格许可证取代 GPL；它也可读作一篇 BSD 与 GPL 开源许可证的入门介绍与概述。 1. 引言 { 1 引言} 本文为软件与数据采用 BSD 风格的许可证提出理由，具体而言，是建议用 BSD 风格许可证取代 GPL。你也可以把它当作一篇 BSD 与 GPL 开源许可证的入门介绍与概述来读。 2. 开源简史 { 2 开源简史} 早在“开源”（Open Source）一词出现之前，软件就由松散的程序员团体开发并自由交换。从 1950 年代初开始，SHARE 与 DECUS 等组织开发了许多软件，这些软件后来由计算机硬件公司随硬件一同捆绑销售。当时计算机公司做的是硬件生意；任何能降低软件成本、让可用程序变多的做法，都会让这些硬件公司更具竞争力。 这种模式在 1960 年代发生了改变。1965 年，ADR 开发出第一款不依附于硬件公司的授权软件产品。ADR 的竞争对手是 IBM 的一个免费软件包，它最初由 IBM 的客户开发。1968 年，ADR 为软件取得了专利。为\n为什么要为开源项目选用类 BSD 许可证？ {#为什么要为开源项目选用类-bsd-许可证}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n2. 开源简史 {#_2-开源简史}\n3. 从 BSD 许可证的视角看 Unix {#_3-从-bsd-许可证的视角看-unix}\n4. FreeBSD 与 BSD 许可证的现状 {#_4-freebsd-与-bsd-许可证的现状}\n5. GPL 的起源 {#_5-gpl-的起源}\n6. Linux 与 LGPL 的起源 {#_6-linux-与-lgpl-的起源}\n7. 开源许可证与孤儿化问题 {#_7-开源许可证与孤儿化问题}\n8. 许可证做不到的事 {#_8-许可证做不到的事}\n9. GPL 的优势与劣势 {#_9-gpl-的优势与劣势}\n10. BSD 的优势 {#_10-bsd-的优势}\n11. 使用 BSD 许可证的具体建议 {#_11-使用-bsd-许可证的具体建议}\n12. 结论 {#_12-结论}\n13. 参考文献 {#_13-参考文献}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 为什么要为开源项目选用类 BSD 许可证？ {#为什么要为开源项目选用类-bsd-许可证}

- 原文：[Why you should use a BSD style license for your Open Source Project](https://docs.freebsd.org/en/articles/bsdl-gpl/)

## 摘要 {#摘要}

本文主张为软件与数据选用 BSD 风格的许可证，并特别建议以 BSD 风格许可证取代 GPL；它也可读作一篇 BSD 与 GPL 开源许可证的入门介绍与概述。

## 1. 引言 {#_1-引言}

本文为软件与数据采用 BSD 风格的许可证提出理由，具体而言，是建议用 BSD 风格许可证取代 GPL。你也可以把它当作一篇 BSD 与 GPL 开源许可证的入门介绍与概述来读。

## 2. 开源简史 {#_2-开源简史}

早在“开源”（Open Source）一词出现之前，软件就由松散的程序员团体开发并自由交换。从 1950 年代初开始，[SHARE](https://www.share.org) 与 [DECUS](https://web.archive.org/web/20000620163923/http://www.decus.org/) 等组织开发了许多软件，这些软件后来由计算机硬件公司随硬件一同捆绑销售。当时计算机公司做的是硬件生意；任何能降低软件成本、让可用程序变多的做法，都会让这些硬件公司更具竞争力。

这种模式在 1960 年代发生了改变。1965 年，ADR 开发出第一款不依附于硬件公司的授权软件产品。ADR 的竞争对手是 IBM 的一个免费软件包，它最初由 IBM 的客户开发。1968 年，ADR 为软件取得了专利。为阻止他人共享该程序，他们以设备租赁的方式提供软件，费用分摊到产品的整个生命周期。ADR 由此保留了所有权，并能控制转售与再利用。

1969 年，美国司法部指控 IBM 通过把免费软件与自家硬件捆绑来摧毁同行企业。此案的结果是，IBM 解除了软件捆绑，即软件成为独立于硬件的产品。

1968 年，Informatics 推出了第一款商用杀手级应用，并迅速确立了软件产品、软件公司以及极高回报率的概念。Informatics 制定了永久许可证：如今这已是整个计算机行业的标准做法，其要点是所有权从不会转移给客户。

## 3. 从 BSD 许可证的视角看 Unix {#_3-从-bsd-许可证的视角看-unix}

最初的 Unix 实现归 AT&T 所有，而 AT&T 是一家受公众监管的垄断企业，正陷于反垄断官司之中；它在法律上无权把产品销售到软件市场。不过，它可以按介质成本向学术机构提供 Unix。

一次操作系统会议让 Unix 的可用性广为人知，此后各大学迅速采用了 Unix。Unix 能运行在价格亲民的 16 位机 PDP-11 上，并且是用一种已被证明适合系统编程的高级语言写成的，这两点极有帮助。DEC 的 PDP-11 实际上提供了开放的硬件接口，方便客户编写自己的操作系统，而当时这样做很普遍。正如 DEC 创始人 Ken Olsen 那句名言所说：“software comes from heaven when you have good hardware”（有了好硬件，软件自会从天而降）。

Unix 的作者 Ken Thompson 于 1975 年回到母校加州大学伯克利分校（UCB），逐行讲授内核。这最终催生了一个不断演进的系统，即 BSD（Berkeley Standard Distribution，伯克利标准发行版）。UCB 把 Unix 移植到 32 位，加入了虚拟内存，并实现了后来互联网赖以建立的 TCP/IP 协议栈版本。UCB 按介质成本提供 BSD，所用的许可后来被称为“BSD 许可证”。客户先从 AT&T 购买 Unix，再从 UCB 订购 BSD 磁带。

1980 年代中期，一桩针对 AT&T 的政府反垄断案以 AT&T 被拆分告终。AT&T 仍然拥有 Unix，此时已能够出售它。AT&T 展开了激进的许可攻势，当时大多数商业 Unix 都源自 AT&T。

1990 年代初，AT&T 就 BSD 相关的许可违规起诉 UCB。UCB 发现，AT&T 在未致谢、未付费的情况下，把源于 BSD 的许多改进并入了 AT&T 的产品，随后是一场漫长的诉讼，主要在 AT&T 与 UCB 之间进行。在此期间，部分 UCB 程序员着手重写 BSD 中所有与 AT&T 有关的代码。这一项目产生了名为 BSD 4.4-lite 的系统（称为 lite 是因为它并非完整系统，缺少 6 个关键的 AT&T 文件）。

稍后，《Dr. Dobbs》杂志刊出系列长文，介绍一款源自 BSD 的 386 PC 版 Unix，它用 BSD 许可的替换文件补上了 4.4 lite 中缺失的那 6 个文件。该系统名为 386BSD，出自前 UCB 程序员 William Jolitz 之手。它成为今天所有 PC 版 BSD 的最初基础。

1990 年代中期，Novell 购得 AT&T 的 Unix 权利，双方达成一项（当时保密的）协议，终止了诉讼。UCB 随即终止了对 BSD 的支持。

## 4. FreeBSD 与 BSD 许可证的现状 {#_4-freebsd-与-bsd-许可证的现状}

近些年适用于 FreeBSD 的所谓[新 BSD 许可证](https://opensource.org/license/BSD-2-Clause)，实质上是一份声明：你可以对程序或其源代码做任何事，但没有任何担保，作者也都不承担任何责任（基本上，你无法起诉任何人）。这种新 BSD 许可证意在鼓励产品商业化。任何 BSD 代码都可以出售，或被纳入专有产品，而不对你的代码可用性或你未来的行为施加任何限制。

不要将新 BSD 许可证与“公有领域”混为一谈。公有领域中的成果同样可供所有人自由使用，但它没有所有者。

## 5. GPL 的起源 {#_5-gpl-的起源}

Unix 的前途在 1980 年代末与 1990 年代初一片混乱，与此同时，另一项在许可层面意义重大的发展——GPL——也趋于成熟。

Richard Stallman 是 Emacs 的开发者，当时在 MIT 任职，他的实验室从自研系统转向了专有系统。Stallman 发现自己无法合法地对系统做一些小的改进，为此感到不快。（Stallman 的许多同事离职，创办了两家公司，其业务基于 MIT 开发、由 MIT 授权的软件；他们之间似乎对该软件源代码的访问权限存在分歧。）Stallman 设计了一种替代商业软件许可证的方案，称之为 GPL，即“GNU Public License”（GNU 公共许可证）。他还创办了一个非营利基金会——[自由软件基金会](https://www.fsf.org)（FSF），打算开发一整套操作系统，包括所有相关软件，都不受专有许可证的约束。该系统被称为 GNU，意为“GNU is Not Unix”（GNU 不是 Unix）。

GPL 的设计目标是成为标准专有许可证的对立面。为此，对 GPL 程序所做的一切修改都必须回馈给 GPL 社区（其做法是要求程序的源代码对用户可用），任何使用或链接 GPL 代码的程序也必须置于 GPL 之下。GPL 意在阻止软件变成专有软件。正如 GPL 的最后一段所述：

> “This General Public License does not permit incorporating your program into proprietary programs.”
>
> 本通用公共许可证不允许将你的程序并入专有程序。
>
> —— GNU General Public License，见参考文献 1

[GPL](https://opensource.org/license/GPL-3.0) 是一种复杂的许可证，以下是使用 GPL 时的一些经验法则：

- 你可以对软件的分发、支持或文档编写收取任意高的费用，但不能出售软件本身。
- 经验法则指出，若编译某个程序需要用到 GPL 源码，该程序就必须置于 GPL 之下。静态链接 GPL 库的程序必须置于 GPL 之下。
- GPL 要求与 GPL 软件相关的任何专利，都必须许可给所有人免费使用。
- 仅仅把软件聚合在一起，例如把多个程序放在同一张磁盘上，并不算是把 GPL 程序包含进非 GPL 程序。
- 程序的输出不算作衍生作品。这使得 gcc 编译器可以在商业环境中使用而不产生法律问题。
- 由于 Linux 内核置于 GPL 之下，任何与 Linux 内核静态链接的代码都必须置于 GPL 之下。这一要求可以通过动态链接可加载内核模块来规避。这使公司能够分发二进制驱动程序，但往往有缺点：这些驱动只能用于特定版本的 Linux 内核。

部分由于其复杂性，如今在世界许多地方，人们在使用 Linux 及相关软件时正忽视 GPL 的法律细节。其长远后果尚不明朗。

## 6. Linux 与 LGPL 的起源 {#_6-linux-与-lgpl-的起源}

在商业 Unix 混战正酣之时，Linux 内核作为 PC 上的 Unix 克隆被开发出来。Linus Torvalds 把 Linux 的问世归功于 GNU C 编译器及相关 GNU 工具的存在。他把 Linux 内核置于 GPL 之下。

记住，GPL 要求：凡静态链接到处于 GPL 之下的代码者，自身也必须置于 GPL 之下。因此这部分代码的源码必须提供给程序的使用者。不过，动态链接并不被视为违反 GPL。把专有应用程序搬到 Linux 上的压力变得不可抗拒。这类应用往往必须与系统库链接。于是产生了 GPL 的一个修改版本，名为 [LGPL](https://opensource.org/license/LGPL-3.0)（“Library”，后更名为“Lesser”，GPL）。LGPL 允许专有代码链接到 GNU C 库 glibc。与 LGPL 库动态链接的源代码无须发布。

如果你把应用程序与 glibc 静态链接，例如嵌入式系统中常常如此，就无法让应用保持专有，也就是说，必须发布源码。GPL 与 LGPL 都要求发布对直接受该许可约束的代码所做的一切修改。

## 7. 开源许可证与孤儿化问题 {#_7-开源许可证与孤儿化问题}

专有软件的一大严重问题被称为“孤儿化”（orphaning）。当某一家企业的倒闭或某项产品策略的转变，使依赖它的庞大金字塔式系统与公司因自身无法控制的原因接连失败时，就出现了孤儿化。数十年的经验表明，软件供应商一时的规模或成功，并不能保证其软件会持续可用，因为当下的市场条件与策略可能迅速变化。

GPL 试图通过切断与专有知识产权的联系来防止孤儿化。

BSD 许可证让小公司获得相当于软件托管的效果，且不涉及任何法律纠纷与成本。如果某款 BSD 许可的程序成了孤儿，企业可以径直以专有方式接管自己赖以生存的那个程序。更好的情形是 BSD 代码库由一个小型非正式联盟维护，因为其开发过程并不依赖某一家公司或某一条产品线的存续。开发团队在状态在线时的存续能力，远比源代码在物理上是否可得更为重要。

## 8. 许可证做不到的事 {#_8-许可证做不到的事}

没有任何许可证能保证软件在未来可用。版权持有人历来可以随时更改版权的条款，不过 BSD 社区的假定是：这种尝试只会导致源代码分叉。

GPL 明确禁止撤销许可证。然而确实发生过这样的事：一家公司（Mattel）买下了一项 GPL 版权（cphack），撤销了整个版权，上法院并获胜 [2]。也就是说，它在法律上撤销了整个发行以及基于该版权的所有衍生作品。若换成规模更大、更分散的发行，这种情况是否还会发生，尚无定论；此外，该软件是否真的处于 GPL 之下，也存在一些疑问。

在另一个例子中，Red Hat 收购了 Cygnus，这是一家接管了 FSF 编译器工具开发的工程公司。Cygnus 之所以能做到这一点，是因为他们摸索出一种商业模式：售卖对 GNU 软件的支持服务。这让他们得以雇用约 50 名工程师，并通过贡献绝大部分修改来左右这些程序的方向。正如 Donald Rosenberg 所说：

> “projects using licenses like the GPL...live under constant threat of having someone take over the project by producing a better version of the code and doing it faster than the original owners.”
>
> 使用 GPL 之类许可证的项目……始终面临这样的威胁：有人会做出更好的代码版本，并以比原有者更快的速度接手这个项目。
>
> —— Donald K. Rosenberg，《Open Source: the Unauthorized White Papers》，见参考文献 3

## 9. GPL 的优势与劣势 {#_9-gpl-的优势与劣势}

使用 GPL 的一个常见理由是要修改或扩展 gcc 编译器。在定制一次性专用 CPU 的场合，全部软件成本往往都被视为开销，也很少指望别人会用上这个编译器，此时 GPL 尤为合适。

GPL 对销售光盘的小公司也有吸引力：在“低买高卖”仍能让最终用户拿到极廉价产品的环境中，它很合用。对于那些指望靠为 GPL 知识产权世界提供各种技术支持（包括文档）来生存的公司，GPL 同样有吸引力。

GPL 还有一种较少被宣传、也非其本意的用途：它对那些想打压软件公司的大企业非常有利。换言之，GPL 很适合当作营销武器，可能削减整体经济收益，并助长垄断行为。

对于希望把软件商业化并从中获利的人，GPL 可能构成真正的问题。例如，它增加了研究生把自己的研究成果直接办公司商业化的难度，也增加了学生指望某个有前景的研究项目会被商业化而加入某家公司的难度。

对于那些必须处理多个软件标准的静态链接实现的人，GPL 往往是个糟糕的许可证，因为它排除了使用这些标准的专有实现。GPL 由此把能用 GPL 标准构建的程序数量压到最低。GPL 有意不提供一种机制，好让人先做出一套标准、再在标准之上开发专有产品。（这不适用于 Linux 应用，因为它们不做静态链接，而是使用基于陷阱的 API。）

GPL 试图让程序员为一个不断演进的程序套件做贡献，然后在这个套件的分发与支持上竞争。对许多必需的核心系统标准而言，这种设想并不现实：这些标准可能要应用于差异极大的环境，需要在现有（非 GPL）许可下做商业定制，或与既有标准集成。实时系统通常是静态链接的，因此在许多嵌入式系统公司看来，GPL 与 LGPL 无疑是潜在问题。

GPL 试图让各方努力停留在研发阶段，无论需求如何。这使研究者与开发者获益最大化，同时把代价转嫁给那些本可从更广分发中受益的人，而代价大小不得而知。

GPL 意在阻止研究成果转化为专有产品。这一步常被视为传统技术转移流程的最后一步，即便在最好的情况下也通常足够困难；GPL 的用意是让它变得不可能。

## 10. BSD 的优势 {#_10-bsd-的优势}

对于长期研究，或其他需要如下开发环境的项目，BSD 风格的许可证都是不错的选择，这类环境应当：

- 成本近乎为零
- 能在很长时期内持续演进
- 允许任何人保留将最终成果商业化的选项，且法律问题极少。

最后这一点往往是决定性的，Apache 项目当初选定许可证时就是如此：

> “This type of license is ideal for promoting the use of a reference body of code that implements a protocol for common service. This is another reason why we choose it for the Apache group - many of us wanted to see HTTP survive and become a true multiparty standard, and would not have minded in the slightest if Microsoft or Netscape choose to incorporate our HTTP engine or any other component of our code into their products, if it helped further the goal of keeping HTTP common... All this means that, strategically speaking, the project needs to maintain sufficient momentum, and that participants realize greater value by contributing their code to the project, even code that would have had value if kept proprietary.”
>
> 这类许可证非常适合推广用于实现通用服务协议的参考代码集。这也是我们为 Apache 团队选择它的另一个原因——我们中的许多人都希望 HTTP 能存活下来并成为真正的多方标准，哪怕微软或 Netscape 选择把我们的 HTTP 引擎或我们代码的其他任何部分并入他们的产品，只要能推动 HTTP 保持通用这一目标，我们也毫不介意……所有这些意味着，从战略上说，项目需要保持足够的势头，参与者要通过向项目贡献代码获得更大的价值，哪怕这些代码若保持专有原本是有价值的。
>
> —— Apache 项目关于许可证选择的说明

开发者往往觉得 BSD 许可证有吸引力，因为它把法律问题挡在一边，让他们能对代码为所欲为。相比之下，那些主要想使用系统而非编写系统的人、指望别人来演进代码的人、或并不指望靠与该系统相关的工作谋生的人（比如政府雇员），则觉得 GPL 有吸引力，因为它迫使他人开发的代码交到自己手上，并让雇主无法保有版权，从而可能把软件“埋没”或使其成为孤儿。如果你想迫使竞争对手来帮你，GPL 就很有吸引力。

BSD 许可证并不只是一份赠礼。“我们为什么该帮竞争对手，或者让他们偷走我们的成果？”这个问题常与 BSD 许可证一同被提起。在 BSD 许可证之下，如果某家公司开始主导一个被他人视为战略性的细分产品领域，其他公司可以花很小的力气组成一个小型联盟，通过为一个有竞争力的 BSD 变体做贡献来重建均势，从而增进市场竞争与公平。这让每家公司都相信，自己能够从所能提供的某种优势中获利，同时也促进了经济的灵活与高效。合作成员把这件事做得越快越容易，他们就越成功。BSD 许可证本质上就是一份把复杂度降到最低、使这种行为成为可能的许可证。

GPL 的一项关键效果，是让一套完整且有竞争力的开源系统以介质成本广泛可得，这是个合理的追求。BSD 风格的许可证配合个人之间的临时联盟，也能达成这一目标，而且不会破坏围绕技术转移管道末端（即部署端）所建立的经济假设。

## 11. 使用 BSD 许可证的具体建议 {#_11-使用-bsd-许可证的具体建议}

- 若要以广泛部署、并让经济最大受益的方式转移研究成果，BSD 许可证更为可取。有鉴于此，NSF、ONR、DARPA 等研究资助机构应在受资助项目的最初阶段，鼓励为软件、数据、成果与开放硬件采用 BSD 风格的许可证。它们也应鼓励围绕已实现的开源系统与持续进行的开源项目形成标准。
- 政府政策应尽量减少从研究走向部署的成本与难度。在可能的情况下，资助应要求成果以利于商业化的 BSD 风格许可证提供。
- 在许多情况下，BSD 风格许可证的长期结果，比之把成果置于版权或专利之下、受大学的专有许可约束，更能准确反映大学研究章程中宣示的目标。有个案证据表明，长期来看，大学公布研究成果、随后呼吁商业上成功的校友捐款，财务回报反而更好。
- 企业早已认识到，缔造事实标准是一种关键的营销手法。如果一家公司确实在系统的演进上拥有独到优势，BSD 许可证能很好地承担这一角色。它在法律上对最广泛的受众有吸引力，而公司的专业能力则确保其掌控局面。有时 GPL 也可能是打造此类标准的合适工具，尤其是在试图削弱或收编他人时。然而 GPL 会惩罚该标准的演进，因为它促进的是一个套件，而不是可作商业应用的标准。使用这样的套件会不断引发商业化与法律问题。当一些标准处于 GPL 之下而另一些不在时，可能无法混合使用。真正的技术标准不应出于非技术原因强制排斥其他标准。
- 有意推动某项可演进的、日后能成为其他公司商业产品核心的标准的公司，应当警惕 GPL。无论用哪种许可证，最终软件通常都会落到实际做出大部分工程改动、最了解系统状态的一方手中。GPL 只是给这个结果增添了更多法律摩擦。
- 内部开发开源代码的大公司应当意识到，程序员喜欢开源，是因为它让软件在员工换工作时仍留在自己手里。有些公司把这种做法当作一项雇佣福利，尤其是在所涉软件并非直接具有战略意义的时候。这实际上是一种前置的退休福利：有潜在的机会成本，但没有直接成本。鼓励员工为赢得公司之外的同行认可而工作，是公司有时能以近乎零代价提供的一种廉价、可随身携带的福利。
- 有软件项目易受孤儿化影响的小公司，应尽可能使用 BSD 许可证。各种规模的公司，只要维持一个真正的 BSD 风格开源项目所带来的最低限度法律与组织开销对彼此都有利，就应考虑发起这样的开源项目。
- 非营利组织应尽可能参与开源项目。为把不同许可证代码混用之类的软件工程问题降到最低，应鼓励采用 BSD 风格的许可证。对与发展中世界有往来的非营利组织而言，尤其应对 GPL 保持警惕。在某些地方，走法律程序可能代价高昂，与 GPL 相比，新 BSD 许可证的简洁性可能带来相当大的优势。

## 12. 结论 {#_12-结论}

GPL 的设计目的是阻止对开源代码的专有商业化，BSD 许可证则不同，它对未来行为的限制极少。这使 BSD 代码可以在项目或公司的需求变化时，或继续保持开源，或融入商业方案。换句话说，BSD 许可证在开发过程的任何时点都不会变成法律定时炸弹。

此外，由于 BSD 许可证不具备 GPL 或 LGPL 那样的法律复杂性，开发者和公司可以把时间用于编写和推广好的代码，而不必担心这些代码是否违反了许可条款。

## 13. 参考文献 {#_13-参考文献}

- [1] <https://www.gnu.org/licenses/gpl.html>
- [2] <http://archives.cnn.com/2000/TECH/computing/03/28/cyberpatrol.mirrors/>
- [3] 《Open Source: the Unauthorized White Papers》，Donald K. Rosenberg，IDG Books，2000 年。引文出自第 114 页的“Effects of the GNU GPL”一节。
- [4] 见 <https://www.oreilly.com/catalog/opensources/book/brian.html> 中的“What License to Use?”一节。

本白皮书是 [http://alumni.cse.ucsc.edu/~brucem/open_source_license.htm](http://alumni.cse.ucsc.edu/~brucem/open_source_license.htm) 所载原作的浓缩版本。
