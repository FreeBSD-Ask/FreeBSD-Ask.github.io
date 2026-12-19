+++
title = "Ports 报告"
template = "page.html"
weight = 603
date = 2026-07-11T02:16:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2015-0506/ports-report.md"
nav_key = "journal/2015-0506/ports-report"
edit_path = "2015-0506/ports-report.md"
updated = "2026-07-11T02:16:09+08:00"
prev = { title = "SVN 动态", path = "@/journal/2015-0506/svn-update.md" }
next = { title = "测量两次，代码一次写好", path = "@/journal/2015-0506/measure-twice-code-once.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Ports 报告\nPorts 报告 { ports 报告} 原文：Ports Report 作者： Frederic Culot 3–4 月期间，Ports 方面的活动保持高水平，志愿者带来了重要变更，尤其是在软件包构建基础设施方面。我们也很高兴在此期间迎来了一位新开发者。 新的 Ports 提交者与保管 { 新的 ports 提交者与保管} 3–4 月期间，仅有一位新提交者获得 Ports 提交权限，他就是 Michael Moll，由 swills@ 与 mat@ 担任导师。期间没有提交权限被收回保管。 重要的 Ports 更新 { 重要的 ports 更新} 我们进行了若干次 exp run（确切地说是 14 次），以检查重大 Ports 更新是否安全。其中可圈可点的有： Xfce 更新至 4.12.0 libtool 更新至 2.4.6 其他一些 exp run 因报告了失败而阻止了某些更新被应用。boost 库的更新即是一例，它还需要更多工作才能进入 Ports 树。 一如既往，更新 Ports 前请仔细阅读 /usr/ports/UPDATING 文件，因为可能涉及手动步骤。 基础设施更新 { 基础设施更新} 许多旨在改进 FreeBSD Ports 构建基础设施的重要工作在后台进行，因此可能被最终用户忽视。例如，过去两个月添加了新的软件包构建器，以允许每周进行三次软件包构建而非仅一次。\nPorts 报告 {#ports-报告}\n新的 Ports 提交者与保管 {#新的-ports-提交者与保管}\n重要的 Ports 更新 {#重要的-ports-更新}\n基础设施更新 {#基础设施更新}\n统计 {#统计}\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n读者来信\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# Ports 报告 {#ports-报告}

- 原文：[Ports Report](https://freebsdfoundation.org/our-work/journal/browser-based-edition/measure-twice-code-once/)
- 作者：**Frederic Culot**

3–4 月期间，Ports 方面的活动保持高水平，志愿者带来了重要变更，尤其是在软件包构建基础设施方面。我们也很高兴在此期间迎来了一位新开发者。

## 新的 Ports 提交者与保管 {#新的-ports-提交者与保管}

3–4 月期间，仅有一位新提交者获得 Ports 提交权限，他就是 Michael Moll，由 swills@ 与 mat@ 担任导师。期间没有提交权限被收回保管。

## 重要的 Ports 更新 {#重要的-ports-更新}

我们进行了若干次 exp-run（确切地说是 14 次），以检查重大 Ports 更新是否安全。其中可圈可点的有：

- Xfce 更新至 4.12.0
- libtool 更新至 2.4.6

其他一些 exp-run 因报告了失败而阻止了某些更新被应用。boost 库的更新即是一例，它还需要更多工作才能进入 Ports 树。

一如既往，更新 Ports 前请仔细阅读 **/usr/ports/UPDATING** 文件，因为可能涉及手动步骤。

## 基础设施更新 {#基础设施更新}

许多旨在改进 FreeBSD Ports 构建基础设施的重要工作在后台进行，因此可能被最终用户忽视。例如，过去两个月添加了新的软件包构建器，以允许每周进行三次软件包构建而非仅一次。当然，这意味着最终用户能获得更频繁的软件包更新。目标是提供每日软件包构建，为此正在优化 poudriere（我们创建和测试 FreeBSD 软件包的实用工具，见 <https://www.freebsd.org/doc/en/books/handbook/ports-poudriere.html>）。还有一个新工具正在开发中，用于监控最新的软件包构建：结果展示在专用网页上（<https://pkg-status.freebsd.org>）。想参与开发的人可在 GitHub 上找到源代码（<https://github.com/bdrewery/pkg-status.freebsd.org>）。

## 统计 {#统计}

3 月与 4 月两个月间，Ports 树共应用了 4,602 次提交，较上一周期增长超过 10%。在缺陷报告方面，关闭了 1,324 个 PR，相较 1–2 月也有小幅增长。让我们希望这些数字继续增长，未来几个月有更多新开发者加入我们的行列！

---

**Frederic Culot** 在 IT 行业工作了 10 年。业余时间他学习商业与管理，刚取得 MBA 学位。Frederic 于 2010 年作为 Ports 提交者加入 FreeBSD，此后完成了约 2000 次提交，指导了六位新提交者，现担任 portmgr-secretary。
