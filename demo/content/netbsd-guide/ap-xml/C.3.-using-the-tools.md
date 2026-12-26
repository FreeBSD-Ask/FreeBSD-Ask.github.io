+++
title = "C.3. 使用工具"
template = "page.html"
weight = 294
slug = "C-3--using-the-tools"
date = 2026-12-17T23:56:20+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/ap-xml/C.3.-using-the-tools.md"
nav_key = "netbsd-guide/ap-xml/C.3.-using-the-tools.md"
edit_path = "ap-xml/C.3.-using-the-tools.md"
updated = "2026-12-17T23:56:20+08:00"
prev = { title = "C.2. 安装必要工具", path = "@/netbsd-guide/ap-xml/C.2.-installing-the-necessary-tools.md" }
next = { title = "C.4. 链接", path = "@/netbsd-guide/ap-xml/C.4.-links.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "C.3. 使用工具\nC.3. 使用工具 本节概述如何将指南从 XML 编译为以下目标格式： html 、 html split 、 ascii 、 ps 与 pdf 。创建所有格式是默认行为。要生成上述任何输出格式，请以格式作为参数运行 。 让我们看几个示例。 在查看上述任何格式生成的输出之前，务必先确认 XML 结构完整。运行 ： 修复可能遇到的任何错误。处理指南内容时，你可能想生成 HTML 版本以便校对查看： 之后，也请更新指南的 Postscript 与 PDF 版本。命令是： 提交生成的文件之前，请确保先提交 XML 文件，然后重新生成所有格式，即过程大致如下： 不带参数运行 时，会重新生成所有格式。这是为 NetBSD.org 网站构建指南的默认方式。\nC.3. 使用工具\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# C.3. 使用工具 {#c-3-使用工具}

本节概述如何将指南从 XML 编译为以下目标格式：*html*、*html-split*、*ascii*、*ps* 与 *pdf*。创建所有格式是默认行为。要生成上述任何输出格式，请以格式作为参数运行 `make`。

让我们看几个示例。

在查看上述任何格式生成的输出之前，务必先确认 XML 结构完整。运行 `make lint`：

```sh,label=sh
$ cd htdocs/docs/guide/en
$ make lint
```

修复可能遇到的任何错误。处理指南内容时，你可能想生成 HTML 版本以便校对查看：

```sh,label=sh
$ cd htdocs/docs/guide/en
$ make html-split
```

之后，也请更新指南的 Postscript 与 PDF 版本。命令是：

```sh,label=sh
$ cd htdocs/docs/guide/en
$ make pdf
```

提交生成的文件之前，请确保先提交 XML 文件，然后重新生成所有格式，即过程大致如下：

```sh,label=sh
$ cd htdocs/docs/guide/en
$ cvs commit *.xml
$
$ make lint
$ make
$ make install-doc
$
$ cd ..
$ cvs commit en download 
```

不带参数运行 `make` 时，会重新生成所有格式。这是为 NetBSD.org 网站构建指南的默认方式。
