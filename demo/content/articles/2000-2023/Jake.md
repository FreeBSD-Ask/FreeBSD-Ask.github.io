+++
title = "BSDCan 2023 旅行报告：Jake Freeland"
template = "page.html"
weight = 123
date = 2026-12-17T05:15:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2000-2023/Jake.md"
nav_key = "articles/2000-2023/Jake"
edit_path = "2000-2023/Jake.md"
updated = "2026-12-17T05:15:28+08:00"
prev = { title = "BSDCan 2023 旅行报告：Andrew Fengler", path = "@/articles/2000-2023/Andrew.md" }
next = { title = "AsiaBSDCon 2023 旅行报告：Chih-Hsin Chang", path = "@/articles/2000-2023/Chih-Hsin.md" }
font_preload = [5, 6, 7, 8, 9, 13, 14, 27, 28, 29, 30, 31, 257]
critical_text = "BSDCan 2023 旅行报告：Jake Freeland\nBSDCan 2023 旅行报告：Jake Freeland { bsdcan 2023 旅行报告 jake freeland} 原文：BSDCan 2023 Trip Report: Jake Freeland 2023 年 5 月 25 日 作者：Jake Freeland FreeBSD 基金会出资赞助我前往加拿大渥太华，参加 2023 年 FreeBSD 开发者峰会和 BSDCan 大会，对此我很感激。我登上航班，在 5 月 16 日深夜抵达 YOW 机场（渥太华国际机场）。我乘坐 OCTranspo（渥太华卡尔顿交通局）的 97 路公交车到 Hurdman 车站，在那里换乘 Hurdman East 轻轨前往渥太华大学。我事先安排好与 Mark Johnston 合住一间双人套房，于是前往 U90 Residences（学生宿舍楼）找我的房间。到了之后，我设好第二天早上的闹钟，很快就睡着了。 第二天早晨醒来后，我走在去往峰会的路上，竟然遇到了 Kirk McKusick。我读过 Kirk 的《FreeBSD 操作系统设计与实现》一书，把他视作计算机界的传奇人物，因此非常渴望与他交谈。Kirk 为人友好，整个行程下来，我们彼此熟络了不少。 开发者峰会第一天令人兴奋，也让人疲惫。基金会登台，介绍了后勤和核心团队方面的更新。我很喜欢 Mark Johnston 的引导式代码阅读\nBSDCan 2023 旅行报告：Jake Freeland {#bsdcan-2023-旅行报告-jake-freeland}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# BSDCan 2023 旅行报告：Jake Freeland {#bsdcan-2023-旅行报告-jake-freeland}

- 原文：[BSDCan 2023 Trip Report: Jake Freeland](https://freebsdfoundation.org/blog/bsdcan-2023-trip-report-jake-freeland/)
- 2023 年 5 月 25 日
- 作者：Jake Freeland

FreeBSD 基金会出资赞助我前往加拿大渥太华，参加 2023 年 FreeBSD 开发者峰会和 BSDCan 大会，对此我很感激。我登上航班，在 5 月 16 日深夜抵达 YOW 机场（渥太华国际机场）。我乘坐 OCTranspo（渥太华卡尔顿交通局）的 97 路公交车到 Hurdman 车站，在那里换乘 Hurdman East 轻轨前往渥太华大学。我事先安排好与 Mark Johnston 合住一间双人套房，于是前往 U90 Residences（学生宿舍楼）找我的房间。到了之后，我设好第二天早上的闹钟，很快就睡着了。

第二天早晨醒来后，我走在去往峰会的路上，竟然遇到了 Kirk McKusick。我读过 Kirk 的《FreeBSD 操作系统设计与实现》一书，把他视作计算机界的传奇人物，因此非常渴望与他交谈。Kirk 为人友好，整个行程下来，我们彼此熟络了不少。

开发者峰会第一天令人兴奋，也让人疲惫。基金会登台，介绍了后勤和核心团队方面的更新。我很喜欢 Mark Johnston 的引导式代码阅读，他讲解了构成 ULE 调度器的内部机制。Mark 把调度器总结得很好，一边讲解一边带大家读代码。那天晚上，一大群人聚在黑客休息室写代码。Warner Losh 和 Mark Johnston 还热心地帮我调试 FreeBSD 的 timerfd 实现。

开发者峰会第二天也是最后一天，可能是我整个行程中最喜欢的一天。我很享受围绕 FreeBSD 14.0 和 15.0 的讨论与规划。看到即将发布的版本会加入哪些功能、又会砍掉哪些，尤其令人兴奋。讨论中一个值得注意的话题是弃用 32 位支持，最后大家认为 32 位很可能会在 15.0 中被放弃。主会议结束后，我与 Kirk McKusick、Mike Karels 以及 Pierre Pronchery 一起走到 Father & Sons 餐厅。我们四个人一边吃饭一边聊旅行，Kirk 还讲了几个他开发 UFS 时最疯狂的故事。

第二天是 BSDCan 第一天。我听了五场演讲，最喜欢的是 Colin Percival 的《Porting FreeBSD to Firecracker》和 Kirk McKusick 的《Gunion(8): a new GEOM utility in the FreeBSD Kernel》。Percival 着重讲如何尽量缩短 FreeBSD 的启动时间，其中他把进入用户态之前的时间压到了 33.382 毫秒，我尤其喜欢这部分。Kirk 的演讲直观地概述了 FreeBSD 的 I/O 模型，也正好补了我需要的一次复习。

BSDCan 最后一天有鐘凡的《VT-IME: Input Method Editor in FreeBSD vt(4)》演讲，他讲了如何在 FreeBSD 虚拟终端中加入多字节符号支持。想在 tty 里输入中文、日文或韩文的人，会觉得这特别有用。鐘凡的演示很精彩，他的工作也令人印象深刻。Warner Losh 的《kboot: Booting FreeBSD with LinuxBoot》可能是我听过的技术含量最高的演讲，但也是最吸引人的。Warner 指出了 UEFI 的许多设计缺陷，并提出 LinuxBoot 可能会是未来更好的预启动环境。他展示的 FreeBSD LinuxBoot 吉祥物幻灯片也很有意思。

最后，我与 Kirk、Mike 一起走到 BSDCan 的会后派对。我们三个和 Warner Losh、John Baldwin、Brooks Davis 以及 Pawel Dawidek 一起吃饭。大家聊了 FreeBSD 的未来，以及如何吸引更年轻的群体。最热门的话题包括放弃 IRC，以及为 Framework 笔记本提供预装 FreeBSD 的镜像。

第二天早晨，我在返回 YOW 机场的路上遇到了 Joseph Mingrone。正是 Joe 把我推荐给基金会，让我拿到这次旅行资助和实习机会，我对他感激不尽。我们俩聊了聊各自的旅行经历，一起在机场登机口坐到登机。

参加开发者峰会和 BSDCan 让我与 BSD 社区中一些最具影响力的人建立了联系。我很感谢 FreeBSD 基金会提供了这次机会。我计划以后能再参加一次 BSD 会议，并且希望到那时我已能全职从事 BSD 相关的工作。
