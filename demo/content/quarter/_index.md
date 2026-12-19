+++
title = "UNIX 四分之一世纪"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/A-Quarter-Century-of-UNIX-zh/edit/main/README.md"
edit_path = "README.md"
updated = "2026-12-17T00:26:14+08:00"
next = { title = "目录", path = "@/quarter/mu-lu.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "UNIX 四分之一世纪\nUNIX 四分之一世纪 { unix 四分之一世纪} 本项目是《Unix 四分之一世纪》（ A Quarter Century of Unix ）的简体中文翻译，由 FreeBSD 中文社区译制。 内容特色 提供 UNIX 操作系统发展历程的首部文献性记录 采访 100 余位 UNIX 社群的关键人物 收录经典照片和插图 阐释 UNIX 成功的原因 关于作者 Peter H. Salus 是一位在国际上享有盛誉的 UNIX 爱好者。他是季刊《Computing Systems》的主编，定期为计算机出版物撰稿，并在 USENIX 通讯《;login:》中主持“The Bookworm”栏目。他著有多部书籍、文章和评论。 Salus 拥有化学本科学位、日耳曼语言学硕士学位，以及纽约大学语言学博士学位。 这是第六版 UNIX（西部电气，第六版）中第 2238 行的注释，以及位于第 2240 至 2243 行的代码。 更多资源 { 更多资源} 本书由 Addison Wesley 出版社于 1994 年出版 在线阅读： 翻译源码： 英文原版： Unix 源码： 版权说明 { 版权说明} 原书 A Quarter Century of Unix 版权归 Peter H. Salus 所有。 本翻译项目不对原文主张任何权利，翻译内容供学习、研究与交流使用。如权利人提出异议，我们将立即配合处理。\nUNIX 四分之一世纪 {#unix-四分之一世纪}\n更多资源 {#更多资源}\n版权说明 {#版权说明}\nUNIX 四分之一世纪\n目录\n前言\n致谢\n简介\n太空序曲\n1969 年夏到 1970 年秋\n机械计算和电子计算\n操作系统\nMAC 项目：CTSS 和 Multics\nPDP-11\n1971 年，第 1 版\n1971-1973，C 语言和管道\n1973，第一篇论文\n法律 第一幕\n用户 第一幕\n风格和工具\nPWB 和 MERT\n实用工具\n用户 第二幕"
+++
# UNIX 四分之一世纪 {#unix-四分之一世纪}

本项目是《Unix 四分之一世纪》（*A Quarter Century of Unix*）的简体中文翻译，由 FreeBSD 中文社区译制。

---

1972 年 6 月 12 日，Ken Thompson 和 Dennis Ritchie 写道：“UNIX 的安装数量已增长到 10，预计还会更多。”两年后，这个数字变成了 50。据估计，如今已有超过 300 万套 UNIX 系统在运行……

《UNIX 四分之一世纪》

Peter H. Salus 著

UNIX 是一款简单、优雅、可移植、功能强大的软件系统。它的流行是在没有庞大市场营销组织支持的情况下自然增长起来的。程序员持续使用它；大公司则不断抗拒它。十年后，用户的胜利已经非常明显。《UNIX 四分之一世纪》是第一本解释这种惊人成就的著作，借助它的创造者、开发者和用户的原话来展示：一个技术群体的社会结构如何足以压倒数十亿美元企业的意图。

在撰写本书过程中，Peter Salus 采访了 100 多位 UNIX 社群的重要人物，并收集了从澳大利亚到奥地利的大量相关资料。这就是那本将 UNIX 民间传说转化为 UNIX 历史的书。

---

**内容特色**

* 提供 UNIX 操作系统发展历程的首部文献性记录
* 采访 100 余位 UNIX 社群的关键人物
* 收录经典照片和插图
* 阐释 UNIX 成功的原因

---

**关于作者**

Peter H. Salus 是一位在国际上享有盛誉的 UNIX 爱好者。他是季刊《Computing Systems》的主编，定期为计算机出版物撰稿，并在 USENIX 通讯《;login:》中主持“The Bookworm”栏目。他著有多部书籍、文章和评论。

Salus 拥有化学本科学位、日耳曼语言学硕士学位，以及纽约大学语言学博士学位。


---

```c,label=c
/* 你无需看懂这段代码 */
if (rp -> p_flag & SSWAP) {
    rp -> p_flag &= ~SSWAP;
    aretu (u.u_ssav);
}
```

这是第六版 UNIX（西部电气，第六版）中第 2238 行的注释，以及位于第 2240 至 2243 行的代码。

---

## 更多资源 {#更多资源}

* 本书由 Addison-Wesley 出版社于 1994 年出版
* 在线阅读：<https://freebsd.gitbook.io/unix-er-shi-wu-nian>
* 翻译源码：<https://github.com/FreeBSD-Ask/A-Quarter-Century-of-UNIX-zh>
* 英文原版：<http://wiki.tuhs.org/lib/exe/fetch.php?media=publications:qcu.pdf>
* Unix 源码：<http://minnie.tuhs.org/cgi-bin/utree.pl>

## 版权说明 {#版权说明}

原书 *A Quarter Century of Unix* 版权归 Peter H. Salus 所有。

本翻译项目不对原文主张任何权利，翻译内容供学习、研究与交流使用。如权利人提出异议，我们将立即配合处理。

本项目遵循 [BSD 2-Clause 许可证](LICENSE)。