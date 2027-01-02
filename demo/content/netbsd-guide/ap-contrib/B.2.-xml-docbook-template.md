+++
title = "B.2. XML/DocBook 模板"
template = "page.html"
weight = 290
slug = "B-2--xml-docbook-template"
date = 2026-12-19T01:51:35+08:00
updated = 2026-12-19T01:51:35+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/ap-contrib/B.2.-xml-docbook-template.md"
nav_key = "netbsd-guide/ap-contrib/B.2.-xml-docbook-template.md"
edit_path = "ap-contrib/B.2.-xml-docbook-template.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "B.1. 提交贡献", path = "@/netbsd-guide/ap-contrib/B.1.-sending-contributions.md" }
next = { title = "附录 C XML/DocBook 入门", path = "@/netbsd-guide/ap-xml/_index.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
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
