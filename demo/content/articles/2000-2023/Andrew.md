+++
title = "BSDCan 2023 旅行报告：Andrew Fengler"
template = "page.html"
weight = 122
date = 2026-12-11T17:48:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2000-2023/Andrew.md"
nav_key = "articles/2000-2023/Andrew"
edit_path = "2000-2023/Andrew.md"
updated = "2026-12-11T17:48:56+08:00"
prev = { title = "在 FreeBSD Jail 中使用 OpenRC 启动并运行 Devuan GNU+Linux 系统", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-jail-booting-and-running-devuan-gnu+linux-with-openrc.md" }
next = { title = "BSDCan 2023 旅行报告：Jake Freeland", path = "@/articles/2000-2023/Jake.md" }
+++
# BSDCan 2023 旅行报告：Andrew Fengler {#bsdcan-2023-旅行报告-andrew-fengler}

- 原文：[BSDCan 2023 Trip Report: Andrew Fengler](https://freebsdfoundation.org/blog/bsdcan-2023-trip-report-andrew-fengler/)
- 作者：Andrew Fengler
- 2023 年 6 月 8 日

今年我有机会参加在渥太华举办的 BSDCan，并协助大会的视频直播工作。FreeBSD 基金会慷慨地承担了我此次旅行的住宿费用，我对此非常感激。虽然能够恢复线下举行的会议令人欣喜，但数年的中断让我们在直播工作上有些生疏。在为 FreeBSD 开发者峰会和大会本身调试一切以确保顺利运行的过程中，的确相当忙乱。我愿意相信我们在现有条件下完成得不错，不过我也希望后续几年能够做得更好。

今年有不少有趣的演讲。很高兴看到 BSD 世界依然发展顺利，许多人仍在从事有意思的工作。我只坐下来听了几场演讲，但其中有两场我特别喜欢。

佐藤広生的 syspack 演讲非常有趣，因为我在工作中经常涉及配置管理。它是一款非常简单、依赖极少的配置管理系统，更重要的是，它把管理 FreeBSD 系统所需的种种因素都考虑在内，而大多数配置管理系统并没有做到这一点。我认为这对需要对 FreeBSD 机器进行基本配置管理的人来说非常有用，而且它只需极少的中央管理基础设施就可以轻松管理整个网络。它对于那些轻度管理的机器也特别有用，这类机器通常是一开始调好后就放着不用，直到多年后某个地方坏掉，才需要逆向分析当初是怎么让系统跑起来的。如果当时你是用几份 syspack 配置文件做的修改，那么就可以轻松追踪所有更改。

鐘凡的 VT-IME 演讲同样有趣，内容是为 FreeBSD 终端 VT 添加输入法。这能让用户输入标准键盘之外的字符，而在文件名和其他地方需要使用 Unicode 字符时，这一点越来越必要。我原以为这会是一个非常复杂的工作，需要对 VT 进行大规模扩展，但实际上实现过程相当直观，哪怕我对 VT 的内部机制一无所知，也轻松跟上了。

我也很享受在黑客沙龙与他人交流想法，并且遇到了一些同样在思考如何改进未来视频直播的人。我们进行了许多（希望是）富有成果的讨论，我期待能够尝试其中的一些想法。

今年的 BSDCan 再次非常精彩，我希望 2024 年还能再来。
