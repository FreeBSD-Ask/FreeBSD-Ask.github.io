+++
title = "BSDCan 2023 旅行报告：Andrew Fengler"
template = "page.html"
weight = 122
date = 2026-12-17T05:15:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2000-2023/Andrew.md"
nav_key = "articles/2000-2023/Andrew"
edit_path = "2000-2023/Andrew.md"
updated = "2026-12-17T05:15:28+08:00"
prev = { title = "在 FreeBSD Jail 中使用 OpenRC 启动并运行 Devuan GNU+Linux 系统", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-jail-booting-and-running-devuan-gnu+linux-with-openrc.md" }
next = { title = "BSDCan 2023 旅行报告：Jake Freeland", path = "@/articles/2000-2023/Jake.md" }
font_preload = [5, 6, 7, 9, 11, 13, 14, 27, 28, 29, 30, 31, 144, 257]
critical_text = "BSDCan 2023 旅行报告：Andrew Fengler\nBSDCan 2023 旅行报告：Andrew Fengler { bsdcan 2023 旅行报告 andrew fengler} 原文：BSDCan 2023 Trip Report: Andrew Fengler 作者：Andrew Fengler 2023 年 6 月 8 日 今年我有机会到渥太华参加 BSDCan，并协助大会的视频直播。此次行程的住宿费用由 FreeBSD 基金会慷慨承担，我对此非常感激。会议恢复线下举行，固然令人高兴，但中断了数年，我们的直播工作难免生疏。FreeBSD 开发者峰会和大会本身都要把设备调通、保证顺利运行，那段时间确实相当忙乱。我愿意相信，在现有条件下我们已经做得不错，不过也希望今后几年能做得更好。 今年有不少有趣的演讲。很高兴看到 BSD 圈子依然发展顺利，许多人还在做有意思的事情。我坐下来听的演讲不多，但其中有两场特别喜欢。 我工作中经常做配置管理，因此佐藤広生关于 syspack 的演讲让我觉得很有意思。这套配置管理系统非常简单，依赖极少；更重要的是，它把管理 FreeBSD 系统需要考虑的种种情况都纳入了设计，而大多数配置管理系统都做不到这一点。我认为，如果有人要对 FreeBSD 机器做基本的配置管理，它会非常有用；而且只需少量中央管理设施，它就能轻松管好整个网络。对轻度管理的机器，它也特别有用。这类机器往往调好之后就搁置多年，直\nBSDCan 2023 旅行报告：Andrew Fengler {#bsdcan-2023-旅行报告-andrew-fengler}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# BSDCan 2023 旅行报告：Andrew Fengler {#bsdcan-2023-旅行报告-andrew-fengler}

- 原文：[BSDCan 2023 Trip Report: Andrew Fengler](https://freebsdfoundation.org/blog/bsdcan-2023-trip-report-andrew-fengler/)
- 作者：Andrew Fengler
- 2023 年 6 月 8 日

今年我有机会到渥太华参加 BSDCan，并协助大会的视频直播。此次行程的住宿费用由 FreeBSD 基金会慷慨承担，我对此非常感激。会议恢复线下举行，固然令人高兴，但中断了数年，我们的直播工作难免生疏。FreeBSD 开发者峰会和大会本身都要把设备调通、保证顺利运行，那段时间确实相当忙乱。我愿意相信，在现有条件下我们已经做得不错，不过也希望今后几年能做得更好。

今年有不少有趣的演讲。很高兴看到 BSD 圈子依然发展顺利，许多人还在做有意思的事情。我坐下来听的演讲不多，但其中有两场特别喜欢。

我工作中经常做配置管理，因此佐藤広生关于 syspack 的演讲让我觉得很有意思。这套配置管理系统非常简单，依赖极少；更重要的是，它把管理 FreeBSD 系统需要考虑的种种情况都纳入了设计，而大多数配置管理系统都做不到这一点。我认为，如果有人要对 FreeBSD 机器做基本的配置管理，它会非常有用；而且只需少量中央管理设施，它就能轻松管好整个网络。对轻度管理的机器，它也特别有用。这类机器往往调好之后就搁置多年，直到某处出故障，才不得不逆向分析当初是怎么把系统跑起来的。当初若是用几份 syspack 配置做的改动，那么所有改动都很容易追溯。

鐘凡的 VT-IME 演讲同样有趣，讲的是为 FreeBSD 终端 VT 添加输入法。这能让用户输入标准键盘之外的字符。如今文件名等地方越来越多地用到 Unicode 字符，因此这项功能也越来越必要。我原以为这项工作会非常复杂，需要给 VT 做大规模扩展；没想到实现起来相当直观，尽管我对 VT 的内部机制一无所知，也能轻松跟上。

我也很喜欢待在黑客休息室，和大家聊各自的想法，还遇到几位同样在琢磨今后如何改进视频直播的人。我们聊了很多，但愿都有收获，我也期待把其中一些想法试一试。

今年的 BSDCan 再次非常精彩，我希望 2024 年还能再来。
