+++
title = "字体与 FreeBSD"
template = "page.html"
weight = 13
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/zi-ti-yu-freebsd.md"
nav_key = "project-articles/zi-ti-yu-freebsd"
edit_path = "zi-ti-yu-freebsd.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "桥接过滤器", path = "@/project-articles/filtering-bridges.md" }
next = { title = "面向 FreeBSD 和 UNIX® 的新用户的简介", path = "@/project-articles/zhen-dui-freebsd-he-unix-de-xin-yong-hu.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "字体与 FreeBSD\n字体与 FreeBSD { 字体与 freebsd} 原文：Fonts and FreeBSD 摘要 { 摘要} 本文介绍 FreeBSD 中可用的各种字体文件与技术，以及如何在 syscons 驱动、X11、Ghostscript 和 Groff 等不同程序中使用它们。文中还给出可直接照做的示例：把 syscons 显示切换到 80x60 模式，以及在上述程序中使用 Type 1 字体。 1. 引言 { 1 引言} 字体的来源很多，人们难免会问：这些字体怎样才能用在 FreeBSD 上？答案要到你想使用的那个组件的文档里仔细查找。这样做极其费时，因此本篇教程试图为其他有兴趣的人提供一条捷径。 2. 基本术语 { 2 基本术语} 字体格式及相应的字体文件后缀有很多，本文只涉及其中几种： .pfa 、 .pfb PostScript® Type 1 字体。 .pfa 是 A scii 形式， .pfb 是 B inary 形式。 .afm 与 Type 1 字体关联的字体度量信息。 .pfm 与 Type 1 字体关联的打印机字体度量信息。 .ttf TrueType® 字体。 .fot 对 TrueType 字体的间接引用（并非实际的字体）。 .fon 、 .fnt 位图屏幕字体。 .fot 是 Windows® 用来指向实际 TrueType® 字体（ .ttf ）文件的一种“符\n字体与 FreeBSD {#字体与-freebsd}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n2. 基本术语 {#_2-基本术语}\n3. 我可以使用哪些字体格式？ {#_3-我可以使用哪些字体格式}\n4. 将虚拟控制台设置为 80x60 行模式 {#_4-将虚拟控制台设置为-80x60-行模式}\n5. 在 X11 中使用 Type 1 字体 {#_5-在-x11-中使用-type-1-字体}\n6. 使用 Type 1 字体与 Ghostscript {#_6-使用-type-1-字体与-ghostscript}\n7. 使用 Type 1 字体与 Groff {#_7-使用-type-1-字体与-groff}\n8. 为 groff 把 TrueType 字体转换为 groff/PostScript 格式 {#_8-为-groff-把-truetype-字体转换为-groff-postscript-格式}\nmake -f Makefile.sub afmtodit\n9. TrueType 字体能否用于其他程序？ {#_9-truetype-字体能否用于其他程序}\n10. 从哪里可以获得更多字体？ {#_10-从哪里可以获得更多字体}\n11. 其他问题 {#_11-其他问题}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 字体与 FreeBSD {#字体与-freebsd}

- 原文：[Fonts and FreeBSD](https://docs.freebsd.org/en/articles/fonts/)

## 摘要 {#摘要}

本文介绍 FreeBSD 中可用的各种字体文件与技术，以及如何在 syscons 驱动、X11、Ghostscript 和 Groff 等不同程序中使用它们。文中还给出可直接照做的示例：把 syscons 显示切换到 80x60 模式，以及在上述程序中使用 Type 1 字体。

## 1. 引言 {#_1-引言}

字体的来源很多，人们难免会问：这些字体怎样才能用在 FreeBSD 上？答案要到你想使用的那个组件的文档里仔细查找。这样做极其费时，因此本篇教程试图为其他有兴趣的人提供一条捷径。

## 2. 基本术语 {#_2-基本术语}

字体格式及相应的字体文件后缀有很多，本文只涉及其中几种：

**.pfa**、**.pfb**

PostScript® Type 1 字体。**.pfa** 是 *A*scii 形式，**.pfb** 是 *B*inary 形式。

**.afm**

与 Type 1 字体关联的字体度量信息。

**.pfm**

与 Type 1 字体关联的打印机字体度量信息。

**.ttf**

TrueType® 字体。

**.fot**

对 TrueType 字体的间接引用（并非实际的字体）。

**.fon**、**.fnt**

位图屏幕字体。

**.fot** 是 Windows® 用来指向实际 TrueType® 字体（**.ttf**）文件的一种“符号链接”。**.fon** 字体文件同样由 Windows 使用。据我所知，没有在 FreeBSD 上使用这种字体格式的办法。

## 3. 我可以使用哪些字体格式？ {#_3-我可以使用哪些字体格式}

哪种字体文件格式有用，取决于所用的程序。FreeBSD 本身并不使用字体。应用程序和/或驱动程序则可能用到字体文件。下面是应用程序/驱动程序与字体类型后缀的简要对照：

**驱动程序**

- vt：**.hex**
- syscons：**.fnt**

**应用程序**

- Ghostscript：**.pfa**、**.pfb**、**.ttf**
- X11：**.pfa**、**.pfb**
- Groff：**.pfa**、**.afm**
- Povray：**.ttf**

**.fnt** 后缀用得相当普遍。我猜想，每当有人想为自己的程序做一个专用字体文件时，多半会挑这个后缀。因此，带此后缀的文件很可能并不都是同一种格式；具体说来，FreeBSD 下 syscons 使用的 **.fnt** 文件，与在 MS-DOS®/Windows® 环境里遇到的 **.fnt** 文件未必同格式。除 FreeBSD 自带的 **.fnt** 文件外，我没有尝试过使用别的 **.fnt** 文件。

## 4. 将虚拟控制台设置为 80x60 行模式 {#_4-将虚拟控制台设置为-80x60-行模式}

首先必须加载 8x8 字体。为此，**/etc/rc.conf** 中应当有这样一行（把字体名换成适合你所用区域设置的名称）：

```sh,label=sh
font8x8="iso-8x8"		# 8x8 字体取自 /usr/share/syscons/fonts/*（或 NO）。
```

真正切换模式的命令是 [vidcontrol(1)](https://man.freebsd.org/cgi/man.cgi?query=vidcontrol&sektion=1&format=html)：

```sh,label=sh
% vidcontrol VGA_80x60
```

各种面向屏幕的程序，例如 [vi(1)](https://man.freebsd.org/cgi/man.cgi?query=vi&sektion=1&format=html)，必须能够确定当前的屏幕尺寸。由于这是靠向控制台驱动程序（例如 [syscons(4)](https://man.freebsd.org/cgi/man.cgi?query=syscons&sektion=4&format=html)）发起 `ioctl` 调用来实现的，它们能正确取得新的屏幕尺寸。

若想让这个过程更自然，可以把这些命令写进启动脚本，使它在系统启动时自动完成。具体做法是在 **/etc/rc.conf** 中加上下面这行：

```sh,label=sh
allscreens_flags="VGA_80x60"	# 为所有虚拟屏幕设置这一 vidcontrol 模式
```

参考资料：[rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html)、[vidcontrol(1)](https://man.freebsd.org/cgi/man.cgi?query=vidcontrol&sektion=1&format=html)。

## 5. 在 X11 中使用 Type 1 字体 {#_5-在-x11-中使用-type-1-字体}

X11 可以使用 **.pfa** 或 **.pfb** 格式的字体。X11 的字体放在 **/usr/X11R6/lib/X11/fonts** 下的各个子目录中。每个字体文件与它的 X11 名称之间的对应关系，由所在目录中 **fonts.dir** 的内容建立。

系统中已有一个名为 **Type1** 的目录。添加新字体最直接的办法就是把它放进这个目录。更好的做法是把所有新字体放在单独的目录里，再用符号链接指向新增的字体。这样做便于管理自己的字体，不会与系统最初提供的字体混淆。例如：

```sh,label=sh
创建目录存放字体文件
% mkdir -p /usr/local/share/fonts/type1
% cd /usr/local/share/fonts/type1

把 .pfa、.pfb 和 .afm 文件放在这里

也可以把字体的 readme 文件和其他文档

一并放在这里
% cp /cdrom/fonts/atm/showboat/showboat.pfb .
% cp /cdrom/fonts/atm/showboat/showboat.afm .

维护一个索引，以便交叉引用字体
% echo showboat - InfoMagic CICA, Dec 1994, /fonts/atm/showboat >>INDEX
```

现在，要在 X11 中使用新字体，必须让字体文件能被访问，并更新字体名称文件。X11 的字体名称形如：

```sh,label=sh
-bitstream-charter-medium-r-normal-xxx-0-0-0-0-p-0-iso8859-1
     |        |      |    |   |     |  | | | | | |    \    \
     |        |      |    |   |     \  \ \ \ \ \ \     +----+- character set
     |        |      |    |   \      \  \ \ \ \ \ +- average width
     |        |      |    |    \      \  \ \ \ \ +- spacing
     |        |      |    \	\      \  \ \ \ +- vertical res.
     |        |      |     \	 \	\  \ \ +- horizontal res.
     |        |      |      \	  \	 \  \ +- points
     |        |      |       \     \	  \  +- pixels
     |        |      |        \     \	   \
  foundry  family  weight   slant  width  additional style
```

每个新字体都要起一个新名称。如果字体附带的文档里有相关信息，可以拿它作为构造名称的依据。如果什么信息都没有，也可以用 [strings(1)](https://man.freebsd.org/cgi/man.cgi?query=strings&sektion=1&format=html) 查看字体文件，从中得到一些线索。例如：

```sh,label=sh
% strings showboat.pfb | more
%!FontType1-1.0: Showboat 001.001
%%CreationDate: 1/15/91 5:16:03 PM
%%VMusage: 1024 45747
% Generated by Fontographer 3.1
% Showboat
 1991 by David Rakowski.  Alle Rechte Vorbehalten.
FontDirectory/Showboat known{/Showboat findfont dup/UniqueID known{dup
/UniqueID get 4962377 eq exch/FontType get 1 eq and}{pop false}ifelse
{save true}{false}ifelse}{false}ifelse
12 dict begin
/FontInfo 9 dict dup begin
 /version (001.001) readonly def
 /FullName (Showboat) readonly def
 /FamilyName (Showboat) readonly def
 /Weight (Medium) readonly def
 /ItalicAngle 0 def
 /isFixedPitch false def
 /UnderlinePosition -106 def
 /UnderlineThickness 16 def
 /Notice (Showboat
 1991 by David Rakowski.  Alle Rechte Vorbehalten.) readonly def
end readonly def
/FontName /Showboat def
--stdin--
```

根据这些信息，可以定出这样一个名称：

```sh,label=sh
-type1-Showboat-medium-r-normal-decorative-0-0-0-0-p-0-iso8859-1
```

这个名称各部分的含义如下：

**厂商（Foundry）**

就把所有新字体的厂商名定为 `type1`。

**家族（Family）**

字体的名称。

**粗细（Weight）**

正常、粗体、中等、半粗体等。从上面 [strings(1)](https://man.freebsd.org/cgi/man.cgi?query=strings&sektion=1&format=html) 的输出看，这个字体的粗细是 *medium*。

**倾斜（Slant）**

*r*oman、*i*talic、*o*blique 等。由于 *ItalicAngle* 为零，这里采用 *roman*。

**宽度（Width）**

正常、宽、紧缩、扩展等。在字体被检查之前，暂且假定为 *normal*。

**附加风格（Additional style）**

通常省略，此处用来表示该字体带有装饰性的大写字母。

**间距（Spacing）**

比例间距或等宽间距。由于 *isFixedPitch* 为 false，这里采用 *proportional*。

这些名称都是随意定的，但应尽量与既有的惯例保持一致。X11 程序按名称（可带通配符）引用字体，所以选定的名称应当说得通。不妨先从简单地使用

```sh,label=sh
...-normal-r-normal-...-p-...
```

作为名称开始，然后用 [xfontsel(1)](https://man.freebsd.org/cgi/man.cgi?query=xfontsel&sektion=1&format=html) 查看字体，再根据字体的外观调整名称。

下面把示例做完：

```sh,label=sh
让 X11 能够访问该字体
% cd /usr/X11R6/lib/X11/fonts/Type1
% ln -s /usr/local/share/fonts/type1/showboat.pfb .

编辑 fonts.dir 与 fonts.scale，加入描述该字体的那一行，
并把首行的字体数量加一。
% ex fonts.dir
:1p
25
:1c
26
.
:$a
showboat.pfb -type1-showboat-medium-r-normal-decorative-0-0-0-0-p-0-iso8859-1
.
:wq

fonts.scale 看起来似乎与 fonts.dir 完全相同……
% cp fonts.dir fonts.scale

告诉 X11 配置有变动
% xset fp rehash

查看新字体
% xfontsel -pattern -type1-*
```

参考资料：[xfontsel(1)](https://man.freebsd.org/cgi/man.cgi?query=xfontsel&sektion=1&format=html)、[xset(1)](https://man.freebsd.org/cgi/man.cgi?query=xset&sektion=1&format=html)，《The X Windows System in a Nutshell》，[O'Reilly & Associates](https://www.oreilly.com/)。

## 6. 使用 Type 1 字体与 Ghostscript {#_6-使用-type-1-字体与-ghostscript}

Ghostscript 通过 **Fontmap** 引用字体。这个文件要按与 X11 的 **fonts.dir** 类似的方式修改。Ghostscript 可以使用 **.pfa** 或 **.pfb** 格式的字体。沿用上一个示例中的字体，下面说明如何让 Ghostscript 使用它：

```sh,label=sh
把字体放进 Ghostscript 的字体目录
% cd /usr/local/share/ghostscript/fonts
% ln -s /usr/local/share/fonts/type1/showboat.pfb .

编辑 Fontmap，让 Ghostscript 认识这个字体
% cd /usr/local/share/ghostscript/4.01
% ex Fontmap
:$a
/Showboat        (showboat.pfb) ; % 来自 CICA /fonts/atm/showboat
.
:wq

用 Ghostscript 查看该字体
% gs prfont.ps
Aladdin Ghostscript 4.01 (1996-7-10)
Copyright (C) 1996 Aladdin Enterprises, Menlo Park, CA.  All rights
reserved.
This software comes with NO WARRANTY: see the file PUBLIC for details.
从 /usr/local/share/ghostscript/fonts/tir_____.pfb 加载 Times-Roman 字体...
 /1899520 581354 1300084 13826 0 完成。
GS>Showboat DoFont
从 /usr/local/share/ghostscript/fonts/showboat.pfb 加载 Showboat 字体...
 1939688 565415 1300084 16901 0 完成。
>>showpage，按 <return> 继续<<
>>showpage，按 <return> 继续<<
>>showpage，按 <return> 继续<<
GS>quit
```

参考资料：Ghostscript 4.01 发行包中的 **fonts.txt**。

## 7. 使用 Type 1 字体与 Groff {#_7-使用-type-1-字体与-groff}

新字体在 X11 和 Ghostscript 里都能用了，那么怎样在 groff 中使用它呢？首先，既然处理的是 Type 1 PostScript® 字体，适用的 groff 设备就是 *ps* 设备。groff 能用的每个字体都必须有一个对应的字体文件。groff 的字体名其实就是 **/usr/share/groff_font/devps** 下的一个文件。就本例而言，字体文件可以是 **/usr/share/groff_font/devps/SHOWBOAT**。这个文件必须用 groff 提供的工具生成。

第一个工具是 `afmtodit`。它通常不会安装，因此必须从源码发行包中取出。我发现必须改动该文件的第一行，于是这样做了：

```sh,label=sh
% cp /usr/src/gnu/usr.bin/groff/afmtodit/afmtodit.pl /tmp
% ex /tmp/afmtodit.pl
:1c
#!/usr/bin/perl -P-
.
:wq
```

这个工具会根据度量文件（**.afm** 后缀）生成 groff 字体文件。继续我们的示例：

```sh,label=sh
许多 .afm 文件是 Mac 格式的……以 ^M 分隔行
需要把它们转换成 UNIX® 风格的、以 ^J 分隔的行
% cd /tmp
% cat /usr/local/share/fonts/type1/showboat.afm |
	tr '\015' '\012' >showboat.afm

现在生成 groff 字体文件
% cd /usr/share/groff_font/devps
% /tmp/afmtodit.pl -d DESC -e text.enc /tmp/showboat.afm generate/textmap SHOWBOAT
```

现在就可以用 SHOWBOAT 这个名称引用该字体了。

如果系统靠 Ghostscript 驱动打印机，那就不必再做别的。但如果用的是真正的 PostScript® 打印机，就必须先把字体下载到打印机，字体才能用（除非这台打印机恰好在机内或可访问的字体磁盘上带有 showboat 字体）。最后一步是制作可下载的字体。`pfbtops` 工具用来生成 **.pfa** 格式的字体，此外还要修改 **download** 文件，让它引用新字体。**download** 中必须引用字体的内部名称。从 groff 字体文件里很容易查到这个名称，如下所示：

```sh,label=sh
生成 .pfa 字体文件
% pfbtops /usr/local/share/fonts/type1/showboat.pfb >showboat.pfa
```

当然，如果 **.pfa** 已经有了，用符号链接引用它即可。

```sh,label=sh
取得字体的内部名称
% fgrep internalname SHOWBOAT
internalname Showboat
告诉 groff 该字体需要下载
% ex download
:$a
Showboat      showboat.pfa
.
:wq
```

测试这个字体：

```sh,label=sh
% cd /tmp
% cat >example.t <<EOF
.sp 5
.ps 16
这是 Showboat 字体的示例：
.br
.ps 48
.vs (\n(.s+2)p
.sp
.ft SHOWBOAT
ABCDEFGHI
.br
JKLMNOPQR
.br
STUVWXYZ
.sp
.ps 16
.vs (\n(.s+2)p
.fp 5 SHOWBOAT
.ft R
用它作为段落的首字母时，效果如下：
.sp 50p
\s(48\f5H\s0\fR这是该段的第一句，这个段落把
showboat 字体用作首字母。
需要额外的垂直空间，以便为更大的
字母留出位置。
EOF
% groff -Tps example.t >example.ps

用 ghostscript/ghostview 查看
% ghostview example.ps

打印出来
% lpr -Ppostscript example.ps
```

参考资料：**/usr/src/gnu/usr.bin/groff/afmtodit/afmtodit.man**、[groff_font(5)](https://man.freebsd.org/cgi/man.cgi?query=groff_font&sektion=5&format=html)、[groff_char(7)](https://man.freebsd.org/cgi/man.cgi?query=groff_char&sektion=7&format=html)、[pfbtops(1)](https://man.freebsd.org/cgi/man.cgi?query=pfbtops&sektion=1&format=html)。

## 8. 为 groff 把 TrueType 字体转换为 groff/PostScript 格式 {#_8-为-groff-把-truetype-字体转换为-groff-postscript-格式}

这件事可能要费一番功夫，原因仅在于它依赖一些并未随基本系统安装的工具。它们是：

**`ttf2pf`**

TrueType 到 PostScript 的转换工具，可把 TrueType 字体转换为 ASCII 字体度量文件（**.afm**）。

目前可在 [http://sunsite.icm.edu.pl/pub/GUST/contrib/BachoTeX98/ttf2pf/](http://sunsite.icm.edu.pl/pub/GUST/contrib/BachoTeX98/ttf2pf/) 取得。注意：这些文件是 PostScript 程序，必须按住 `Shift` 键点击链接把它们下载到磁盘，否则浏览器可能会尝试启动 Ghostview 来查看。

相关的文件是：

- **GS_TTF.PS**
- **PF2AFM.PS**
- **ttf2pf.ps**

大小写看起来很怪，是因为它们同时也面向 DOS shell。**ttf2pf.ps** 以大写形式引用另外两个文件，所以任何重命名都必须与此一致。（实际上，**GS_TTF.PS** 和 **PFS2AFM.PS** 本应是 Ghostscript 发行包的一部分，但把这些文件当作独立工具来用同样方便。FreeBSD 似乎没有收录后者。）你可能还想把它们安装到 **/usr/local/share/groff_font/devps**（？）。

**`afmtodit`**

根据 ASCII 字体度量文件生成供 groff 使用的字体文件。它通常位于 **/usr/src/contrib/groff/afmtodit** 目录中，要让它跑起来还得做点工作。

> **注意**
>
>如果你对在 **/usr/src** 源码树里动手有所顾虑，只需把上述目录的内容复制到一个工作位置即可。

在工作目录中需要构建这个工具，键入：

```sh,label=sh
# make -f Makefile.sub afmtodit
```

如果 **/usr/contrib/groff/devps/generate/textmap** 尚不存在，你可能还需要把它复制到 **/usr/share/groff_font/devps/generate**。

以上工具齐备之后，就可以开始了：

1. 键入下面的命令生成 **.afm**：

```sh,label=sh
   % gs -dNODISPLAY -q -- ttf2pf.ps TTF_name PS_font_name AFM_name
```

   其中，*TTF_name* 是你的 TrueType 字体文件，*PS_font_name* 是 **.pfa** 的文件名，*AFM_name* 是你为 **.afm** 指定的名称。如果没有为 **.pfa** 或 **.afm** 指定输出文件名，就会依据 TrueType 字体文件名生成默认名称。

   这一命令同时会生成 **.pfa**，即 ASCII 形式的 PostScript 字体度量文件（**.pfb** 是二进制形式）。这个文件并不需要，但（我认为）对字体服务器可能有用。

   例如，用默认文件名转换 30f9 条码字体，可使用下面的命令：

```sh,label=sh
   % gs -dNODISPLAY -- ttf2pf.ps 3of9.ttf
   Aladdin Ghostscript 5.10 (1997-11-23)
   Copyright (C) 1997 Aladdin Enterprises, Menlo Park, CA.  All rights reserved.
   This software comes with NO WARRANTY: see the file PUBLIC for details.
   Converting 3of9.ttf to 3of9.pfa and 3of9.afm.
```

   如果希望把转换后的字体存为 **A.pfa** 和 **B.afm**，则使用下面的命令：

```sh,label=sh
   % gs -dNODISPLAY -- ttf2pf.ps 3of9.ttf A B
   Aladdin Ghostscript 5.10 (1997-11-23)
   Copyright (C) 1997 Aladdin Enterprises, Menlo Park, CA.  All rights reserved.
   This software comes with NO WARRANTY: see the file PUBLIC for details.
   Converting 3of9.ttf to A.pfa and B.afm.
```

2. 生成 groff 的 PostScript 文件：

   先切换到 **/usr/share/groff_font/devps** 目录，这样执行下面的命令更方便。你很可能需要 root 权限。（或者，如果你对在那里动手有所顾虑，请确保把 **DESC**、**text.enc** 和 **generate/textmap** 都按位于该目录来引用。）

```sh,label=sh
   % afmtodit -d DESC -e text.enc file.afm generate/textmap PS_font_name
```

   其中，**file.afm** 是上面用 `ttf2pf.ps` 生成的 *AFM_name*，*PS_font_name* 是该命令中使用的字体名，也是 [groff(1)](https://man.freebsd.org/cgi/man.cgi?query=groff&sektion=1&format=html) 引用此字体时使用的名称。例如，假设你用的是上面第一条 `ttf2pf.ps` 命令，那么可以用下面的命令生成 3of9 条码字体：

```sh,label=sh
   % afmtodit -d DESC -e text.enc 3of9.afm generate/textmap 3of9
```

   请通过复制或移动，把生成的 *PS_font_name* 文件（例如上例中的 **3of9**）放到 **/usr/share/groff_font/devps** 目录中。

   注意，如果 **ttf2pf.ps** 用它在 TrueType 字体文件里找到的名称来指定字体名，而你想用别的名称，就必须在运行 `afmtodit` 之前编辑 **.afm**。若想把 [groff(1)](https://man.freebsd.org/cgi/man.cgi?query=groff&sektion=1&format=html) 的输出通过管道送给 [gs(1)](https://man.freebsd.org/cgi/man.cgi?query=gs&sektion=1&format=html)，这个名称还必须与 Fontmap 文件中使用的名称一致。

## 9. TrueType 字体能否用于其他程序？ {#_9-truetype-字体能否用于其他程序}

TrueType 字体格式被 Windows、Windows 95 和 Mac 使用。它相当流行，这种格式的字体数量极多。

遗憾的是，据我所知能用这种格式的程序寥寥无几：我能想到的只有 Ghostscript 和 Povray。按文档的说法，Ghostscript 对它的支持还相当初步，效果很可能不如 Type 1 字体。Povray 3 也能使用 TrueType 字体，不过我怀疑会有多少人把文档做成一页页光线追踪图像 :-)。

这种颇为黯淡的局面也许很快就会改变。[FreeType 项目](https://freetype.org/) 正在开发一套有用的 FreeType 工具：

- X11 的 `xfsft` 字体服务器除常规字体外还能提供 TrueType 字体。它目前虽处于 beta 阶段，据说已相当可用。更多信息见 [Juliusz Chroboczek 的页面](https://www.dcs.ed.ac.uk/home/jec/programs/xfsft/)。FreeBSD 的移植说明见 [Stephen Montgomery 的软件页面](https://stephenmontgomerysmith.github.io/)。
- xfstt 是另一个 X11 字体服务器，可在 [ftp://sunsite.unc.edu/pub/Linux/X11/fonts/](ftp://sunsite.unc.edu/pub/Linux/X11/fonts/) 取得。
- 名为 `ttf2bdf` 的程序能从 TrueType 文件生成适用于 X 环境的 BDF 文件。据说其 Linux 二进制文件可从 [ftp://crl.nmsu.edu/CLR/multiling/General/](ftp://crl.nmsu.edu/CLR/multiling/General/) 取得。
- 以及其他工具……

## 10. 从哪里可以获得更多字体？ {#_10-从哪里可以获得更多字体}

互联网上有许多字体可用，它们要么完全免费，要么是共享软件。此外，Ports 的 **x11-fonts/** 类别中也有大量字体。

## 11. 其他问题 {#_11-其他问题}

- **.pfm** 文件有什么用处？
- 能否从 **.pfa** 或 **.pfb** 生成 **.afm**？
- 如何为字符名称非标准的 PostScript 字体生成 groff 字符映射文件？
- 能否把 xditview 和 devX?? 设备配置成可以访问所有新字体？
- 最好能有在 Povray 和 Ghostscript 中使用 TrueType 字体的示例。
