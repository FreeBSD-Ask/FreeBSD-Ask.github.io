+++
title = "FOSDEM 2023 会议报告"
template = "page.html"
weight = 127
date = 2026-12-17T05:15:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2000-2023/FOSDEM-2023.md"
nav_key = "articles/2000-2023/FOSDEM-2023"
edit_path = "2000-2023/FOSDEM-2023.md"
updated = "2026-12-17T05:15:28+08:00"
prev = { title = "第 20 届南加州 Linux 博览会（SCaLE）会议报告", path = "@/articles/2000-2023/SCaLE20X-Report.md" }
next = { title = "EuroBSDCon 2022 旅行报告：Patrick McEvoy", path = "@/articles/2000-2023/Patrick.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FOSDEM 2023 会议报告\nFOSDEM 2023 会议报告 { fosdem 2023 会议报告} FOSDEM 2023 Conference Report 2023 年 3 月 2 日 Drew Gurkowski 几周前，FOSDEM 恢复线下举办，我有机会和开源社区的朋友们相聚布鲁塞尔。这是我第一次来布鲁塞尔，能与比利时广泛的开源社区交流，我很高兴。对 FreeBSD 基金会来说，这是继续推广 FreeBSD 的绝佳机会，也能与 FreeBSD 用户和开发者面对面交流。 FOSDEM 展览区设有 FreeBSD 展台，我和许多基金会工作人员、社区志愿者一起在那儿值班。会议出席情况超出我的预期，两天内有成千上万人参会。走廊里人头攒动，FreeBSD 展台前的参会者始终源源不断；我们分发周边，并与现有用户和潜在用户聊 FreeBSD 操作系统。参会者形形色色，许多资深的 FreeBSD 用户和开发者也在展台前驻足。 活动这么拥挤，一个副作用就是我们和参会者交流的时间少了些，不过还是和许多人聊得很深入。FOSDEM 这类会议的好处之一，是终于能把人和名字对上号——许多社区成员我此前只在网上打过交道。第一天有个特别美好的瞬间：两位 FreeBSD 开发者聊着聊着突然发现，他们早已就同一个问题用邮件沟通过。 我目前在基金会做的一个项目，是整理并更新 FreeBSD 的开发与历史时间线。有 FreeBSD 用户\nFOSDEM 2023 会议报告 {#fosdem-2023-会议报告}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FOSDEM 2023 会议报告 {#fosdem-2023-会议报告}

- [FOSDEM 2023 Conference Report](https://freebsdfoundation.org/blog/fosdem-2023-conference-report/)
- 2023 年 3 月 2 日
- Drew Gurkowski

几周前，FOSDEM 恢复线下举办，我有机会和开源社区的朋友们相聚布鲁塞尔。这是我第一次来布鲁塞尔，能与比利时广泛的开源社区交流，我很高兴。对 FreeBSD 基金会来说，这是继续推广 FreeBSD 的绝佳机会，也能与 FreeBSD 用户和开发者面对面交流。

![](https://freebsdfoundation.org/wp-content/uploads/2023/02/IMG_4653-1024x995.png)

FOSDEM 展览区设有 FreeBSD 展台，我和许多基金会工作人员、社区志愿者一起在那儿值班。会议出席情况超出我的预期，两天内有成千上万人参会。走廊里人头攒动，FreeBSD 展台前的参会者始终源源不断；我们分发周边，并与现有用户和潜在用户聊 FreeBSD 操作系统。参会者形形色色，许多资深的 FreeBSD 用户和开发者也在展台前驻足。

活动这么拥挤，一个副作用就是我们和参会者交流的时间少了些，不过还是和许多人聊得很深入。FOSDEM 这类会议的好处之一，是终于能把人和名字对上号——许多社区成员我此前只在网上打过交道。第一天有个特别美好的瞬间：两位 FreeBSD 开发者聊着聊着突然发现，他们早已就同一个问题用邮件沟通过。

我目前在基金会做的一个项目，是整理并更新 FreeBSD 的开发与历史时间线。有 FreeBSD 用户走过来，兴奋地讲起自己早年用 FreeBSD 和 BSD 的经历，我尤其感兴趣。我确认了几个此前找不到出处的历史时间点，还修正了一处（软更新是何时加入的）。FreeBSD 由社区驱动，因此这样的交流对推广项目至关重要。

![](https://freebsdfoundation.org/wp-content/uploads/2023/02/IMG_4654-2-768x1024.png)

FOSDEM 一结束，我立刻前往伦敦，参加英国首个开放技术会议 State of Open Conference。这趟行程让我进一步体会到，会议不仅是推广 FreeBSD 的有效工具，也是与全球 FreeBSD 社区成员见面的宝贵机会。我们很期待恢复线下会议，也希望在世界各地见到更多朋友！

