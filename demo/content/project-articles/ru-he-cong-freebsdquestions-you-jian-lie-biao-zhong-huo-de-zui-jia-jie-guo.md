+++
title = "如何从 FreeBSD-questions 邮件列表中获得最佳结果"
template = "page.html"
weight = 22
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/ru-he-cong-freebsdquestions-you-jian-lie-biao-zhong-huo-de-zui-jia-jie-guo.md"
nav_key = "project-articles/ru-he-cong-freebsdquestions-you-jian-lie-biao-zhong-huo-de-zui-jia-jie-guo"
edit_path = "ru-he-cong-freebsdquestions-you-jian-lie-biao-zhong-huo-de-zui-jia-jie-guo.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "FreeBSD 邮件列表常见问题", path = "@/project-articles/freebsd-you-jian-lie-biao-chang-jian-wen-ti.md" }
next = { title = "在个人计算机上实现 UFS 日志功能", path = "@/project-articles/zai-tai-ji-shang-shi-xian-ufs-ri-zhi-gong-neng.md" }
font_preload = [5, 6, 7, 8, 9, 10, 13, 14, 27, 28, 29, 30, 31, 33, 257]
critical_text = "如何从 FreeBSD-questions 邮件列表中获得最佳结果\n如何从 FreeBSD questions 邮件列表中获得最佳结果 { 如何从 freebsd questions 邮件列表中获得最佳结果} 原文：How to get Best Results from the FreeBSD questions Mailing List 摘要 { 摘要} 本文为准备向 FreeBSD questions 邮件列表发送电子邮件的人提供有用信息，并给出建议与提示，以尽可能提高你收到有用回复的机会。本文会定期发布到 FreeBSD questions 邮件列表。 1. 引言 { 1 引言} 是 FreeBSD 项目维护的邮件列表，用来帮助那些对 FreeBSD 日常使用有疑问的人。另一个邮件列表 讨论更深入的问题，例如未来的开发工作。 注意 “黑客”（hacker）一词与闯入他人计算机毫无关系。后一种行为的正确称呼是“破解者”（cracker），只是大众媒体至今尚未弄清这一点。FreeBSD 的黑客强烈反对破解安全机制，也与之毫无牵涉。关于黑客的详细说明，参见 Eric Raymond 的如何成为黑客。 本文是定期发布的文章，既面向那些在 FreeBSD questions 上寻求帮助的人（“新手”），也面向那些回答问题的人（“黑客”）。 两个群体的视角不同，摩擦自然难免。新手指责黑客傲慢、自视甚高、不肯帮忙；黑客则指责新手愚蠢、读不懂浅白的英文、凡\n如何从 FreeBSD-questions 邮件列表中获得最佳结果 {#如何从-freebsd-questions-邮件列表中获得最佳结果}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n2. 如何订阅 FreeBSD-questions {#_2-如何订阅-freebsd-questions}\n3. 如何退订 FreeBSD-questions {#_3-如何退订-freebsd-questions}\n4. 我该问 `-questions` 还是 `-hackers`？ {#_4-我该问-questions-还是-hackers}\n5. 提问前的准备 {#_5-提问前的准备}\n6. 如何提交问题 {#_6-如何提交问题}\n7. 如何跟进问题 {#_7-如何跟进问题}\n8. 如何回答问题 {#_8-如何回答问题}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 如何从 FreeBSD-questions 邮件列表中获得最佳结果 {#如何从-freebsd-questions-邮件列表中获得最佳结果}

