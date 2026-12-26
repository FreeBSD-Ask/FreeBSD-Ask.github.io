+++
title = "Ports 报告"
template = "page.html"
weight = 699
date = 2026-12-14T09:55:49+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2014-0102/ports-report.md"
nav_key = "journal/2014-0102/ports-report.md"
edit_path = "2014-0102/ports-report.md"
updated = "2026-12-14T09:55:49+08:00"
prev = { title = "SVN 动态", path = "@/journal/2014-0102/svn-update.md" }
next = { title = "基金会致辞", path = "@/journal/2014-0102/letter-from-the-foundation.md" }
font_preload = [5, 6, 9, 12, 13, 27, 28, 29, 30, 31, 32, 257]
critical_text = "Ports 报告\nPorts 报告 原文：Ports Report 作者： Thomas Abthorpe 欢迎来到全新《FreeBSD 期刊》的首期 Ports 报告专栏。我是 Thomas Abthorpe，FreeBSD Ports 管理团队秘书，即 。邀请我来写这个专栏似乎顺理成章，因为我负责团队的大部分通信事务。 那么你在 Ports 报告中可以期待读到什么？它将是 Ports 基础设施近期活动的汇总、Ports 领域的新闻、提示与技巧，以及我能塞进来的各种零星知识。 构建和测试你的 Ports 的资源 成为 porter 是为 FreeBSD 项目做贡献的最简单方式之一。维护叶子 Port 通常需要的资源很少，基本可以在小型家用系统上完成。但如果你维护的 Port 依赖 GTK 或 QT 或其他需要先构建大量 Ports 的东西，该怎么办？这时 RedPorts.org 就派上用场了。RedPorts 是由 维护、供整个 porter 社区使用的机器集群。你只需注册账户并熟悉如何签入你的个人 Ports 树做测试。一旦 Port 出于测试目的提交，它会交给构建器，由构建器组装所有依赖，直到你的 Port 被构建。流程结束时，服务器上会保留日志，你随后可以审查完整性。不要气馁；有时 Port 需要调整几次才能干净编译。 Ports 树新动态 Ports 树的本质就是不断演化、增长，并随新软\nPorts 报告\n构建和测试你的 Ports 的资源\nPorts 树新动态\n来自 PORTMGR@ 的增值服务\n为改善 Ports 树尽一份力\n新任 Ports 提交者\n给准 Port 开发者的建议\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# Ports 报告 {#ports-报告}

