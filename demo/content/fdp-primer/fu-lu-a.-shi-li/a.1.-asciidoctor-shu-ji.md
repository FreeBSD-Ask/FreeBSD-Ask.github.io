+++
title = "A.1.AsciiDoctor 书籍"
template = "page.html"
weight = 90
date = 2026-12-17T04:19:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/fdp-primer/edit/main/fu-lu-a.-shi-li/a.1.-asciidoctor-shu-ji.md"
nav_key = "fdp-primer/fu-lu-a.-shi-li/a.1.-asciidoctor-shu-ji"
edit_path = "fu-lu-a.-shi-li/a.1.-asciidoctor-shu-ji.md"
updated = "2026-12-17T04:19:55+08:00"
prev = { title = "15.4.HTML", path = "@/fdp-primer/di-15-zhang-ling-qing-can-yue/15.4.-html.md" }
next = { title = "A.2.AsciiDoctor 文章", path = "@/fdp-primer/fu-lu-a.-shi-li/a.2.-asciidoctor-wen-zhang.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "A.1.AsciiDoctor 书籍\nA.1.AsciiDoctor 书籍 { a 1 asciidoctor 书籍} 这些示例并不详尽——没有包含所有可能希望使用的元素，尤其是在文档的 Front Matter 中。要查看更多 AsciiDoctor 示例，请查看本文件以及 Git doc 存储库中其他文档的 AsciiDoc 源，或从 开始在线查看。 示例：AsciiDoctor 书籍\nA.1.AsciiDoctor 书籍 {#a-1-asciidoctor-书籍}\nFreeBSD 文档项目新贡献者入门\n编辑日志\n译者说明\nFreeBSD 文档项目新贡献者入门\n目录\n概述\nShell 提示符\n排版约定\n注释、技巧、重要信息、警告与示例\n致谢\n1.1.文档在 FreeBSD 生态系统中的地位\n1.2.快速开始\n1.3.FreeBSD 文档集\n2.1.必备工具\n2.2.可选工具\n3.1.文档与手册页\n3.2.选择目录\n3.3.检出副本\n3.4.更新工作副本\n3.5.还原更改"
+++
# A.1.AsciiDoctor 书籍 {#a-1-asciidoctor-书籍}

这些示例并不详尽——没有包含所有可能希望使用的元素，尤其是在文档的 Front Matter 中。要查看更多 AsciiDoctor 示例，请查看本文件以及 Git **doc** 存储库中其他文档的 AsciiDoc 源，或从 <https://cgit.freebsd.org/doc/> 开始在线查看。

**示例：AsciiDoctor 书籍**

```asciidoc,label=asciidoc
---
title: An Example Book
authors:
  - author: The FreeBSD Documentation Project
copyright: 1995-2026 The FreeBSD Documentation Project
releaseinfo: "" 
trademarks: ["general"] 
---

= An Example Book
:doctype: book
:toc: macro
:toclevels: 2
:icons: font
:xrefstyle: basic
:relfileprefix: ../
:outfilesuffix:
:sectnums:
:partnums:
:chapter-signifier: Chapter
:part-signifier: Part
:source-highlighter: rouge
:experimental:
:skip-front-matter:
:book: true
:pdf: false

ifeval::["{backend}" == "html5"]
:chapters-path: content/en/books/bookname/
endif::[]

ifeval::["{backend}" == "pdf"]
:chapters-path:
endif::[]

ifeval::["{backend}" == "epub3"]
:chapters-path:
endif::[]

[abstract]
Abstract

Abstract section

'''

toc::[]

:sectnums!:

\include::{chapters-path}preface/_index.adoc[leveloffset=+1]

:sectnums:

\include::{chapters-path}parti.adoc[lines=7..18]

\include::{chapters-path}chapter-name/_index.adoc[leveloffset=+1]
```
