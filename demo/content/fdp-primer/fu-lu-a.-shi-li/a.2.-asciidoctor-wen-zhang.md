+++
title = "A.2.AsciiDoctor 文章"
template = "page.html"
weight = 91
slug = "a-2--asciidoctor-wen-zhang"
date = 2026-12-13T17:21:19+08:00
updated = 2026-12-13T17:21:19+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/fdp-primer/edit/main/fu-lu-a.-shi-li/a.2.-asciidoctor-wen-zhang.md"
nav_key = "fdp-primer/fu-lu-a.-shi-li/a.2.-asciidoctor-wen-zhang.md"
edit_path = "fu-lu-a.-shi-li/a.2.-asciidoctor-wen-zhang.md"
updated = "2026-12-13T17:21:19+08:00"
prev = { title = "A.1.AsciiDoctor 书籍", path = "@/fdp-primer/fu-lu-a.-shi-li/a.1.-asciidoctor-shu-ji.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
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
