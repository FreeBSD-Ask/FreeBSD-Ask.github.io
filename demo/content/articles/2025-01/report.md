+++
title = "FreeBSD 并没有死，别听信那些夸张的说法"
template = "page.html"
weight = 48
date = 2026-12-18T00:41:12+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/report.md"
nav_key = "articles/2025-01/report"
edit_path = "2025-01/report.md"
updated = "2026-12-18T00:41:12+08:00"
prev = { title = "从 PlayStation 到路由器，你很可能一直在使用 FreeBSD 而不自知", path = "@/articles/2025-01/PlayStation.md" }
next = { title = "FreeBSD 上的 ZFS 日志压缩", path = "@/articles/2025-01/zfs-log.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 并没有死，别听信那些夸张的说法\nFreeBSD 并没有死，别听信那些夸张的说法 { freebsd 并没有死 别听信那些夸张的说法} 原文：The Report of My Death Was an Exaggeration 2025 5 20 我来基金会大约三个月了。这期间，我和一些使用 FreeBSD 或有意使用 FreeBSD 的企业聊过几次。不止一次，有个说法让我不禁挑眉——因为我看到的、感受到的都不是这样。那句话是：“FreeBSD 不是快死了吗？” 等等！什么？你怎么会这么想？ 我把这个问题细细拆解之后，得出了一个惊人的结论，也看清了一个显而易见的事实。在和你一起踏上这段旅程之前，先直接回答这个问题： 不，FreeBSD 没有死，甚至连濒死都谈不上。 以下就是我如此肯定的依据…… 谷歌搜索在往你脑子里灌输想法 先从一些数字说起，或者至少是从谷歌的视角看到的数字。开始输入搜索词，跳出来的建议就能勾勒出一幅图景。看第七条建议是什么？看，谷歌已经在往我们脑子里塞想法了。可要是再往下挖…… 这条线正在上升 ……可以看出，上升趋势相当平稳。我知道你在想什么：“统计数字不过是乐观的真相！”的确，用谷歌趋势几乎能编出任何故事。我之所以选这个时间范围，是因为查看更广的时间线时，谷歌提示算法有过变动，结果并不完全可比。这大概是最近一次算法调整之后我能找到的最合适的时间段了。 单看这张图其实说明不了什么，那再来对比一下…\nFreeBSD 并没有死，别听信那些夸张的说法 {#freebsd-并没有死-别听信那些夸张的说法}\n究竟发生了什么？ {#究竟发生了什么}\n令人吃惊的结论 {#令人吃惊的结论}\n来聊聊吧 {#来聊聊吧}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 并没有死，别听信那些夸张的说法 {#freebsd-并没有死-别听信那些夸张的说法}

- 原文：[The Report of My Death Was an Exaggeration](https://freebsdfoundation.org/blog/the-report-of-my-death-was-an-exaggeration/)
- 2025-5-20


我来基金会大约三个月了。这期间，我和一些使用 FreeBSD 或有意使用 FreeBSD 的企业聊过几次。不止一次，有个说法让我不禁挑眉——因为我看到的、感受到的都不是这样。那句话是：“FreeBSD 不是快死了吗？”

等等！什么？你怎么会这么想？

我把这个问题细细拆解之后，得出了一个惊人的结论，也看清了一个显而易见的事实。在和你一起踏上这段旅程之前，先直接回答这个问题：**不，FreeBSD 没有死，甚至连濒死都谈不上。** 以下就是我如此肯定的依据……

![别相信搜索引擎！](https://freebsdfoundation.org/wp-content/uploads/2025/05/google-search-is-dead-1024x538.png)

**谷歌搜索在往你脑子里灌输想法**

先从一些数字说起，或者至少是从谷歌的视角看到的数字。开始输入搜索词，跳出来的建议就能勾勒出一幅图景。看第七条建议是什么？看，谷歌已经在往我们脑子里塞想法了。可要是再往下挖……

![](https://freebsdfoundation.org/wp-content/uploads/2025/05/search-trend-up-1024x538.png)

**这条线正在上升**

……可以看出，上升趋势相当平稳。我知道你在想什么：“统计数字不过是乐观的真相！”的确，用谷歌趋势几乎能编出任何故事。我之所以选这个时间范围，是因为查看更广的时间线时，谷歌提示算法有过变动，结果并不完全可比。这大概是最近一次算法调整之后我能找到的最合适的时间段了。

单看这张图其实说明不了什么，那再来对比一下……

![](https://freebsdfoundation.org/wp-content/uploads/2025/05/search-linux-1024x538.png)

**像煎饼一样平**

同一时间段内，“Linux”的搜索热度是平的。绝对数字可能相差很大，但趋势很清楚：Linux 是一条平线，FreeBSD 则平缓上升。

## 究竟发生了什么？ {#究竟发生了什么}

对人们为什么**认为** FreeBSD 正在衰亡，我有一个假设；这也正是引言里提到的那个惊人结论。

最近，无所不知的 YouTube 算法给我推送了一段 [Cal Newport](https://youtu.be/v520wFzpAd0?si=QksXOGcX664LTL1f) 的简短访谈。我读过他的一本书，也听过别的访谈，自然被勾起了兴趣。视频里，他谈到一个自己称为“伪生产力”的概念——基本上就是用工厂式的生产力标准衡量办公室工作或知识工作。结果就是大量瞎忙，人们只顾着显得忙碌，却没做真正有意义的工作。我认为 FreeBSD 的问题恰好是这种情况的镜像。因为人们不怎么谈论它，就以为它在衰亡。这就是[可得性启发](https://en.wikipedia.org/wiki/Availability_heuristic)的典型例子。

于是就有了一个显而易见的问题：人们为什么不多谈谈 FreeBSD 呢？

## 令人吃惊的结论 {#令人吃惊的结论}

可得性启发是一种耐人寻味的心理捷径。它解释了为什么有些产品名会变成动词、变成家喻户晓的词。比如“谷歌”（搜索）、“Hoover”（吸尘器）、“Zoom”（视频会议）。它们越过了某个临界点，人们不必再多想，直接“谷歌”一下或者“zoom”一下。

如今，构建互联网服务时很少需要去考虑底层系统。有了容器和云平台，开发工作早已远离硬件。操作系统不再是人们首先想到的东西，于是大家默认使用自己熟悉的，而真要考虑操作系统时，想到的通常也是 Linux。

然而 FreeBSD 就在那里，[默默支撑着互联网的大量服务](https://www.theregister.com/2025/04/28/freebsd_foundation_25/)，悄无声息。使用它的公司呢？它们也不吭声。为什么？因为没必要。让我恍然大悟的是：FreeBSD 的[许可证](https://www.freebsd.org/copyright/freebsd-license/)既是给所有人的礼物，也是它自己的阿喀琉斯之踵。

GPL 要求你必须共享衍生作品，BSD 许可证则没有这种要求。你可以拿 FreeBSD 代码在此基础上开发，却完全不必回馈任何东西。这使 FreeBSD 成为构建产品的绝佳基础——但也意味着公司几乎没有理由把自己的贡献回馈给项目。

## 来聊聊吧 {#来聊聊吧}

因为厂商也信了这套谬见，FreeBSD 的硬件支持有时比 Linux 更麻烦。但我们只需看看最近 [Wi-Fi 支持](https://youtu.be/Uic0ksaqOwE) 的出色进展，就明白采用 [Linux 驱动](https://wiki.freebsd.org/LinuxKPI) 是一条可行的路。

因此，我们想向使用 FreeBSD 的公司呼吁。**请跟我们分享你们的使用场景**。如果在硬件支持上遇到困难，也请告诉我们。哪怕你们的法务团队不希望公开谈论这些使用情况，我们仍然[希望听到你们的声音](https://freebsdfoundation.org/about-us/contact-us/)。谈话内容可以只留在我们之间 😀，但至少我们能知道用例在哪里、问题在哪里。我们 FreeBSD 基金会，可以成为产业界与软硬件厂商之间的纽带。

与此同时，请[持续关注本博客](https://freebsdfoundation.org/feed/)和[我们的 YouTube 频道](https://youtube.com/@freebsdproject?si=Ly9T5JbCjjKfQo_s)。接下来会有一些精彩内容，介绍基于 FreeBSD 构建的解决方案，并展示适合日常使用的现代笔记本。
