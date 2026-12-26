+++
title = "基金会来信"
template = "page.html"
weight = 177
date = 2026-12-20T04:20:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2023-0102/janfeb-foundation-letter.md"
nav_key = "journal/2023-0102/janfeb-foundation-letter.md"
edit_path = "2023-0102/janfeb-foundation-letter.md"
updated = "2026-12-20T04:20:27+08:00"
prev = { title = "读者来信", path = "@/journal/2023-0304/marapril-letters.md" }
next = { title = "活动日历", path = "@/journal/2023-0102/janfeb-events-calendar.md" }
font_preload = [5, 6, 7, 8, 9, 12, 13, 14, 27, 28, 29, 30, 257]
critical_text = "基金会来信\n基金会来信 原文：Letter from the Foundation 作者： John Baldwin 欢迎阅读 1/2 月刊。本期文章涉及多个主题，帮助大家用 FreeBSD 部署 Web 应用。Drew Gurkowski 介绍如何用 ZFS 管理存储。Roller Angel 讲述如何在 Jail 之上搭建虚拟测试实验室。最后，Thomas Munro 深入探讨 PostgreSQL 与 ZFS 之间的交互。 换个话题，Anne Dickison 与 FreeBSD 基金会的 Ed Maste 坐下来谈了谈 FreeBSD 对桌面使用的支持。 在之前的一封欢迎信里，我曾热切期待重返线下会议——2022 年在奥地利维也纳举办的 EuroBSDCon。正如 Kyle Evans 在 2022 年 11/12 月刊的旅行报告中所说，那场会议大获成功。新的一年里，我们钟爱的许多会议都恢复了线下形式。FOSDEM 前不久以线下形式举行，AsiaBSDCon、BSDCan 和 EuroBSDCon 今年也都回归。在渥太华举办的 BSDCan 上，我们将庆祝 FreeBSD 30 岁生日！编委会成员和《FreeBSD 期刊》作者将出席这些会议，他们很乐意与读者交流、回答问题。 一如既往，我们乐于听到读者的声音，无论当面还是邮件。如果你有反馈、对未来文章主题的建议，或有兴趣撰稿，请发邮件至\n基金会来信\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 基金会来信 {#基金会来信}

- 原文：[Letter from the Foundation](https://freebsdfoundation.org/wp-content/uploads/2023/02/JanFeb_foundation_letter.pdf)
- 作者：**John Baldwin**

欢迎阅读 1/2 月刊。本期文章涉及多个主题，帮助大家用 FreeBSD 部署 Web 应用。Drew Gurkowski 介绍如何用 ZFS 管理存储。Roller Angel 讲述如何在 Jail 之上搭建虚拟测试实验室。最后，Thomas Munro 深入探讨 PostgreSQL 与 ZFS 之间的交互。

换个话题，Anne Dickison 与 FreeBSD 基金会的 Ed Maste 坐下来谈了谈 FreeBSD 对桌面使用的支持。

在之前的一封欢迎信里，我曾热切期待重返线下会议——2022 年在奥地利维也纳举办的 EuroBSDCon。正如 Kyle Evans 在 2022 年 11/12 月刊的旅行报告中所说，那场会议大获成功。新的一年里，我们钟爱的许多会议都恢复了线下形式。FOSDEM 前不久以线下形式举行，AsiaBSDCon、BSDCan 和 EuroBSDCon 今年也都回归。在渥太华举办的 BSDCan 上，我们将庆祝 FreeBSD 30 岁生日！编委会成员和《FreeBSD 期刊》作者将出席这些会议，他们很乐意与读者交流、回答问题。

一如既往，我们乐于听到读者的声音，无论当面还是邮件。如果你有反馈、对未来文章主题的建议，或有兴趣撰稿，请发邮件至 [maurer.jim@gmail.com](mailto:maurer.jim@gmail.com)。

**John Baldwin**

《FreeBSD 期刊》编辑委员会主席

——《FreeBSD 期刊》，2023 年 1/2 月
