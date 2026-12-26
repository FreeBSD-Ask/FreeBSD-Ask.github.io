+++
title = "基金会来信"
template = "page.html"
weight = 271
date = 2026-12-21T19:41:58+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2021-0506/letter-from-the-foundation.md"
nav_key = "journal/2021-0506/letter-from-the-foundation.md"
edit_path = "2021-0506/letter-from-the-foundation.md"
updated = "2026-12-21T19:41:58+08:00"
prev = { title = "读者来信", path = "@/journal/2021-0708/we-get-letters.md" }
next = { title = "活动日历", path = "@/journal/2021-0506/events-calendar.md" }
font_preload = [5, 6, 7, 8, 9, 12, 13, 27, 28, 29, 30, 257]
critical_text = "基金会来信\n基金会来信 原文：Letter from the Foundation 作者： Ed Maste 信息安全领域有一个“纵深防御”概念，这是一种应用多层安全措施的策略，这些措施协同工作，限制攻击者获得未授权访问（例如通过利用漏洞）后所能造成的影响。这些层面包括在系统或程序设计阶段采用的技术、开发阶段采用的技术、运行时的缓解措施，以及操作流程和技术。 “最小权限原则”是一种可在设计和运营中应用的技术。该原则规定，进程应只以必需的特权运行。静态分析（自动化源代码分析）等工具用于开发阶段。一些工具作为开发流程的一部分在运行中的软件上执行，例如代码覆盖率引导的自动化模糊测试。American Fuzzy Lop（AFL）和 Syzkaller 是两个这样的例子，它们在 FreeBSD 中都得到了有效使用。运行时缓解措施在软件投入生产环境时启用，例子包括地址随机化和内存保护限制。最后，操作流程和技术包括软件作者或提供者采用的流程（例如 FreeBSD 安全团队发布安全公告的流程），以及用户或系统管理员采用的流程（例如设置和记录配置选项）。 欢迎阅读这期以安全为主题的《FreeBSD 期刊》。我们将涉及几个与安全相关的不同领域，包括 Ports、基本系统用户空间和内核主题，以及系统配置。 代表 FreeBSD 基金会， Ed Maste 高级技术总监\n基金会来信\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 基金会来信 {#基金会来信}

- 原文：[Letter from the Foundation](https://freebsdfoundation.org/wp-content/uploads/2021/07/Letter-From-The-Foundation.pdf)
- 作者：**Ed Maste**

信息安全领域有一个“纵深防御”概念，这是一种应用多层安全措施的策略，这些措施协同工作，限制攻击者获得未授权访问（例如通过利用漏洞）后所能造成的影响。这些层面包括在系统或程序设计阶段采用的技术、开发阶段采用的技术、运行时的缓解措施，以及操作流程和技术。

“最小权限原则”是一种可在设计和运营中应用的技术。该原则规定，进程应只以必需的特权运行。静态分析（自动化源代码分析）等工具用于开发阶段。一些工具作为开发流程的一部分在运行中的软件上执行，例如代码覆盖率引导的自动化模糊测试。American Fuzzy Lop（AFL）和 Syzkaller 是两个这样的例子，它们在 FreeBSD 中都得到了有效使用。运行时缓解措施在软件投入生产环境时启用，例子包括地址随机化和内存保护限制。最后，操作流程和技术包括软件作者或提供者采用的流程（例如 FreeBSD 安全团队发布安全公告的流程），以及用户或系统管理员采用的流程（例如设置和记录配置选项）。

欢迎阅读这期以安全为主题的《FreeBSD 期刊》。我们将涉及几个与安全相关的不同领域，包括 Ports、基本系统用户空间和内核主题，以及系统配置。

代表 FreeBSD 基金会，

**Ed Maste**

高级技术总监
