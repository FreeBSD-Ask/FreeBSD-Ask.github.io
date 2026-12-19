+++
title = "Leah Budzicka EuroBSDcon 2025 旅行报告"
template = "page.html"
weight = 27
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/2025-eurobsdcon-trip-report-leah-budzicka.md"
nav_key = "articles/2025-01/2025-eurobsdcon-trip-report-leah-budzicka"
edit_path = "2025-01/2025-eurobsdcon-trip-report-leah-budzicka.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "FreeBSD 上的高可用 DHCP 服务器", path = "@/articles/2025-01/highly-available-dhcp-server-on-freebsd.md" }
next = { title = "Robert Clausecker EuroBSDcon 2025 旅行报告", path = "@/articles/2025-01/eurobsdcon-2025-trip-report-robert-clausecker.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 31, 257]
critical_text = "Leah Budzicka EuroBSDcon 2025 旅行报告\nLeah Budzicka EuroBSDcon 2025 旅行报告 { leah budzicka eurobsdcon 2025 旅行报告} 原文：2025 EuroBSDCon Trip Report – Leah Budzicka 发布时间：2025 年 11 月 12 日 作者：Leah Budzicka 我是计算机科学三年级学生，也是我所在大学操作系统学生俱乐部 The :wheel Group 的 BOFH（Bastard Operator From Hell，地狱来的混蛋操作员）。我一直关注 BSD，却始终没真正腾出时间去深入了解。 有一天，我在刷 Fediverse 动态时，看到 FreeBSD 基金会在 Mastodon 上发布消息，说旅行资助的截止日期快到了。我一时兴起就提交了申请，想着这是个学习的好机会，也能把新的见解带回学生俱乐部。得知申请获批时我有多惊讶，你可以想见！ 我提前一天到，在萨格勒布老城区闲逛。青旅就在附近，看时间还早，我又顺道去会场看了一眼。 第一天是 FreeBSD 开发者峰会（Developer Summit），我还是来了，希望能帮组织者搭把手，也顺便提前认识一些参会者。虽然并不需要额外人手，我问了问能不能旁听——令我高兴的是，有人把我介绍给 Ed Maste，他爽快地让我参加了。 开幕环节由 Benedict Reuschling 主持\nLeah Budzicka EuroBSDcon 2025 旅行报告 {#leah-budzicka-eurobsdcon-2025-旅行报告}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# Leah Budzicka EuroBSDcon 2025 旅行报告 {#leah-budzicka-eurobsdcon-2025-旅行报告}

- 原文：[2025 EuroBSDCon Trip Report – Leah Budzicka](https://freebsdfoundation.org/blog/2025-eurobsdcon-trip-report-leah-budzicka/)
- 发布时间：2025 年 11 月 12 日
- 作者：Leah Budzicka


我是计算机科学三年级学生，也是我所在大学操作系统学生俱乐部 The :wheel Group 的 BOFH（Bastard Operator From Hell，地狱来的混蛋操作员）。我一直关注 BSD，却始终没真正腾出时间去深入了解。

有一天，我在刷 Fediverse 动态时，看到 FreeBSD 基金会在 Mastodon 上发布消息，说旅行资助的截止日期快到了。我一时兴起就提交了申请，想着这是个学习的好机会，也能把新的见解带回学生俱乐部。得知申请获批时我有多惊讶，你可以想见！

我提前一天到，在萨格勒布老城区闲逛。青旅就在附近，看时间还早，我又顺道去会场看了一眼。

第一天是 FreeBSD 开发者峰会（Developer Summit），我还是来了，希望能帮组织者搭把手，也顺便提前认识一些参会者。虽然并不需要额外人手，我问了问能不能旁听——令我高兴的是，有人把我介绍给 Ed Maste，他爽快地让我参加了。

开幕环节由 Benedict Reuschling 主持，有一个热闹的破冰活动：参会者按不同标准排队，比如参加过多少次会议、来萨格勒布走了多远。这是个立刻与人拉近距离的有趣方式。之后我与 Benedict 交流，他说有兴趣来我的大学做客座讲座。

技术环节同样吸引人。Greg Wallace 的《FreeBSD 企业工作组的经验分享》阐明了企业采用 FreeBSD 的挑战，Brooks Davis 关于 CHERI 安全架构的演讲尤其令人着迷。Ed Maste 介绍了基金会项目的最新进展，让我认识了 Grimoire 和 Sylve；Sven Ruediger 与 Lukas Engelhardt 关于 pkgbase 的演讲，则解释了 FreeBSD 新的升级机制如何取代传统的 freebsd-update(8)。

当晚，我和一群开发者去当地餐馆吃晚饭，饭菜可口，聊 FreeBSD 和开源开发也聊得很开心。

第二天和第三天，我参加了 Kirk McKusick 久负盛名的 FreeBSD 内核工作坊。Kirk 是 BSD 的主要作者之一，他不仅传授了深厚的技术知识，还讲了许多故事，让课程既生动又好懂。听完之后，我对 FreeBSD 的内核结构、进程管理、安全子系统、虚拟内存实现、I/O 与设备接口、文件系统和网络栈都有了更清晰的理解。

每天晚上，我都会认识更多开发者，聊聊学生俱乐部可以办哪些讲座和工作坊。

次日，主会议开幕。Jan Bramkamp 讲了如何在 ZFS 上快速配置 FreeBSD Jail，演示了用巧妙的 ZFS 数据集技巧实现亚秒级部署——对我来说这是一大亮点。我也很喜欢 Hans-Jörg Höxer 关于 OpenBSD 机密计算的演讲，他探讨了 AMD 的 SEV/SEV-ES 虚拟化扩展；Roller Angel 关于 Ansible/Salt 自动化的讲座也激发了我好几个项目点子。

晚间的社交活动上，我甚至给 Gentoo Linux 打包了 Benjamin Stürz 的 fuse-ufs 驱动，又和 Kirk、Eric 愉快地聊了一场。

最后一天由 Kirk McKusick 的《BSD 守护进程的历史》开场，里面满是吉祥物演变的有趣轶事。接着 Patrick M. Hausen 分享了在 Hetzner 服务器上部署 FreeBSD 的经验，正好切合我的兴趣。最鼓舞我的是 Jake Freeland 关于 Capsicum 的演讲，它说服我把本科毕业论文的方向定在 FreeBSD 上。

我要向 FreeBSD 基金会致以最深的谢意，感谢它资助我前往萨格勒布参加 EuroBSDCon。这次经历远超我的预期：既有教益，又给人启发，还让我感受到社区真挚的温暖。

这是我的第一次 BSD 会议，但肯定不是最后一次。

展望未来，我计划与 The :wheel Group 一起，在我的大学开展 FreeBSD 讲座和工作坊，也把它融入自己的日常工作，并在学业和未来的职业生涯中持续为这个项目做贡献。

此致
敬礼，

Leah Budzicka
