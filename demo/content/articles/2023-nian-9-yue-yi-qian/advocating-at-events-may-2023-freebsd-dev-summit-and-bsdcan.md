+++
title = "参与宣传：2023 年 5 月的 FreeBSD 开发者峰会和 BSDCan"
template = "page.html"
weight = 94
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/advocating-at-events-may-2023-freebsd-dev-summit-and-bsdcan.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/advocating-at-events-may-2023-freebsd-dev-summit-and-bsdcan"
edit_path = "2023-nian-9-yue-yi-qian/advocating-at-events-may-2023-freebsd-dev-summit-and-bsdcan.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "在 FreeBSD 的 jail 中安装 NextCloud", path = "@/articles/2023-nian-9-yue-yi-qian/install_nextcloud_on_freebsd_in_jail.md" }
next = { title = "恭喜 FreeBSD 迎来 30 周年！为什么开源项目 FreeBSD 能够持续存在", path = "@/articles/2023-nian-9-yue-yi-qian/happy-30th-freebsd-why-the-freebsd-open-source-project-has-endured.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "参与宣传：2023 年 5 月的 FreeBSD 开发者峰会和 BSDCan\n参与宣传：2023 年 5 月的 FreeBSD 开发者峰会和 BSDCan { 参与宣传 2023 年 5 月的 freebsd 开发者峰会和 bsdcan} 作者：Anne Dickison 译者：ykla/chatgpt 2023 年 5 月的 FreeBSD 开发者峰会 和 BSDCan，让许多 FreeBSD 社区成员（包括我自己）重返线下活动。能再次和大家面对面，感觉太好了。线下活动，尤其是开发者峰会这类活动，是 FreeBSD 社区不可或缺的一部分。能面对面聊聊自己遇到的问题、讨论新版本的进展，这些对推动项目前进都至关重要。从宣传角度看，这次活动是与使用 FreeBSD 的公司交流的机会，可以了解哪些做法有效、哪些无效，也能更深入地了解人们为什么选择 FreeBSD，并招募其他人帮我们做宣传。今年 5 月的开发者峰会格外令人兴奋，因为我们得以庆祝 FreeBSD 的 30 周年。这个稍后再细说。 基金会团队成员也是组织委员会的一部分，从 1 月起就一直在开会，筹备我们两年来的首次线下会议。要打理的活动细节很多，抵达会场时看到等着我的成箱 T 恤和 FreeBSD 杂志，我着实松了一口气。组织委员会也得提一句 BSDCan 的 Dan Langille 提供的宝贵帮助，不然就是我们的疏忽。与 BSDCan 同场举办，让开发者峰会的筹办轻松了许多。 活动由组织委员会成员、\n参与宣传：2023 年 5 月的 FreeBSD 开发者峰会和 BSDCan {#参与宣传-2023-年-5-月的-freebsd-开发者峰会和-bsdcan}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 参与宣传：2023 年 5 月的 FreeBSD 开发者峰会和 BSDCan {#参与宣传-2023-年-5-月的-freebsd-开发者峰会和-bsdcan}

- 作者：Anne Dickison
- 译者：ykla/chatgpt

2023 年 5 月的 [FreeBSD 开发者峰会](https://wiki.freebsd.org/DevSummit/202305) 和 [BSDCan](https://www.bsdcan.org/2023/)，让许多 FreeBSD 社区成员（包括我自己）重返线下活动。能再次和大家面对面，感觉太好了。线下活动，尤其是开发者峰会这类活动，是 FreeBSD 社区不可或缺的一部分。能面对面聊聊自己遇到的问题、讨论新版本的进展，这些对推动项目前进都至关重要。从宣传角度看，这次活动是与使用 FreeBSD 的公司交流的机会，可以了解哪些做法有效、哪些无效，也能更深入地了解人们为什么选择 FreeBSD，并招募其他人帮我们做宣传。今年 5 月的开发者峰会格外令人兴奋，因为我们得以庆祝 FreeBSD 的 30 周年。这个稍后再细说。

基金会团队成员也是组织委员会的一部分，从 1 月起就一直在开会，筹备我们两年来的首次线下会议。要打理的活动细节很多，抵达会场时看到等着我的成箱 T 恤和 FreeBSD 杂志，我着实松了一口气。组织委员会也得提一句 BSDCan 的 Dan Langille 提供的宝贵帮助，不然就是我们的疏忽。与 BSDCan 同场举办，让开发者峰会的筹办轻松了许多。

活动由组织委员会成员、出色的主持人 John Baldwin 开场，他介绍了当天的日程，并向赞助商致谢。[Tarsnap](https://www.tarsnap.com/) 与 FreeBSD 基金会一起以金牌赞助商身份加入，让 Colin Percival 得以延续他为开发者峰会 T 恤设计背面的老传统。iX Systems [TrueNAS](https://www.truenas.com/) 和 [Linux Professional Institute](https://www.lpi.org/) 以铜牌赞助商身份赞助了峰会。FreeBSD 生态内的公司愿意支持面向开发者的活动，我们总是心怀感激。

活动以 FreeBSD 基金会的进展报告开场。演讲不是我的强项，但我很高兴能和同事一起，介绍今年以来我们在宣传方面做了哪些工作。

当天余下的日程包括核心团队的进展报告、Mark Johnston 主持的引导式代码阅读（从会后讨论看，参与者很喜欢），以及围绕谷歌代码之夏和外部工具链的分组工作会议。

到了下一次休息，我们庆祝了 FreeBSD 项目的 30 周年，还配了个时间线蛋糕！有 FreeBSD 元老 Kirk McKusick 和 Mike Karels 到场一起庆祝，太好了。

第一天在“FreeBSD by the Fire”系列活动的延续中结束。Mike Karels 上台分享 FreeBSD 早期的故事，并回答大家的问题。

接下来，基金会在大学宿舍一层的“黑客休息室”办了场披萨派对。重回线下形式，最大的好处之一就是有地方让大家笔记本挨着笔记本，一起解决问题、学新东西。黑客休息室还给了基金会团队另一个机会：与开发者、企业代表坐下来聊聊，了解他们的需求，看我们可能需要补上哪些空白。

开发者峰会第二天，基金会首先向 Colin Percival 颁奖，表彰他在组织 13.2 RELEASE 发布方面的努力。当时 FreeBSD 发布工程师 Glen Barber 不在，Colin 挺身而出，让工作保持正轨。他的付出大家看在眼里。

随后，John 主持了 14.0 RELEASE 收尾会议，和大家一起确认新版本今年秋季发布的一切都已就绪。创新永不停歇，John 接着又主持了一场 15.0 RELEASE 规划会议。峰会最后是分组工作会议，聚焦基金会的技术路线图、文档以及工作流程/GitHub PR。所有会议的幻灯片见 2023 年 5 月 FreeBSD 开发者峰会 [wiki](https://wiki.freebsd.org/DevSummit/202305)。多亏 Allan Jude 和 ScaleEngine、Patrick McEvoy 和 Andrew Fengler 的支持，会议还做了直播，视频见 FreeBSD Project 的 [YouTube 频道](https://www.youtube.com/c/FreeBSDProject)。

BSDCan 一开幕，基金会的展台也开张了。同事 Drew Gurkowski、Deb Goodkin 和我早早就到场布置。BSDCan 的展台是我最喜欢待的地方之一。Drew 和我可以借此与社区交流，了解大家如何使用 FreeBSD，同时发掘更多推广项目的渠道。今年的展台特别令人兴奋，因为我们得以展示新出的 30 周年纪念品、时间线海报，以及 [《FreeBSD Journal》特刊](https://freebsdfoundation.org/past-issues/freebsd-30th-anniversary-special-edition/)的印刷版。

BSDCan 最后一天，Drew 和我还拉了一些人做采访，作为我们庆祝 [FreeBSD 日](https://freebsdfoundation.org/national-freebsd-day/)的一部分。Drew 问了很好的问题：人们为什么用 FreeBSD、怎么用；甚至还问了 Kirk McKusick 怎么看 30 年后的 FreeBSD。这些采访也能在项目的 [YouTube 频道](https://www.youtube.com/c/FreeBSDProject) 上看到。

从宣传角度看，FreeBSD 开发者峰会和 BSDCan 对基金会的营销工作至关重要。我们有机会向实际做事的人学习。社区的意见帮我们提炼出关于使用 FreeBSD 益处的具体表述，也帮我们想出新活动策略，并评估整个宣传路线图中哪些做法有效、哪些无效。对基金会团队来说，这一周忙碌不堪、累得痛快，我们乐在其中。感谢所有来展台、参与采访、在峰会上演讲的人，是你们让我们在渥太华的这一周如此成功。明年见。

---

原文地址：<https://freebsdfoundation.org/blog/advocating-at-events-may-2023-freebsd-dev-summit-and-bsdcan/>
