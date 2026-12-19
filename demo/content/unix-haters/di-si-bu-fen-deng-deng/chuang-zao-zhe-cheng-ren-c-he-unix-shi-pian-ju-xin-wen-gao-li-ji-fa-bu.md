+++
title = "作者坦言 C 和 UNIX 是骗局。新闻稿：立即发布"
template = "page.html"
weight = 26
date = 2026-10-18T17:27:54+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/unix-haters/edit/main/di-si-bu-fen-deng-deng/chuang-zao-zhe-cheng-ren-c-he-unix-shi-pian-ju-xin-wen-gao-li-ji-fa-bu.md"
nav_key = "unix-haters/di-si-bu-fen-deng-deng/chuang-zao-zhe-cheng-ren-c-he-unix-shi-pian-ju-xin-wen-gao-li-ji-fa-bu"
edit_path = "di-si-bu-fen-deng-deng/chuang-zao-zhe-cheng-ren-c-he-unix-shi-pian-ju-xin-wen-gao-li-ji-fa-bu.md"
updated = "2026-10-18T17:27:54+08:00"
prev = { title = "尾声：通过 UNIX 获得的启示", path = "@/unix-haters/di-si-bu-fen-deng-deng/wei-sheng-tong-guo-unix-huo-de-de-qi-shi.md" }
next = { title = "“宁拙勿巧”的崛起（作者：Richard P. Gabriel）", path = "@/unix-haters/di-si-bu-fen-deng-deng/geng-huai-ji-shi-geng-hao-de-jue-qi-zuo-zhe-richard-p.-gabrie.md" }
font_preload = [5, 6, 7, 8, 9, 10, 12, 13, 15, 27, 28, 29, 30, 31, 257]
critical_text = "作者坦言 C 和 UNIX 是骗局。新闻稿：立即发布\n作者坦言 C 和 UNIX 是骗局。新闻稿：立即发布 { 作者坦言 c 和 unix 是骗局。新闻稿 立即发布} 在一项令整个计算机业震惊的声明中，Ken Thompson、Dennis Ritchie 和 Brian Kernighan 坦白，他们所创造的 Unix 操作系统和 C 编程语言其实是一个精心设计的愚人节恶作剧，这个玩笑已经维持了二十多年。在最近举行的 UnixWorld 软件开发论坛上，Thompson 透露了以下内容： “1969 年，AT&T 刚刚终止了他们与 GE/AT&T Multics 项目的合作。Brian 和我刚开始使用来自瑞士 ETH 实验室 Nichlaus Wirth 教授发布的早期 Pascal 版本，我们对其优雅的简洁性和强大功能印象深刻。Dennis 刚读完《Bored of the Rings》，这是一本对托尔金《魔戒》三部曲的搞笑 National Lampoon 模仿作品。作为一时兴起，我们决定制作 Multics 环境和 Pascal 的模仿作品。Dennis 和我负责操作环境。我们研究了 Multics，设计了一个尽可能复杂和晦涩的新系统，以最大限度地增加普通用户的挫败感，称其为 Unix，既是对 Multics 的戏仿，也包含其他更大胆的暗示。 “然后 Dennis 和 Brian 开发了一个非常怪异的 Pascal 版本，叫做\n作者坦言 C 和 UNIX 是骗局。新闻稿：立即发布 {#作者坦言-c-和-unix-是骗局。新闻稿-立即发布}\nUNIX 痛恨者手册\n目录\n前言\n序言\n我们是谁\nUNIX 痛恨者手册往事\n贡献者与致谢\n排版惯例\nUNIX 痛恨者手册免责声明\n反序言（作者： Dennis Ritchie）\nUNIX：世界上第一款计算机病毒\n欢迎，新用户！就像装满六发子弹的俄罗斯轮盘赌\n文档？什么文档？\n邮件：别跟我说话，我不是打字机\n无聊的网络：我发帖，故我在\n终端错乱：靠！又挂了！\nX-Windows 灾难：教你把 50 MIPS 工作站慢成 4.77MHz IBM PC\ncsh、管道和 find：强力工具，大力出奇迹\n编程：别动，这一点儿也不疼\nC++ 九十年代的 COBOL"
+++
# 作者坦言 C 和 UNIX 是骗局。新闻稿：立即发布 {#作者坦言-c-和-unix-是骗局。新闻稿-立即发布}

![](../../assets/pianju.png)


在一项令整个计算机业震惊的声明中，Ken Thompson、Dennis Ritchie 和 Brian Kernighan 坦白，他们所创造的 Unix 操作系统和 C 编程语言其实是一个精心设计的愚人节恶作剧，这个玩笑已经维持了二十多年。在最近举行的 UnixWorld 软件开发论坛上，Thompson 透露了以下内容：


>“1969 年，AT&T 刚刚终止了他们与 GE/AT&T Multics 项目的合作。Brian 和我刚开始使用来自瑞士 ETH 实验室 Nichlaus Wirth 教授发布的早期 Pascal 版本，我们对其优雅的简洁性和强大功能印象深刻。Dennis 刚读完《Bored of the Rings》，这是一本对托尔金《魔戒》三部曲的搞笑 National Lampoon 模仿作品。作为一时兴起，我们决定制作 Multics 环境和 Pascal 的模仿作品。Dennis 和我负责操作环境。我们研究了 Multics，设计了一个尽可能复杂和晦涩的新系统，以最大限度地增加普通用户的挫败感，称其为 Unix，既是对 Multics 的戏仿，也包含其他更大胆的暗示。
>
>“然后 Dennis 和 Brian 开发了一个非常怪异的 Pascal 版本，叫做‘A’。当我们发现其他人竟然真的试图用 A 来编写真实程序时，我们迅速增加了更多晦涩难懂的特性，并演变出了 B、BCPL，最终是 C。我们在以下语法能够干净编译时就停止了：
>
>```c
>for(;P("\n"),R=;P("|"))for(e=C;e=P("_"+(*u++/8)%2))P("|"+(*u/4)%2);
>```
>
>“现代程序员竟然会尝试使用允许这样语句的语言，真是让我们无法理解！我们当时甚至考虑把它卖给苏联，让他们的计算机科学进展倒退 20 年甚至更久。想象一下，当 AT\&T 和其他美国公司真的开始尝试使用 Unix 和 C 时，我们是多么惊讶！他们花了 20 年时间才培养出足够的技术，能够用这套 1960 年代的技术恶搞产生哪怕是勉强有用的应用程序，不过我们对普通 Unix 和 C 程序员的韧性（尽管不一定有常识）还是感到佩服。
>
>“不管怎样，过去几年里，Brian、Dennis 和我一直专注于在苹果 Macintosh 上使用 Lisp 编程，对于我们那场愚蠢恶作剧所引发的混乱、困惑以及真正糟糕的编程，我们感到非常愧疚。”

主要的 Unix 和 C 供应商及客户，包括 AT\&T、Microsoft、Hewlett-Packard、GTE、NCR 和 DEC，目前均拒绝发表评论。Borland International 作为领先的 Pascal 和 C 工具供应商，其产品包括流行的 Turbo Pascal、Turbo C 和 Turbo C++，表示他们多年来一直怀疑此事，并将继续加强他们的 Pascal 产品，停止进一步开发 C。IBM 的一位发言人忍不住大笑，不得不推迟匆忙召开的有关 RS/6000 命运的新闻发布会，仅表示“Workplace OS 很快就会发布”。瑞士联邦理工学院（ETH）教授、Pascal、Modula 2 和 Oberon 结构化语言之父 Wirth 教授在一份晦涩的声明中，仅表示 P. T. Barnum 说得对。
