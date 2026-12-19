+++
title = "FreeBSD 邮件列表常见问题"
template = "page.html"
weight = 21
date = 2026-12-15T21:09:14+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/freebsd-you-jian-lie-biao-chang-jian-wen-ti.md"
nav_key = "project-articles/freebsd-you-jian-lie-biao-chang-jian-wen-ti"
edit_path = "freebsd-you-jian-lie-biao-chang-jian-wen-ti.md"
updated = "2026-12-15T21:09:14+08:00"
prev = { title = "FreeBSD 对闰秒的支持", path = "@/project-articles/freebsd-dui-run-miao-de-zhi-chi.md" }
next = { title = "如何从 FreeBSD-questions 邮件列表中获得最佳结果", path = "@/project-articles/ru-he-cong-freebsdquestions-you-jian-lie-biao-zhong-huo-de-zui-jia-jie-guo.md" }
font_preload = [5, 6, 7, 9, 12, 13, 27, 28, 29, 30, 31, 33, 166, 257]
critical_text = "FreeBSD 邮件列表常见问题\nFreeBSD 邮件列表常见问题 { freebsd 邮件列表常见问题} 原文：Frequently Asked Questions About The FreeBSD Mailing Lists 摘要 { 摘要} 本文是 FreeBSD 邮件列表的常见问题解答（FAQ），介绍如何更好地使用邮件列表，以及如何帮助避免反复出现的讨论。如果你有兴趣参与本项目，请向FreeBSD 文档项目邮件列表发送邮件；本文的最新版本始终可从FreeBSD 万维网服务器获取，也可从FreeBSD FTP 服务器经 HTTP 下载为一个大型 HTML 文件，或下载为纯文本、PostScript、PDF 等格式，你还可以搜索这份 FAQ。 1. 引言 { 1 引言} 与 FAQ 的通常做法一样，本文旨在涵盖关于 FreeBSD 邮件列表最常被问到的问题（当然也给出答案）。FAQ 最初是为了节省带宽、避免同样的问题被反复提出，如今它被公认为宝贵的信息资源。 本文力求代表社区共识，因此它永远不可能真正 权威 。但如果你在本文中发现技术性错误，或对应当增补的内容有所建议，请提交 PR，或向FreeBSD 文档项目邮件列表发送邮件。谢谢。 1.1. FreeBSD 邮件列表的用途是什么？ { 1 1 freebsd 邮件列表的用途是什么} FreeBSD 邮件列表是 FreeBSD 社区的主要交流渠道，涵盖众多不\nFreeBSD 邮件列表常见问题 {#freebsd-邮件列表常见问题}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n1.1. FreeBSD 邮件列表的用途是什么？ {#_1-1-freebsd-邮件列表的用途是什么}\n1.2. FreeBSD 邮件列表面向哪些读者？ {#_1-2-freebsd-邮件列表面向哪些读者}\n1.3. 任何人都可以参与 FreeBSD 邮件列表吗？ {#_1-3-任何人都可以参与-freebsd-邮件列表吗}\n1.4. 如何订阅？ {#_1-4-如何订阅}\n1.5. 如何退订？ {#_1-5-如何退订}\n1.6. 是否提供归档？ {#_1-6-是否提供归档}\n1.7. 邮件列表是否提供摘要（digest）格式？ {#_1-7-邮件列表是否提供摘要-digest-格式}\n2. 邮件列表礼仪 {#_2-邮件列表礼仪}\n2.1. 发帖之前应该做什么？ {#_2-1-发帖之前应该做什么}\n2.2. 哪些发帖属于不当？ {#_2-2-哪些发帖属于不当}\n2.3. 向邮件列表发帖时应遵循哪些礼仪？ {#_2-3-向邮件列表发帖时应遵循哪些礼仪}\n2.4. 回复列表中已有帖子时，有哪些特别的礼仪要求？ {#_2-4-回复列表中已有帖子时-有哪些特别的礼仪要求}\n3. 邮件列表中的常见话题 {#_3-邮件列表中的常见话题}\n4. 什么是“bikeshed”？ {#_4-什么是-bikeshed}\n5. 致谢 {#_5-致谢}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# FreeBSD 邮件列表常见问题 {#freebsd-邮件列表常见问题}

