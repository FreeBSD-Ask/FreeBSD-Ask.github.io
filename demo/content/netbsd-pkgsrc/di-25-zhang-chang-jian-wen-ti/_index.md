+++
title = "第 25 章 常见问题"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-25-zhang-chang-jian-wen-ti/index.md"
nav_key = "netbsd-pkgsrc/di-25-zhang-chang-jian-wen-ti/index"
edit_path = "di-25-zhang-chang-jian-wen-ti/index.md"
updated = "2026-12-16T20:45:26+08:00"
prev = { title = "24.1.更新受限的软件包", path = "@/netbsd-pkgsrc/di-24-zhang-pkgsrc-zheng-ce/24.1.-geng-xin-shou-xian-de-ruan-jian-bao.md" }
next = { title = "第三部分：pkgsrc 基础设施内部机制", path = "@/netbsd-pkgsrc/di-san-bu-fen-pkgsrc-ji-chu-she-shi-nei-bu-ji-zhi.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 25 章 常见问题\n第 25 章 常见问题 { 第 25 章 常见问题} 本章回答编写软件包时可能遇到的问题。如果在此找不到答案，请先查阅其他章节；若仍无答案，请在 pkgsrc users 邮件列表上提问。 25.1. 、 与 有什么区别？ { 25 1 makeflags、 makeflags 与 make flags 有什么区别} 是传递给 pkgsrc 内部调用的 make(1) 的标志。 是构建软件包时传递给 的标志。 是 的内部变量，软件包不应使用它。 25.2. 、 与 有什么区别？ { 25 2 make、gmake 与 make program 有什么区别} 是 pkgsrc 基础设施所用 make(1) 程序的路径。 是 GNU Make 的路径，但要使用它需要写 。 是构建该软件包所用的 Make 程序的路径。 25.3. 、 与 有什么区别？ { 25 3 cc、pkg cc 与 pkgsrc compiler 有什么区别} 是真正的 C 编译器路径，可由 pkgsrc 用户配置。 是编译器 wrapper 的路径。 不是 编译器路径，而是应使用的编译器类型。关于后一个变量，详见 mk/compiler.mk 。 25.4.为什么 显示为空？ { 25 4 为什么 make show var varname buildlink prefix foo 显示为空} 出于优化原因，某\n第 25 章 常见问题 {#第-25-章-常见问题}\n25.1.`MAKEFLAGS`、`.MAKEFLAGS` 与 `MAKE_FLAGS` 有什么区别？ {#_25-1-makeflags、-makeflags-与-make-flags-有什么区别}\n25.2.`MAKE`、`GMAKE` 与 `MAKE_PROGRAM` 有什么区别？ {#_25-2-make、gmake-与-make-program-有什么区别}\n25.3.`CC`、`PKG_CC` 与 `PKGSRC_COMPILER` 有什么区别？ {#_25-3-cc、pkg-cc-与-pkgsrc-compiler-有什么区别}\n25.4.为什么 `make show-var VARNAME=BUILDLINK_PREFIX.foo` 显示为空？ {#_25-4-为什么-make-show-var-varname-buildlink-prefix-foo-显示为空}\n25.5.`${MASTER_SITE_SOURCEFORGE:=package/}` 是什么意思？ {#_25-5-master-site-sourceforge-package-是什么意思}\n25.6.软件包开发者有哪些邮件列表？ {#_25-6-软件包开发者有哪些邮件列表}\n25.7.pkgsrc 的文档在哪里？ {#_25-7-pkgsrc-的文档在哪里}\n25.8.我有一点空闲时间，该做些什么？ {#_25-8-我有一点空闲时间-该做些什么}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 25 章 常见问题 {#第-25-章-常见问题}

本章回答编写软件包时可能遇到的问题。如果在此找不到答案，请先查阅其他章节；若仍无答案，请在 pkgsrc-users 邮件列表上提问。

## 25.1.`MAKEFLAGS`、`.MAKEFLAGS` 与 `MAKE_FLAGS` 有什么区别？ {#_25-1-makeflags、-makeflags-与-make-flags-有什么区别}

`MAKEFLAGS` 是传递给 pkgsrc 内部调用的 [make(1)](https://man.netbsd.org/make.1) 的标志。

`MAKE_FLAGS` 是构建软件包时传递给 `MAKE_PROGRAM` 的标志。

`.MAKEFLAGS` 是 `bmake` 的内部变量，软件包不应使用它。

## 25.2.`MAKE`、`GMAKE` 与 `MAKE_PROGRAM` 有什么区别？ {#_25-2-make、gmake-与-make-program-有什么区别}

`MAKE` 是 pkgsrc 基础设施所用 [make(1)](https://man.netbsd.org/make.1) 程序的路径。

`GMAKE` 是 GNU Make 的路径，但要使用它需要写 `USE_TOOLS+=gmake`。

`MAKE_PROGRAM` 是构建该软件包所用的 Make 程序的路径。

## 25.3.`CC`、`PKG_CC` 与 `PKGSRC_COMPILER` 有什么区别？ {#_25-3-cc、pkg-cc-与-pkgsrc-compiler-有什么区别}

`CC` 是真正的 C 编译器路径，可由 pkgsrc 用户配置。

`PKG_CC` 是编译器 wrapper 的路径。

`PKGSRC_COMPILER` *不是*编译器路径，而是应使用的编译器类型。关于后一个变量，详见 **mk/compiler.mk**。

## 25.4.为什么 `make show-var VARNAME=BUILDLINK_PREFIX.foo` 显示为空？ {#_25-4-为什么-make-show-var-varname-buildlink-prefix-foo-显示为空}

出于优化原因，某些变量只在“wrapper”阶段及之后才可用。要“模拟”wrapper 阶段，请在上面的命令后追加 `PKG_PHASE=wrapper`。

## 25.5.`${MASTER_SITE_SOURCEFORGE:=package/}` 是什么意思？ {#_25-5-master-site-sourceforge-package-是什么意思}

我不明白其中的 `:=`。

`:=` 并不是赋值运算符，尽管看起来像。它其实是 `${LIST:old_string=new_string}` 的退化形式，[make(1)](https://man.netbsd.org/make.1) 手册页中有说明，常见写法如 `${SRCS:.c=.o}`。在 `MASTER_SITE_*` 的情况下，old_string 是空字符串，new_string 是 `package/`。这正是 `:` 与 `=` 合在一起的原因。

## 25.6.软件包开发者有哪些邮件列表？ {#_25-6-软件包开发者有哪些邮件列表}

**[tech-pkg](https://www.NetBSD.org/mailinglists/index.html#tech-pkg)**

该列表用于 pkgsrc 开发相关的技术讨论，例如就 pkgsrc 基础设施的改动征求意见、提出新功能、pkgsrc 移植到新平台的问题、软件包维护建议、影响多个软件包的补丁、发现基础设施缺陷后从 pkgsrc-users 转来的求助，等等。

**[pkgsrc-bugs](https://www.NetBSD.org/mailinglists/index.html#pkgsrc-bugs)**

所有通过 [send-pr(1)](https://man.netbsd.org/send-pr.1) 提交、类别为“pkg”的缺陷报告都会出现在这里。请不要直接在此报告缺陷；请使用其他邮件列表。

## 25.7.pkgsrc 的文档在哪里？ {#_25-7-pkgsrc-的文档在哪里}

关于 pkgsrc 的文档有很多来源：

- 《pkgsrc 指南》（即本文档）由若干章组成，解释了 pkgsrc 的许多部分，但有些章节容易过时。具体哪些章节过时，很难说。
- 在[邮件列表归档](https://mail-index.NetBSD.org/)中，可以找到关于某些功能的讨论、pkgsrc 基础设施新增部分的公告，有时甚至有某个功能被标记为过时的公告。好处是每条消息都附有日期。
- **mk/** 目录中的许多文件开头都有注释，说明该文件的用途，以及 pkgsrc 用户和软件包作者可以如何使用它。查找这类文档的简便方法是运行 `bmake help`。
- CVS 日志消息是丰富的信息来源，但往往高度简略，对频繁发生的操作尤其如此。有些消息详细描述了改动内容，但它们面向其他 pkgsrc 开发者，而非普通 pkgsrc 用户。它们也只记录*改动*，因此如果你不了解改动之前的状态，这些消息对你可能价值不大。
- pkgsrc 的某些部分只有“隐式文档”，即文档只存在于编写代码的开发者脑中。要获取这类信息，可用 `cvs annotate` 命令查看代码由谁编写，然后在 tech-pkg 邮件列表上提问，以便其他人日后能找到你的问题（见上文）。为确保负责的开发者读到邮件，可以 CC 对方。

## 25.8.我有一点空闲时间，该做些什么？ {#_25-8-我有一点空闲时间-该做些什么}

这其实还不算常见问题，不过答案还是有的。

- 运行 `pkg_chk -N`（来自 **pkgtools/pkg_chk** 软件包）。它会告诉你已安装软件包有哪些更新的版本可用，但这些版本尚未在 pkgsrc 中更新。
- 浏览 **pkgsrc/doc/TODO**——其中列出了建议新增的软件包，以及一些值得完成的 pkgsrc 清理与改进事项。
- 审阅 [tech-pkg](https://www.NetBSD.org/mailinglists/index.html#tech-pkg) 邮件列表上请求审阅的软件包。
