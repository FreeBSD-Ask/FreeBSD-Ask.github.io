+++
title = "第 1 章 简介"
template = "page.html"
weight = 5
date = 2026-12-11T16:29:52+08:00
updated = 2026-12-11T16:29:52+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/developers-handbook/edit/main/di-yi-bu-fen-ji-chu/di-1-zhang-jian-jie.md"
nav_key = "developers-handbook/di-yi-bu-fen-ji-chu/di-1-zhang-jian-jie.md"
edit_path = "di-yi-bu-fen-ji-chu/di-1-zhang-jian-jie.md"
updated = "2026-12-11T16:29:52+08:00"
prev = { title = "概述", path = "@/developers-handbook/freebsd-kai-fa-zhe-shou-ce/gai-shu.md" }
next = { title = "第 2 章 编程工具", path = "@/developers-handbook/di-yi-bu-fen-ji-chu/di-2-zhang-bian-cheng-gong-ju.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 257]
+++
# 第 1 章 简介 {#第-1-章-简介}

## 1.1. 在 FreeBSD 上进行开发 {#_1-1-在-freebsd-上进行开发}

好了，我们到这里了。系统已经装好，你也准备好开始编程了。可该从哪里入手呢？FreeBSD 提供了什么？作为程序员，它能为我做什么？

本章试图回答的正是这些问题。当然，和任何行当一样，编程也有熟练程度之分。对一些人来说它是爱好，对另一些人来说则是职业。本章的内容或许更面向入门程序员；实际上，对于不熟悉 FreeBSD 平台的程序员，它同样能派上用场。

## 1.2. BSD 的愿景 {#_1-2-bsd-的愿景}

打造最佳的类 UNIX® 操作系统套件，既尊重最初的软件工具理念，也兼顾可用性、性能与稳定性。

## 1.3. 架构指导方针 {#_1-3-架构指导方针}

我们的理念可通过以下指导方针来描述：

* 除非实现者离开它就无法完成一个真实的应用，否则不要添加新功能。
* 明确一个系统“不是什么”，与定义它“是什么”同样重要。不要试图满足全世界的所有需求；相反，应让系统具备可扩展性，以便以向上兼容的方式满足额外的需求。
* 唯一比根据一个例子进行泛化更糟的，是在没有任何例子时就进行泛化。
* 如果一个问题尚未被完全理解，那最好根本不提供解决方案。
* 如果用 10% 的工作量就能获得 90% 的期望效果，那就采用更简单的方案。
* 尽可能将复杂性隔离开来。
* 提供机制，而不是政策。特别是，把用户界面相关的政策交给客户端决定。

摘自 Scheifler 与 Gettys：《X Window System》

## 1.4. /usr/src 的结构 {#_1-4-usr-src-的结构}

FreeBSD 的完整源代码可从我们的 [公共 Git 仓库](https://cgit.freebsd.org/src/) 获取。源代码通常安装在 **/usr/src**。源代码树的结构可通过顶层的 [README.md](https://cgit.freebsd.org/src/tree/README.md) 文件了解。
