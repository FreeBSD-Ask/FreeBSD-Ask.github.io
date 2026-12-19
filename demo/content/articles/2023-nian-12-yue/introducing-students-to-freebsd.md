+++
title = "介绍来 FreeBSD 的学生"
template = "page.html"
weight = 76
date = 2026-12-16T23:59:58Z
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-12-yue/introducing-students-to-freebsd.md"
nav_key = "articles/2023-nian-12-yue/introducing-students-to-freebsd"
edit_path = "2023-nian-12-yue/introducing-students-to-freebsd.md"
updated = "2026-12-16T23:59:58Z"
prev = { title = "FreeBSD 新手？来参与社区吧", path = "@/articles/2023-nian-12-yue/new-to-freebsd-heres-where-to-connect-with-the-community.md" }
next = { title = "EuroBSDCon 2023 旅行报告——Bojan Novković", path = "@/articles/2023-nian-12-yue/eurobsdcon-2023-trip-report-bojan-novkovic.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "介绍来 FreeBSD 的学生\n介绍来 FreeBSD 的学生 { 介绍来 freebsd 的学生} 原文链接： 作者：Deb Goodkin 译者：Canvis Me & ChatGPT 2023 年 10 月 4 日 基金会在 2023 2024 年的目标之一是提高 FreeBSD 的采用率和知名度。这个目标相当宽泛而宏大，因此我们把它拆解成几个计划重点覆盖的关键市场/受众群体。我们锁定的一个群体是大学生。在求学早期就接触 FreeBSD，有助于他们为系统编程相关的工作做好准备，也能为今后的许多机会积累有市场竞争力的技能。此外，为 FreeBSD 做贡献的人越多，项目本身也越受益。 下面简要介绍我们正在制定的 FreeBSD 大学计划。不过它目前还处在规划阶段。我们最近的一位实习生愿意与我们合作，本学期在他所在的大学介绍 FreeBSD。 首先，我们会物色 2 3 所大学，合作开发这个试点项目。目前已经确定两所大学一起启动项目，同时也在关注其他可能。 项目的一些目标包括： 在几所大学培养 FreeBSD 大使，提升 FreeBSD 的知名度和采用率。 将 FreeBSD 纳入操作系统课程，让学生知道这是个可行的选择。 开发教学/培训材料，帮助学生学会使用 FreeBSD，并逐步成为开发者和贡献者。 改进新手的入门流程，包括编写入门文档、制作面向系统管理员和开发者的培训视频、改善桌面体验，以及简化裸机安装。 为\n介绍来 FreeBSD 的学生 {#介绍来-freebsd-的学生}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 介绍来 FreeBSD 的学生 {#介绍来-freebsd-的学生}

- 原文链接：<https://freebsdfoundation.org/blog/introducing-students-to-freebsd/>
- 作者：Deb Goodkin
- 译者：Canvis-Me & ChatGPT

2023 年 10 月 4 日

基金会在 2023-2024 年的目标之一是提高 FreeBSD 的采用率和知名度。这个目标相当宽泛而宏大，因此我们把它拆解成几个计划重点覆盖的关键市场/受众群体。我们锁定的一个群体是大学生。在求学早期就接触 FreeBSD，有助于他们为系统编程相关的工作做好准备，也能为今后的许多机会积累有市场竞争力的技能。此外，为 FreeBSD 做贡献的人越多，项目本身也越受益。

下面简要介绍我们正在制定的 FreeBSD 大学计划。不过它目前还处在规划阶段。我们最近的一位实习生愿意与我们合作，本学期在他所在的大学介绍 FreeBSD。

首先，我们会物色 2-3 所大学，合作开发这个试点项目。目前已经确定两所大学一起启动项目，同时也在关注其他可能。

项目的一些目标包括：

- 在几所大学培养 FreeBSD 大使，提升 FreeBSD 的知名度和采用率。
- 将 FreeBSD 纳入操作系统课程，让学生知道这是个可行的选择。
- 开发教学/培训材料，帮助学生学会使用 FreeBSD，并逐步成为开发者和贡献者。
- 改进新手的入门流程，包括编写入门文档、制作面向系统管理员和开发者的培训视频、改善桌面体验，以及简化裸机安装。
- 为学生创造与潜在雇主交流的渠道，让他们了解雇主招聘大学生时看重哪些技能。
- 把计划推广到其他大学。

我们很高兴着手推进这个计划，并会随进展随时向大家通报。如果你有兴趣在自己的大学介绍 FreeBSD，请通过 <deb@freebsdfoundation.org> 与我联系，并告诉我你希望以何种方式参与计划的初期工作。
