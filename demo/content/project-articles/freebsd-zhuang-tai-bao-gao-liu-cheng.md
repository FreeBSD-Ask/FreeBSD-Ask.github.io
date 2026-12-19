+++
title = "FreeBSD 状态报告流程"
template = "page.html"
weight = 19
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/freebsd-zhuang-tai-bao-gao-liu-cheng.md"
nav_key = "project-articles/freebsd-zhuang-tai-bao-gao-liu-cheng"
edit_path = "freebsd-zhuang-tai-bao-gao-liu-cheng.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "FreeBSD 发布工程", path = "@/project-articles/freebsd-fa-bu-gong-cheng.md" }
next = { title = "FreeBSD 对闰秒的支持", path = "@/project-articles/freebsd-dui-run-miao-de-zhi-chi.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "FreeBSD 状态报告流程\nFreeBSD 状态报告流程 { freebsd 状态报告流程} 原文：FreeBSD Status Report Process 摘要 { 摘要} 本文给出 FreeBSD 状态报告的撰写与编辑说明：撰稿人部分介绍如何写好报告条目并提交，编辑部分介绍审阅、汇编与发布的流程。 FreeBSD 状态报告每季度发布一次，让公众了解项目当前的动向，并常常附带开发者峰会的特别报告。状态报告是我们最显眼的沟通形式之一，因此十分重要。 在本文档以及与 FreeBSD 状态报告相关的其他场合， 状态报告 这个说法既指每季度发布的整份文档，也指其中的单个条目。 1. 写给撰稿人 { 1 写给撰稿人} 本节给出撰写状态报告条目的一些建议，并说明如何提交条目。 如果你不是英语母语者，不必担心。状态团队 会检查你的条目，修正拼写和语法错误。 1.1. 介绍你的工作 { 1 1 介绍你的工作} 不要以为读报告的人了解你的项目。 状态报告的传播范围很广。它常常是 FreeBSD 网站上的头条新闻之一，也是人们在想略微了解 FreeBSD 是什么时最先读到的内容之一。看下面这个例子： 熟悉 UNIX 手册页的读者一看就知道 是某种设备。可读者为什么要在意？这究竟是哪种设备？对比下面这个版本： 现在读者知道 是网络接口驱动程序。即使他们不使用 Yoyodyne 的任何产品，你也传达出 FreeBSD 对网络设备\nFreeBSD 状态报告流程 {#freebsd-状态报告流程}\n摘要 {#摘要}\n1. 写给撰稿人 {#_1-写给撰稿人}\n1.1. 介绍你的工作 {#_1-1-介绍你的工作}\n1.2. 说明你工作的意义 {#_1-2-说明你工作的意义}\n1.3. 告诉我们新东西 {#_1-3-告诉我们新东西}\n1.4. 赞助 {#_1-4-赞助}\n1.5. 待办事项 {#_1-5-待办事项}\n1.6. 提交报告 {#_1-6-提交报告}\n2. 写给编辑 {#_2-写给编辑}\n2.1. 时间线 {#_2-1-时间线}\n2.2. 征集报告 {#_2-2-征集报告}\n2.3. 汇编报告 {#_2-3-汇编报告}\n2.4. 发布报告 {#_2-4-发布报告}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# FreeBSD 状态报告流程 {#freebsd-状态报告流程}

- 原文：[FreeBSD Status Report Process](https://docs.freebsd.org/en/articles/freebsd-status-report-process/)

## 摘要 {#摘要}

本文给出 FreeBSD 状态报告的撰写与编辑说明：撰稿人部分介绍如何写好报告条目并提交，编辑部分介绍审阅、汇编与发布的流程。

FreeBSD 状态报告每季度发布一次，让公众了解项目当前的动向，并常常附带开发者峰会的特别报告。状态报告是我们最显眼的沟通形式之一，因此十分重要。

在本文档以及与 FreeBSD 状态报告相关的其他场合，*状态报告* 这个说法既指每季度发布的整份文档，也指其中的单个条目。

## 1. 写给撰稿人 {#_1-写给撰稿人}

本节给出撰写状态报告条目的一些建议，并说明如何提交条目。

*如果你不是英语母语者，不必担心。[状态团队](mailto:status@FreeBSD.org) 会检查你的条目，修正拼写和语法错误。*

### 1.1. 介绍你的工作 {#_1-1-介绍你的工作}

*不要以为读报告的人了解你的项目。*

状态报告的传播范围很广。它常常是 FreeBSD 网站上的头条新闻之一，也是人们在想略微了解 FreeBSD 是什么时最先读到的内容之一。看下面这个例子：

```sh,label=sh
新增了 abc(4) 支持，其中包括 frobnicator 兼容性。
```

熟悉 UNIX 手册页的读者一看就知道 `abc(4)` 是某种设备。可读者为什么要在意？这究竟是哪种设备？对比下面这个版本：

```sh,label=sh
代码树中新增了驱动程序 abc(4)，为 Yoyodyne 全系列 Frobnicator 网络接口提供支持。
```

现在读者知道 `abc` 是网络接口驱动程序。即使他们不使用 Yoyodyne 的任何产品，你也传达出 FreeBSD 对网络设备的支持在不断增强。

### 1.2. 说明你工作的意义 {#_1-2-说明你工作的意义}

*状态报告不只是告诉大家做了什么，还需要解释为什么这么做。*

继续前面的例子。我们现在支持 Yoyodyne Frobnicator 网卡，这件事为什么值得关注？这种网卡普及吗？是否用于某款流行的设备？是否用于 FreeBSD 已经（或希望）占有一席之地的特定细分领域？它们是全球最快的网卡吗？状态报告里常常出现这样的写法：

```sh,label=sh
我们把 Cyberdyne Systems 的 T800 导入了代码树。
```

然后就没有下文了。也许读者是 Cyberdyne 的狂热爱好者，知道 T800 带来了哪些令人振奋的新特性，但这不太可能。更可能的情况是，他们只是隐约听说过你导入的东西（尤其是导入 Ports 树时：别忘了那里面还有 35,000 多个其他东西……）。请列出一些新特性或缺陷修复，告诉大家为什么有新的版本是件好事。

### 1.3. 告诉我们新东西 {#_1-3-告诉我们新东西}

*不要重复使用同一条状态报告条目。*

请记住，状态报告不只是对项目状态的报告，还是对项目状态变化的报告。如果有正在进行的项目，用几句话介绍它，剩下的篇幅用来讲新做的工作。自上次报告以来有什么进展？还剩哪些工作？预计何时完成（或者，如果“完成”并不太适用，那么预计何时可以供更广泛使用、测试、部署到生产环境，等等）？

### 1.4. 赞助 {#_1-4-赞助}

*不要忘记你的赞助者。*

如果你本人或你的项目获得了赞助、得到了某人提供的奖学金，或者你一直以承包商或某公司雇员的身份参与工作，请在报告中写明。赞助者当然乐于看到你感谢他们的资助，而借此展示他们正在以这种方式积极支持项目，对他们也有好处。最后一点同样重要：这有助于 FreeBSD 更了解自己的重要用户。

### 1.5. 待办事项 {#_1-5-待办事项}

*如果需要帮助，请明确说出来！*

某方面需要帮助吗？有别人能承担的任务吗？状态报告里的待办事项部分有两种用法：征集帮手，或者简要概述剩余的工作量。如果参与项目的人手已经足够，或项目处于增加人手也无法提速的状态，那么后一种用法更合适。列出几项正在进行的主要工作，还可以标明每项工作由谁主要负责。

列出任务，并给出足够细节，让人判断自己能否胜任，同时邀请有意者与你联系。

### 1.6. 提交报告 {#_1-6-提交报告}

可以通过以下方式提交报告：

- 提交 [Phabricator review](https://reviews.freebsd.org/)，并把 *status* 组加入审阅者列表。报告应放在 **doc/website/content/en/status/** 下合适的子目录中（若不存在则创建）；
- 通过文档仓库的 [GitHub 镜像](https://github.com/freebsd/freebsd-doc) 提交 pull request。报告应放在 **doc/website/content/en/status** 下合适的子目录中（若不存在则创建）；
- 发送邮件至 [status-submissions@FreeBSD.org](mailto:status-submissions@FreeBSD.org)，并附上报告。

另外还提供了 [AsciiDoc 报告示例模板](https://www.FreeBSD.org/status/report-sample.adoc)。

## 2. 写给编辑 {#_2-写给编辑}

本节介绍审阅与发布的流程。

| 用途 | 地址 |
| ---- | ---- |
| 状态报告主页 | [https://www.FreeBSD.org/status/](https://www.FreeBSD.org/status/) |
| 状态报告存档 GitHub 仓库，2017Q4 至 2022Q4 的报告存放于此 | [https://github.com/freebsd/freebsd-quarterly](https://github.com/freebsd/freebsd-quarterly) |
| 状态团队主要邮箱地址 | [status@FreeBSD.org](mailto:status@FreeBSD.org) |
| 报告提交邮箱地址 | [status-submissions@FreeBSD.org](mailto:status-submissions@FreeBSD.org) |
| 用于接收状态报告征集通知的邮件列表 | [freebsd-status-calls@FreeBSD.org](https://lists.freebsd.org/subscription/freebsd-status-calls) |
| Phabricator 状态团队主页 | [https://reviews.freebsd.org/project/88/](https://reviews.freebsd.org/project/profile/88/) |

### 2.1. 时间线 {#_2-1-时间线}

状态团队任何时候都接受报告，但主要的收集工作发生在每季度的最后一个月，即 3 月、6 月、9 月和 12 月。1 月、4 月、7 月和 10 月则专门用于整理上一季度提交的报告。已结束季度的报告仍可在该月的前 14 天内提交，再晚则不予接受。状态报告在同样的月份内，一经准备就绪便发布。

状态报告的正式征集通知会连同截止日期提醒一并发出。

状态团队以外的人对所提交报告的审阅，应在 1 月、4 月、7 月、10 月中旬前基本完成（第三方审阅的收尾期）。也就是说，除错别字或其他轻微的文字编辑外，状态团队从 15 日起就应能着手汇编提交的报告。

| | 第一季度 | 第二季度 | 第三季度 | 第四季度 |
| --- | --- | --- | --- | --- |
| 首次征集通知 | 3 月 1 日 | 6 月 1 日 | 9 月 1 日 | 12 月 1 日 |
| 剩余 1 个月提醒 | 3 月 15 日 | 6 月 15 日 | 9 月 15 日 | 12 月 15 日 |
| 剩余 2 周提醒 | 3 月 31 日 | 6 月 30 日 | 9 月 30 日 | 12 月 31 日 |
| 提交截止与第三方审阅的收尾期 | 4 月 14 日 | 7 月 14 日 | 10 月 14 日 | 1 月 14 日 |

### 2.2. 征集报告 {#_2-2-征集报告}

状态报告的征集通知发送给以下对象：

- [freebsd-status-calls@FreeBSD.org 邮件列表](https://lists.freebsd.org/subscription/freebsd-status-calls)；
- 上次状态报告的所有提交者（他们可能有更新或进一步的改进）；
- 此外，视季节而定：
  - 各类会议的组织者：
    - 3 月的 [AsiaBSDCon](mailto:secretary@asiabsdcon.org)（第一季度）；
    - 5 月的 [BSDCan](mailto:info@bsdcan.org)（第二季度）；
  - 各类会议的参会者：
    - 9 月至 10 月的 EuroBSDcon（第三、四季度）；
      EuroBSDcon 作为组织并不愿意为 FreeBSD 撰写报告——至少在 2019 年 10 月时如此：其理由是这场会议并非 FreeBSD 专属。因此，关于该活动的报告应向参加会议的 FreeBSD 社区成员征集。
  - Google Summer of Code 的[学生](mailto:soc-students@FreeBSD.org)及其[导师](mailto:soc-mentors@FreeBSD.org)。

发送状态报告征集通知最简便的方法，是使用文档 git 仓库 **tools/sendcalls** 目录下的 [sendcalls perl 脚本](https://cgit.freebsd.org/doc/tree/tools/sendcalls/sendcalls)。该脚本会自动向所有目标收件人发送通知。它也可以通过 cron 作业调用，例如：

```sh,label=sh
0      0       1,15,31 3,12        *       cd ~/doc/tools/sendcalls && git pull && ./sendcalls -s 'Lorenzo Salvadore'
0      0       1,15,30 6,9        *       cd ~/doc/tools/sendcalls && git pull && ./sendcalls -s 'Lorenzo Salvadore'
```

> **重要**
>
>如果你负责发送状态报告的征集通知，并且确实使用了 cron 作业，请在 freefall 上运行，并签上你的名字，以便出问题时能推断出这条 cron 作业是谁配置的。同时，请把上面的示例换成你的名字，作为额外的保险措施。

另外，也值得在论坛上发布征集通知，[过去曾这样做过](https://forums.freebsd.org/threads/call-for-freebsd-2014q4-october-december-status-reports.49812/)。

### 2.3. 汇编报告 {#_2-3-汇编报告}

提交的报告在收到后逐一审阅，并合并到 **doc/website/content/en/status/** 下合适的子目录中。在报告更新的过程中，状态团队之外的人也可以审阅各个条目并提出修改建议。

内容审阅流程的最后一步，通常是在名为 **intro.adoc** 的文件中撰写引言：只有收齐所有报告，才能写出一篇好的引言。如果条件允许，最好请不同的人来写引言以增添变化：不同的人会带来不同的视角，有助于保持新鲜感。

待所有报告与引言就绪，需要创建 **_index.adoc** 文件：报告在这个文件中被分入各个类别并排序。

### 2.4. 发布报告 {#_2-4-发布报告}

状态报告的所有文件就绪后，就可以发布了。

首先编辑 **doc/website/content/en/status/_index.adoc**：更新下一个截止日期，并加上新报告的链接。随后把改动推送到仓库，由状态团队检查一切是否符合预期。

接着，把网站主页的新闻条目添加到 **doc/website/data/en/news/news.toml**。

新闻条目的示例如下：

```ini,label=ini
[[news]]
date = "2021-01-16"
title = "October-December 2020 Status Report"
description = "The <a href=\"https://www.FreeBSD.org/status/report-2020-10-2020-12.html\">October to December 2020 Status Report</a> is now available with 42 entries."
```

报告的 HTML 版本构建完成并上线后，用 `w3m(1)` 把网页转存为纯文本，例如：

```sh,label=sh
% w3m -cols 80 -dump https://www.FreeBSD.org/status/report-2021-01-2021-03/ > /tmp/report-2021-01-2021-03.txt
```

`w3m(1)` 完整支持 Unicode。`-dump` 只输出 HTML 代码的文本渲染结果，之后可以从中删去少量元素；`-cols` 则确保所有内容按 80 列换行。

把渲染后报告的链接加在引言与第一个条目之间。

最后，报告可以发送了：把附件的处置方式（disposition）切换为内联（报告应内联在邮件正文中），并确保编码为 UTF-8。

发送两封邮件，主题格式均为 `FreeBSD Status Report - <First/Second/Third/Fourth> Quarter <year>`：

- 一封发送到 [freebsd-announce@FreeBSD.org](https://lists.freebsd.org/subscription/freebsd-announce)；

  > **重要**
  >
  >这封邮件必须经过批准。如果你负责发送这封邮件，请确认有人完成批准（如果迟迟没有批准，可发邮件联系 [postmaster](mailto:postmaster@FreeBSD.org)）。

- 另一封发送到 [freebsd-hackers@FreeBSD.org](https://lists.freebsd.org/subscription/freebsd-hackers)，并抄送 [freebsd-current@FreeBSD.org](https://lists.freebsd.org/subscription/freebsd-current) 和 [freebsd-stable@FreeBSD.org](https://lists.freebsd.org/subscription/freebsd-stable)，密送 `developers@FreeBSD.org`。
