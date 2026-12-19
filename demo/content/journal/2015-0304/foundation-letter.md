+++
title = "基金会来信"
template = "page.html"
weight = 619
date = 2026-07-10T02:24:58+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2015-0304/foundation-letter.md"
nav_key = "journal/2015-0304/foundation-letter"
edit_path = "2015-0304/foundation-letter.md"
updated = "2026-07-10T02:24:58+08:00"
prev = { title = "如何构建 Port", path = "@/journal/2015-0304/how-to-build-a-port.md" }
next = { title = "活动日历", path = "@/journal/2015-0304/events-calendar.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "基金会来信\n基金会来信 { 基金会来信} 原文：Foundation Letter 作者： FreeBSD 期刊编辑委员会 很高兴为你带来第八期 FreeBSD 期刊！ 来自董事会的信 { 来自董事会的信} 我们很高兴为你奉上第八期 FreeBSD 期刊。订阅量持续攀升，订阅者留存率也保持高位。这些迹象清楚表明，那些在期刊上投入大量时间的撰稿人、编委和工作人员都做得相当出色。谢谢你们！ 另一个值得庆贺的事由是 FreeBSD 基金会成立 15 周年——正是这群好人为期刊提供资金支持，并为保持 FreeBSD 项目活力做了大量其他工作。基金会创始人兼现任主席 Justin Gibbs 为本期撰写了一篇文章，阐述基金会的历史与未来，并提到了今年即将推出的一些令人兴奋的工作。 编委会决定将本期技术文章聚焦于存储——这是 FreeBSD 持续领先的领域之一。从 OpenSolaris 引入 ZFS 为存储应用打开了全新的天地，一切都围绕这一开源方案展开。而要把 ZFS 用到极致，需要做不少调优，Allan Jude 在他的《ZFS 最佳实践》一文中正是为我们展示了这些内容。 教育方面，FreeBSD 项目再次成为谷歌编程之夏（GSoC）的指导组织，导师与学生正在配对中。FreeBSD 在 GSoC 中的参与情况可参见 ，也可参阅本期 Dru Lavigne 的“FreeBSD 本月动态”专栏。 最后，\n基金会来信 {#基金会来信}\n来自董事会的信 {#来自董事会的信}\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n读者来信\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 基金会来信 {#基金会来信}

- 原文：[Foundation Letter](https://freebsdfoundation.org/our-work/journal/browser-based-edition/zfs-best-practices/)
- 作者：**FreeBSD 期刊编辑委员会**

很高兴为你带来第八期 FreeBSD 期刊！

## 来自董事会的信 {#来自董事会的信}

我们很高兴为你奉上第八期 FreeBSD 期刊。订阅量持续攀升，订阅者留存率也保持高位。这些迹象清楚表明，那些在期刊上投入大量时间的撰稿人、编委和工作人员都做得相当出色。谢谢你们！

另一个值得庆贺的事由是 FreeBSD 基金会成立 15 周年——正是这群好人为期刊提供资金支持，并为保持 FreeBSD 项目活力做了大量其他工作。基金会创始人兼现任主席 Justin Gibbs 为本期撰写了一篇文章，阐述基金会的历史与未来，并提到了今年即将推出的一些令人兴奋的工作。

编委会决定将本期技术文章聚焦于存储——这是 FreeBSD 持续领先的领域之一。从 OpenSolaris 引入 ZFS 为存储应用打开了全新的天地，一切都围绕这一开源方案展开。而要把 ZFS 用到极致，需要做不少调优，Allan Jude 在他的《ZFS 最佳实践》一文中正是为我们展示了这些内容。

教育方面，FreeBSD 项目再次成为谷歌编程之夏（GSoC）的指导组织，导师与学生正在配对中。FreeBSD 在 GSoC 中的参与情况可参见 <http://www.googlemelange.com/gsoc/homepage/google/gsoc2015>，也可参阅本期 Dru Lavigne 的“FreeBSD 本月动态”专栏。

最后，我们要感谢每一位正在阅读本文的读者，感谢最近订阅的读者，也感谢续订的读者。今年期刊还有许多话题要涵盖，包括几篇讲述你如何与 FreeBSD 项目互动的文章（参见本期 Erwin Lansing 的《如何编写 Port》），还有网络、云上 FreeBSD、性能调优等主题的专刊。敬请期待！

此致，

**FreeBSD 期刊编辑委员会**
