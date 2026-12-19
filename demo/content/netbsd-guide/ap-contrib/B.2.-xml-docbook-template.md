+++
title = "B.2. XML/DocBook 模板"
template = "page.html"
weight = 290
date = 2026-12-19T01:51:35+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/ap-contrib/B.2.-xml-docbook-template.md"
nav_key = "netbsd-guide/ap-contrib/B.2.-xml-docbook-template"
edit_path = "ap-contrib/B.2.-xml-docbook-template.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "B.1. 提交贡献", path = "@/netbsd-guide/ap-contrib/B.1.-sending-contributions.md" }
next = { title = "附录 C XML/DocBook 入门", path = "@/netbsd-guide/ap-xml/_index.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "B.2. XML/DocBook 模板\nB.2. XML/DocBook 模板 { b 2 xml docbook 模板} 我为指南采用类似程序的排版风格。以下是一个模板： 默认约定是： 每级缩进两个空格。 每行不超过 72 个字符。 在 sect1/sect2 之间使用分隔行（注释）。\nB.2. XML/DocBook 模板 {#b-2-xml-docbook-模板}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# B.2. XML/DocBook 模板 {#b-2-xml-docbook-模板}

我为指南采用类似程序的排版风格。以下是一个模板：

```sh,label=sh
<chapter id="chap-xxxxx">
  <title>This is the title of the chapter</title>

  <para>
    This is the text of a paragraph.  This is the text of a paragraph.
    This is the text of a paragraph.  This is the text of a paragraph.
    This is the text of a paragraph.
  </para>

  <!-- ============================================================= -->

  <sect1>
    <title>This is the title of a sect1</title>

    <para>
      This is the text of a paragraph.  This is the text of a paragraph.
      This is the text of a paragraph.  This is the text of a paragraph.
      This is the text of a paragraph.
    </para>

    <!-- ........................................................... -->

    <sect2>
      <title>This is the title of a sect2</title>

      <para>
	A sect2 is nested inside a sect1.
      </para>
    </sect2>

  </sect1>

  <!-- ============================================================= -->

  <sect1>
    <title>This is the title of another sect1</title>

    <para>
      An itemized list:
      <itemizedlist>
	<listitem>
	  <para>
	    text
	  </para>
	</listitem>
	<listitem>
	  <para>
	    text
	  </para>
	</listitem>
      </itemizedlist>
    </para>

  </sect1>
</chapter>
```

默认约定是：

- 每级缩进两个空格。
- 每行不超过 72 个字符。
- 在 sect1/sect2 之间使用分隔行（注释）。
