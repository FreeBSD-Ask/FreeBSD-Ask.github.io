+++
title = "B.2.注意事项"
template = "page.html"
weight = 169
date = 2026-12-17T11:01:24+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/fu-lu-b-an-quan-jia-gu/b.2.-zhu-yi-shi-xiang.md"
nav_key = "netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/b.2.-zhu-yi-shi-xiang"
edit_path = "fu-lu-b-an-quan-jia-gu/b.2.-zhu-yi-shi-xiang.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "B.1.机制", path = "@/netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/b.1.-ji-zhi.md" }
next = { title = "B.3.审计系统", path = "@/netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/b.3.-shen-ji-xi-tong.md" }
font_preload = [5, 6, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "B.2.注意事项\nB.2.注意事项 { b 2 注意事项} B.2.1.PKGSRC MKPIE 的问题 { b 2 1 pkgsrc mkpie 的问题} B.2.1.1.软件包构建失败 { b 2 1 1 软件包构建失败} 启用该选项后，若干软件包可能构建失败。失败通常与构建库或可执行文件时缺少 编译标志有关（对于可执行文件，理想情况下应是 ）。该标志已经加入 ，但需要软件包真正支持它。 B.2.1.1.1.如何修复 { b 2 1 1 1 如何修复} 这些说明仅供参考；对许多软件包很可能需要逐个调整。 对于使用 Makefile 的软件包： 对于使用 Imakefile 的软件包： B.2.1.2.运行时崩溃 { b 2 1 2 运行时崩溃} 有些程序在构建为 PIE 后可能无法运行，或随机崩溃。大体有两种情形。这几乎总是因为程序中的缺陷因 ASLR 而暴露。 B.2.1.3.按软件包禁用 PKGSRC MKPIE { b 2 1 3 按软件包禁用 pkgsrc mkpie} 理想情况下，应修复软件包以兼容 MKPIE。但在某些情况下这非常困难，原因包括构建系统复杂、软件包使用非标准工具链，或编程语言的引导机制古怪。 要按软件包禁用 ，请在引入 bsd.prefs.mk 之前，在软件包的 Makefile 中设置 。 B.2.2.PKGSRC USE FORTIFY 的问题 { b 2 2 p\nB.2.注意事项 {#b-2-注意事项}\nB.2.1.PKGSRC_MKPIE 的问题 {#b-2-1-pkgsrc-mkpie-的问题}\nB.2.1.1.软件包构建失败 {#b-2-1-1-软件包构建失败}\nB.2.1.1.1.如何修复 {#b-2-1-1-1-如何修复}\nB.2.1.2.运行时崩溃 {#b-2-1-2-运行时崩溃}\nB.2.1.3.按软件包禁用 PKGSRC_MKPIE {#b-2-1-3-按软件包禁用-pkgsrc-mkpie}\nB.2.2.PKGSRC_USE_FORTIFY 的问题 {#b-2-2-pkgsrc-use-fortify-的问题}\nB.2.2.1.软件包构建失败 {#b-2-2-1-软件包构建失败}\nB.2.2.2.运行时崩溃 {#b-2-2-2-运行时崩溃}\nB.2.2.3.需要优化 {#b-2-2-3-需要优化}\nB.2.2.4.按软件包禁用 FORTIFY {#b-2-2-4-按软件包禁用-fortify}\nB.2.3.PKGSRC_USE_RELRO 的问题 {#b-2-3-pkgsrc-use-relro-的问题}\nB.2.3.1.性能影响 {#b-2-3-1-性能影响}\nB.2.3.2.运行时崩溃 {#b-2-3-2-运行时崩溃}\nB.2.3.3.按软件包禁用 RELRO {#b-2-3-3-按软件包禁用-relro}\nB.2.4.PKGSRC_USE_SSP 的问题 {#b-2-4-pkgsrc-use-ssp-的问题}\nB.2.4.1.软件包构建失败 {#b-2-4-1-软件包构建失败}\nB.2.4.2.运行时崩溃 {#b-2-4-2-运行时崩溃}\nB.2.4.3.性能影响 {#b-2-4-3-性能影响}\nB.2.4.4.按软件包禁用 SSP {#b-2-4-4-按软件包禁用-ssp}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# B.2.注意事项 {#b-2-注意事项}

## B.2.1.PKGSRC_MKPIE 的问题 {#b-2-1-pkgsrc-mkpie-的问题}

### B.2.1.1.软件包构建失败 {#b-2-1-1-软件包构建失败}

启用该选项后，若干软件包可能构建失败。失败通常与构建库或可执行文件时缺少 `-fPIC` 编译标志有关（对于可执行文件，理想情况下应是 `-fPIE`）。该标志已经加入 `CFLAGS`，但需要软件包真正支持它。

#### B.2.1.1.1.如何修复 {#b-2-1-1-1-如何修复}

这些说明仅供参考；对许多软件包很可能需要逐个调整。

对于使用 **Makefile** 的软件包：

```sh,label=sh
MAKE_FLAGS+=	CFLAGS=${CFLAGS:Q}
MAKE_FLAGS+=	LDFLAGS=${LDFLAGS:Q}
```

对于使用 **Imakefile** 的软件包：

```sh,label=sh
MAKE_FLAGS+=	CCOPTIONS=${CFLAGS:Q}
MAKE_FLAGS+=	LOCAL_LDFLAGS=${LDFLAGS:Q}
```

### B.2.1.2.运行时崩溃 {#b-2-1-2-运行时崩溃}

有些程序在构建为 PIE 后可能无法运行，或随机崩溃。大体有两种情形。这几乎总是因为程序中的缺陷因 ASLR 而暴露。

### B.2.1.3.按软件包禁用 PKGSRC_MKPIE {#b-2-1-3-按软件包禁用-pkgsrc-mkpie}

理想情况下，应修复软件包以兼容 MKPIE。但在某些情况下这非常困难，原因包括构建系统复杂、软件包使用非标准工具链，或编程语言的引导机制古怪。

要按软件包禁用 `PKGSRC_MKPIE`，请在引入 **bsd.prefs.mk** 之前，在软件包的 Makefile 中设置 `MKPIE_SUPPORTED= no`。

## B.2.2.PKGSRC_USE_FORTIFY 的问题 {#b-2-2-pkgsrc-use-fortify-的问题}

### B.2.2.1.软件包构建失败 {#b-2-2-1-软件包构建失败}

该特性利用预处理指令查找关键库调用的加固替代实现。有些程序因此可能构建失败；这通常发生在那些过度追求可移植性，或滥用标准库定义的程序中。

### B.2.2.2.运行时崩溃 {#b-2-2-2-运行时崩溃}

该特性可能导致某些程序崩溃，通常表明程序中确实存在缺陷。修复通常涉及修补原程序的源代码。

### B.2.2.3.需要优化 {#b-2-2-3-需要优化}

至少对 GCC 来说，只有在编译时应用优化，FORTIFY 才会生效。这意味着 `CFLAGS` 还应包含 `-O`、`-O2` 或其他优化级别。这无法轻易全局应用，因为有些软件包可能需要特定的优化级别。

### B.2.2.4.按软件包禁用 FORTIFY {#b-2-2-4-按软件包禁用-fortify}

> **注意**
>
> 不应通过禁用 FORTIFY 来绕过程序的运行时崩溃！这是非常糟糕的做法，会让你暴露于安全漏洞。

要按软件包禁用 FORTIFY，请在引入 **bsd.prefs.mk** 之前，在软件包的 Makefile 中设置以下内容：

```sh,label=sh
FORTIFY_SUPPORTED=	no
```

## B.2.3.PKGSRC_USE_RELRO 的问题 {#b-2-3-pkgsrc-use-relro-的问题}

### B.2.3.1.性能影响 {#b-2-3-1-性能影响}

为获得更好的保护，full RELRO 要求在程序启动时解析每个符号，而不是等到运行时需要才解析。这对使用大量符号或链接到暴露大量符号的库的程序影响更大。因此，守护进程或其他在后台运行的程序只在启动时受影响；运行时加载插件的程序在加载插件时受影响。

在现代硬件上，这种影响预计不会明显，某些情况下大型程序除外。

### B.2.3.2.运行时崩溃 {#b-2-3-2-运行时崩溃}

有些程序处理插件与依赖的方式与 RELRO 冲突：例如，用一个初始化例程列出所需的其他插件。在 full RELRO 下，缺失的符号会在初始化例程运行之前解析，动态加载器无法直接找到它们，因而中止。不幸的是，Xorg 正是这样加载其驱动的。这种情况下可以改用 partial RELRO。

### B.2.3.3.按软件包禁用 RELRO {#b-2-3-3-按软件包禁用-relro}

要按软件包禁用 RELRO，请在引入 **bsd.prefs.mk** 之前，在软件包的 Makefile 中设置以下内容：

```sh,label=sh
RELRO_SUPPORTED=	no
```

也可以通过把 `RELRO_SUPPORTED` 设为 `partial`，最多只启用 partial RELRO。

## B.2.4.PKGSRC_USE_SSP 的问题 {#b-2-4-pkgsrc-use-ssp-的问题}

### B.2.4.1.软件包构建失败 {#b-2-4-1-软件包构建失败}

该选项提供的栈溢出保护对某些程序不起作用。最常见的情形是程序在栈上分配变量，而大小在运行时确定。

### B.2.4.2.运行时崩溃 {#b-2-4-2-运行时崩溃}

同样，该特性可能导致某些程序通过 `SIGABRT` 崩溃，通常表明程序中确实存在缺陷。

在 NetBSD 上，会发送 `LOG_CRIT` 级别的 syslog 消息，并且默认追加到 **/var/log/messages**，例如：

```sh,label=sh
Jan  6 15:42:51 hostname -: hostname program - - - buffer overflow detected; terminated
```

（其中 `hostname` 是 [hostname(1)](https://man.netbsd.org/hostname.1) 的输出，`program` 是崩溃程序的 [basename(1)](https://man.netbsd.org/basename.1)）。

此时需要修补原程序。

通过以下方式重新构建软件包：

```sh,label=sh
% env CFLAGS=-g INSTALL_UNSTRIPPED=yes make replace
```

然后用调试器检查 coredump 的回溯，通过检查调用 `_chk()`（SSP）函数的栈帧，应能指出有问题的调用。

### B.2.4.3.性能影响 {#b-2-4-3-性能影响}

使用该特性时编译器会生成额外代码：进入和退出函数时执行缓冲区溢出检查，需要在栈上额外增加一个变量。也可以通过调整保护级别，只影响编译器认为更敏感的函数（使用 `-fstack-protector` 而不是 `-fstack-protector-all`）。

在现代硬件上，这种影响预计不会明显。但对运行速度有硬性要求的程序应避免使用该特性，或避免使用以此特性构建的库。

### B.2.4.4.按软件包禁用 SSP {#b-2-4-4-按软件包禁用-ssp}

> **注意**
>
> 不应通过禁用 SSP 来绕过程序的运行时崩溃！这是非常糟糕的做法，会让你暴露于安全漏洞。

要按软件包禁用 SSP，请在引入 **bsd.prefs.mk** 之前，在软件包的 Makefile 中设置以下内容：

```sh,label=sh
SSP_SUPPORTED=	no
```
