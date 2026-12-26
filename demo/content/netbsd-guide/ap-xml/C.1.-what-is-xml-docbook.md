+++
title = "C.1. 什么是 XML/DocBook"
template = "page.html"
weight = 292
slug = "C-1--what-is-xml-docbook"
date = 2026-12-17T23:56:20+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/ap-xml/C.1.-what-is-xml-docbook.md"
nav_key = "netbsd-guide/ap-xml/C.1.-what-is-xml-docbook.md"
edit_path = "ap-xml/C.1.-what-is-xml-docbook.md"
updated = "2026-12-17T23:56:20+08:00"
prev = { title = "附录 C XML/DocBook 入门", path = "@/netbsd-guide/ap-xml/_index.md" }
next = { title = "C.2. 安装必要工具", path = "@/netbsd-guide/ap-xml/C.2.-installing-the-necessary-tools.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "C.1. 什么是 XML/DocBook\nC.1. 什么是 XML/DocBook XML（可扩展标记语言）是一种用于定义其他基于标记的语言的语言，即用 XML 可以定义标记语言的文法（即有效构造）。例如，HTML 可以用 XML 定义。如果你是程序员，可以把 XML 看作 BNF（巴科斯范式）：一种用于定义文法的工具。 DocBook 是用 XML 定义的一种标记模板；DocBook 列出了可用于 DocBook 文档的有效标签以及它们如何组合。如果你是程序员，可以把 DocBook 看作用 BNF 指定的某种语言文法。例如，它规定标签： 定义一个段落，并且 可以位于 内，但 不能位于 内。 因此，编写文档时，你写的是 DocBook 文档，而不是 XML 文档：从这个意义上说，DocBook 是 HTML 的对应物（尽管标记更丰富，且有些概念不同）。 DocBook 规范（即标签与规则列表）称为 DTD（文档类型定义）。 简而言之，DTD 定义源文档应是什么样子，但不说明最终（编译后）文档的格式。还需要进一步的步骤：DocBook 源码必须转换为其他某种表示，例如 HTML 或 PDF。这一步由 Jade 之类的工具执行——它对源文档应用 DSSSL 变换。DSSSL（文档样式语义与规范语言）是一种格式，用于定义执行 DocBook 到其他格式转换所需的 样式表 。本指南的构建结构也支持 XSL（可扩展样式表语言）样式\nC.1. 什么是 XML/DocBook\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# C.1. 什么是 XML/DocBook {#c-1-什么是-xml-docbook}

XML（可扩展标记语言）是一种用于定义其他基于标记的语言的语言，即用 XML 可以定义标记语言的文法（即有效构造）。例如，HTML 可以用 XML 定义。如果你是程序员，可以把 XML 看作 BNF（巴科斯范式）：一种用于定义文法的工具。

DocBook 是用 XML 定义的一种标记模板；DocBook 列出了可用于 DocBook 文档的有效标签以及它们如何组合。如果你是程序员，可以把 DocBook 看作用 BNF 指定的某种语言文法。例如，它规定标签：

```sh,label=sh
<para> ... </para>
```

定义一个段落，并且 `<para>` 可以位于 `<sect1>` 内，但 `<sect1>` 不能位于 `<para>` 内。

因此，编写文档时，你写的是 DocBook 文档，而不是 XML 文档：从这个意义上说，DocBook 是 HTML 的对应物（尽管标记更丰富，且有些概念不同）。

DocBook 规范（即标签与规则列表）称为 DTD（文档类型定义）。

简而言之，DTD 定义源文档应是什么样子，但不说明最终（编译后）文档的格式。还需要进一步的步骤：DocBook 源码必须转换为其他某种表示，例如 HTML 或 PDF。这一步由 Jade 之类的工具执行——它对源文档应用 DSSSL 变换。DSSSL（文档样式语义与规范语言）是一种格式，用于定义执行 DocBook 到其他格式转换所需的**样式表**。本指南的构建结构也支持 XSL（可扩展样式表语言）样式表语言。`xsltproc` 程序用于以 XSL 样式表转换 XML。
