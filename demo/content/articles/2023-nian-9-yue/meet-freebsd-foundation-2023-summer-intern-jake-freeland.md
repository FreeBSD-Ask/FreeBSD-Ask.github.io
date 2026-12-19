+++
title = "FreeBSD 基金会 2023 年暑期实习生：Jake Freeland"
template = "page.html"
weight = 90
date = 2026-12-17T05:15:29+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue/meet-freebsd-foundation-2023-summer-intern-jake-freeland.md"
nav_key = "articles/2023-nian-9-yue/meet-freebsd-foundation-2023-summer-intern-jake-freeland"
edit_path = "2023-nian-9-yue/meet-freebsd-foundation-2023-summer-intern-jake-freeland.md"
updated = "2026-12-17T05:15:29+08:00"
prev = { title = "认识 2023 年夏季滑铁卢大学合作学生：Naman Sood", path = "@/articles/2023-nian-9-yue/meet-the-summer-2023-university-of-waterloo-co-op-student-naman-sood.md" }
next = { title = "第二次企业工作组会议回顾", path = "@/articles/2023-nian-9-yue/recap-of-second-enterprise-working-group-meeting.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 基金会 2023 年暑期实习生：Jake Freeland\nFreeBSD 基金会 2023 年暑期实习生：Jake Freeland { freebsd 基金会 2023 年暑期实习生 jake freeland} 原标题：Meet FreeBSD Foundation 2023 Summer Intern: Jake Freeland 最后发布于 2023 年 9 月 8 日 译者：ykla & ChatGPT 让学生了解 FreeBSD，仍然是基金会的优先事项。今年，基金会除了参与谷歌编程之夏和滑铁卢大学合作教育项目，还聘请往届谷歌编程之夏学生 Jake Freeland 来做暑期实习。我们与 Jake 坐下来聊了聊，既了解他本人，也了解他一直在做哪些支持 FreeBSD 的工作。 姓名： Jake Freeland 问：请简要介绍一下你自己以及你的教育经历。 我自记事起就对计算机硬件感兴趣。这个特点自然而然把我引向操作系统，也就是最贴近硬件的软件。目前我在明尼苏达大学双城分校就读，2023 年 12 月将取得计算机科学学士学位。 问：你做过多少个实习？ 2022 年，我曾代表谷歌编程之夏计划，与 FreeBSD 基金会合作过一次。 问：你为什么想为 FreeBSD 基金会工作？ 开始找实习时，我第一个想到的就是 FreeBSD。我以前当过系统管理员，而 FreeBSD 是我最喜欢使用的操作系统之一。我知道这个社区的人都很懂行，也觉得\nFreeBSD 基金会 2023 年暑期实习生：Jake Freeland {#freebsd-基金会-2023-年暑期实习生-jake-freeland}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 基金会 2023 年暑期实习生：Jake Freeland {#freebsd-基金会-2023-年暑期实习生-jake-freeland}

- 原标题：[Meet FreeBSD Foundation 2023 Summer Intern: Jake Freeland](https://freebsdfoundation.org/blog/meet-freebsd-foundation-2023-summer-intern-jake-freeland/)
- 最后发布于 2023 年 9 月 8 日
- 译者：ykla & ChatGPT

让学生了解 FreeBSD，仍然是基金会的优先事项。今年，基金会除了参与谷歌编程之夏和滑铁卢大学合作教育项目，还聘请往届谷歌编程之夏学生 Jake Freeland 来做暑期实习。我们与 Jake 坐下来聊了聊，既了解他本人，也了解他一直在做哪些支持 FreeBSD 的工作。

**姓名：** Jake Freeland

**问：请简要介绍一下你自己以及你的教育经历。**

我自记事起就对计算机硬件感兴趣。这个特点自然而然把我引向操作系统，也就是最贴近硬件的软件。目前我在明尼苏达大学双城分校就读，2023 年 12 月将取得计算机科学学士学位。

**问：你做过多少个实习？**

2022 年，我曾代表谷歌编程之夏计划，与 FreeBSD 基金会合作过一次。

**问：你为什么想为 FreeBSD 基金会工作？**

开始找实习时，我第一个想到的就是 FreeBSD。我以前当过系统管理员，而 FreeBSD 是我最喜欢使用的操作系统之一。我知道这个社区的人都很懂行，也觉得参与这个项目是转向内核开发的绝佳途径。

**问：你希望从这个实习中学到什么？**

在 FreeBSD 上的经历教会了我如何应对大型代码库。我现在能自如地浏览他们的 src 源码树，也习惯了把代码改动整理成便于审查的提交或补丁。接触 Capsicum 安全沙盒，也让我学会了凡事从安全角度考虑。我觉得自己已经练出足够的直觉，能检测并审计代码中的重大安全问题。

**问：你目前正在做什么？**

实习一开始，我扩展了 FreeBSD ktrace 工具的能力违规跟踪功能。有了这些改动，当程序不处于能力模式时，开发者也能跟踪并收集详尽的能力违规诊断信息。

接着，我把 FreeBSD 的系统日志工具 syslogd 隔离进一个 Capsicum 安全沙盒。syslogd 守护进程以 root 权限运行，因此是安全攻击的重点目标。把 syslogd 放进沙盒环境后，一旦它出现安全漏洞，也应该能避免造成危害。有了这番经历，我写了一份操作指南，讲如何用 Capsicum 给程序做沙盒：<https://cdaemon.com/posts/capsicum>。

**问：到目前为止，你在 FreeBSD 的体验如何？**

我很喜欢在 FreeBSD 基金会工作，也打算继续为这个项目出力。我尤其高兴的是，基金会意识到需要更多年轻开发者；我会和他们一起试行一个新项目，向大学生介绍 FreeBSD。
