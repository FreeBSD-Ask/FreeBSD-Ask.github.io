+++
title = "第 9 章 构建和安装 FreeBSD 内核"
template = "page.html"
weight = 13
date = 2026-12-11T16:29:52+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/developers-handbook/edit/main/di-san-bu-fen-nei-he/di-9-zhang-gou-jian-he-an-zhuang-freebsd-nei-he.md"
nav_key = "developers-handbook/di-san-bu-fen-nei-he/di-9-zhang-gou-jian-he-an-zhuang-freebsd-nei-he"
edit_path = "di-san-bu-fen-nei-he/di-9-zhang-gou-jian-he-an-zhuang-freebsd-nei-he.md"
updated = "2026-12-11T16:29:52+08:00"
prev = { title = "第 8 章 IPv6 内部实现", path = "@/developers-handbook/di-er-bu-fen-jin-cheng-jian-tong-xin/di-8-zhang-ipv6-nei-bu-shi-xian.md" }
next = { title = "第 10 章 内核调试", path = "@/developers-handbook/di-san-bu-fen-nei-he/di-10-zhang-nei-he-tiao-shi.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 9 章 构建和安装 FreeBSD 内核\n第 9 章 构建和安装 FreeBSD 内核 { 第 9 章 构建和安装 freebsd 内核} 作为内核开发者，需要理解内核的构建过程。要调试 FreeBSD 内核，就必须能够构建一个内核。已知有两种做法： 构建并安装内核的受支持流程，记录在 FreeBSD 手册的构建并安装自定义内核一章中。 注意 本章假定读者已经熟悉 FreeBSD 手册的构建并安装自定义内核一章中所述的内容。如果不是这样，请先通读上述章节，弄清构建过程是如何运作的。 9.1. 更快但更脆弱的方法 { 9 1 更快但更脆弱的方法} 在着手处理内核代码时，用这种方式构建内核可能很有用，而且如果只在内核配置文件中改动了一两个选项，它实际上可能比文档所述的流程更快。另一方面，它也可能导致出乎意料的内核构建失败。 1. 运行 config(8) 生成内核源代码： 2. 切换到构建目录。按上面的方式运行 config(8) 后，它会打印出该目录的名称。 3. 编译内核： 4. 安装新内核：\n第 9 章 构建和安装 FreeBSD 内核 {#第-9-章-构建和安装-freebsd-内核}\n9.1. 更快但更脆弱的方法 {#_9-1-更快但更脆弱的方法}\nFreeBSD 开发者手册\n目录\n商标\n概述\n第 1 章 简介\n第 2 章 编程工具\n第 3 章 安全编程\n第 4 章 本地化和国际化——L10N 和 I18N\n第 5 章 源代码树准则与规范\n第 6 章 回归测试与性能测试\n第 7 章 套接字\n第 8 章 IPv6 内部实现\n第 9 章 构建和安装 FreeBSD 内核\n第 10 章 内核调试\n参考文献"
+++
# 第 9 章 构建和安装 FreeBSD 内核 {#第-9-章-构建和安装-freebsd-内核}

作为内核开发者，需要理解内核的构建过程。要调试 FreeBSD 内核，就必须能够构建一个内核。已知有两种做法：

构建并安装内核的受支持流程，记录在 FreeBSD 手册的[构建并安装自定义内核](https://docs.freebsd.org/en/books/handbook/kernelconfig/#kernelconfig-building)一章中。

>**注意**
>
> 本章假定读者已经熟悉 FreeBSD 手册的[构建并安装自定义内核](https://docs.freebsd.org/en/books/handbook/kernelconfig/#kernelconfig-building)一章中所述的内容。如果不是这样，请先通读上述章节，弄清构建过程是如何运作的。

## 9.1. 更快但更脆弱的方法 {#_9-1-更快但更脆弱的方法}

在着手处理内核代码时，用这种方式构建内核可能很有用，而且如果只在内核配置文件中改动了一两个选项，它实际上可能比文档所述的流程更快。另一方面，它也可能导致出乎意料的内核构建失败。

1. 运行 [config(8)](https://man.freebsd.org/cgi/man.cgi?query=config&sektion=8&format=html) 生成内核源代码：

```sh,label=sh
   # /usr/sbin/config MYKERNEL
```

2. 切换到构建目录。按上面的方式运行 [config(8)](https://man.freebsd.org/cgi/man.cgi?query=config&sektion=8&format=html) 后，它会打印出该目录的名称。

```sh,label=sh
   # cd ../compile/MYKERNEL
```

3. 编译内核：

```sh,label=sh
   # make depend
   # make
```

4. 安装新内核：

```sh,label=sh
   # make install
```
