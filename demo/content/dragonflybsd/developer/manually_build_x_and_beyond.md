+++
title = "手动构建 X 及更多组件"
template = "page.html"
weight = 36
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/manually_build_x_and_beyond.md"
nav_key = "dragonflybsd/developer/manually_build_x_and_beyond"
edit_path = "developer/manually_build_x_and_beyond.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "GEM 与 KMS 的移植", path = "@/dragonflybsd/developer/GEMdrmKMS.md" }
next = { title = "2008 年谷歌编程之夏", path = "@/dragonflybsd/developer/GoogleSoC2008.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "手动构建 X 及更多组件\n手动构建 X 及更多组件 { 手动构建 x 及更多组件} 以下是在开发中的 DragonFly BSD 上手动构建最新 git 托管 X.org 的笔记。 我们尝试了一件 不明智 的事：在同一台已安装最新 pkgsrc 的机器上，把另一个版本的 X.org 构建到另一个目录，例如 /opt/xbeta 。我们构建更新的独立 X.org，以便测试较新的图形硬件（例如 Radeon HD4550（r600）），但保留旧的 pkgsrc X.org，因为我们喜欢把较快的测试机同时用于开发和日常工作站。 风险在于很容易把 pkgsrc 中的错误库链接到新的测试库。 免责声明 { 免责声明} 以下笔记描述对系统的更改，可能使基于 X.org 的图形用户界面不可用。使用风险自负，我们不提供任何保证，也不保证适用性。由于损坏系统的风险如此之大，而且还有 等其他站点提供构建脚本，我们不提供可直接运行的脚本。 尽管有上述警告，把独立 X.org 构建到独立目录的目的仍是希望限制可能的损害。 pkgsrc 及其与 DragonFly BSD 交互的笔记 { pkgsrc 及其与 dragonfly bsd 交互的笔记} GNU m4 1.4.14 与 bison 2.4.2 { gnu m4 1 4 14 与 bison 2 4 2} 某些软件包有一个缺陷：为 DragonFly BSD 错误地重新定\n手动构建 X 及更多组件 {#手动构建-x-及更多组件}\n免责声明 {#免责声明}\npkgsrc 及其与 DragonFly BSD 交互的笔记 {#pkgsrc-及其与-dragonfly-bsd-交互的笔记}\nGNU m4 1.4.14 与 bison 2.4.2 {#gnu-m4-1-4-14-与-bison-2-4-2}\ngstreamer 0.10 与 x86_64 上 gcc 4.1.2 的 128 位除法缺陷 {#gstreamer-0-10-与-x86-64-上-gcc-4-1-2-的-128-位除法缺陷}\n手动构建新 X.org {#手动构建新-x-org}\nexpat 与 gettext {#expat-与-gettext}\nX.org 大部分的 git 存储库 {#x-org-大部分的-git-存储库}\n使用 ldd 的示例 {#使用-ldd-的示例}\nlibxcb 与 Python 2.6 cElementTree 的问题 {#libxcb-与-python-2-6-celementtree-的问题}\nlibXext {#libxext}\nFreeType 2 {#freetype-2}\nlibXfont {#libxfont}\nMesa {#mesa}\nC99 fpclassify() {#c99-fpclassify}\nxserver {#xserver}\nxinit {#xinit}\n构建独立版本的 GNOME {#构建独立版本的-gnome}\nglib {#glib}\n图形图像格式 {#图形图像格式}\nXML {#xml}\nlibxml2 {#libxml2}\nCairo {#cairo}\nPango {#pango}\nGObject Introspection {#gobject-introspection}\ngtk+ {#gtk}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 手动构建 X 及更多组件 {#手动构建-x-及更多组件}

以下是在开发中的 DragonFly BSD 上手动构建最新 git 托管 X.org 的笔记。

我们尝试了一件**不明智**的事：在同一台已安装最新 pkgsrc 的机器上，把另一个版本的 X.org 构建到另一个目录，例如 */opt/xbeta*。我们构建更新的独立 X.org，以便测试较新的图形硬件（例如 Radeon HD4550（r600）），但保留旧的 pkgsrc X.org，因为我们喜欢把较快的测试机同时用于开发和日常工作站。

风险在于很容易把 pkgsrc 中的错误库链接到新的测试库。

## 免责声明 {#免责声明}

以下笔记描述对系统的更改，可能使基于 X.org 的图形用户界面不可用。使用风险自负，我们不提供任何保证，也不保证适用性。由于损坏系统的风险如此之大，而且还有 <http://www.x.org/wiki/ModularDevelopersGuide> 等其他站点提供构建脚本，我们不提供可直接运行的脚本。

尽管有上述警告，把独立 X.org 构建到独立目录的目的仍是希望限制可能的损害。

## pkgsrc 及其与 DragonFly BSD 交互的笔记 {#pkgsrc-及其与-dragonfly-bsd-交互的笔记}

### GNU m4 1.4.14 与 bison 2.4.2 {#gnu-m4-1-4-14-与-bison-2-4-2}

某些软件包有一个缺陷：为 DragonFly BSD 错误地重新定义了 POSIX spawn 定义，导致 fork 子进程失效。

使用来自 <http://www.netbsd.org/cgi-bin/query-pr-single.pl?number=43098> 的补丁思路，为 *devel/m4* 与 *devel/bison* 打补丁。

不幸的是，问题在 *work* 目录中，因此需要了解 <http://www.netbsd.org/docs/pkgsrc/components.html> 的知识才能应用补丁。

安装 *pkgtools/pkgdiff*，以便更容易为 pkgsrc work 目录开发补丁。

### gstreamer 0.10 与 x86_64 上 gcc 4.1.2 的 128 位除法缺陷 {#gstreamer-0-10-与-x86-64-上-gcc-4-1-2-的-128-位除法缺陷}

在 DragonFlyBSD x86_64（amd64）上，gcc 4.1.2 似乎有一个缺陷：128 位整数除法被错误地优化为不存在的内部函数，导致链接错误。当前变通方法是使用 CCVER=gcc44 指定替代的基础 gcc 4.4 编译器，或手动修补有问题的源代码，忽略对 *uint128_t* 或 **\_uint128*t* 等类型的 autoconf 检查。

截至 2010-05-09，我们发现 x86_64 上必须为 pkgsrc gstreamer0.10（完整 xfce 桌面的最终依赖）使用以下补丁：

    --- pkgsrc/multimedia/gstreamer0.10/Makefile.orig       2010-03-29 16:04:23 -0700
    +++ pkgsrc/multimedia/gstreamer0.10/Makefile    2010-03-29 16:09:04 -0700
    @@ -44,6 +44,11 @@

     .include "../../mk/bsd.prefs.mk"

    +# 否则 __udivti3 错误
    +.if ${OPSYS} == "DragonFly" && ${MACHINE_ARCH} == "x86_64"
    +MAKEFLAGS+=    CCVER=gcc44
    +.endif
    +

     .if ${OPSYS} == "NetBSD"
     # We must have a glib2 compiled with the RTLD_GLOBAL fix; if not, plugins
     # won't work at all.

详情见例如以下缺陷报告：<http://mail-index.netbsd.org/pkgsrc-bugs/2010/03/30/msg037304.html>

## 手动构建新 X.org {#手动构建新-x-org}

### expat 与 gettext {#expat-与-gettext}

我们首先把 [expat 2.0.1](http://sourceforge.net/projects/expat/) 与 [gettext 0.17](http://www.gnu.org/software/gettext/) 安装到 */opt/xbeta*。

### X.org 大部分的 git 存储库 {#x-org-大部分的-git-存储库}

我们使用以下列表：

[freedesktop.org git 存储库浏览器](http://cgit.freedesktop.org/)

可以很容易地编写脚本获取、更新并构建该页列出的项目。

### 使用 ldd 的示例 {#使用-ldd-的示例}

    $ ldd ./libXau.so.6          
    ./libXau.so.6:
        libc.so.7 => /usr/lib/libc.so.7 (0x800640000)
    $ ldd ./libXdmcp.so.6        
    ./libXdmcp.so.6:
        libc.so.7 => /usr/lib/libc.so.7 (0x800640000)

### libxcb 与 Python 2.6 cElementTree 的问题 {#libxcb-与-python-2-6-celementtree-的问题}

库 *xcb/libxcb* 不幸需要较早构建，而使用 pkgsrc Python 2.6 有一个陷阱。目前并非所有 *cElementTree* 功能都可用；因此需要类似以下补丁：

    diff --git a/src/c_client.py b/src/c_client.py
    index d86d05e..36a7039 100755
    --- a/src/c_client.py
    +++ b/src/c_client.py
    @@ -1,5 +1,5 @@
     #!/usr/bin/env python
    -from xml.etree.cElementTree import *
    +from xml.etree.ElementTree import *
     from os.path import basename
     import getopt
     import sys

截至 2010 年 5 月 20 日，libxcb 的情况似乎更复杂。需要安装最新的 *xcb/proto*。如果不想覆盖当前 Python 模块，请定义：

    export PYTHONPATH=${PREFIX}/lib/python2.6/site-packages

并应用类似下面的补丁，把 Python 2.6 的 *cElementTree* 改为 *ElementTree*：

    diff --git a/xcbgen/matcher.py b/xcbgen/matcher.py
    index e7958fa..16e8273 100644
    --- a/xcbgen/matcher.py
    +++ b/xcbgen/matcher.py
    @@ -7,7 +7,7 @@ we do not create a new type object, we just record the existing one under a new
     '''

     from os.path import join
    -from xml.etree.cElementTree import parse
    +from xml.etree.ElementTree import parse

     import state
     from xtypes import *
    diff --git a/xcbgen/state.py b/xcbgen/state.py
    index 51efc94..e72dc3e 100644
    --- a/xcbgen/state.py
    +++ b/xcbgen/state.py
    @@ -2,7 +2,7 @@
     This module contains the namespace class and the singleton module class.
     '''
     from os.path import dirname, basename
    -from xml.etree.cElementTree import parse
    +from xml.etree.ElementTree import parse

     import matcher
     from error import *

### libXext {#libxext}

      CCLD   libXext.la
    /usr/libexec/binutils217/elf/ld: .libs/extutil.o: relocation R_X86_64_PC32 against `xgeExtRegister' can not be used when making a shared   object; recompile with -fPIC
    /usr/libexec/binutils217/elf/ld: final link failed: Bad value

使用来自 <http://lists.x.org/archives/xorg-devel/2009-November/003724.html> 的以下补丁：

    diff --git a/src/Xge.c b/src/Xge.c
    index 7a583e5..2ea5d27 100644
    --- a/src/Xge.c
    +++ b/src/Xge.c
    @@ -294,7 +294,7 @@ _xgeEventToWire(Display* dpy, XEvent* re, xEvent* event)
     /*
      * Extensions need to register callbacks for their events.
      */
    -Bool
    +_X_HIDDEN Bool
     xgeExtRegister(Display* dpy, int offset, XExtensionHooks* callbacks)
     {
         XGEExtNode* newExt;

### FreeType 2 {#freetype-2}

我们安装 [FreeType 2.3.12](http://www.freetype.org/)。似乎需要 *GNUMAKE=gmake*。大多数 X.org 项目使用 *autogen.sh*，但这里我们使用标准的 *configure* 调用，类似：

        export ACLOCAL="aclocal -I ${PREFIX}/share/aclocal"
        export PKG_CONFIG_PATH="${PREFIX}/lib/pkgconfig"
        GNUMAKE=gmake ./configure --prefix=${PREFIX} CPPFLAGS="-I${PREFIX}/include -I${PREFIX}/X11/include" LDFLAGS="-L${PREFIX}/lib -Wl,-rpath -Wl,${PREFIX}/lib -L${PREFIX}/X11/lib -Wl,-rpath -Wl,${PREFIX}/lib/X11"

其中 *\$PREFIX* 是安装 X.org 的位置，例如 */opt/xbeta*；前两个 *ACLOCAL* 与 *PKG_CONFIG_PATH* 的 export 适用于大多数 X.org 项目；*CPPFLAGS* 与 *LDFLAGS* 确保使用 *\$PREFIX* 的 include 目录与库路径；*-Wl,-rpath ...* 是确保可使用之前构建的 *libtool* 库的咒语。

### libXfont {#libxfont}

*autogen.sh* 脚本使用 --without-xmlto 选项似乎更容易构建。

### Mesa {#mesa}

截至 2010-05-09，DragonFly 上 pkgsrc GNU m4 的已知问题：

    /usr/pkg/bin/gm4: m4_esyscmd subprocess failed: Operation not permitted
    /usr/pkg/bin/gm4:configure.ac:8: cannot run command `${MAKE-make} -s -f bin/version.mk version | tr -d '\n'': Operation not permitted
    configure.ac:8: error: Failed to get the Mesa version from `make -f bin/version.mk version`

我们曾为 mesa configure 打补丁以替换版本；不过现在认为更好的做法是如上所述修补 pkgsrc GNU m4。

#### C99 fpclassify() {#c99-fpclassify}

曾需要类似下面的补丁，但现在似乎已在上游源代码中修复。*fpclassify()* 是 C99 引入的函数。可靠检测支持哪些 C99 特性总是一场冒险，因为很少有操作系统（如果有的话）能实现该标准的全部内容。

    diff --git a/src/mesa/main/querymatrix.c b/src/mesa/main/querymatrix.c
    index ca292aa..a0969f6 100644
    --- a/src/mesa/main/querymatrix.c
    +++ b/src/mesa/main/querymatrix.c
    @@ -71,7 +71,7 @@ fpclassify(double x)
     }

     #elif defined(__APPLE__) || defined(__CYGWIN__) || defined(__FreeBSD__) || \
    -     (defined(__sun) && defined(__C99FEATURES__))
    +     defined(__DragonFly__) || (defined(__sun) && defined(__C99FEATURES__))

     /* fpclassify is available. */

### xserver {#xserver}

如果使用 pkgsrc 一节提到的补丁，可以避免以下构建错误：

      YACC   parser.c
    bison: m4 subprocess failed: Operation not permitted
    gmake[3]: *** [parser.c] Error 1

开发者文档现在似乎默认启用；因此如果正在初始化新的源码树，可能想使用 *autogen.sh* 选项不构建开发者文档：

我遇到以下构建错误：

      GEN    Xserver-spec.txt
    No way to convert HTML to text found.

使用 *autogen.sh* 标志修正：

    --disable-devel-docs

### xinit {#xinit}

    diff --git a/xinit.c b/xinit.c
    index 313806e..0d31637 100644
    --- a/xinit.c
    +++ b/xinit.c
    @@ -48,6 +48,12 @@ in this Software without prior written authorization from The Open Group.
     #endif
     #endif

    +/* 用于 PRIO_PROCESS 与 setpriority() */
    +#ifdef __DragonFly__
    +#include <sys/time.h>
    +#include <sys/resource.h>
    +#endif /* __DragonFly__ */
    +
     #include <stdlib.h>

     #ifndef SHELL

## 构建独立版本的 GNOME {#构建独立版本的-gnome}

### glib {#glib}

参见 <https://bugzilla.gnome.org/show_bug.cgi?id=618754> 中类似以下错误的报告：

    /usr/libexec/binutils217/elf/ld: .libs/gthread.o: relocation R_X86_64_PC32
    against `_g_mem_thread_init_noprivate_nomessage' can not be used when making a
    shared object; recompile with -fPIC
    /usr/libexec/binutils217/elf/ld: final link failed: Bad value

这个缺陷尤其麻烦，因为它可能只与 DragonFly 上的 gcc 4.1.2 交互有关。

以下补丁完全是权宜之计：

    diff --git a/configure.in b/configure.in
    index 38288c3..51a1c07 100644
    --- a/configure.in
    +++ b/configure.in
    @@ -3033,7 +3033,7 @@ _______EOF
     #define G_GNUC_INTERNAL __attribute__((visibility("hidden")))
     #elif defined(__SUNPRO_C) && (__SUNPRO_C >= 0x550)
     #define G_GNUC_INTERNAL __hidden
    -#elif defined (__GNUC__) && defined (G_HAVE_GNUC_VISIBILITY)
    +#elif defined (__GNUC__) && defined (G_HAVE_GNUC_VISIBILITY) && !defined(__DragonFly__)
     #define G_GNUC_INTERNAL __attribute__((visibility("hidden")))
     #else
     #define G_GNUC_INTERNAL

### 图形图像格式 {#图形图像格式}

*libpng* <http://www.libpng.org/pub/png/libpng.html> 版本 *1.4.2* 可以使用 *autogen.sh* 然后 *configure* 安装，与自动从 *autogen.sh* 传参运行 *configure* 的 X.org 项目不同。

Independent JPEG Group 的库 <http://www.ijg.org/> 版本 *8b* 可以只用 *configure* 安装（没有 autogen.sh）。

LibTIFF <http://www.remotesensing.org/libtiff/> 建议依赖 jpeg。LibTIFF 版本 3.9.2 可以使用 *autogen.sh* 然后 *configure* 安装。

在上述三个项目中的任何一个构建后运行 gmake check，测试似乎均通过。

### XML {#xml}

#### libxml2 {#libxml2}

*autogen.sh* 调用 *configure*

*gmake check* 后有 11 个测试失败

### Cairo {#cairo}

似乎需要：

    export LDFLAGS="-L${PREFIX}/lib -Wl,-rpath -Wl,${PREFIX}/lib -L${PREFIX}/lib/X11 -Wl,-rpath -Wl,${PREFIX}/lib/X11"
    export CPPFLAGS="-I${PREFIX}/include -I${PREFIX}/X11/include"

使用 gcc 4.1.2 时，*gmake check* 给出：

      LINK  check-link
    ./.libs/libcairo.so: undefined reference to `__umodti3'
    ./.libs/libcairo.so: undefined reference to `__udivti3'

使用 *CCVER=gcc44* 强制 gcc 4.4 时，得到更糟的结果：

      CHECK cairo.h
    cc1: error: unrecognized command line option "-Wlogical-op"
      CHECK cairo-deprecated.h
    cc1: error: unrecognized command line option "-Wlogical-op"
    ...

问题就是前面讨论的 gcc 4.1.2 的 128 位除法。可以查看 *src/cairo-wideint.c*，看到在 *HAVE_UINT128_T* 的 if 测试中包含的 128 位除法代码。

### Pango {#pango}

先安装 *gnome-common*，它是必需的。

如果 Cairo 没有用 *CCVER=gcc44* 构建，会得到类似构建错误：

      CCLD   pango-view
    /opt/xcatch/lib/libcairo.so: undefined reference to `__umodti3'
    /opt/xcatch/lib/libcairo.so: undefined reference to `__udivti3'
    gmake[3]: *** [pango-view] Error 1

以下补丁修正了未传播到 *gmake check* 测试的 API 更改 <https://bugzilla.gnome.org/show_bug.cgi?id=619456>

不包含补丁本身，因为其中有制表符。但请编辑文件 *pango/pangoft2.def*，把 pango_fc_font_create_metrics_for_context 改为 pango_fc_font_create_base_metrics_for_context。

### GObject Introspection {#gobject-introspection}

在文件 *giscanner/girparser.py*、*giscanner/glibtransformer.py* 与 *giscanner/scannermain.py* 中把 *cElementTree* 改为 *ElementTree*。

对 python 包装器使用 *pkg_alternatives* 会失败，因为生成的脚本为：

    #! /usr/pkg/bin/python

    import os
    import sys

shell 脚本不能把另一个 shell 脚本用作解释器。目前可行的方法是手动创建 */usr/pkg/bin/python* 作为指向 */usr/pkg/bin/python2.6* 的符号链接。

### gtk+ {#gtk}

*gobject-introspection* 被列为依赖但可以避免。使用选项 *--disable-introspection* 避免错误：

    checking for gobject-introspection... yes
    ./configure: ${INTROSPECTION_GIRDIR/...}: Bad substitution
