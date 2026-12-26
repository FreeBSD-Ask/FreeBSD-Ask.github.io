+++
title = "基金会来信"
template = "page.html"
weight = 88
date = 2026-12-20T04:53:24+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2024-0708/july-august-2024-letter-from-the-foundation.md"
nav_key = "journal/2024-0708/july-august-2024-letter-from-the-foundation.md"
edit_path = "2024-0708/july-august-2024-letter-from-the-foundation.md"
updated = "2026-12-20T04:53:24+08:00"
prev = { title = "读者来信", path = "@/journal/2024-0910/september-october-2024-we-get-letters.md" }
next = { title = "活动日历", path = "@/journal/2024-0708/july-august-2024-events-calendar.md" }
font_preload = [5, 6, 9, 11, 12, 13, 27, 28, 29, 30, 257]
critical_text = "基金会来信\n基金会来信 原文：July/August 2024 Letter from the Foundation 作者： John Baldwin 欢迎阅读 7/8 月刊的《FreeBSD 期刊》！写这封信时，夏天即将结束，我们正步入秋季。自上一封信以来，FreeBSD 迎来了新的核心团队，14.1 版本正式发布。发布工程师 Colin Percival 也公布了后续版本的发布计划，13.4 即将完成，14.2 预计年底发布。今年 5 月 BSDCan 期间，《期刊》编辑委员会聚首，规划来年各期内容。FreeBSD 社区活力四射，我们能在这些页面中为你带来精彩故事，深感荣幸与振奋。 本期主题是 FreeBSD 上的存储。Jason Tubnor 和我先介绍 FreeBSD 支持的两种网络块存储协议：iSCSI 和 NVMe over Fabrics。随后 Roller Angel 讲解 ZFS 原生加密，探讨它如何保障数据安全。本期专栏中，Christopher Bowman 续写他的系列文章，分享在嵌入式环境中使用 FreeBSD 的见解；Randall Stewart 和 Michael Tüxen 剖析 TCP LRO；Benedict Reuschling 介绍如何用 Samba 做时间机器备份；Michael Lucas 照例带来他风趣的评论。 会议方面，Aymeric Wibo\n基金会来信\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 基金会来信 {#基金会来信}

- 原文：[July/August 2024 Letter from the Foundation](https://freebsdfoundation.org/our-work/journal/browser-based-edition/storage-and-filesystems/july-august-2024-letter-from-the-foundation)
- 作者：**John Baldwin**

欢迎阅读 7/8 月刊的《FreeBSD 期刊》！写这封信时，夏天即将结束，我们正步入秋季。自上一封信以来，FreeBSD 迎来了新的核心团队，14.1 版本正式发布。发布工程师 Colin Percival 也公布了后续版本的发布计划，13.4 即将完成，14.2 预计年底发布。今年 5 月 BSDCan 期间，《期刊》编辑委员会聚首，规划来年各期内容。FreeBSD 社区活力四射，我们能在这些页面中为你带来精彩故事，深感荣幸与振奋。

本期主题是 FreeBSD 上的存储。Jason Tubnor 和我先介绍 FreeBSD 支持的两种网络块存储协议：iSCSI 和 NVMe over Fabrics。随后 Roller Angel 讲解 ZFS 原生加密，探讨它如何保障数据安全。本期专栏中，Christopher Bowman 续写他的系列文章，分享在嵌入式环境中使用 FreeBSD 的见解；Randall Stewart 和 Michael Tüxen 剖析 TCP LRO；Benedict Reuschling 介绍如何用 Samba 做时间机器备份；Michael Lucas 照例带来他风趣的评论。

会议方面，Aymeric Wibo 分享了他在 BSDCan 2024 的经历。展望未来，EuroBSDCon 2024 距今仅剩几周，将在爱尔兰都柏林举行；FreeBSD 秋季峰会则于 11 月在加州圣何塞的 NetApp 园区召开。编辑委员会成员将出席这两场活动，我们随时欢迎与你交流。

我们乐于倾听读者的声音。如有反馈、文章建议，或有意投稿，请通过 <info@freebsdjournal.com> 联系我们。

**John Baldwin**

《FreeBSD 期刊》编辑委员会主席
