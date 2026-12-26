+++
title = "基金会来信"
template = "page.html"
weight = 655
date = 2026-12-15T00:04:08+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2014-1112/foundation-letter.md"
nav_key = "journal/2014-1112/foundation-letter.md"
edit_path = "2014-1112/foundation-letter.md"
updated = "2026-12-15T00:04:08+08:00"
prev = { title = "告别 printf：用 DTrace 深入内核", path = "@/journal/2014-1112/no-more-printfs-digging-into-the-kernel-with-dtrace.md" }
next = { title = "视频驱动程序", path = "@/journal/2014-1112/video-drivers.md" }
font_preload = [5, 6, 7, 9, 10, 11, 12, 13, 27, 28, 29, 30, 32, 257]
critical_text = "基金会来信\n基金会来信 原文：Foundation Letter 作者： FreeBSD 期刊编辑委员会 欢迎阅读 2014 年的最后一期。在继续之前，我们要感谢每一位订阅者——你在期刊创刊第一年加入我们，表达了对 FreeBSD 期刊使命的信任。希望 2015 年你能继续与我们同行，我们将持续发布 FreeBSD 世界中最优秀的内容。 在介绍本期亮点之前，我们要先告诉大家一个激动人心的消息：FreeBSD 基金会最近收到 Jan Koum（WhatsApp CEO 兼联合创始人）的 100 万美元捐赠。这是基金会成立近 15 年来收到的最大单笔捐赠，也再次说明：有人借助 FreeBSD 取得巨大成功，随后回馈社区。不用说，我们在期刊工作的所有人也都在参与 FreeBSD，这份慷慨让我们深受感动。 本期包含三篇精彩文章，主题各不相同。任何开源操作系统都面临一项挑战：让视频驱动保持最新。视频硬件编程复杂，相关文档往往是芯片厂商严守的秘密。Jean Sébastien Pédron 带领我们走进 FreeBSD 的图形栈，帮助我们更好地理解屏幕底层究竟在发生什么。 理解复杂软件的最佳方式，往往也是唯一方式，就是能一定程度看清系统运行时的实际行为。FreeBSD 的 DTrace 是实现这种透明度的首要工具，而理解与调试这类复杂问题正需要这样的透明度。Mark Johnston 在这一领域做了大量工\n基金会来信\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 基金会来信 {#基金会来信}

- 原文：[Foundation Letter](http://issue.freebsdfoundation.org/publication/?m=33057&i=237975&p=4)
- 作者：**FreeBSD 期刊编辑委员会**

欢迎阅读 2014 年的最后一期。在继续之前，我们要感谢每一位订阅者——你在期刊创刊第一年加入我们，表达了对 FreeBSD 期刊使命的信任。希望 2015 年你能继续与我们同行，我们将持续发布 FreeBSD 世界中最优秀的内容。

在介绍本期亮点之前，我们要先告诉大家一个激动人心的消息：FreeBSD 基金会最近收到 Jan Koum（WhatsApp CEO 兼联合创始人）的 100 万美元捐赠。这是基金会成立近 15 年来收到的最大单笔捐赠，也再次说明：有人借助 FreeBSD 取得巨大成功，随后回馈社区。不用说，我们在期刊工作的所有人也都在参与 FreeBSD，这份慷慨让我们深受感动。

本期包含三篇精彩文章，主题各不相同。任何开源操作系统都面临一项挑战：让视频驱动保持最新。视频硬件编程复杂，相关文档往往是芯片厂商严守的秘密。Jean-Sébastien Pédron 带领我们走进 FreeBSD 的图形栈，帮助我们更好地理解屏幕底层究竟在发生什么。

理解复杂软件的最佳方式，往往也是唯一方式，就是能一定程度看清系统运行时的实际行为。FreeBSD 的 DTrace 是实现这种透明度的首要工具，而理解与调试这类复杂问题正需要这样的透明度。Mark Johnston 在这一领域做了大量工作，他将讲解如何在以往必须依赖 `printf()` 才能窥探系统内部的地方使用 DTrace。

Linux 有自己的发行版，而 FreeBSD 世界则试图构建一套完整系统，包含完成工作所需的全部工具。这并不意味着 FreeBSD 系统就是软件系统的终极形态，但它是一个完整的基础，可以在其上构建产品。pfSense® 是一个绝佳范例：它既修改又扩展 FreeBSD，打造出一款独特的产品——一套完整的防火墙，既能用于大型企业，也能用于小型办公室。Chris Buechler 和 Jim Thompson 带我们了解 pfSense 的最新版本，展示其实现方式，以及开源软件如何通过有针对性的改进和扩展构建出商用级防火墙。

年末节日众多，但期刊编辑委员会不会休息。我们在硅谷的 MeetBSD 大会之后刚完成了一次面对面的编辑规划会议，大家对 2015 年的内容充满期待。一群聪明人聚在一起专注讨论两小时就能完成的事情令人惊叹。2015 年的主题包括：存储与文件系统、FreeBSD 上的服务、云中的 FreeBSD，当然还有明年即将发布的 FreeBSD 11。我们期待 2015 年带来一系列精彩的文章和专栏，希望你同样期待。感谢作者、专栏作家、编辑委员会成员、FreeBSD 基金会，尤其是 FreeBSD 期刊的读者，是你们让创刊第一年如此成功。

此致，

**FreeBSD 期刊编辑委员会**
