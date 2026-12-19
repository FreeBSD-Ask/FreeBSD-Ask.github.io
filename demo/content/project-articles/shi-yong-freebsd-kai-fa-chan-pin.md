+++
title = "使用 FreeBSD 开发产品"
template = "page.html"
weight = 8
date = 2026-12-15T22:21:08+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/shi-yong-freebsd-kai-fa-chan-pin.md"
nav_key = "project-articles/shi-yong-freebsd-kai-fa-chan-pin"
edit_path = "shi-yong-freebsd-kai-fa-chan-pin.md"
updated = "2026-12-15T22:21:08+08:00"
prev = { title = "构建 FreeBSD 基本系统软件包仓库", path = "@/project-articles/gou-jian-ni-zi-ji-de-freebsd-geng-xin-fu-wu-qi.md" }
next = { title = "FreeBSD 上的打印服务器（CUPS）", path = "@/project-articles/freebsd-shang-de-cups.md" }
font_preload = [5, 6, 7, 8, 9, 13, 16, 27, 28, 29, 30, 31, 33, 257]
critical_text = "使用 FreeBSD 开发产品\n使用 FreeBSD 开发产品 { 使用 freebsd 开发产品} 原文：Building Products with FreeBSD 摘要 { 摘要} FreeBSD 项目是一个全球性、以志愿者为基础并依靠协作的项目，开发可移植的高质量操作系统，并以宽松的许可证发布其源代码，意在鼓励各方使用这些代码。本文讨论在专用设备与软件产品中运用 FreeBSD 代码所涉及的问题，说明 FreeBSD 何以成为产品开发的优良基础，最后给出与 FreeBSD 项目协作的若干最佳实践。 1. 简介 { 1 简介} FreeBSD 今日以高性能服务器操作系统著称，部署在全球数以百万计的 Web 服务器与面向互联网的主机上。FreeBSD 的代码同样是许多产品不可分割的组成部分，范围从网络路由器、防火墙、存储设备等专用设备一直延伸到个人计算机。FreeBSD 的部分代码也被用于商业套装软件（见后文“FreeBSD 作为构建模块集”一节）。 本文把 FreeBSD 项目 视为软件工程资源，即一组可用于构建产品的构建模块与流程。 FreeBSD 的源代码虽免费向公众发布，但组织若想充分获得项目成果带来的益处，仍需与项目 协作 。本文后续各节讨论与项目协作的有效方式，以及过程中需要避免的陷阱。 读者须知。 作者认为，本文所列的 FreeBSD 项目特征在文章构思与撰写之时（2005 年）大体成立。但读者\n使用 FreeBSD 开发产品 {#使用-freebsd-开发产品}\n摘要 {#摘要}\n1. 简介 {#_1-简介}\n1.1. 目标读者 {#_1-1-目标读者}\n1.2. 文章目标 {#_1-2-文章目标}\n1.3. 文章结构 {#_1-3-文章结构}\n2. FreeBSD 作为构建模块集 {#_2-freebsd-作为构建模块集}\n2.1. 使用 FreeBSD 构建 {#_2-1-使用-freebsd-构建}\n2.2. 技术 {#_2-2-技术}\n2.3. 组织结构 {#_2-3-组织结构}\n2.4. FreeBSD 发布工程流程 {#_2-4-freebsd-发布工程流程}\n3. 与 FreeBSD 协作 {#_3-与-freebsd-协作}\n3.1. 理解 FreeBSD 文化 {#_3-1-理解-freebsd-文化}\n3.2. 与 FreeBSD 项目协作的最佳实践 {#_3-2-与-freebsd-项目协作的最佳实践}\n4. 结论 {#_4-结论}\n参考文献 {#参考文献}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 使用 FreeBSD 开发产品 {#使用-freebsd-开发产品}