- 原文：[How to get Best Results from the FreeBSD-questions Mailing List](https://docs.freebsd.org/en/articles/freebsd-questions/)

## 摘要 {#摘要}

本文为准备向 FreeBSD-questions 邮件列表发送电子邮件的人提供有用信息，并给出建议与提示，以尽可能提高你收到有用回复的机会。本文会定期发布到 FreeBSD-questions 邮件列表。

## 1. 引言 {#_1-引言}

`FreeBSD-questions` 是 FreeBSD 项目维护的邮件列表，用来帮助那些对 FreeBSD 日常使用有疑问的人。另一个邮件列表 `FreeBSD-hackers` 讨论更深入的问题，例如未来的开发工作。

> **注意**
>
>“黑客”（hacker）一词与闯入他人计算机毫无关系。后一种行为的正确称呼是“破解者”（cracker），只是大众媒体至今尚未弄清这一点。FreeBSD 的黑客强烈反对破解安全机制，也与之毫无牵涉。关于黑客的详细说明，参见 Eric Raymond 的[如何成为黑客](http://www.catb.org/~esr/faqs/hacker-howto.html)。

本文是定期发布的文章，既面向那些在 FreeBSD-questions 上寻求帮助的人（“新手”），也面向那些回答问题的人（“黑客”）。

两个群体的视角不同，摩擦自然难免。新手指责黑客傲慢、自视甚高、不肯帮忙；黑客则指责新手愚蠢、读不懂浅白的英文、凡事都指望别人端到面前。这两种说法当然都有几分道理，但多数情况下，这类看法源自挫败感。

在本文中，我想为缓解这种挫败感做些事情，帮助大家从 FreeBSD-questions 获得更好的结果。下一节介绍如何提交问题，之后再谈如何回答。

## 2. 如何订阅 FreeBSD-questions {#_2-如何订阅-freebsd-questions}

FreeBSD-questions 是邮件列表，所以你需要能收发邮件。用浏览器打开 [FreeBSD general questions mailing list](https://lists.freebsd.org/subscription/freebsd-questions)，在“Subscribe or unsubscribe online”一节填写“Your email address”字段，然后点击“Subscribe”。或者发邮件到 freebsd-questions+subscribe@freebsd.org。

你会收到来自 mlmmj 的确认邮件，按其中的说明完成订阅。

## 3. 如何退订 FreeBSD-questions {#_3-如何退订-freebsd-questions}

用浏览器打开 [FreeBSD general questions mailing list](https://lists.freebsd.org/subscription/freebsd-questions)，在“Subscribe or unsubscribe online”一节填写“Your email address”字段，然后点击“Unsubscribe”。或者发邮件到 freebsd-questions+unsubscribe@freebsd.org。

你会收到来自 mlmmj 的确认邮件，按其中的说明完成退订。

## 4. 我该问 `-questions` 还是 `-hackers`？ {#_4-我该问-questions-还是-hackers}

有两个邮件列表处理 FreeBSD 的一般性问题：`FreeBSD-questions` 与 `FreeBSD-hackers`。有时并不容易判断该向哪一个提问。不过，以下标准对 99% 的问题都有帮助：

1. 如果问题属于一般性质，就向 `FreeBSD-questions` 提问。例如安装 FreeBSD 或使用某个 UNIX® 工具的问题。
2. 如果你认为问题与 bug 有关，但不太确定，或者不知道该如何排查，请把邮件发到 `FreeBSD-questions`。
3. 如果问题与 bug 有关，而且你*确信*它确实是 bug（例如你能指出代码中出问题的地方，或许还备有修复），请把邮件发到 `FreeBSD-hackers`。
4. 如果问题涉及对 FreeBSD 的增强，而你能就如何实现提出建议，请把邮件发到 `FreeBSD-hackers`。

此外还有许多别的[专业邮件列表](https://docs.freebsd.org/en/books/handbook/eresources/#eresources-mail)，面向更具体的兴趣领域。上面的标准依然适用，而且遵守它们对你有好处，因为这样你更有可能得到好结果。

## 5. 提问前的准备 {#_5-提问前的准备}

在向邮件列表提问之前，有些事你可以（也应该）先自己动手做：

- 先试着自己解决问题。如果提问时能看出你已经做过尝试，你的问题通常更能引起读者的正面关注。自己动手解决问题还会加深你对 FreeBSD 的理解，最终让你能用这些知识去回答别人发到邮件列表上的问题。
- 阅读手册页与 FreeBSD 文档（文档可能安装在 **/usr/doc**，也可通过 WWW 在 [https://www.FreeBSD.org](https://www.FreeBSD.org) 访问），尤其是[手册](https://docs.freebsd.org/en/books/handbook/)与 [FAQ](https://docs.freebsd.org/en/books/faq/)。
- 浏览并（或）搜索该邮件列表的归档，看你的问题或类似问题是否已在列表上被问过（也许已经被回答）。你可以分别在 [https://www.FreeBSD.org/mail](https://www.FreeBSD.org/mail) 与 [https://www.FreeBSD.org/search/#mailinglists](https://www.FreeBSD.org/search/#mailinglists) 浏览和搜索邮件列表归档。
- 用 [Google](https://www.google.com) 或 [Yahoo](https://www.yahoo.com) 之类的搜索引擎查找你问题的答案。

## 6. 如何提交问题 {#_6-如何提交问题}

向 FreeBSD-questions 提交问题时，请考虑以下几点：

- 记住，回答 FreeBSD 问题的人都没有报酬，他们完全出于自愿。你可以通过提交措辞得当、相关信息尽可能齐全的邮件，对这种自愿施加正面影响；而提交残缺、难读或无礼的邮件，则会产生负面影响。即使遵守这些规则，把邮件发到 FreeBSD-questions 之后仍完全可能没人回答；但若不遵守，没人回答的可能性会大得多。本文余下部分将讨论如何让你的 FreeBSD-questions 提问发挥最大效用。
- 并非所有回答 FreeBSD 问题的人都会逐封阅读：他们看主题行，再判断是否感兴趣。显然，写明主题对你有利。“FreeBSD 问题”或“求助”这样的主题远远不够。完全不写主题，很多人根本不会费心去读；主题不够具体，能回答的人也未必会读。
- 把邮件排版得清楚易读，并且**请勿吼叫**！！！！！

  我们理解许多人的母语并非英语，也尽量对此宽容，但读一封满是错别字、毫无换行的邮件实在痛苦。

  不要低估排版糟糕的邮件所造成的影响，而且影响并不限于 FreeBSD-questions 邮件列表。别人看到的你，就是这封邮件；若它排版糟糕、每段只写一行、拼写错误或错漏百出，就会给人留下坏印象。

  许多排版糟糕的邮件来自[不良邮件客户端或配置不当的邮件客户端](http://www.lemis.com/grog/email/email.php)。已知下列客户端会在你毫无察觉的情况下发出排版糟糕的邮件：

  - exmh
  - Microsoft® Exchange
  - Microsoft® Outlook®

  尽量不要使用 MIME：许多人使用的邮件客户端与 MIME 配合得并不好。
- 确保系统时间与时区设置正确。这听起来有点傻，毕竟邮件照样能送到；但你要找的人往往每天收到几百封邮件。他们常按主题和日期排序来信，如果你的邮件没有排在第一个回复之前，他们可能以为自己漏掉了，就不再去看。
- 不要把不相关的问题塞进同一封邮件。一来冗长的邮件容易把人吓跑，二来很难让能回答各个问题的人都读到这封邮件。
- 尽可能把信息写全。这一项不太好把握，需要展开说明该提交哪些信息，先从这里说起：

  - 几乎所有情况下，都需要知道你运行的 FreeBSD 版本。对 FreeBSD-CURRENT 尤其如此，还应说明源码的日期；当然，你不该把 -CURRENT 的问题发到 FreeBSD-questions。
  - 对任何*可能*与硬件有关的问题，请说明你的硬件情况。拿不准时，就假定有可能是硬件问题。你用的是什么 CPU？主频多高？什么主板？多少内存？什么外设？

    这当然需要你自行判断，不过 [dmesg(8)](https://man.freebsd.org/cgi/man.cgi?query=dmesg&sektion=8&format=html) 命令的输出常常很有用，因为它不仅说明你使用的硬件，还说明 FreeBSD 的版本。
  - 如果出现错误信息，不要只说“我收到错误信息”，而要讲清楚，例如“我收到的错误信息是‘No route to host’”。
  - 如果系统发生 panic，不要只说“我的系统 panic 了”，而要讲清楚，例如“我的系统 panic 时给出的信息是‘free vnode isn't’”。
  - 如果安装 FreeBSD 遇到困难，请告诉我们你的硬件。尤其需要知道你机器中各板卡的 IRQ 与 I/O 地址。
  - 如果 PPP 跑不起来，请描述配置情况。你用的是哪个版本的 PPP？采用哪种认证方式？是静态 IP 还是动态 IP 地址？日志文件里出现的是什么信息？
- 你需要提供的信息，很多是程序的输出，例如 [dmesg(8)](https://man.freebsd.org/cgi/man.cgi?query=dmesg&sektion=8&format=html) 的结果，或者控制台消息（通常出现在 **/var/log/messages**）。不要照着手打一遍，那很折腾，而且一定会出错。要发送日志文件内容，可以先把文件复制一份，用编辑器裁剪到只留相关部分，也可以直接剪切粘贴到邮件里。对于 [dmesg(8)](https://man.freebsd.org/cgi/man.cgi?query=dmesg&sektion=8&format=html) 这类程序的输出，把输出重定向到文件，再附上该文件。例如，

```sh,label=sh
  % dmesg > /tmp/dmesg.out
```

  这会把信息重定向到 **/tmp/dmesg.out** 文件。
- 这些都做了却仍没有回音，可能另有原因。例如问题过于复杂，没人知道答案；或者知道答案的人当时不在线。如果过了一周左右还没有答复，重发一次也许有用。但第二封邮件也没人回，你多半不会从这个论坛得到答案了。反复重发同一封邮件只会让你不得人心。

总结一下。假设你知道下面这个问题的答案（没错，两个例子是同一个问题）。你会更愿意回答这两封邮件中的哪一封？

**邮件 1**

```sh,label=sh
主题：HELP!!?!??
我就是没法让这个该死的 FreeBSD 系统跑起来，
我在这行本来挺在行的，可我从没见过
这么难装的东西，怎么试都不成，
所以你们何不告诉我
我到底哪儿做错了。
```

**邮件 2**

```sh,label=sh
主题：安装 FreeBSD 时遇到问题

我刚从 Walnut Creek 拿到 FreeBSD 2.1.5 CDROM，装起来十分
费劲。我有一台 66 MHz 的 486，16 MB 内存，一块 Adaptec 1540A SCSI
卡，一块容量 1.2GB 的 Quantum Fireball 硬盘和一台 Toshiba 3501XA CDROM
驱动器。安装过程一切正常，但重启系统时收到信息
Missing Operating System。
```

## 7. 如何跟进问题 {#_7-如何跟进问题}

你常常需要为已经发出的问题补充信息。最好的做法是回复自己最初那封邮件。这样做有三个好处：

1. 邮件里包含原邮件的正文，大家知道你在说什么。不过别忘了删掉不必要的文字。
2. 主题行保持不变（你确实写了主题，对吧？）。许多客户端会按主题排序邮件，这有助于把相关邮件归在一起。
3. 邮件头中的消息引用编号会指向前一封邮件。有些客户端，例如 [mutt](http://www.mutt.org/)，能把邮件*串成线程*，显示各封邮件之间的确切关系。

## 8. 如何回答问题 {#_8-如何回答问题}

在回答 FreeBSD-questions 上的问题之前，请考虑：

1. 提问时的许多要点同样适用于回答问题，请先读一遍。
2. 是否已经有人回答？最简单的查法是按主题对收到的邮件排序：这样（但愿如此）你会看到问题后面跟着各个回答，集中在一起。

   已经有人回答过，并不代表你不该再答一次；但先读完其他回答是明智的。
3. 除了已经说过的，你还有别的可以补充吗？一般说来，“对，我也一样”这类回答帮助不大，但也有例外：例如有人描述自己遇到的问题，却不知道是自己操作有误，还是硬件或软件有毛病。如果你确实要回一句“我也一样”，就应一并给出其他相关信息。
4. 你确定自己看懂了问题吗？提问的人常常自己也很糊涂，或者表达不清。即使你对系统理解得再透彻，也很容易发出一封答非所问的回复。这并无帮助：提问者只会比原先更加沮丧或困惑。如果没有人回答，你自己也不太有把握，那么尽可以请对方补充信息。
5. 你确定自己的答案正确吗？如果不确定，先等一天左右。若没有别人给出更好的答案，你仍然可以回复，例如说：“我不确定这样对不对，但既然没有别人回，你何不试着把 ATAPI CDROM 换成一只青蛙？”
6. 除非有充分理由，否则应同时回复发件人与 FreeBSD-questions。列表上许多人是“潜水者”：他们通过阅读别人的邮件和回复来学习。你把一封有普遍意义的邮件撤出列表，等于剥夺了这些人获取信息的机会。群发回复要小心，许多人发出的邮件带着上百个抄送。遇到这种情况，务必把 Cc: 行裁到合适的范围。
7. 引用原邮件中的相关文字。尽量精简，但不要过头。没读过原邮件的人也应当能看懂你在说什么。
8. 用某种办法区分原邮件的文字与你添加的文字。我个人觉得在原邮件每行前面加“`>`”效果最好。在“`>`”之后留一个空格，并在你的文字与原文字之间留空行，都会让结果更易读。
9. 把回复放在正确的位置，即它所回应的文字之后。若每个回复都出现在它回应的文字之前，整串回复将极难阅读。
10. 多数客户端会在回复时把“Re: ”之类的前缀加在主题行前面。如果你的客户端不会自动这样做，就手动加上。
11. 如果发帖人没有遵守格式约定（行太长、主题行不妥），请*务必*代为修正。主题行不对时（例如“HELP!!??”），可以改成（比方说）“Re: sync PPP 的问题（原题：HELP!!??）”。这样别人跟踪这条线索时会轻松些。

    这种情况下，说明你改了什么、为什么改是恰当的，但尽量不要失礼。如果你觉得自己非得无礼才能回答，那就别回。

    如果你只是因为格式糟糕才想回一封，那就只回复发帖人，不要发到列表。愿意的话，你可以直接把本文回给他。
