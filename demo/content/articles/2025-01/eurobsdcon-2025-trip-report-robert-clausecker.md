+++
title = "Robert Clausecker EuroBSDcon 2025 旅行报告"
template = "page.html"
weight = 28
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/eurobsdcon-2025-trip-report-robert-clausecker.md"
nav_key = "articles/2025-01/eurobsdcon-2025-trip-report-robert-clausecker"
edit_path = "2025-01/eurobsdcon-2025-trip-report-robert-clausecker.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "Leah Budzicka EuroBSDcon 2025 旅行报告", path = "@/articles/2025-01/2025-eurobsdcon-trip-report-leah-budzicka.md" }
next = { title = "FreeBSD 在 OCI 运行时规范 v1.3 中获得正式支持", path = "@/articles/2025-01/freebsd-officially-supported-in-oci-runtime-specification-v1-3.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Robert Clausecker EuroBSDcon 2025 旅行报告\nRobert Clausecker EuroBSDcon 2025 旅行报告 { robert clausecker eurobsdcon 2025 旅行报告} 原文：EuroBSDcon 2025 Trip Report – Robert Clausecker 发布日期：2025 年 11 月 12 日 作者：Robert Clausecker 今年的 EuroBSDcon 在克罗地亚萨格勒布大学的工程与计算学院举办。这是我第二次参加 EuroBSDcon：2024 年在都柏林那届，我报告了自己在 [SIMD 增强 libc 字符串函数] 方面的工作；今年我格外期待。感谢 FreeBSD 基金会资助我参会旅费，否则这笔开销我很难负担。 我与 Jan Bramkamp 同行，后来合住一个房间。他在会议上做了一场关于基于 ZFS 的 jail 配置的精彩演讲。我们住在德国柏林，便借机先坐 ICE 高铁到慕尼黑，再换卧铺火车前往萨格勒布。这样我们到达会场时休息充足，还能顺路欣赏斯洛文尼亚乡村的景色。会议上，我们还遇到了 Getz Mikalsen 和 Benni Stürz。两人通过参加去年的谷歌编程之夏接触到这个项目，此外还有另一位来自柏林、对此感兴趣的学生。 今年的 EuroBSDcon 首次延长到五天。头两天是 FreeBSD 开发者峰会（Dev Summit），接着是 Euro\nRobert Clausecker EuroBSDcon 2025 旅行报告 {#robert-clausecker-eurobsdcon-2025-旅行报告}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# Robert Clausecker EuroBSDcon 2025 旅行报告 {#robert-clausecker-eurobsdcon-2025-旅行报告}

- 原文：[EuroBSDcon 2025 Trip Report – Robert Clausecker](https://freebsdfoundation.org/blog/eurobsdcon-2025-trip-report-robert-clausecker/)
- 发布日期：2025 年 11 月 12 日
- 作者：Robert Clausecker

今年的 EuroBSDcon 在克罗地亚萨格勒布大学的工程与计算学院举办。这是我第二次参加 EuroBSDcon：2024 年在都柏林那届，我报告了自己在 [SIMD 增强 libc 字符串函数] 方面的工作；今年我格外期待。感谢 FreeBSD 基金会资助我参会旅费，否则这笔开销我很难负担。

我与 Jan Bramkamp 同行，后来合住一个房间。他在会议上做了一场关于基于 ZFS 的 jail 配置的精彩演讲。我们住在德国柏林，便借机先坐 ICE 高铁到慕尼黑，再换卧铺火车前往萨格勒布。这样我们到达会场时休息充足，还能顺路欣赏斯洛文尼亚乡村的景色。会议上，我们还遇到了 Getz Mikalsen 和 Benni Stürz。两人通过参加去年的谷歌编程之夏接触到这个项目，此外还有另一位来自柏林、对此感兴趣的学生。

今年的 EuroBSDcon 首次延长到五天。头两天是 FreeBSD 开发者峰会（Dev Summit），接着是 Eurobhyvecon，教程同期并行举行。第四、五天则是正式的 EuroBSDcon，三条并行轨道上演讲内容十分丰富。

FreeBSD 开发者峰会第一天，我最感兴趣的是 pkgbase 项目的进展（计划在 FreeBSD 15 中用正规的打包方式取代我们自制的 freebsd-update(8)），以及 CHERI 工作合入上游的进展。我也花了不少时间在会场走廊里跟人交流，同许多参会的项目成员叙了旧。另一个让我意外感兴趣的话题，是 Alfonso Siciliano 关于 FreeBSD 无障碍支持的演讲，这个话题平时很少听到。

第二天也很有意思：我了解到核心团队如何运作、成员们正在处理哪些问题，也对 libzfs 多了一些认识。第三天轻松一些；我没有去 Eurobhyvecon，后来跟几位开发者一起去了不远处的 Nikola Tesla 技术博物馆。

第四、五天的演讲排得满满当当，有时很难决定去哪个轨道。同事 Jan Bramkamp 讲了基于 ZFS 的 FreeBSD jail 配置；接下来 Harald Eilertsen 讲了把 OpenJDK 移植到 FreeBSD 的重重困难，我收获很大——我经常为 ports 树贡献代码，所以特别关心这类问题。下一场演讲介绍了一种供 make(1) 这类并行构建工具使用的轻量级作业服务器协议，为如何以不依赖具体工具的方式解决这个问题指出了新方向。pkgbase 的演讲之后，Björn Zeeb 详细介绍了让 WLAN 驱动在 FreeBSD 上正常工作的进展——这对我们改善笔记本支持至关重要。我的笔记本用的是 Qualcomm QCNFA765 网卡，目前仍不受支持，但显然已经取得了重大进展，完全支持只是时间问题。当天最后一场是 Moin Rahman 关于 FreeBSD ports 树的演讲，我们后来在社交活动上接着讨论。

最后一天，我遗憾地错过了主题演讲，但赶上了 Kirk McKusick 关于 UNIX 守护进程历史的报告（去年我错过了第一版）。午餐后，我在 Charlie Li 的 MIDI 演讲和 John Baldwin 的链接器演讲之间艰难选择，最终去了后者。随后是关于去中心化互联网服务的演讲，以及一场讲解 USB-C 内部运作的精彩讲座，很有启发性。闭幕前，我还听了一场关于如何用 FreeBSD 改善 UNIX 教学的演讲。这一点我格外感兴趣，因为我们每年在柏林自由大学开设 UNIX 系统管理课程，涵盖 FreeBSD、AIX 和 Solaris，也一直在琢磨如何改进课程材料。

除了会议议程，我也感激能有机会见到许多其他 FreeBSD 开发者，讨论各种悬而未决的问题和项目构想。希望明年在比利时布鲁塞尔举办的会议能和今年一样精彩！

衷心感谢 FreeBSD 基金会资助此次行程。