- 原文：[Building Products with FreeBSD](https://docs.freebsd.org/en/articles/building-products/)

## 摘要 {#摘要}

FreeBSD 项目是一个全球性、以志愿者为基础并依靠协作的项目，开发可移植的高质量操作系统，并以宽松的许可证发布其源代码，意在鼓励各方使用这些代码。本文讨论在专用设备与软件产品中运用 FreeBSD 代码所涉及的问题，说明 FreeBSD 何以成为产品开发的优良基础，最后给出与 FreeBSD 项目协作的若干最佳实践。

## 1. 简介 {#_1-简介}

FreeBSD 今日以高性能服务器操作系统著称，部署在全球数以百万计的 Web 服务器与面向互联网的主机上。FreeBSD 的代码同样是许多产品不可分割的组成部分，范围从网络路由器、防火墙、存储设备等专用设备一直延伸到个人计算机。FreeBSD 的部分代码也被用于商业套装软件（见后文“FreeBSD 作为构建模块集”一节）。

本文把 [FreeBSD 项目](https://www.FreeBSD.org/) 视为软件工程资源，即一组可用于构建产品的构建模块与流程。

FreeBSD 的源代码虽免费向公众发布，但组织若想充分获得项目成果带来的益处，仍需与项目*协作*。本文后续各节讨论与项目协作的有效方式，以及过程中需要避免的陷阱。

**读者须知。** 作者认为，本文所列的 FreeBSD 项目特征在文章构思与撰写之时（2005 年）大体成立。但读者应记住，开源社区采用的实践与流程会随时间变化，因此本文信息只宜当作参考，而非规范。

### 1.1. 目标读者 {#_1-1-目标读者}

本文适合以下几类读者：

- 希望提高产品质量、缩短上市时间并长期降低工程成本的产品公司决策者。
- 寻找运用“开源”最佳实践的技术顾问。
- 有意理解开源项目运作动态的行业观察者。
- 希望使用 FreeBSD 并寻求回馈途径的软件开发者。

### 1.2. 文章目标 {#_1-2-文章目标}

阅读本文之后，你应当具备以下认识：

- 了解 FreeBSD 项目的目标及其组织结构。
- 了解项目的开发模式与发布工程流程。
- 了解传统企业软件开发流程与 FreeBSD 项目所用流程的差异。
- 了解项目使用的沟通渠道，以及可以期待的透明程度。
- 了解与项目协作的较优方式：如何最有效地降低工程成本、缩短上市时间、管理安全漏洞，并在 FreeBSD 项目不断演进的过程中让产品保持向前兼容。

### 1.3. 文章结构 {#_1-3-文章结构}

本文其余部分安排如下：

- “FreeBSD 作为构建模块集”一节介绍 FreeBSD 项目，探讨其组织结构、关键技术与发布工程流程。
- “与 FreeBSD 协作”一节说明与 FreeBSD 项目协作的方式，并考察企业在与 FreeBSD 这类志愿项目共事时常遇的陷阱。
- “结论”一节收尾。

## 2. FreeBSD 作为构建模块集 {#_2-freebsd-作为构建模块集}

FreeBSD 是构建产品的优良基础：

- FreeBSD 源代码以宽松的 BSD 许可证发布，使其能以极小的麻烦进入商业产品（见参考文献 Mon2005）。
- FreeBSD 项目拥有一批可供借鉴的优秀工程实践。
- 项目的运作极其透明，使用其代码的组织因此能够有效地规划未来。
- FreeBSD 项目的文化承自加利福尼亚大学伯克利分校计算机科学研究组（见参考文献 McKu1999-1），这种文化孕育了高质量的工作。FreeBSD 的一些特性代表着当前技术的最高水准。

参考文献 GoldGab2005 更详细地考察了采用开源的商业理由。对组织而言，在产品中使用 FreeBSD 组件的好处包括更短的上市时间、更低的开发成本与更低的开发风险。

### 2.1. 使用 FreeBSD 构建 {#_2-1-使用-freebsd-构建}

下面列出组织使用 FreeBSD 的几种方式：

- 作为经过测试的库与工具代码的上游来源。组织处在项目的“下游”，能够利用上游代码获得的新特性、缺陷修复与测试成果。
- 作为嵌入式操作系统（例如用于 OEM 路由器与防火墙设备）。在这种模式下，组织为设备使用定制的 FreeBSD 内核与应用程序集，并搭配专有的管理层。OEM 可以从 FreeBSD 项目在上游新增的硬件支持中获益，也能从基础系统所接受的测试中获益。FreeBSD 附带可自举的开发环境，能够轻松创建这类配置。
- 作为高端存储与网络设备管理功能所需的 Unix 兼容环境，运行在独立的处理器“刀片”上。FreeBSD 提供用于创建专用操作系统与应用程序映像的工具，其 BSD Unix API 实现成熟且经过测试。FreeBSD 还能为高端设备的其他组件提供稳定的交叉开发环境。
- 作为让非关键“知识产权”获得全球开发者团队广泛测试与支持的载体。在这种模式下，组织向 FreeBSD 项目贡献有用的基础框架（例如 [netgraph(3)](https://man.freebsd.org/cgi/man.cgi?query=netgraph&sektion=3&format=html)）。代码获得的广泛关注有助于迅速发现性能问题与缺陷。一流开发者的参与还会带来对基础设施的有益扩展，贡献方同样从中受益。
- 作为支持 [RTEMS](https://www.rtems.com/) 与 [eCOS](https://ecos.sourceware.org/) 这类嵌入式操作系统交叉开发的开发环境。在随 FreeBSD 一同移植并打包的 37000 个应用构成的集合中，有许多功能完备的开发环境。
- 作为在原本专有的操作系统中提供类 Unix API 的手段，从而提升其对应用开发者的吸引力。此时，FreeBSD 的部分内核与应用程序被“移植”过去，与专有操作系统中的其他任务并行运行。稳定且经过充分测试的 Unix™ API 实现可以减轻将流行应用移植到专有操作系统所需的工作量。由于 FreeBSD 为其内部机制提供高质量文档，并具备有效的漏洞管理与发布工程流程，保持更新的成本可以维持较低水平。

### 2.2. 技术 {#_2-2-技术}

FreeBSD 项目支持的技术数量众多，以下列举其中一部分：

- 可为[多种架构](https://www.FreeBSD.org/platforms/)自行完成交叉构建的完整系统。
- 支持对称多处理的模块化内核，带有可加载内核模块以及灵活易用的配置系统。
- 支持以接近机器速度模拟 Linux™ 与 SVR4 二进制程序，并支持 Windows™（NDIS）二进制网络驱动。
- 面向多种编程任务的库：归档工具、FTP 与 HTTP 支持、线程支持，以及完整的类 POSIX™ 编程环境。
- 安全特性：强制访问控制（[mac(9)](https://man.freebsd.org/cgi/man.cgi?query=mac&sektion=9&format=html)）、Jail（[jail(2)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=2&format=html)）、ACL，以及内核内的加密设备支持。
- 网络特性：防火墙、QoS 管理、高性能 TCP/IP 网络，并支持众多扩展。FreeBSD 的内核内 Netgraph（[netgraph(4)](https://man.freebsd.org/cgi/man.cgi?query=netgraph&sektion=4&format=html)）框架允许以灵活方式把内核网络模块连接起来。
- 存储技术支持：光纤通道、SCSI、软件与硬件 RAID、ATA 与 SATA。FreeBSD 支持多种文件系统，其原生 UFS2 文件系统支持软更新、快照以及极大的文件系统容量（每个文件系统 16TB，见参考文献 McKu1999）。FreeBSD 的内核内 GEOM（[geom(4)](https://man.freebsd.org/cgi/man.cgi?query=geom&sektion=4&format=html)）框架允许以灵活方式组合内核存储模块。
- 逾 37000 个移植应用，既有商业软件也有开源软件，均由 FreeBSD Ports 管理。

### 2.3. 组织结构 {#_2-3-组织结构}

FreeBSD 的组织结构并非等级制。

FreeBSD 的贡献者大体分为两类：FreeBSD 的普通用户，以及拥有代码库写权限的开发者（行话称作*提交者*）。

第一类贡献者数以万计，FreeBSD 收到的绝大多数贡献来自这一群体。仓库的提交权限（写权限）授予那些持续为项目做贡献的个人。提交权限伴随额外的责任，新提交者会获派导师，帮助他们熟悉门道。

![freebsd-organization](../images/building-products/freebsd-organization.png)

**图 1. FreeBSD 组织结构**

冲突解决由九人组成的“核心团队”负责，该团队从提交者群体中选举产生。

FreeBSD 没有“企业”提交者。个人提交者对自身引入代码的改动负责。[FreeBSD 提交者指南](https://docs.freebsd.org/en/articles/committers-guide/)（见参考文献 ComGuide）记录了提交者的规则与责任。

FreeBSD 的项目模型在[《FreeBSD 项目的项目模型》](https://docs.freebsd.org/en/books/dev-model/)（见参考文献 Nik2005）中有详尽考察。

### 2.4. FreeBSD 发布工程流程 {#_2-4-freebsd-发布工程流程}

FreeBSD 的发布工程流程在确保其发布版本具有高质量方面起着重要作用。无论何时，FreeBSD 的志愿者都同时维护多条代码线（见图 2）：

- 新特性与具有破坏性的代码进入开发分支，该分支也称为 *-CURRENT* 分支。
- *-STABLE* 分支是从 HEAD 定期分出的代码线。只有经过测试的代码才允许进入 -STABLE 分支；新特性只有在 -CURRENT 分支中经过测试并稳定之后才被允许进入。
- *-RELEASE* 分支由 FreeBSD 安全团队维护。只有针对关键问题的缺陷修复才允许进入 -RELEASE 分支。

![freebsd-branches](../images/building-products/freebsd-branches.png)

**图 2. FreeBSD 发布分支**

只要用户与开发者对某条代码线仍有兴趣，它就会保持活跃。

机器架构被划分为若干“层级”：*Tier 1* 架构由项目的发布工程团队与安全团队提供完整支持，*Tier 2* 架构按尽力而为的原则支持，实验性架构则归入 *Tier 3*。受支持的[架构列表](https://docs.freebsd.org/en/articles/committers-guide/#archs)属于 FreeBSD 文档集的一部分。

发布工程团队在项目网站上发布未来 FreeBSD 版本的[路线图](https://www.FreeBSD.org/releng/)。路线图标出的日期并非截止期限：FreeBSD 在代码与文档准备就绪时才会发布。

FreeBSD 的发布工程流程在[《FreeBSD 发布工程》](https://docs.freebsd.org/en/articles/releng/)（见参考文献 RelEngDoc）中有所描述。

## 3. 与 FreeBSD 协作 {#_3-与-freebsd-协作}

FreeBSD 这类开源项目提供的是质量极高的成品代码。

获取优质源代码可以降低初期开发成本，但从长远看，管理变更的成本会逐渐占据主导。随着计算环境逐年变化、新的安全漏洞不断出现，你的产品同样需要改变与适应。使用开源代码最好不看作一次性活动，而应视为一个*持续的过程*。最适合合作的项目是那些*活跃*的项目，即拥有活跃社区、明确目标与透明工作风格的项目。

- FreeBSD 周围有活跃的开发者社区。撰写本文时，项目有来自世界每一个有人居住的大洲的数千名贡献者，拥有源代码仓库写权限的个人超过 300 名。
- FreeBSD 项目的目标是（见参考文献 Hub1994）：
  - 为流行的计算机硬件开发高质量的操作系统；
  - 以宽松的许可证把我们的工作提供给所有人。
- FreeBSD 拥有开放透明的工作文化。项目中的讨论几乎全部通过电子邮件在[公开邮件列表](https://lists.freebsd.org/)上进行，这些列表同时归档留存。项目的政策有[文档记录](https://www.FreeBSD.org/internal/policies/)，并在版本控制之下维护。任何人都可以参与项目。

### 3.1. 理解 FreeBSD 文化 {#_3-1-理解-freebsd-文化}

要与 FreeBSD 项目有效合作，你需要理解该项目的文化。

志愿驱动的项目遵循的规则与营利性企业不同。公司涉足开源世界时常犯的错误，就是轻视这些差异。

**动机。** 对 FreeBSD 的大多数贡献都是自愿做出的，不涉及金钱回报。驱动个人的因素十分复杂，既有利他主义，也有对解决 FreeBSD 所试图解决的那类问题的兴趣。在这种环境里，“优雅从来不是可选项”（见参考文献 Nor1993）。

**长期视角。** FreeBSD 的根源可追溯至近二十年前加利福尼亚大学伯克利分校计算机科学研究组的工作。[^csrg] 一些最初的 CSRG 开发者至今仍与项目保持联系。

[^csrg]: FreeBSD 的源代码仓库保存着项目自创建以来的历史，此外还有包含 CSRG 早期代码的 CD-ROM。

项目看重长期视角（见参考文献 Nor2001）。项目中常见的缩写是 DTRT，取自“Do The Right Thing”，意为“做正确的事”。

**开发流程。** 计算机程序是沟通的工具：在一个层面上，程序员用精确的记法向工具（编译器）表达意图，由工具把指令翻译成可执行代码；在另一个层面上，同一套记法用于程序员之间交流意图。

项目中很少使用正式规格说明与设计文档，取而代之的是清晰且写得好的代码以及写得好的变更日志（见示例 1）。FreeBSD 的开发依循“粗略共识与可运行的代码”（见参考文献 Carp1996）。

```sh,label=sh
r151864 | bde | 2005-10-29 09:34:50 -0700 (Sat, 29 Oct 2005) | 13 lines
Changed paths:
   M /head/lib/msun/src/e_rem_pio2f.c

Use double precision to simplify and optimize arg reduction for small
and medium size args too: instead of conditionally subtracting a float
17+24, 17+17+24 or 17+17+17+24 bit approximation to pi/2, always
subtract a double 33+53 bit one.  The float version is now closer to
the double version than to old versions of itself -- it uses the same
33+53 bit approximation as the simplest cases in the double version,
and where the float version had to switch to the slow general case at
|x| == 2^7*pi/2, it now switches at |x| == 2^19*pi/2 the same as the
double version.

This speeds up arg reduction by a factor of 2 for |x| between 3*pi/4 and
2^7*pi/4, and by a factor of 7 for |x| between 2^7*pi/4 and 2^19*pi/4.
```

**示例 1. 变更日志条目**

程序员之间的沟通因采用共同的编码标准 [style(9)](https://man.freebsd.org/cgi/man.cgi?query=style&sektion=9&format=html) 而更加顺畅。

**沟通渠道。** FreeBSD 的贡献者遍布世界各地。电子邮件（其次是 IRC）是项目首选的沟通方式。

### 3.2. 与 FreeBSD 项目协作的最佳实践 {#_3-2-与-freebsd-项目协作的最佳实践}

下面讨论在产品开发中充分利用 FreeBSD 的几项最佳实践。

**着眼长期：** 建立有助于跟踪 FreeBSD 开发进展的流程。例如：

- 跟踪 FreeBSD 源代码。项目通过 [svnsync](https://docs.freebsd.org/en/articles/committers-guide/#svn-advanced-use-setting-up-svnsync) 使镜像其 SVN 仓库变得简单。掌握完整的源代码历史，在调试复杂问题时十分有用，也能让人洞察原开发者的意图。请选用一个得力的源代码控制系统，便于在上游 FreeBSD 代码库与你自有的内部代码之间合并变更。
- 设置把关人。任命一名 *gatekeeper* 专门关注 FreeBSD 的开发，留意可能影响你产品的改动。
- 向上游报告缺陷。若发现你正在使用的 FreeBSD 代码存在缺陷，请提交[缺陷报告](https://www.FreeBSD.org/support/bugreports/)。这一步可以确保下次从上游取用代码时无需再次修复同一缺陷。

使用 `svn blame` 生成的注释清单（见示例 2）展示了示例 1 所引用文件的部分内容，每一行代码的来历都清晰可见。展示 FreeBSD 每个文件历史的注释清单[可在网上查阅](https://svnweb.freebsd.org/)。

```sh,label=sh
#REV         #WHO #DATE                                        #TEXT

176410        bde 2008-02-19 07:42:46 -0800 (Tue, 19 Feb 2008) #include <sys/cdefs.h>
176410        bde 2008-02-19 07:42:46 -0800 (Tue, 19 Feb 2008) __FBSDID("$FreeBSD$");
  2116        jkh 1994-08-19 02:40:01 -0700 (Fri, 19 Aug 1994) 
  2116        jkh 1994-08-19 02:40:01 -0700 (Fri, 19 Aug 1994) /* __ieee754_rem_pio2f(x,y)
  8870    rgrimes 1995-05-29 22:51:47 -0700 (Mon, 29 May 1995)  *
176552        bde 2008-02-25 05:33:20 -0800 (Mon, 25 Feb 2008)  * return the remainder of x rem pi/2 in *y
176552        bde 2008-02-25 05:33:20 -0800 (Mon, 25 Feb 2008)  * use double precision for everything except passing x
152535        bde 2005-11-16 18:20:04 -0800 (Wed, 16 Nov 2005)  * use __kernel_rem_pio2() for large x
  2116        jkh 1994-08-19 02:40:01 -0700 (Fri, 19 Aug 1994)  */
  2116        jkh 1994-08-19 02:40:01 -0700 (Fri, 19 Aug 1994) 
176465        bde 2008-02-22 07:55:14 -0800 (Fri, 22 Feb 2008) #include <float.h>
176465        bde 2008-02-22 07:55:14 -0800 (Fri, 22 Feb 2008) 
  2116        jkh 1994-08-19 02:40:01 -0700 (Fri, 19 Aug 1994) #include "math.h"
```

**示例 2. 使用 `svn blame` 生成的注释源代码清单**

**利用 FreeBSD 的发布工程成果：** 使用来自 FreeBSD 的 -STABLE 开发分支的代码。这些开发分支由 FreeBSD 的发布工程团队与安全团队正式支持，且只包含经过测试的代码。

**捐赠代码以降低成本：** 开发产品的成本中，维护占了很大比重。把非关键代码捐赠给项目，你的代码会获得远比自行保留时广泛得多的曝光。这反过来会促使更多缺陷与安全漏洞被发现并清除，性能异常也能被识别并修复。

**有效获取支持：** 对于期限紧张的产品，建议聘请有 FreeBSD 经验的开发者或公司，或与之签订咨询协议。[freebsd-jobs 邮件列表](https://lists.freebsd.org/subscription/freebsd-jobs)是寻找人才的实用渠道。FreeBSD 项目维护着一份从事 FreeBSD 工作的[顾问与咨询公司名录](https://www.FreeBSD.org/commercial/consult_bycat/)。[BSD 认证小组](http://www.bsdcertification.org/)为各大 BSD 派生操作系统提供认证。

对于不太关键的需求，你可以在[项目邮件列表](https://lists.freebsd.org/)上求助。求助时值得参考的指南见参考文献 Ray2004。

**公开你的参与：** 你并无义务公开自己使用 FreeBSD，但这样做对你自身的努力和项目都有好处。

让 FreeBSD 社区知道你所在的公司使用 FreeBSD，有助于提高吸引高质量人才的机会。支持 FreeBSD 的阵营越大，它在开发者心中的分量也越重，从而为你的未来打下更健康的基础。

**支持 FreeBSD 开发者：** 有时把想要的功能加入 FreeBSD 的最直接办法，是支持一位已经在处理相关问题的开发者。支持方式可以是捐赠硬件，也可以直接提供资金援助。在一些国家，向 FreeBSD 项目捐款可以享受税收优惠。项目设有专门的[捐赠联络人](https://www.FreeBSD.org/donations/)协助捐赠者，还维护一个页面供开发者[列出自己的需求](https://www.FreeBSD.org/donations/wantlist/)。

作为一项政策，FreeBSD 项目会在其网站上[致谢](https://docs.freebsd.org/en/articles/contributors/)收到的所有贡献。

## 4. 结论 {#_4-结论}

FreeBSD 项目的目标是创造并免费提供高质量操作系统的源代码。与 FreeBSD 项目合作，你可以在多种产品开发场景中降低开发成本、缩短上市时间。

我们考察了 FreeBSD 项目使其成为组织产品战略中上佳选择的那些特征，随后审视了项目的主流文化，并探讨了与其开发者有效互动的方式。文章最后列出了一份最佳实践清单，可供与项目协作的组织参考。

## 参考文献 {#参考文献}

\[Carp1996] [The Architectural Principles of the Internet](https://www.ietf.org/rfc/rfc1958.txt) B. Carpenter. The Internet Architecture Board.The Internet Architecture Board. Copyright® 1996.

\[ComGuide] [Committer's Guide](https://docs.freebsd.org/en/articles/committers-guide/) The FreeBSD Project. Copyright® 2005.

\[GoldGab2005] [Innovation Happens Elsewhere: Open Source as Business Strategy](https://dreamsongs.com/IHE/IHE.html) Ron Goldman. Richard Gabriel. Copyright® 2005. Morgan-Kaufmann.

\[Hub1994] [Contributing to the FreeBSD Project](https://docs.freebsd.org/en/articles/contributing/) Jordan Hubbard. Copyright® 1994-2005. The FreeBSD Project.

\[McKu1999] [Soft Updates: A Technique for Eliminating Most Synchronous Writes in the Fast Filesystem](https://www.usenix.org/publications/library/proceedings/usenix99/mckusick.html) Kirk McKusick. Gregory Ganger. Copyright® 1999.

\[McKu1999-1] [Twenty Years of Berkeley Unix: From AT&T-Owned to Freely Redistributable](https://www.oreilly.com/catalog/opensources/book/kirkmck.html) Marshall Kirk McKusick. [Open Sources: Voices from the Open Source Revolution](https://www.oreilly.com/catalog/opensources/book/toc.html) O'Reilly Inc.. Copyright® 1993.

\[Mon2005] [Why you should use a BSD style license for your Open Source Project](https://docs.freebsd.org/en/articles/bsdl-gpl/) Bruce Montague. The FreeBSD Project. Copyright® 2005.

\[Nik2005] [A project model for the FreeBSD Project](https://docs.freebsd.org/en/books/dev-model/) Niklas Saers. Copyright® 2005. The FreeBSD Project.

\[Nor1993] [Tutorial on Good Lisp Programming Style](https://www.norvig.com/luv-slides.ps) Peter Norvig. Kent Pitman. Copyright® 1993.

\[Nor2001] [Teach Yourself Programming in Ten Years](https://www.norvig.com/21-days.html) Peter Norvig. Copyright® 2001.

\[Ray2004] [How to ask questions the smart way](https://www.catb.org/~esr/faqs/smart-questions.html) Eric Steven Raymond. Copyright® 2004.

\[RelEngDoc] [FreeBSD Release Engineering](https://docs.freebsd.org/en/articles/releng/) Murray Stokely. Copyright® 2001. The FreeBSD Project.
