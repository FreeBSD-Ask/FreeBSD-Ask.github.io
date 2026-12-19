+++
title = "BSDTW 2017 旅行报告：杨光远"
template = "page.html"
weight = 132
date = 2026-12-17T05:15:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2000-2023/bsdtw-17-trip-report-guangyuan-yang.md"
nav_key = "articles/2000-2023/bsdtw-17-trip-report-guangyuan-yang"
edit_path = "2000-2023/bsdtw-17-trip-report-guangyuan-yang.md"
updated = "2026-12-17T05:15:28+08:00"
prev = { title = "遇见 2022 年 FreeBSD 谷歌编程之夏学生：Koichi Imai", path = "@/articles/2000-2023/Imai-2022.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 41, 257]
critical_text = "BSDTW 2017 旅行报告：杨光远\nBSDTW 2017 旅行报告：杨光远 { bsdtw 2017 旅行报告 杨光远} 原文：BSDTW ’17 Trip Report: Guangyuan Yang 作者：杨光远 发布时间：2017 年 12 月 14 日 BSDTW 2017 是我自 BSDCan 2017 之后参加的首场国际 BSD 会议；参加 BSDCan 2017 时，我还是 FreeBSD 基金会的实习生。我当时是大二学生，也是刚加入不久的贡献者。这个社区的友善与包容，以及大家对我一些小贡献的认可，让我很愿意留在 FreeBSD 社区继续出力。实习结束后，我成为了 FreeBSD committer，并继续参与 FreeBSD 的相关工作。我很感激 FreeBSD 基金会提供了宝贵的机会，让我得以参加今年在台湾台北举办的 BSDTW。 在 2017 年的 BSDTW 之前，BSD 会议已经十多年没在台湾办过了。会议开幕时，活动组织者許立文报告说，出席人数超出预期，这是个好消息。随后，我听了 Arun Thomas 关于 RISC V、George Neville Neil 关于 FreeBSD 上的 DTrace，以及 Allan Jude 关于 ZFS 高级集成的演讲。这些技术我日常一直在用，或者一直想用。这些演讲都从基础讲起，又深入技术细节，让我很受启发。 下午，我在基金会展台与 George Ne\nBSDTW 2017 旅行报告：杨光远 {#bsdtw-2017-旅行报告-杨光远}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# BSDTW 2017 旅行报告：杨光远 {#bsdtw-2017-旅行报告-杨光远}

- 原文：[BSDTW ’17 Trip Report: Guangyuan Yang](https://freebsdfoundation.org/blog/bsdtw-17-trip-report-guangyuan-yang/)
- 作者：杨光远
- 发布时间：2017 年 12 月 14 日

[BSDTW 2017](https://bsdtw.org/) 是我自 BSDCan 2017 之后参加的首场国际 BSD 会议；参加 BSDCan 2017 时，我还是 FreeBSD 基金会的实习生。我当时是大二学生，也是刚加入不久的贡献者。这个社区的友善与包容，以及大家对我一些小贡献的认可，让我很愿意留在 FreeBSD 社区继续出力。实习结束后，我成为了 FreeBSD committer，并继续参与 FreeBSD 的相关工作。我很感激 FreeBSD 基金会提供了宝贵的机会，让我得以参加今年在台湾台北举办的 BSDTW。

在 2017 年的 BSDTW 之前，BSD 会议已经十多年没在台湾办过了。会议开幕时，活动组织者許立文报告说，出席人数超出预期，这是个好消息。随后，我听了 Arun Thomas 关于 RISC-V、George Neville-Neil 关于 FreeBSD 上的 DTrace，以及 Allan Jude 关于 ZFS 高级集成的演讲。这些技术我日常一直在用，或者一直想用。这些演讲都从基础讲起，又深入技术细节，让我很受启发。

下午，我在基金会展台与 George Neville-Neil 一起值班，愉快地交流了近况。我还有机会见到并结识了来自台湾的开发者 Kevin Lo 和 Ruey Cherng-Yu，我们在网上有过很多合作。我们讨论了文档本地化的方法论和工具链。我还花时间与朋友和熟人见面、叙旧。

第一天安排得满满当当，结束后我们到 La Villa Danshui 餐厅聚餐，这家餐厅紧邻美丽的淡水河。开发者、贡献者、用户和爱好者齐聚一堂，回顾当天的收获，分享各自的故事。我遇到了来自澳大利亚的 ports committer Ben Woods，他向我讲了 FreeBSD Python ports 的陷阱和注意事项、如何打造更好的 port，以及如何成为 ports committer。

![](https://freebsdfoundation.org/wp-content/uploads/2017/12/Charlie_HirokiBSDTW-300x200.jpg)

第二天，我也听了几场演讲，之后继续在展台值班、逛其他展台，还花了很多时间和各种人交谈。我和 Mariusz Zaborski 聊了聊推动学生参与 FreeBSD 项目的事。我们分享了他作为学生、后来又当导师的谷歌编程之夏经历，以及我在 FreeBSD 基金会的实习经历，一起琢磨怎样让学生更投入、更愿意长期参与项目，这些讨论对我也很有启发。他还介绍了自己在 Capsicum 上的工作，随后又做了一场精彩演讲，讲如何用 Capsicum 对基本系统做沙箱化。

应市场团队的要求，我在活动期间拍了许多照片，并发在基金会的官方社交媒体和我的个人账号上。这些照片为会议和 FreeBSD 项目吸引了不少关注。同时，能和许多知名开发者合影，我也非常激动；他们的昵称我在提交记录或 IRC 频道里一眼就能认出来。与他们面对面交流，既令人振奋又有趣。

![](https://freebsdfoundation.org/wp-content/uploads/2017/12/BSDTWsignage-225x300.jpg)

在 FreeBSD 基金会展台值班，结果成了会议中最愉快的部分之一。一些开发者通过之前的基金会博客文章或 BSDNow 采访认出了我，主动过来分享他们的兴趣和手头正在做的工作；我也很享受分享自己的经验，并向他们学习。此外，会议在台湾举办，来了许多当地学生和爱好者，他们可能无法参加其他 BSD 会议（译注：原文此处为“may have been able to attend”，按上下文应为“may not have been able to attend”）。我分享了自己参与社区的经验，今后也会继续和其中许多人一起贡献。

我带来了运行 FreeBSD 12-CURRENT 的树莓派和一块 LED 屏，用来做演示。遗憾的是，arm64 上的 FreeBSD 开发很活跃，-CURRENT 分支又不太稳定，系统在最近一次更新中出了故障。重新配置花了一些时间，但它还是吸引了不少关注。人们兴奋地和我聊他们在 FreeBSD 和物联网方面的经验，问我 FreeBSD 在 arm64 上的状态，或者只是惊讶于 FreeBSD 居然能跑在物联网设备上。多数人都表示，希望自己也有一台运行 FreeBSD 的物联网设备。

总体而言，这次的旅程非常棒。我收获了新的知识与灵感、新的友谊，以及一长串待办事项。我感谢 FreeBSD 基金会的旅行资助，让我能够参加此次行程。

我要感谢許立文和所有会议工作人员。你们不仅办了一场精彩的会议，还协助我（来自中国大陆的旅行者）办理旅行证件和审批，让我得以亲身参与。

我也非常感激前导师 Ed Maste 及其他基金会成员的鼓励与指导，以及整个社区的帮助与支持。没有你们的持续关心和帮助，我可能无法坚持留下来，参与像这样的精彩活动；若真如此，我一定会后悔。

我期待未来能再次参加这样的活动，与朋友和熟人见面叙旧，分享我对 FreeBSD 的了解与热情，并学到更多东西。明年见！
