+++
title = "A.2.AsciiDoctor 文章"
template = "page.html"
weight = 91
date = 2026-12-13T17:21:19+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/fdp-primer/edit/main/fu-lu-a.-shi-li/a.2.-asciidoctor-wen-zhang.md"
nav_key = "fdp-primer/fu-lu-a.-shi-li/a.2.-asciidoctor-wen-zhang"
edit_path = "fu-lu-a.-shi-li/a.2.-asciidoctor-wen-zhang.md"
updated = "2026-12-13T17:21:19+08:00"
prev = { title = "A.1.AsciiDoctor 书籍", path = "@/fdp-primer/fu-lu-a.-shi-li/a.1.-asciidoctor-shu-ji.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "A.2.AsciiDoctor 文章\nA.2.AsciiDoctor 文章 { a 2 asciidoctor 文章} 示例：AsciiDoctor 文章\nA.2.AsciiDoctor 文章 {#a-2-asciidoctor-文章}\nFreeBSD 文档项目新贡献者入门\n编辑日志\n译者说明\nFreeBSD 文档项目新贡献者入门\n目录\n概述\nShell 提示符\n排版约定\n注释、技巧、重要信息、警告与示例\n致谢\n1.1.文档在 FreeBSD 生态系统中的地位\n1.2.快速开始\n1.3.FreeBSD 文档集\n2.1.必备工具\n2.2.可选工具\n3.1.文档与手册页\n3.2.选择目录\n3.3.检出副本\n3.4.更新工作副本\n3.5.还原更改"
+++
# A.2.AsciiDoctor 文章 {#a-2-asciidoctor-文章}

**示例：AsciiDoctor 文章**

```asciidoc,label=asciidoc
---
title: An Example Article
authors:
  - author: Your name and surname
    email: foo@example.com
trademarks: ["general"]
---

= An Example Article
:doctype: article
:toc: macro
:toclevels: 1
:icons: font
:sectnums:
:source-highlighter: rouge
:experimental:

'''

toc::[]

== My First Section

This is the first section in my article.

=== My First Sub-Section

This is the first sub-section in my article.

```
