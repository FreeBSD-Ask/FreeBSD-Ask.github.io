+++
title = "A.1.files"
template = "page.html"
weight = 165
date = 2026-12-17T11:01:24+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/fu-lu-a-yi-ge-jian-dan-de-shi-li-ruan-jian-bao-bison/a.1.-files.md"
nav_key = "netbsd-pkgsrc/fu-lu-a-yi-ge-jian-dan-de-shi-li-ruan-jian-bao-bison/a.1.-files"
edit_path = "fu-lu-a-yi-ge-jian-dan-de-shi-li-ruan-jian-bao-bison/a.1.-files.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "附录 A 一个简单的示例软件包：bison", path = "@/netbsd-pkgsrc/fu-lu-a-yi-ge-jian-dan-de-shi-li-ruan-jian-bao-bison/_index.md" }
next = { title = "A.2.构建、安装与打包的步骤", path = "@/netbsd-pkgsrc/fu-lu-a-yi-ge-jian-dan-de-shi-li-ruan-jian-bao-bison/a.2.-gou-jian-an-zhuang-yu-da-bao-de-bu-zhou.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "A.1.files\nA.1.files { a 1 files} A.1.1.Makefile { a 1 1 makefile} A.1.2.DESCR { a 1 2 descr} A.1.3.PLIST { a 1 3 plist} A.1.4.用 pkglint 检查软件包 { a 1 4 用 pkglint 检查软件包} NetBSD 软件包系统自带 pkgtools/pkglint ，可帮助检查这些文件的内容。安装后使用相当简单：切换到要检查的软件包目录并运行 ： 传入不同的命令行参数（见 pkglint(1)）可以执行更多检查。例如使用 进行非常彻底的检查。\nA.1.files {#a-1-files}\nA.1.1.Makefile {#a-1-1-makefile}\n$NetBSD$\nDISTNAME=       bison-1.25\nA.1.2.DESCR {#a-1-2-descr}\nA.1.3.PLIST {#a-1-3-plist}\nA.1.4.用 pkglint 检查软件包 {#a-1-4-用-pkglint-检查软件包}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# A.1.files {#a-1-files}

## A.1.1.Makefile {#a-1-1-makefile}

```sh,label=sh
# $NetBSD$
#

DISTNAME=       bison-1.25
CATEGORIES=     devel
MASTER_SITES=   ${MASTER_SITE_GNU:=bison/}

MAINTAINER=     pkgsrc-users@NetBSD.org
HOMEPAGE=       https://www.gnu.org/software/bison/bison.html
COMMENT=        GNU yacc clone

GNU_CONFIGURE=  yes
INFO_FILES=     yes

.include "../../mk/bsd.pkg.mk"
```

## A.1.2.DESCR {#a-1-2-descr}

```sh,label=sh
GNU version of yacc.  Can make re-entrant parsers, and numerous other
improvements.  Why you would want this when Berkeley yacc(1) is part
of the NetBSD source tree is beyond me.
```

## A.1.3.PLIST {#a-1-3-plist}

```sh,label=sh
@comment $NetBSD$
bin/bison
man/man1/bison.1.gz
share/bison.simple
share/bison.hairy
```

## A.1.4.用 pkglint 检查软件包 {#a-1-4-用-pkglint-检查软件包}

NetBSD 软件包系统自带 **pkgtools/pkglint**，可帮助检查这些文件的内容。安装后使用相当简单：切换到要检查的软件包目录并运行 `pkglint`：

```sh,label=sh
$ pkglint
ERROR: Makefile: Each package must define its LICENSE.
WARN: Makefile:9: HOMEPAGE should migrate from http to https.
NOTE: PLIST:3: The .gz extension is unnecessary for manual pages.
WARN: PLIST:5: "share/bison.hairy" should be sorted before "share/bison.simple".
1 error, 2 warnings and 1 note found.
(Run "pkglint -e" to show explanations.)
(Run "pkglint -fs" to show what can be fixed automatically.)
(Run "pkglint -F" to automatically fix some issues.)
```

传入不同的命令行参数（见 [pkglint(1)](https://man.netbsd.org/pkglint.1)）可以执行更多检查。例如使用 `pkglint -Wall` 进行非常彻底的检查。
