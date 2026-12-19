+++
title = "FreeBSD 的新面孔"
template = "page.html"
weight = 308
date = 2026-07-12T07:38:08+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2020-0910/Faces.md"
nav_key = "journal/2020-0910/Faces"
edit_path = "2020-0910/Faces.md"
updated = "2026-07-12T07:38:08+08:00"
prev = { title = "你为什么使用 FreeBSD", path = "@/journal/2020-0910/Why.md" }
next = { title = "读者来信", path = "@/journal/2020-0910/we-get-letters.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 的新面孔\nFreeBSD 的新面孔 { freebsd 的新面孔} 原文链接：New Faces of FreeBSD 作者： DRU LAVIGNE 在本期聚焦的是 Rainer Hurling，他在 8 月获得了 Ports 提交权限；以及 Gordon Bergling，他在 6 月获得了文档提交权限。 请简要介绍一下自己、背景和兴趣爱好 { 请简要介绍一下自己、背景和兴趣爱好} Rainer: 我是 Rainer Hurling，成长于德国北部。自从完成学业后，我一直住在德国中部，靠近哥廷根。我从青少年时期起就对计算机产生了浓厚的兴趣。在 1977 年的学校实习中，我初次接触了 Siemens TR 440 主机，这让我对软硬件有了更深入的理解，后来我还使用了一台基于 SC/MP CPU 的自制计算机。1980 年代初，我购买了我的第一台真正的计算机系统——一块来自 Eltec Elektronik（德国美因茨）的 Eurocom II 主板，配有 6809 CPU。随附的来自 TSC 的 FLEX 操作系统包括汇编语言、反汇编器、Pascal、Forth 和 Fortran（当然，还有 Sargon Chess），所有软件都存储在 8 英寸软盘中。1983 年，我又购置了一台 Apple IIe，并主要用 UCSD Pascal 进行编程。 由于我的第二热爱——自然科学，尤其是森林\nFreeBSD 的新面孔 {#freebsd-的新面孔}\n请简要介绍一下自己、背景和兴趣爱好 {#请简要介绍一下自己、背景和兴趣爱好}\n你是如何结识 FreeBSD 的，是什么让你对 FreeBSD 感兴趣？ {#你是如何结识-freebsd-的-是什么让你对-freebsd-感兴趣}\n你是如何成为提交者的？ {#你是如何成为提交者的}\n加入 FreeBSD 项目后的经历如何？你有什么建议给那些有兴趣成为 FreeBSD 提交者的读者吗？ {#加入-freebsd-项目后的经历如何-你有什么建议给那些有兴趣成为-freebsd-提交者的读者吗}\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n读者来信\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# FreeBSD 的新面孔 {#freebsd-的新面孔}

- 原文链接：[New Faces of FreeBSD](https://freebsdfoundation.org/wp-content/uploads/2020/11/New-Faces.pdf)
- 作者：**DRU LAVIGNE**

在本期聚焦的是 Rainer Hurling，他在 8 月获得了 Ports 提交权限；以及 Gordon Bergling，他在 6 月获得了文档提交权限。

## 请简要介绍一下自己、背景和兴趣爱好 {#请简要介绍一下自己、背景和兴趣爱好}

![Rainer Hurling 照片](../../png/2020-0910/Faces-01.png)

**Rainer:** 我是 Rainer Hurling，成长于德国北部。自从完成学业后，我一直住在德国中部，靠近哥廷根。我从青少年时期起就对计算机产生了浓厚的兴趣。在 1977 年的学校实习中，我初次接触了 Siemens TR 440 主机，这让我对软硬件有了更深入的理解，后来我还使用了一台基于 SC/MP CPU 的自制计算机。1980 年代初，我购买了我的第一台真正的计算机系统——一块来自 Eltec Elektronik（德国美因茨）的 Eurocom II 主板，配有 6809 CPU。随附的来自 TSC 的 FLEX 操作系统包括汇编语言、反汇编器、Pascal、Forth 和 Fortran（当然，还有 Sargon Chess），所有软件都存储在 8 英寸软盘中。1983 年，我又购置了一台 Apple IIe，并主要用 UCSD Pascal 进行编程。

由于我的第二热爱——自然科学，尤其是森林生态系统，我学习了林业，之后有机会围绕森林保护主题进行博士研究。至今已有近 20 年，我在哥廷根的一个林业研究机构担任森林保护部门的科长和首席科学家。我们与 R 项目（用于统计计算）的多个软件包密切合作，使用 PostgreSQL 数据库和 PostGIS，特别是一些基于地理的软件，如 SAGA GIS、QGIS 和 OpenJUMP。在我们的部门，我是系统推动数据管理和数据分析的人员之一，也是尝试为这些项目做出贡献的人之一。我多年来负责维护 Ports math/saga、graphics/qgis、graphics/openjump 和 databases/mdbtools 等。我的个人目标之一是帮助确保这些基于地理和数学的软件能够在 FreeBSD 上正常运行。

在个人生活中，我也对天体物理学感兴趣，尝试改进现有的软件，同时还是 astro/astrometry 和 astro/py-ephem 的维护者。自 1981 年以来，我就持有业余无线电执照（DH6BAG）。很高兴看到业余无线电软件在 FreeBSD 上不断发展壮大。

![Gordon Bergling 照片](../../png/2020-0910/Faces-02.png)

**Gordon:** 我目前是一名自由职业软件开发人员，居住在德国莱比锡。我自 1990 年代末以来一直从事 IT 行业工作，拥有跨越多个行业领域的经验，从电子商务、制药业到金融业都有涉猎。我的工作重点是分布式系统和商业应用程序。我对物联网（IoT）和边缘计算非常感兴趣，但至今还没有找到时间在实际环境中进行相关探索。除了软件开发，我还对摄影和与音乐相关的一切都很感兴趣。我喜欢旅行，结识新文化和新朋友。

## 你是如何结识 FreeBSD 的，是什么让你对 FreeBSD 感兴趣？ {#你是如何结识-freebsd-的-是什么让你对-freebsd-感兴趣}

**Rainer:** 在我 1990 年代中期作为大学博士生的时候，Windows 操作系统几乎无法满足 PC 上快速、大规模的科学任务的需求。作为替代，我使用了 OS/2 Warp4 并且用了几年，作为 IBM 注册开发人员和测试人员，我也做了一些贡献。不幸的是，OS/2 没有进一步开发，我不得不寻找替代方案。

1996 年，我读到了一种自由的、由恶魔驱动的类 UNIX 系统，决定尝试 FreeBSD，当时是 2.0.5 版本。那简直像是重生。以前在 Windows 和 OS/2 上使用的同一硬件，现在表现得既高效又稳定。当时，已经有无数程序可用。从 1997 年起，我在 FreeBSD 上使用 R 软件，并开始将 FreeBSD 作为我的科学桌面（开源的 Window Maker 桌面），运行我所有的科学工作需求。

从一开始，我就喜欢 FreeBSD 的清晰和结构，还有非常完善的文档。很早我就决定使用 CURRENT 版本，并随之使用最新的可用适配。多年来，FreeBSD 的邮件列表、论坛和 IRC 都是无价的帮助。总是能得到快速、友好且专业的帮助。

**Gordon:** 我很幸运，有个同班同学喜欢 FreeBSD，并且他在 FreeBSD 4.0-RELEASE 发布时给了我一张 CD。我开始在工作中使用 FreeBSD 作为防火墙，做一些 Web 服务器和 IDS（入侵检测系统）的工作。后来，我开始把 FreeBSD 当作我的主要操作系统使用了几年。我一直很喜欢这个操作系统的完整性，从基本系统到内核，当然还有 Ports。

## 你是如何成为提交者的？ {#你是如何成为提交者的}

**Rainer:** 在使用 FreeBSD 的早期，我偶尔会在邮件列表和论坛上发布一些建议。创建官方的 bug 报告源于我希望提交一些还没有作为新 Ports 存在的软件。作为我最早的提交之一，我在 2009 年提交了一个新的 Port：math/saga。经过一些邮件列表外的沟通，三天后这个 Port 就被接受了。那种感觉真好！接下来的几年里，我提交了大约 220 个 PR。2014 年，Wen Heping 问我是否有兴趣获得提交权限。虽然我非常高兴被邀请，但因为我的工作太过繁忙，我拒绝了。在接下来的时间里，我不得不又两次推迟了如此诱人的邀请。

今年春末，Tobias C. Berner 问我是否有兴趣获得 Ports 提交权限。经过一些考虑，我愉快地接受了。Tobias 和 Gleb Popov 是非常友善、耐心且乐于助人的导师，向他们学习真的非常有趣。

**Gordon:** 我在 2004 年左右曾不时地贡献一些补丁。2018 年之后，我有了一些空闲时间，回忆起以前在项目中的乐趣，翻阅了一些发布文档并重新安装了它。我一直喜欢全面的文档，尤其是手册页和 FreeBSD 手册，于是我开始提交一些补丁，并在今年六月初获得了提交权限。

## 加入 FreeBSD 项目后的经历如何？你有什么建议给那些有兴趣成为 FreeBSD 提交者的读者吗？ {#加入-freebsd-项目后的经历如何-你有什么建议给那些有兴趣成为-freebsd-提交者的读者吗}

**Rainer:** 在我作为 Ports 提交者的几周时间里，我获得了使用 Subversion 的经验，学习了提交过程中的许多约定，并拓展了我对 Ports 框架的整体理解。与许多其他社区相比，我发现 FreeBSD 社区尤其开放、乐于助人、反应迅速且具体。与这个社区中的其他人一起解决问题真是一种乐趣。

即使是作为没有专业编程或网络管理知识的补丁提交者，你也能在 Ports 和文档方面做出很多贡献。但到目前为止，我作为提交者的经验还很有限。尽管如此，我还是建议有兴趣的人承担 FreeBSD Ports 开发的责任。作为补丁提交者，你应该从一个你感兴趣的特定领域开始。

**Gordon:** 这段经历非常棒。Benedict Reuschling 是我的导师，他在解释文档质量的细微差别时做得非常好，每当我遇到问题时，他总是伸出援手。如果有人通过 Bugzilla 提交补丁，他们也应该在 FreeBSD Phabricator 中创建一个 differential。这样，补丁更有可能被审查并在之后被采纳为提交。FreeBSD 开发者会注意到你提交的补丁数量，这可能使你获得提交权限。

---

**DRU LAVIGNE** 是《BSD Hacks》和《The Best of FreeBSD Basics》的作者。
