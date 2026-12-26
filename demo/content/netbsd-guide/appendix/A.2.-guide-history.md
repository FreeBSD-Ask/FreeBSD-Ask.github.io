+++
title = "A.2. 指南历史"
template = "page.html"
weight = 287
slug = "A-2--guide-history"
date = 2026-12-17T23:56:20+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/appendix/A.2.-guide-history.md"
nav_key = "netbsd-guide/appendix/A.2.-guide-history.md"
edit_path = "appendix/A.2.-guide-history.md"
updated = "2026-12-17T23:56:20+08:00"
prev = { title = "A.1. 在哪里获取本文档", path = "@/netbsd-guide/appendix/A.1.-where-to-get-this-document.md" }
next = { title = "附录 B 为 NetBSD 指南做贡献", path = "@/netbsd-guide/ap-contrib/_index.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "A.2. 指南历史\nA.2. 指南历史 本指南最初是 NetBSD 指南原作者 Federico Lupi 主要为自己写的一些零散笔记。他意识到这些笔记对其他 NetBSD 用户可能有用，便开始收集，并用 groff 格式化工具创建了指南的第一个版本。为了“轻松”地得到更多输出格式（例如 HTML 与 PostScript/PDF），他犯了改用 SGML/DocBook 的“错误”，这也是当时的源码格式。后来 NetBSD 项目及其开发者接手维护；再后来，由于工具更好、对定制化也更熟悉，格式改为 XML/DocBook。 以下开源工具用于编写和格式化本指南： NetBSD 自带的 vi 编辑器（nvi）。 GNOME 的 libxslt 解析器，用于把 XML/DocBook 转换为 HTML。 NetBSD 软件包集合中的 TeX 系统。TeX 用作生成 PS 与 PDF 格式的后端。 用于绘制图形的 tgif 程序。 gimp 与 xv 程序，用于转换图像格式并对图形做小修改。 非常感谢参与开发这些优秀工具的所有人。\nA.2. 指南历史\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# A.2. 指南历史 {#a-2-指南历史}

本指南最初是 NetBSD 指南原作者 Federico Lupi 主要为自己写的一些零散笔记。他意识到这些笔记对其他 NetBSD 用户可能有用，便开始收集，并用 groff 格式化工具创建了指南的第一个版本。为了“轻松”地得到更多输出格式（例如 HTML 与 PostScript/PDF），他犯了改用 SGML/DocBook 的“错误”，这也是当时的源码格式。后来 NetBSD 项目及其开发者接手维护；再后来，由于工具更好、对定制化也更熟悉，格式改为 XML/DocBook。

以下开源工具用于编写和格式化本指南：

- NetBSD 自带的 vi 编辑器（nvi）。
- GNOME 的 libxslt 解析器，用于把 XML/DocBook 转换为 HTML。
- NetBSD 软件包集合中的 TeX 系统。TeX 用作生成 PS 与 PDF 格式的后端。
- 用于绘制图形的 tgif 程序。
- gimp 与 xv 程序，用于转换图像格式并对图形做小修改。

非常感谢参与开发这些优秀工具的所有人。
