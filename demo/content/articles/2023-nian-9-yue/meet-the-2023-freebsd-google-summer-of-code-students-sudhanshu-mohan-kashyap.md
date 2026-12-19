+++
title = "认识 2023 年 FreeBSD 谷歌编程之夏的学生：Sudhanshu Mohan Kashyap"
template = "page.html"
weight = 88
date = 2026-12-17T05:15:29+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue/meet-the-2023-freebsd-google-summer-of-code-students-sudhanshu-mohan-kashyap.md"
nav_key = "articles/2023-nian-9-yue/meet-the-2023-freebsd-google-summer-of-code-students-sudhanshu-mohan-kashyap"
edit_path = "2023-nian-9-yue/meet-the-2023-freebsd-google-summer-of-code-students-sudhanshu-mohan-kashyap.md"
updated = "2026-12-17T05:15:29+08:00"
prev = { title = "FreeBSD 企业工作组首次会议总结", path = "@/articles/2023-nian-9-yue/recap-of-first-meeting-of-the-freebsd-enterprise-working-group.md" }
next = { title = "认识 2023 年夏季滑铁卢大学合作学生：Naman Sood", path = "@/articles/2023-nian-9-yue/meet-the-summer-2023-university-of-waterloo-co-op-student-naman-sood.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "认识 2023 年 FreeBSD 谷歌编程之夏的学生：Sudhanshu Mohan Kashyap\n认识 2023 年 FreeBSD 谷歌编程之夏的学生：Sudhanshu Mohan Kashyap { 认识 2023 年 freebsd 谷歌编程之夏的学生 sudhanshu mohan kashyap} 原文地址：Meet the 2023 FreeBSD Google Summer of Code Students: Sudhanshu Mohan Kashyap 发布日期：2023 8 29 译者：ykla & ChatGPT 自 2005 年谷歌编程之夏创办以来，FreeBSD 项目一直参与其中，并为此自豪。2023 年度项目接近尾声，基金会邀请几位 GSoC 学生聊聊自己，也聊聊参与项目的经历。 问：请简单介绍一下你自己，以及你目前的学业进展。 我叫 Sudhanshu Mohan Kashyap，去年刚从皮拉尼比尔拉科学技术学院果阿校区（BITS Goa）电气与电子专业毕业。目前我在摩根大通担任初级分析员（SE1）。我热爱 Linux 和 FreeBSD，空闲时间大多花在折腾 VPS 上。我很高兴能为 FreeBSD 这样的开源项目做贡献，也希望继续提升自己的技能。 问：你以前参加过谷歌编程之夏吗？ 没有，这是我第一次参加。 问：你为什么想参与 FreeBSD 的工作？ 最初是一位熟人把我带进 FreeBSD 的，他给 FreeBSD ports 做过贡献。我对\n认识 2023 年 FreeBSD 谷歌编程之夏的学生：Sudhanshu Mohan Kashyap {#认识-2023-年-freebsd-谷歌编程之夏的学生-sudhanshu-mohan-kashyap}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 认识 2023 年 FreeBSD 谷歌编程之夏的学生：Sudhanshu Mohan Kashyap {#认识-2023-年-freebsd-谷歌编程之夏的学生-sudhanshu-mohan-kashyap}

- 原文地址：[Meet the 2023 FreeBSD Google Summer of Code Students: Sudhanshu Mohan Kashyap](https://freebsdfoundation.org/blog/meet-the-2023-freebsd-google-summer-of-code-students-sudhanshu-mohan-kashyap/)
- 发布日期：2023-8-29
- 译者：ykla & ChatGPT

自 2005 年谷歌编程之夏创办以来，FreeBSD 项目一直参与其中，并为此自豪。2023 年度项目接近尾声，基金会邀请几位 GSoC 学生聊聊自己，也聊聊参与项目的经历。

**问：请简单介绍一下你自己，以及你目前的学业进展。**

我叫 Sudhanshu Mohan Kashyap，去年刚从皮拉尼比尔拉科学技术学院果阿校区（BITS Goa）电气与电子专业毕业。目前我在摩根大通担任初级分析员（SE1）。我热爱 Linux 和 FreeBSD，空闲时间大多花在折腾 VPS 上。我很高兴能为 FreeBSD 这样的开源项目做贡献，也希望继续提升自己的技能。

**问：你以前参加过谷歌编程之夏吗？**

没有，这是我第一次参加。

**问：你为什么想参与 FreeBSD 的工作？**

最初是一位熟人把我带进 FreeBSD 的，他给 FreeBSD ports 做过贡献。我对建站和服务器管理很感兴趣，托管 Minetest 服务器也让我积累了很多知识。我学的是电气与电子，又做过基础设施工程，因此觉得 FreeBSD 是个很好的平台：既能发挥我的技能，又能为知名的开源项目做贡献。

**问：请简单介绍一下你的谷歌编程之夏项目。**

我的项目提案是为 FreeBSD 的引导加载程序做一个 CI 测试框架。现有脚本 `full-test.sh` 没有对所有支持的体系结构和组合做全面测试。我打算用 Lua 重写这个脚本，使其能测试多种体系结构组合，并生成报告，说明哪些组合有问题、哪些功能符合预期。如果时间允许，我还会把脚本接入 Jenkins、Github Actions 等现有构建基础设施，以提供全面的测试结果。

**问：迄今为止，你从这次经历中学到了什么？**

在 Warner Losh 的指导下，这次经历让我掌握了不少实用技术，包括部署服务器、Lua 编程和模块化脚本编写。我懂得了周密规划项目、在协作开发中有效沟通以及系统化测试有多重要。在 Warner 的帮助下，我成功配置了服务器，解决了设计问题，并通过深入测试提高了代码质量。这段经历不仅拓宽了我的技术专长，也提升了我的问题解决能力和对细节的关注，让我成为一名更熟练、适应性更强的软件开发者。

**问：参与 FreeBSD 项目的感受如何？**

参与 FreeBSD 项目让我深受启发。Warner Losh 等导师的反馈和指导，对完善我的项目提案起了关键作用。这个项目很符合我的兴趣和技能，能为一流的开源社区做贡献，我很高兴。