- 原文：[Ports Report](https://freebsdfoundation.org/wp-content/uploads/2014/01/Ports-Report.pdf)
- 作者：**Thomas Abthorpe**

欢迎来到全新《FreeBSD 期刊》的首期 Ports 报告专栏。我是 Thomas Abthorpe，FreeBSD Ports 管理团队秘书，即 `portmgr-secretary@`。邀请我来写这个专栏似乎顺理成章，因为我负责团队的大部分通信事务。

那么你在 Ports 报告中可以期待读到什么？它将是 Ports 基础设施近期活动的汇总、Ports 领域的新闻、提示与技巧，以及我能塞进来的各种零星知识。

## 构建和测试你的 Ports 的资源 {#构建和测试你的-ports-的资源}

成为 porter 是为 FreeBSD 项目做贡献的最简单方式之一。维护叶子 Port 通常需要的资源很少，基本可以在小型家用系统上完成。但如果你维护的 Port 依赖 GTK 或 QT 或其他需要先构建大量 Ports 的东西，该怎么办？这时 RedPorts.org 就派上用场了。RedPorts 是由 `portmgr@` 维护、供整个 porter 社区使用的机器集群。你只需注册账户并熟悉如何签入你的个人 Ports 树做测试。一旦 Port 出于测试目的提交，它会交给构建器，由构建器组装所有依赖，直到你的 Port 被构建。流程结束时，服务器上会保留日志，你随后可以审查完整性。不要气馁；有时 Port 需要调整几次才能干净编译。

## Ports 树新动态 {#ports-树新动态}

Ports 树的本质就是不断演化、增长，并随新软件更新。基础设施中不时引入一些值得注意的变更，用以改进和/或改变 Port 的构建方式。2013 年 7 月，`pkg_install` 在 10-CURRENT 上停止构建，这是为 pkgng 做准备。2013 年 9 月，在 10-CURRENT 中为 amd64 和 i386 引入了 Stack Protector 支持。

基础设施的最新增项之一是 staging，它允许将 Port 构建到暂存目录中，而非安装到生产环境。除其他功能外，这还允许以非特权账户创建和打包软件包。你可在 <https://lists.freebsd.org/pipermail/freebsd-ports-announce/2013-> 阅读更多内容。

## 来自 PORTMGR@ 的增值服务 {#来自-portmgr-的增值服务}

有时，对 Ports 树、乃至 src 树的提交看似微不足道，却对用户态有深远影响。需要时，`portmgr@` 可对 Ports 树执行完整运行，查看变更如何影响 Port 的构建。通常还有一些备受关注的变更需要协调——例如更改 Perl、Ruby 或 Python 的默认版本。还有许多其他变更，你随时可以请求 `portmgr@` 协助。

## 为改善 Ports 树尽一份力 {#为改善-ports-树尽一份力}

FreeBSD Ports 的优势之一，在于我们 porter 的多样性——这些热心的志愿者持续测试并更新 Ports，使其保持最新和安全。随着基础设施演进，操作 Makefile 的新方法不断引入。验证 Port 的可靠方法是运行 **portlint(1)**。它能发现语法错误、空白问题，以及你需要清理的各种琐碎问题。最近基础设施中又加入一项功能，会对你的 Makefile 中还能做的其他变更给出更详细的警告。设置环境变量 `DEVELOPER=yes`，或将其加入 **/etc/make.conf**。这样你可能会被提示修改 Makefile，以使用最新支持的功能。

- <https://fb.me/portmgr>——给我们点赞
- <https://twitter.com/freebsd_portmgr>——关注我们
- <https://blogs.freebsdish.org/portmgr/>——我们的博客

## 新任 Ports 提交者 {#新任-ports-提交者}

这是一个由来已久的玩笑：如果你提交了太多 PR、修复了太多 Ports，并在邮件列表中持续热心贡献，就会被“惩罚”——给予 commit 权限。最近几个月，我们“惩罚”了以下诸位：

- **John Marino**（`marino@`），许多 BSD 项目的贡献者，尤为著名的是他在 DragonFlyBSD 中负责 DPorts
- **Rusmir Dusko**（`nemysis@`），同时为 FreeBSD Ports 和 PC-BSD PBI 工作
- **David Chisnall**（`theraven@`），近年担任 src 提交者，凭其丰富经验，将在即将到来的 FreeBSD 10 发布周期中，为让 Ports 正常工作发挥关键作用
- **Danilo Gondolfo**，长期为 Ports 树作贡献

## 给准 Port 开发者的建议 {#给准-port-开发者的建议}

如果你有幸维护一个几乎不需要任何处理就能直接构建的 Port，那你真是相当走运。但并非所有 Port 都是如此。你常常需要修补一些代码片段，才能在 FreeBSD 上运行。其中最乏味的工作之一，就是维护你 Port 下 files 子目录中的补丁列表。与其手动运行 `diff` 生成补丁，不如在你 Port 的目录下运行 `make makepatch`，它会替你汇总所有补丁。此外，也请记得将你的补丁分享给该 Port 的上游开发者，这样可以保证持续的兼容性与可移植性。

---

**Thomas Abthorpe** 是服务器管理员，在行业内拥有逾 20 年经验。他于 2007 年 8 月获得 Ports commit 权限，2010 年 3 月加入 Ports 管理团队，2012 年 7 月当选 FreeBSD 核心团队成员。在忙完 FreeBSD 事务之余，他在“Bicycles for Humanity”担任见习自行车技师。
