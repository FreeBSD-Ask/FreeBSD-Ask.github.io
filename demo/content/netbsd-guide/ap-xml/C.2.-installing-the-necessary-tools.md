+++
title = "C.2. 安装必要工具"
template = "page.html"
weight = 293
slug = "C-2--installing-the-necessary-tools"
date = 2026-12-17T08:59:26+08:00
updated = 2026-12-17T08:59:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/ap-xml/C.2.-installing-the-necessary-tools.md"
nav_key = "netbsd-guide/ap-xml/C.2.-installing-the-necessary-tools.md"
edit_path = "ap-xml/C.2.-installing-the-necessary-tools.md"
updated = "2026-12-17T08:59:26+08:00"
prev = { title = "C.1. 什么是 XML/DocBook", path = "@/netbsd-guide/ap-xml/C.1.-what-is-xml-docbook.md" }
next = { title = "C.3. 使用工具", path = "@/netbsd-guide/ap-xml/C.3.-using-the-tools.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# C.2. 安装必要工具 {#c-2-安装必要工具}

生成各种格式指南所需的所有工具都可以通过 *netbsd-www*、*netbsd-doc* 与 *netbsd-doc-print* 元软件包安装。*netbsd-doc* 与 *netbsd-www* 一起安装，即可生成指南 HTML 版本所需的一切。要能生成 Postscript 与 PDF 等可打印格式，请安装 *netbsd-doc-print* 元软件包。

假设当前的 pkgsrc 树安装在 `/usr/pkgsrc`，可以用以下命令安装所有这些元软件包：

```sh,label=sh
$ cd /usr/pkgsrc/meta-pkgs/netbsd-www
$ make install
$ cd /usr/pkgsrc/meta-pkgs/netbsd-doc
$ make install
$ cd /usr/pkgsrc/meta-pkgs/netbsd-doc-print
$ make install
```