- 原文：[Frequently Asked Questions About The FreeBSD Mailing Lists](https://docs.freebsd.org/en/articles/mailing-list-faq/)

## 摘要 {#摘要}

本文是 FreeBSD 邮件列表的常见问题解答（FAQ），介绍如何更好地使用邮件列表，以及如何帮助避免反复出现的讨论。如果你有兴趣参与本项目，请向[FreeBSD 文档项目邮件列表](https://lists.freebsd.org/subscription/freebsd-doc)发送邮件；本文的最新版本始终可从[FreeBSD 万维网服务器](https://docs.freebsd.org/en/articles/mailing-list-faq/)获取，也可从[FreeBSD FTP 服务器](https://download.freebsd.org/doc/)经 HTTP 下载为一个大型 [HTML](https://docs.freebsd.org/en/articles/mailing-list-faq/) 文件，或下载为纯文本、PostScript、PDF 等格式，你还可以[搜索这份 FAQ](https://www.freebsd.org/search/)。

## 1. 引言 {#_1-引言}

与 FAQ 的通常做法一样，本文旨在涵盖关于 FreeBSD 邮件列表最常被问到的问题（当然也给出答案）。FAQ 最初是为了节省带宽、避免同样的问题被反复提出，如今它被公认为宝贵的信息资源。

本文力求代表社区共识，因此它永远不可能真正*权威*。但如果你在本文中发现技术性错误，或对应当增补的内容有所建议，请提交 PR，或向[FreeBSD 文档项目邮件列表](https://lists.freebsd.org/subscription/freebsd-doc)发送邮件。谢谢。

### 1.1. FreeBSD 邮件列表的用途是什么？ {#_1-1-freebsd-邮件列表的用途是什么}

FreeBSD 邮件列表是 FreeBSD 社区的主要交流渠道，涵盖众多不同的主题领域与兴趣群体。

### 1.2. FreeBSD 邮件列表面向哪些读者？ {#_1-2-freebsd-邮件列表面向哪些读者}

这取决于各个列表自己的章程。有些列表更面向开发者，有些则更面向整个 FreeBSD 社区。当前概况请见[这份列表](https://lists.freebsd.org/)。

除非另有说明，列表使用英语。

### 1.3. 任何人都可以参与 FreeBSD 邮件列表吗？ {#_1-3-任何人都可以参与-freebsd-邮件列表吗}

同样，这取决于各个列表自己的章程。向某个邮件列表发帖之前，请先阅读它的章程，并在发帖时遵守。这样能让每个人都更好地使用列表。

读过上述列表之后，如果你仍不确定该把问题发到哪里，大概可以发到 freebsd-questions（但请先看下文）。

注意，必须先订阅某个邮件列表才能在其中发帖。你也可以选择订阅而不接收列表中他人发出的邮件。

### 1.4. 如何订阅？ {#_1-4-如何订阅}

使用[Mlmmj Web 界面](https://lists.freebsd.org/)可以订阅任何公开列表。

### 1.5. 如何退订？ {#_1-5-如何退订}

你可以使用上面提到的同一个界面，也可以依照每封列表邮件末尾附带的说明操作。

请不要把退订邮件直接发到公开列表本身。首先，这样做达不到目的；其次，这会惹恼已有订阅者，你还很可能遭到猛烈抨击。这是使用邮件列表时的经典错误，请尽量避免。

### 1.6. 是否提供归档？ {#_1-6-是否提供归档}

提供。自 1994 年以来的全部邮件都有按线索整理的归档，可在[此处](https://mail-archive.freebsd.org/mail/)查阅。你也可以直接访问[mailman 归档](https://lists.freebsd.org/pipermail)与[mlmmj 归档](https://lists.freebsd.org/archives)。

### 1.7. 邮件列表是否提供摘要（digest）格式？ {#_1-7-邮件列表是否提供摘要-digest-格式}

提供。参见[Mlmmj Web 界面](https://lists.freebsd.org/)。

## 2. 邮件列表礼仪 {#_2-邮件列表礼仪}

参与邮件列表与参与任何社区一样，需要共同的交流基础。请只发布恰当的内容，并遵守通行的礼仪规则。

### 2.1. 发帖之前应该做什么？ {#_2-1-发帖之前应该做什么}

阅读本文，你就迈出了最重要的一步。不过，如果你是 FreeBSD 新手，或许需要先阅读现有的众多[书籍与文章](https://www.freebsd.org/docs/books/)，以熟悉这套软件及其相关的社会历史。尤其值得关注的有[FreeBSD 常见问题解答（FAQ）](https://docs.freebsd.org/en/books/faq/)文档、[FreeBSD 手册](https://docs.freebsd.org/en/books/handbook/)，以及[如何从 FreeBSD-questions 邮件列表获得最佳结果](https://docs.freebsd.org/en/articles/freebsd-questions/)、[解释 BSD](https://docs.freebsd.org/en/articles/explaining-bsd/)与[FreeBSD 入门](https://docs.freebsd.org/en/articles/new-users/)等文章。

提出上述文档中已有答案的问题，始终被视为失礼。这并不是因为参与本项目的志愿者特别刻薄，而是同一个问题被反复回答到一定次数后，挫折感便会浮现，若该问题本已有现成答案则尤其如此。请始终记住，FreeBSD 上的几乎所有工作都由志愿者完成，而我们只是普通人。

### 2.2. 哪些发帖属于不当？ {#_2-2-哪些发帖属于不当}

- 发帖必须符合邮件列表的章程。
- 不提倡人身攻击。作为良好的网络公民，我们应努力以高标准约束自己的行为。
- 垃圾邮件绝对不允许。邮件列表会主动处理违反此规则的人，并将其封禁。

### 2.3. 向邮件列表发帖时应遵循哪些礼仪？ {#_2-3-向邮件列表发帖时应遵循哪些礼仪}

- 请把每行控制在 75 个字符以内，因为并非每个人都使用花哨的图形界面邮件阅读程序。
- 请体谅带宽并非无限。并非每个人都通过高速连接阅读邮件，因此如果你的帖子涉及 **config.log** 的内容或冗长的堆栈跟踪，请考虑把这些信息放到某个网站上，只提供指向它的 URL。还要记住，这些帖子会被无限期归档，因此庞大的帖子在其用途早已结束后，只会白白撑大归档的体积。
- 请让邮件格式清晰易读，并且**请勿大喊大叫!!!!!**。不要低估格式糟糕的邮件带来的影响，而且影响并不限于 FreeBSD 邮件列表。别人对你的全部印象就来自你的邮件；如果它格式混乱、拼写错误、满是差错，或者充斥着感叹号，就会给人留下很差的印象。
- 请为特定的邮件列表使用相应的自然语言。许多非英语邮件列表[可以选用](https://www.freebsd.org/community/mailinglists/)。

  对于只提供英语的列表，我们理解许多人母语并非英语，并会尽量体谅这一点。批评非英语母语者的拼写或语法错误，尤其失礼。FreeBSD 在这方面记录良好，请帮助我们延续这一传统。

- 请使用符合标准的邮件用户代理（MUA）。许多格式糟糕的邮件出自[设计不良或配置不当的邮件客户端](http://www.lemis.com/grog/email/email.php)。下列客户端会在你察觉不到的情况下发出格式糟糕的邮件：

  - exmh
  - Microsoft® Exchange
  - Microsoft® Outlook®

  尽量不要使用 MIME：许多人使用的客户端与 MIME 相处得并不好。

- 请确认你的时间与时区设置正确。这看似有些多余，毕竟邮件照样能送达；但列表上很多人每天会收到几百封邮件。他们常按主题和日期对来信排序，如果你的邮件没有排在第一个回复之前，他们可能以为自己漏看了，也就不再去找。
- 你需要提供的许多信息是程序的输出（例如[dmesg(8)](https://man.freebsd.org/cgi/man.cgi?query=dmesg&sektion=8&format=html)），或控制台消息，它们通常出现在 **/var/log/messages** 中。不要试图重新键入这些信息；这不仅麻烦，而且必然出错。要发送日志文件内容，可以复制该文件并用编辑器裁掉无关部分，也可以剪切粘贴到邮件里。对于 `dmesg` 这类程序的输出，可把输出重定向到文件，再附带该文件。例如：

```sh,label=sh
  % dmesg > /tmp/dmesg.out
```

  这样就把信息重定向到 **/tmp/dmesg.out** 文件中。

- 使用剪切粘贴时请注意，这类操作有时会严重破坏邮件内容。发布 **Makefile** 的内容时尤其要小心，因为其中 `tab` 是有效字符。向[问题报告数据库](https://www.freebsd.org/support/)提交内容时，这是非常常见也非常恼人的问题。**Makefile** 中的制表符被换成空格，或变成恼人的 `=3B` 转义序列，会给提交者带来大量麻烦。

### 2.4. 回复列表中已有帖子时，有哪些特别的礼仪要求？ {#_2-4-回复列表中已有帖子时-有哪些特别的礼仪要求}

- 请保留原邮件中的相关文字。把它压缩到最少，但不要过度，以致没读过原邮件的人无法理解你在说什么。

  这一点对于“是的，我也遇到了”这类回帖尤其重要，因为最初的帖子可能有几十行甚至上百行。

- 用某种方式标明哪些文字来自原邮件、哪些是你添加的。常见做法是在原邮件文字前加上 `>`。在 `>` 之后留出空格，并在你的文字与原文之间留空行，都能让结果更易阅读。
- 请确认所引文字的出处归属正确。把别人没说过的话算在他们头上，可能引起不快。
- 请不要 `top post`（顶部回复）。意思是，回复一封邮件时，请把回复写在引用文字之后。

  - A：因为这会颠倒对话的逻辑顺序。
  - Q：为什么顶部回复不受欢迎？

  （感谢 Randy Bush 提供这个笑话。）

## 3. 邮件列表中的常见话题 {#_3-邮件列表中的常见话题}

参与邮件列表与参与任何社区一样，需要共同的交流基础。许多邮件列表预设参与者了解项目的历史。特别是有些话题，似乎总会在社区新成员那里反复出现。每位发帖者都有责任确保自己的帖子不落入这些类别。这样做，你既能帮助邮件列表保持切题，多半也能让自己免于在过程中遭到抨击。

避免这种情况的最好办法是熟悉[邮件列表归档](https://mail-archive.freebsd.org/mail/)，以便了解此前讨论的背景。在这方面，[邮件列表搜索界面](https://www.freebsd.org/search/#mailinglists)极有价值。（如果这样仍得不到有用的结果，不妨再用你惯用的主流搜索引擎补充搜索。）

熟悉归档之后，你不仅能了解此前讨论过哪些话题，还能了解该列表上讨论通常如何进行、参与者是哪些人、目标读者是谁。在向任何邮件列表发帖之前，这些都值得了解，并不限于 FreeBSD 邮件列表。

归档内容无疑相当庞大，有些问题比其他问题更常出现，有时出现在跟帖中，而主题行已不能准确反映新的内容。尽管如此，避免这些反复出现的话题仍需由你，也就是发帖者，先做足功课。

## 4. 什么是“bikeshed”？ {#_4-什么是-bikeshed}

字面上，`bikeshed` 是存放两轮交通工具的小型户外棚屋。但在 FreeBSD 的用语中，这个词指那些足够简单、几乎任何人都能发表意见、而且往往几乎人人都在发表意见的话题。这个词的由来在[本文](https://docs.freebsd.org/en/books/faq/#bikeshed-painting)中有更详细的说明。向任何 FreeBSD 邮件列表发帖之前，你必须对这一概念有基本的了解。

更宽泛地说，如果你没有先了解其来龙去脉，bikeshed 就是那种往往立刻引发元讨论与相互攻击的话题。

请尽可能避开 bikeshed 话题，帮助我们让邮件列表对尽可能多的人保持有用。谢谢。

## 5. 致谢 {#_5-致谢}

**Greg Lehey**：邮件列表礼仪部分多数材料的原作者，这些材料取自[如何从 FreeBSD-questions 邮件列表获得最佳结果](https://docs.freebsd.org/en/articles/freebsd-questions/)一文。

**Mark Linimon**：本文 FAQ 初稿的撰写者。
