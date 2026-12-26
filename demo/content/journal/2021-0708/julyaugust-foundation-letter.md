+++
title = "基金会来信"
template = "page.html"
weight = 261
date = 2026-12-21T21:07:57+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2021-0708/julyaugust-foundation-letter.md"
nav_key = "journal/2021-0708/julyaugust-foundation-letter.md"
edit_path = "2021-0708/julyaugust-foundation-letter.md"
updated = "2026-12-21T21:07:57+08:00"
prev = { title = "读者来信", path = "@/journal/2021-0910/weve-got-letters.md" }
next = { title = "活动日历", path = "@/journal/2021-0708/events-calendar.md" }
font_preload = [5, 6, 7, 8, 9, 12, 13, 27, 28, 29, 30, 257]
critical_text = "基金会来信\n基金会来信 原文：Foundation Letter 作者： John Baldwin 围绕 FreeBSD 的一个迷思是它只适用于服务器环境或作为设备的基础。事实是，FreeBSD 也是一款桌面操作系统。FreeBSD 的基本系统和软件包包含现代图形适配器和输入设备的驱动程序。作为工具箱式的操作系统，FreeBSD 支持从极简窗口管理器到功能齐全的桌面环境等多种图形界面。本期第一篇文章逐一介绍这些选项，解释用户如何按自己的需要定制桌面，并指向在 FreeBSD 之上构建完整桌面系统的下游项目。接下来的两篇文章则深入探讨一些较新的、面向桌面的设备驱动程序背后的细节。最后，本期的第四篇文章解释在项目最近从 Subversion 迁移到 Git 后，如何跟上 FreeBSD 的开发进展。 6 月，编委会与 FreeBSD 项目的开发者共同敲定了接下来六期《FreeBSD 期刊》的主题。我们对此非常期待。一如既往，我们乐于听到读者的反馈。如果你对文章有意见、对未来文章主题有建议，或有意撰写文章，请发邮件至 。 FreeBSD 开发（2021 年 9/10 月） 存储（2021 年 11/12 月） Ports 与打包基本系统（2022 年 1/2 月） ARM64 是一级架构（2022 年 3/4 月） 灾难恢复（2022 年 5/6 月） 科学、系统与 FreeBSD（2022 年 7\n基金会来信\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 基金会来信 {#基金会来信}

- 原文：[Foundation Letter](https://freebsdfoundation.org/wp-content/uploads/2021/08/JulyAugust_foundation_letter.pdf)
- 作者：**John Baldwin**

围绕 FreeBSD 的一个迷思是它只适用于服务器环境或作为设备的基础。事实是，FreeBSD 也是一款桌面操作系统。FreeBSD 的基本系统和软件包包含现代图形适配器和输入设备的驱动程序。作为工具箱式的操作系统，FreeBSD 支持从极简窗口管理器到功能齐全的桌面环境等多种图形界面。本期第一篇文章逐一介绍这些选项，解释用户如何按自己的需要定制桌面，并指向在 FreeBSD 之上构建完整桌面系统的下游项目。接下来的两篇文章则深入探讨一些较新的、面向桌面的设备驱动程序背后的细节。最后，本期的第四篇文章解释在项目最近从 Subversion 迁移到 Git 后，如何跟上 FreeBSD 的开发进展。

6 月，编委会与 FreeBSD 项目的开发者共同敲定了接下来六期《FreeBSD 期刊》的主题。我们对此非常期待。一如既往，我们乐于听到读者的反馈。如果你对文章有意见、对未来文章主题有建议，或有意撰写文章，请发邮件至 <info@freebsdjournal.com>。

- FreeBSD 开发（2021 年 9/10 月）
- 存储（2021 年 11/12 月）
- Ports 与打包基本系统（2022 年 1/2 月）
- ARM64 是一级架构（2022 年 3/4 月）
- 灾难恢复（2022 年 5/6 月）
- 科学、系统与 FreeBSD（2022 年 7/8 月）

最后，我们要感谢 George Neville-Neil 和 Kristof Provost 在编委会的服务。两人都已卸任，去享受应得的休息。George 自期刊创刊起即在编委会任职，并是首任编委会主席。Kristof 在编委会任职已两年。尽管他们不再在编委会，仍会出现在期刊页面中。其中一位（或至少他的另一个自我）甚至可能在本期露面……

代表 FreeBSD 基金会，

**John Baldwin**

《FreeBSD 期刊》编委会主席
