+++
title = "第 2 章 编程工具"
template = "page.html"
weight = 6
date = 2026-12-11T16:29:52+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/developers-handbook/edit/main/di-yi-bu-fen-ji-chu/di-2-zhang-bian-cheng-gong-ju.md"
nav_key = "developers-handbook/di-yi-bu-fen-ji-chu/di-2-zhang-bian-cheng-gong-ju"
edit_path = "di-yi-bu-fen-ji-chu/di-2-zhang-bian-cheng-gong-ju.md"
updated = "2026-12-11T16:29:52+08:00"
prev = { title = "第 1 章 简介", path = "@/developers-handbook/di-yi-bu-fen-ji-chu/di-1-zhang-jian-jie.md" }
next = { title = "第 3 章 安全编程", path = "@/developers-handbook/di-yi-bu-fen-ji-chu/di-3-zhang-an-quan-bian-cheng.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 2 章 编程工具\n第 2 章 编程工具 { 第 2 章 编程工具} 2.1. 概要 { 2 1 概要} 本章介绍如何使用 FreeBSD 自带的一些编程工具，其中大部分内容同样适用于许多其他版本的 UNIX®。本章 不会 尝试详细描述编码过程。大部分内容假设读者几乎没有或完全没有编程经验，不过希望大多数程序员仍能从中找到一些有价值的东西。 2.2. 引言 { 2 2 引言} FreeBSD 提供了一个出色的开发环境。C 和 C++ 编译器以及汇编器随基本系统一同提供，更不用说 和 这样的经典 UNIX® 工具了。如果这还不够，Ports 中还有更多编译器和解释器可供选择。下一节编程简介列出了其中一些可用的选项。FreeBSD 与 POSIX®、ANSI C 等标准以及自身的 BSD 传统高度兼容，因此你可以编写在多种平台上几乎无需修改即可编译和运行的应用程序。 然而，如果你以前从未在 UNIX® 平台上编写过程序，如此强大的功能起初可能会让人不知所措。本文档的目标是帮助你快速上手，而不深入涉及过于高深的话题。它的意图是为你提供足够的基础知识，使你能够大致理解相关文档。 本文档的大部分内容几乎不需要编程知识，不过它假设你具备基本的 UNIX® 使用能力，并且有学习的意愿！ 2.3. 编程简介 { 2 3 编程简介} 程序是一组指令，告诉计算机去做各种事情；有时它要执行的指令还取决于先前执行某条指令时发\n第 2 章 编程工具 {#第-2-章-编程工具}\n2.1. 概要 {#_2-1-概要}\n2.2. 引言 {#_2-2-引言}\n2.3. 编程简介 {#_2-3-编程简介}\n2.3.1. 解释器 {#_2-3-1-解释器}\n2.3.2. FreeBSD 提供的解释器 {#_2-3-2-freebsd-提供的解释器}\n2.3.3. 编译器 {#_2-3-3-编译器}\n2.4. 使用 `cc` 编译 {#_2-4-使用-cc-编译}\n2.4.1. 常见的 `cc` 查询和问题 {#_2-4-1-常见的-cc-查询和问题}\n2.4.1.1. 我编译了一个名为 foobar.c 的文件，却找不到名为 foobar 的可执行文件。它去哪了？ {#_2-4-1-1-我编译了一个名为-foobar-c-的文件-却找不到名为-foobar-的可执行文件。它去哪了}\n2.4.1.2. 好吧，我有一个名为 foobar 的可执行文件，运行 `ls` 时能看到它，可在命令提示符下输入 foobar 时，它却说没有这个文件。为什么找不到它？ {#_2-4-1-2-好吧-我有一个名为-foobar-的可执行文件-运行-ls-时能看到它-可在命令提示符下输入-foobar-时-它却说没有这个文件。为什么找不到它}\n2.4.2. 我把可执行文件命名为 test，但运行时什么也没发生。这是怎么回事？ {#_2-4-2-我把可执行文件命名为-test-但运行时什么也没发生。这是怎么回事}\n2.4.2.1. 我编译了程序，起初似乎一切正常，接着出现一个错误，说什么 core dumped。那是什么意思？ {#_2-4-2-1-我编译了程序-起初似乎一切正常-接着出现一个错误-说什么-core-dumped。那是什么意思}\n2.4.2.2. 有意思，可我现在该做什么？ {#_2-4-2-2-有意思-可我现在该做什么}\n2.4.2.3. 我的程序 core dump 时，说到了 segmentation fault。那是什么？ {#_2-4-2-3-我的程序-core-dump-时-说到了-segmentation-fault。那是什么}\n2.4.2.4. 有时我得到 core dump 时，它说是 bus error。我的 UNIX® 书上说这意味着硬件问题，可电脑看起来还在正常工作。这是真的吗？ {#_2-4-2-4-有时我得到-core-dump-时-它说是-bus-error。我的-unix®-书上说这意味着硬件问题-可电脑看起来还在正常工作。这是真的吗}\n2.4.2.5. 这个 core dump 的事听起来挺有用，如果我能在需要时让它发生就好了。我能这样做吗，还是只能等出错？ {#_2-4-2-5-这个-core-dump-的事听起来挺有用-如果我能在需要时让它发生就好了。我能这样做吗-还是只能等出错}\n2.5. Make {#_2-5-make}\n2.5.1. 什么是 `make`？ {#_2-5-1-什么是-make}\n2.5.2. 使用 `make` 的示例 {#_2-5-2-使用-make-的示例}\n2.5.3. Make 与包含文件 {#_2-5-3-make-与包含文件}\n2.5.4. FreeBSD Makefile {#_2-5-4-freebsd-makefile}\n2.5.5. `make` 的更高级用法 {#_2-5-5-make-的更高级用法}\n2.6. 调试 {#_2-6-调试}\n2.6.1. 可用调试器简介 {#_2-6-1-可用调试器简介}\n2.6.2. 使用 lldb {#_2-6-2-使用-lldb}\n2.6.2.1. 启动 lldb {#_2-6-2-1-启动-lldb}\n2.6.2.2. 使用 lldb 运行程序 {#_2-6-2-2-使用-lldb-运行程序}\n2.6.2.3. 使用 lldb 检查 core 文件 {#_2-6-2-3-使用-lldb-检查-core-文件}\n2.6.2.4. 使用 lldb 附加到正在运行的程序 {#_2-6-2-4-使用-lldb-附加到正在运行的程序}\n2.6.3. 使用 LLDB 进行远程调试 {#_2-6-3-使用-lldb-进行远程调试}\n2.6.4. 使用 gdb {#_2-6-4-使用-gdb}\n2.6.4.1. 启动 gdb {#_2-6-4-1-启动-gdb}\n2.6.4.2. 使用 gdb 运行程序 {#_2-6-4-2-使用-gdb-运行程序}\n2.6.4.3. 使用 gdb 检查 core 文件 {#_2-6-4-3-使用-gdb-检查-core-文件}\n2.6.4.4. 使用 gdb 附加到正在运行的程序 {#_2-6-4-4-使用-gdb-附加到正在运行的程序}\n2.7. 使用 Emacs 作为开发环境 {#_2-7-使用-emacs-作为开发环境}\n2.7.1. Emacs {#_2-7-1-emacs}\n2.7.2. 配置 Emacs {#_2-7-2-配置-emacs}\n2.7.3. 一个示例 **.emacs** {#_2-7-3-一个示例-emacs}\n2.7.4. 扩展 Emacs 能理解的语言范围 {#_2-7-4-扩展-emacs-能理解的语言范围}\ncp /usr/ports/lang/whizbang/work/misc/whizbang.el /usr/local/share/emacs/site-lisp\n2.8. 进一步阅读 {#_2-8-进一步阅读}\nFreeBSD 开发者手册\n目录\n商标\n概述\n第 1 章 简介\n第 2 章 编程工具\n第 3 章 安全编程\n第 4 章 本地化和国际化——L10N 和 I18N\n第 5 章 源代码树准则与规范\n第 6 章 回归测试与性能测试\n第 7 章 套接字\n第 8 章 IPv6 内部实现\n第 9 章 构建和安装 FreeBSD 内核\n第 10 章 内核调试\n参考文献"
+++
# 第 2 章 编程工具 {#第-2-章-编程工具}

## 2.1. 概要 {#_2-1-概要}

本章介绍如何使用 FreeBSD 自带的一些编程工具，其中大部分内容同样适用于许多其他版本的 UNIX®。本章**不会**尝试详细描述编码过程。大部分内容假设读者几乎没有或完全没有编程经验，不过希望大多数程序员仍能从中找到一些有价值的东西。

## 2.2. 引言 {#_2-2-引言}

FreeBSD 提供了一个出色的开发环境。C 和 C++ 编译器以及汇编器随基本系统一同提供，更不用说 `sed` 和 `awk` 这样的经典 UNIX® 工具了。如果这还不够，Ports 中还有更多编译器和解释器可供选择。下一节[编程简介](https://docs.freebsd.org/en/books/developers-handbook/tools/#tools-programming)列出了其中一些可用的选项。FreeBSD 与 POSIX®、ANSI C 等标准以及自身的 BSD 传统高度兼容，因此你可以编写在多种平台上几乎无需修改即可编译和运行的应用程序。

然而，如果你以前从未在 UNIX® 平台上编写过程序，如此强大的功能起初可能会让人不知所措。本文档的目标是帮助你快速上手，而不深入涉及过于高深的话题。它的意图是为你提供足够的基础知识，使你能够大致理解相关文档。

本文档的大部分内容几乎不需要编程知识，不过它假设你具备基本的 UNIX® 使用能力，并且有学习的意愿！

## 2.3. 编程简介 {#_2-3-编程简介}

程序是一组指令，告诉计算机去做各种事情；有时它要执行的指令还取决于先前执行某条指令时发生了什么。本节概述你可以下达这些指令（通常称为“命令”）的两种主要方式。一种方式使用*解释器*，另一种使用*编译器*。由于人类语言对计算机来说过于复杂，难以无歧义地理解，因此命令通常以专门为此设计的某种语言编写。

### 2.3.1. 解释器 {#_2-3-1-解释器}

使用解释器时，语言本身就是一个环境，你在提示符下输入命令，由这个环境为你执行。对于较复杂的程序，你可以把命令写进一个文件，再让解释器加载该文件并执行其中的命令。如果出现错误，许多解释器会把你带入调试器，帮助你定位问题。

这种方式的好处在于你能立即看到命令的执行结果，错误也可以迅速修正。最大的缺点出现在你想与他人分享程序的时候：对方必须拥有相同的解释器，或者你得想办法把它提供给对方，而对方还要懂得如何使用它。此外，用户若按错键就被扔进调试器，恐怕也不会太开心！从性能角度看，解释器可能占用大量内存，生成的代码效率通常也不如编译器。

在我看来，如果你此前从未编写过程序，那么解释型语言是最好的入门方式。这类环境的典型代表是 Lisp、Smalltalk、Perl 和 Basic 等语言。也可以说，UNIX® 的 shell（`sh`、`csh`）本身就是一种解释器，事实上很多人确实会编写 shell“脚本”，来协助完成机器上的各种“杂务”。确实，UNIX® 最初的理念之一就是提供大量小型实用程序，让它们能在 shell 脚本中组合起来完成有用的任务。

### 2.3.2. FreeBSD 提供的解释器 {#_2-3-2-freebsd-提供的解释器}

下面列出可从 FreeBSD Ports Collection 获取的一些解释器，并简要讨论几种较为流行的解释型语言。

关于如何从 Ports Collection 获取并安装应用程序，可参阅手册中的 [Ports 部分](https://docs.freebsd.org/en/books/handbook/#ports-using)。

**BASIC** 是 Beginner's All-purpose Symbolic Instruction Code 的缩写。它诞生于 20 世纪 50 年代，用于教授大学生编程；到 20 世纪 80 年代，每台像样的个人计算机都配备了 BASIC，因而它成为许多程序员的第一门编程语言。它也是 Visual Basic 的基础。

Bywater Basic 解释器可在 Ports Collection 中以包 [lang/bwbasic](https://cgit.freebsd.org/ports/tree/lang/bwbasic/) 找到，Phil Cockroft 编写的 Basic 解释器（原称 Rabbit Basic）则以包 [lang/pbasic](https://cgit.freebsd.org/ports/tree/lang/pbasic/) 提供。

**Lisp** 是 20 世纪 50 年代末期作为当时流行的“数值计算”语言的替代品而开发的。Lisp 不基于数字，而是基于列表；事实上，其名称就是“List Processing”（列表处理）的缩写。它在人工智能（AI）领域非常流行。

Lisp 是一种极其强大而精巧的语言，但也可能显得庞大而笨重。

FreeBSD 的 Ports Collection 中提供了多种可在 UNIX® 系统上运行的 Lisp 实现。Bruno Haible 和 Michael Stoll 编写的 CLISP 以包 [lang/clisp](https://cgit.freebsd.org/ports/tree/lang/clisp/) 提供。一个更简单的 Lisp 实现 SLisp 以包 [lang/slisp](https://cgit.freebsd.org/ports/tree/lang/slisp/) 提供。

**Perl** 在系统管理员中非常流行，用于编写脚本；它也常用于万维网服务器上编写 CGI 脚本。

Perl 在所有 FreeBSD 发行版的 Ports Collection 中都以包 [lang/perl5.36](https://cgit.freebsd.org/ports/tree/lang/perl5.36/) 提供。

**Scheme** 是 Lisp 的一个方言，比 Common Lisp 更紧凑、更清晰。它在大学里很受欢迎，因为它足够简单，可以作为本科生的第一门语言来教授，同时抽象层次又足够高，可用于研究工作。

Scheme 可从 Ports Collection 中获取，Elk Scheme 解释器对应的包是 [lang/elk](https://cgit.freebsd.org/ports/tree/lang/elk/)。MIT Scheme 解释器位于包 [lang/mit-scheme](https://cgit.freebsd.org/ports/tree/lang/mit-scheme/) 中，SCM Scheme 解释器位于包 [lang/scm](https://cgit.freebsd.org/ports/tree/lang/scm/) 中。

**Lua** 是一种轻量级的可嵌入脚本语言。它具有广泛的平台可移植性，结构也相对简单。Lua 可在 Ports Collection 中以包 [lang/lua54](https://cgit.freebsd.org/ports/tree/lang/lua54/) 获取。它还作为 **/usr/libexec/flua** 包含在基础系统中，供基础系统组件使用。第三方软件不应依赖 **flua**。

**Python** 是一种面向对象的解释型语言。它的支持者认为，它是最适合入门编程的语言之一，因为它相对容易上手，但与其他常用于开发大型复杂应用的流行解释型语言相比并不逊色（Perl 和 Tcl 是另外两种常用于此类任务的语言）。

Python 的最新版本可从 Ports Collection 中以包 [lang/python](https://cgit.freebsd.org/ports/tree/lang/python/) 获取。

**Ruby** 是一种解释型的纯面向对象编程语言。它因语法易于理解、编写代码灵活，以及能够轻松开发和维护大型复杂程序而广受欢迎。

Ruby 可从 Ports Collection 中以包 [lang/ruby32](https://cgit.freebsd.org/ports/tree/lang/ruby32/) 获取。

**Tcl 和 Tk**：Tcl 是一种可嵌入的解释型语言，因能移植到众多平台而得到广泛应用并流行起来。它既可用于快速编写小型原型应用，也可与 Tk（一个图形用户界面工具包）结合，开发功能完备的程序。

FreeBSD 提供多个版本的 Tcl 作为 Port。最新版本 Tcl 8.7 可在包 [lang/tcl87](https://cgit.freebsd.org/ports/tree/lang/tcl87/) 中找到。

### 2.3.3. 编译器 {#_2-3-3-编译器}

编译器的运作方式相当不同。首先，你用编辑器把代码写入一个或多个文件。然后运行编译器，看它是否接受你的程序。如果没有编译通过，咬紧牙关回到编辑器修改；如果编译通过并生成了程序，你可以在 shell 命令提示符下运行它，或者在调试器中运行，看看它能否正常工作。

显然，这种方式不像使用解释器那样直接。然而，它让你能完成许多用解释器很难甚至不可能完成的事情，比如编写与操作系统紧密交互的代码——甚至编写你自己的操作系统！如果你需要编写非常高效的代码，它也同样有用，因为编译器可以从容地花时间优化代码，而这在解释器中是无法接受的。此外，分发为编译器编写的程序通常比为解释器编写的程序更简单——你只需给对方一份可执行文件的副本，前提是对方使用与你相同的操作系统。^\[[1](https://docs.freebsd.org/en/books/developers-handbook/tools/#_footnotedef_1 "查看脚注。")]^

由于使用多个彼此独立的程序进行“编辑-编译-运行-调试”的循环相当繁琐，许多商业编译器厂商推出了集成开发环境（简称 IDE）。FreeBSD 的基础系统中不包含 IDE，但 Ports Collection 中提供了包 [devel/kdevelop](https://cgit.freebsd.org/ports/tree/devel/kdevelop/)，也有不少人用 Emacs 来担当这一角色。关于如何把 Emacs 用作 IDE，请参见[使用 Emacs 作为开发环境](https://docs.freebsd.org/en/books/developers-handbook/tools/#emacs)。

## 2.4. 使用 `cc` 编译 {#_2-4-使用-cc-编译}

本节讨论随 FreeBSD 基础系统安装、用于 C 和 C++ 的 clang 编译器。Clang 以 `cc` 的名义安装；GNU 编译器 [lang/gcc](https://cgit.freebsd.org/ports/tree/lang/gcc/) 则可在 Ports Collection 中获取。使用解释器生成程序的细节因解释器而异，通常在其文档和在线帮助中有详细说明。

一旦你写出了自己的杰作，下一步就是把它转换成某种（但愿！）能在 FreeBSD 上运行的东西。这通常涉及几个步骤，每一步都由一个独立的程序完成。

1. 预处理源代码，去除注释，并执行其他操作，例如在 C 中展开宏。
2. 检查代码的语法，看你是否遵守了语言的规则。如果没有，它会报错！
3. 把源代码转换为汇编语言——这非常接近机器码，但仍可被人理解。据说是这样。
4. 把汇编语言转换为机器码——没错，这里说的就是比特和字节，1 和 0。
5. 检查你是否以一致的方式使用了函数、全局变量这类东西。例如，如果你调用了一个不存在的函数，它会报错。
6. 如果你试图从多个源代码文件生成可执行文件，就要弄清楚如何把它们拼装在一起。
7. 弄清楚如何生成某个能被系统运行时加载器载入内存并运行的东西。
8. 最后，把可执行文件写入文件系统。

“编译”一词通常只指第 1 到第 4 步——其余步骤称为*链接*。有时第 1 步称为*预处理*，第 3 至 4 步称为*汇编*。

幸运的是，几乎所有细节都对你隐藏了，因为 `cc` 是一个前端程序，为你管理如何以正确的参数调用上述这些程序；只要输入

```sh,label=sh
% cc foobar.c
```

就能让 **foobar.c** 经过上述全部步骤完成编译。如果你有不止一个文件要编译，只需这样做：

```sh,label=sh
% cc foo.c bar.c
```

请注意，语法检查仅仅是检查语法。它不会检查你可能犯下的任何逻辑错误，比如让程序陷入死循环，或者在你本想使用二分排序时却用了冒泡排序。^\[[2](https://docs.freebsd.org/en/books/developers-handbook/tools/#_footnotedef_2 "查看脚注。")]^

`cc` 的选项多得数不清，全部都在手册页里。下面列出几个最重要的选项，并附上用法示例。

`-o _filename_`：
指定输出文件的名称。如果不使用这个选项，`cc` 会生成一个名为 **a.out** 的可执行文件。^\[[3](https://docs.freebsd.org/en/books/developers-handbook/tools/#_footnotedef_3 "查看脚注。")]^

```sh,label=sh
% cc foobar.c               可执行文件是 a.out
% cc -o foobar foobar.c     可执行文件是 foobar
```

`-c`：
只编译文件，不做链接。对于只想检查语法的玩具程序，或者当你使用 **Makefile** 时，这种做法很有用。

```sh,label=sh
% cc -c foobar.c
```

这会生成一个名为 **foobar.o** 的*目标文件*（不是可执行文件）。它可以与其他目标文件一起链接成可执行文件。

`-g`：
生成可执行文件的调试版本。这会让编译器把“哪一行源代码对应哪一次函数调用”的信息写入可执行文件。调试器可以利用这些信息，在你单步执行程序时显示源代码，这*非常*有用；缺点是这些额外信息会让程序变得大得多。通常的做法是，在开发程序期间用 `-g` 编译，等你确信它工作正常后，再不带 `-g` 编译一个“发布版本”。

```sh,label=sh
% cc -g foobar.c
```

这会生成程序的调试版本。^\[[4](https://docs.freebsd.org/en/books/developers-handbook/tools/#_footnotedef_4 "查看脚注。")]^

`-O`：
生成可执行文件的优化版本。编译器会执行各种巧妙的处理，力图生成比普通版本运行得更快的可执行文件。你可以在 `-O` 后面加上一个数字来指定更高的优化等级，但这往往会暴露出编译器优化器中的 bug。

```sh,label=sh
% cc -O -o foobar foobar.c
```

这会生成优化版的 **foobar**。

下面三个标志会强制 `cc` 检查你的代码是否符合相关的国际标准，这一标准常被称为 ANSI 标准，尽管严格来说它是一项 ISO 标准。

`-Wall`：
启用 `cc` 作者认为值得启用的所有警告。尽管名字如此，它并不会启用 `cc` 能产生的全部警告。

`-ansi`：
关闭 `cc` 提供的大部分（但不是全部）非 ANSI C 特性。尽管名字如此，它并不能严格保证你的代码一定符合标准。

`-pedantic`：
关闭 `cc` 的*全部*非 ANSI C 特性。

没有这些标志时，`cc` 会允许你使用它对标准所作的一些非标准扩展。其中有些非常有用，但无法在其他编译器上工作——事实上，标准的主要目的之一，就是让人们写出能在任何系统上的任何编译器中工作的代码。这被称为*可移植代码*。

一般来说，你应该尽量让代码具有可移植性，否则日后为了让它能在别处工作，你可能不得不完全重写程序——谁又知道几年后你会用到什么呢？

```sh,label=sh
% cc -Wall -ansi -pedantic -o foobar foobar.c
```

这会在检查 **foobar.c** 是否符合标准后，生成一个名为 **foobar** 的可执行文件。

`-l__library__`：
指定在链接时使用的函数库。

最常见的例子是编译一个使用了 C 中某些数学函数的程序。与大多数其他平台不同，这些函数位于一个独立于标准 C 库的库中，你必须告诉编译器把它加进来。

规则是：如果库名为 **libsomething.a**，你就给 `cc` 传入 `-l__something__` 参数。例如，数学库是 **libm.a**，因此你要给 `cc` 传入 `-lm`。关于数学库一个常见的“坑”是，它必须是命令行中最后一个库。

```sh,label=sh
% cc -o foobar foobar.c -lm
```

这会把数学库函数链接进 **foobar**。

如果你要编译 C++ 代码，请使用 `c++`。在 FreeBSD 上，`c++` 也可以作为 `clang++` 调用。

```sh,label=sh
% c++ -o foobar foobar.cc
```

这会从 C++ 源文件 **foobar.cc** 生成一个可执行文件 **foobar**。

### 2.4.1. 常见的 `cc` 查询和问题 {#_2-4-1-常见的-cc-查询和问题}

#### 2.4.1.1. 我编译了一个名为 foobar.c 的文件，却找不到名为 foobar 的可执行文件。它去哪了？ {#_2-4-1-1-我编译了一个名为-foobar-c-的文件-却找不到名为-foobar-的可执行文件。它去哪了}

记住，除非你另行指定，否则 `cc` 会把可执行文件命名为 **a.out**。请使用 `-o _filename_` 选项：

```sh,label=sh
% cc -o foobar foobar.c
```

#### 2.4.1.2. 好吧，我有一个名为 foobar 的可执行文件，运行 `ls` 时能看到它，可在命令提示符下输入 foobar 时，它却说没有这个文件。为什么找不到它？ {#_2-4-1-2-好吧-我有一个名为-foobar-的可执行文件-运行-ls-时能看到它-可在命令提示符下输入-foobar-时-它却说没有这个文件。为什么找不到它}

与 MS-DOS® 不同，UNIX® 在查找你要运行的可执行文件时，不会在当前目录中查找，除非你明确告诉它。请输入 `./foobar`，它的意思是“运行当前目录下名为 **foobar** 的文件”。

### 2.4.2. 我把可执行文件命名为 test，但运行时什么也没发生。这是怎么回事？ {#_2-4-2-我把可执行文件命名为-test-但运行时什么也没发生。这是怎么回事}

大多数 UNIX® 系统在 **/usr/bin** 中都有一个名为 `test` 的程序，shell 会先找到它，然后才去检查当前目录。你可以输入：

```sh,label=sh
% ./test
```

或者给你的程序取个更好的名字！

#### 2.4.2.1. 我编译了程序，起初似乎一切正常，接着出现一个错误，说什么 core dumped。那是什么意思？ {#_2-4-2-1-我编译了程序-起初似乎一切正常-接着出现一个错误-说什么-core-dumped。那是什么意思}

*core dump* 这个名字可以追溯到 UNIX® 的早期，当时机器使用磁芯内存（core memory）来存储数据。基本上，如果程序在某些条件下失败，系统就会把磁芯内存的内容写入磁盘上一个名为 **core** 的文件，程序员随后可以仔细研究它，找出出错的原因。

#### 2.4.2.2. 有意思，可我现在该做什么？ {#_2-4-2-2-有意思-可我现在该做什么}

用调试器分析 core 文件（参见[调试](https://docs.freebsd.org/en/books/developers-handbook/tools/#debugging)）。

#### 2.4.2.3. 我的程序 core dump 时，说到了 segmentation fault。那是什么？ {#_2-4-2-3-我的程序-core-dump-时-说到了-segmentation-fault。那是什么}

这基本上意味着你的程序试图对内存执行某种非法操作；UNIX® 的设计目的就是保护操作系统和其他程序免受行为异常的程序侵害。

常见的原因包括：

* 试图写入一个 NULL 指针，例如：

```c,label=c
  char *foo = NULL;
  strcpy(foo, "bang!");
```

* 使用一个未经初始化的指针，例如：

```c,label=c
  char *foo;
  strcpy(foo, "bang!");
```

  这个指针会带有一个随机值，运气好的话，它会指向一块你的程序无权访问的内存区域，内核会在程序造成任何破坏之前把它杀掉。运气不好的话，它会指向你自己程序内部的某处，破坏你的某个数据结构，让程序莫名其妙地失败。

* 试图访问数组末尾之外的元素，例如：

```c,label=c
  int bar[20];
  bar[27] = 6;
```

* 试图往只读内存中写入内容，例如：

```c,label=c
  char *foo = "My string";
  strcpy(foo, "bang!");
```

  UNIX® 编译器常常把 `"My string"` 这样的字符串字面量放在内存的只读区域。

* 对 `malloc()` 和 `free()` 乱来，例如：

```c,label=c
  char bar[80];
  free(bar);
```

  或者：

```c,label=c
  char *foo = malloc(27);
  free(foo);
  free(foo);
```

犯下其中任何一种错误并不一定会导致出错，但它们始终是糟糕的做法。有些系统和编译器比其他的更宽容，这就是为什么在一个系统上运行良好的程序，拿到另一个系统上却可能崩溃。

#### 2.4.2.4. 有时我得到 core dump 时，它说是 bus error。我的 UNIX® 书上说这意味着硬件问题，可电脑看起来还在正常工作。这是真的吗？ {#_2-4-2-4-有时我得到-core-dump-时-它说是-bus-error。我的-unix®-书上说这意味着硬件问题-可电脑看起来还在正常工作。这是真的吗}

不，幸运的话并非如此（当然，除非你真的有硬件问题……）。这通常只是另一种说法，表示你以一种不应该的方式访问了内存。

#### 2.4.2.5. 这个 core dump 的事听起来挺有用，如果我能在需要时让它发生就好了。我能这样做吗，还是只能等出错？ {#_2-4-2-5-这个-core-dump-的事听起来挺有用-如果我能在需要时让它发生就好了。我能这样做吗-还是只能等出错}

当然可以。只要切换到另一个控制台或 xterm，执行

```sh,label=sh
% ps
```

找出你程序的进程 ID，然后执行

```sh,label=sh
% kill -ABRT pid
```

其中 `_pid_` 就是你查到的进程 ID。

例如，如果你的程序卡在死循环里，这很有用。如果你的程序恰好捕获了 SIGABRT，还有另外几个信号也有类似的效果。

另外，你也可以在程序内部通过调用 `abort()` 函数来创建 core dump。更多信息请参阅 [abort(3)](https://man.freebsd.org/cgi/man.cgi?query=abort&sektion=3&format=html) 手册页。

如果你想从程序外部创建 core dump，又不希望进程终止，可以使用 `gcore` 程序。更多信息请参阅 [gcore(1)](https://man.freebsd.org/cgi/man.cgi?query=gcore&sektion=1&format=html) 手册页。

## 2.5. Make {#_2-5-make}

### 2.5.1. 什么是 `make`？ {#_2-5-1-什么是-make}

当你处理只有一两个源文件的简单程序时，输入

```sh,label=sh
% cc file1.c file2.c
```

还不算太糟，但文件一多，这件事很快会变得非常繁琐——而且编译本身也可能要花不少时间。

绕开这个问题的一种办法是使用目标文件，只在源代码发生变化时重新编译相应的源文件。于是我们可以写出类似这样的命令：

```sh,label=sh
% cc file1.o file2.o … file37.c …
```

前提是自上次编译以来，我们改动了 **file37.c**，而其他文件都没有变。这或许能大幅加快编译速度，却没有解决输入命令的问题。

或者，我们可以写一个 shell 脚本来解决输入问题，但那样它必须重新编译全部内容，在大型项目中效率极低。

那如果我们有几百个源文件散落各处呢？如果我们处在一个团队中，而其他人忘了告诉我们：他们改动了我们所用到的某个源文件呢？

或许我们可以把这两种做法结合起来，写一个 shell 脚本，其中包含某种“魔法规则”，用来判断什么时候该编译某个源文件。现在我们所需的，就是一个能读懂这些规则的程序，因为这些规则对 shell 来说有点太复杂了。

这个程序就是 `make`。它读取一个称为 *makefile* 的文件，该文件告诉它各个文件之间如何相互依赖，再由它算出哪些文件需要重新编译、哪些不需要。例如，某条规则可以写成这样：“如果 **fromboz.o** 比 **fromboz.c** 旧，就说明有人改过 **fromboz.c**，因此它需要重新编译。”makefile 中还包含告诉 make *如何*重新编译源文件的规则，这使它成为一个强大得多的工具。

makefile 通常与其适用的源文件放在同一目录下，可以命名为 **makefile**、**Makefile** 或 **MAKEFILE**。大多数程序员使用 **Makefile** 这个名字，因为它会排在目录列表的靠前位置，很容易被看到。^\[[5](https://docs.freebsd.org/en/books/developers-handbook/tools/#_footnotedef_5 "查看脚注。")]^

### 2.5.2. 使用 `make` 的示例 {#_2-5-2-使用-make-的示例}

下面是一个非常简单的 makefile：

```make,label=make
foo: foo.c
	cc -o foo foo.c
```

它由两行组成：一行是依赖关系行，另一行是创建行。

这里的依赖关系行由程序名（称为*目标*）、一个冒号、一些空白字符，以及源文件名依次构成。当 `make` 读到这一行时，它会查看 **foo** 是否存在；如果存在，就把 **foo** 最后修改的时间与 **foo.c** 最后修改的时间相比较。如果 **foo** 不存在，或者比 **foo.c** 旧，它就会去看创建行，弄清该做什么。换句话说，这就是判断何时需要重新编译 **foo.c** 的规则。

创建行以一个制表符开始（按下 Tab 键），随后是你在命令提示符下创建 **foo** 时会输入的命令。如果 **foo** 已过期或不存在，`make` 就会执行这条命令来创建它。换句话说，这就是告诉 make 如何重新编译 **foo.c** 的规则。

因此，当你输入 `make` 时，它会确保 **foo** 相对于你对 **foo.c** 的最新改动是最新的。这一原理可以推广到拥有数百个目标的 **Makefile**——事实上，在 FreeBSD 上，只要在 src 树的顶层目录中输入 `make buildworld buildkernel`，就能编译整个操作系统。

makefile 还有一个有用的特性：目标不一定非得是程序。例如，我们可以有一个像这样的 makefile：

```make,label=make
foo: foo.c
	cc -o foo foo.c

install:
	cp foo /home/me
```

我们可以通过输入下面的命令来告诉 make 我们想要构建哪个目标：

```sh,label=sh
% make target
```

这样 `make` 就只会查看那个目标，忽略其他目标。例如，对上面的 makefile 输入 `make foo`，make 会忽略 `install` 目标。

如果只输入 `make`，make 总是会查看第一个目标，然后停下来，不再看其他目标。所以在这里输入 `make`，它会径直处理 `foo` 目标，必要时重新编译 **foo**，然后停下，不会再处理 `install` 目标。

请注意，`install` 目标实际上不依赖任何东西！这意味着，当我们通过输入 `make install` 试图构建该目标时，它下面那行的命令总会被执行。在这个例子里，它会把 **foo** 复制到用户的主目录中。这常被应用程序的 makefile 采用，使得应用在正确编译后能被安装到正确的目录中。

这个话题讲起来有点让人糊涂。如果你不太理解 `make` 是如何工作的，最好的办法是写一个像 “hello world” 这样的小程序，再配上如上所示的 makefile，动手实验一番。接着再进一步，尝试使用多个源文件，或者让源文件包含一个头文件。`touch` 在这里非常有用——它能在你不用编辑文件的情况下改变文件的时间戳。

### 2.5.3. Make 与包含文件 {#_2-5-3-make-与包含文件}

C 代码常常以一系列要包含的文件开头，例如 stdio.h。其中有些是系统包含文件，有些则来自你当前正在处理的项目：

```c,label=c
#include <stdio.h>
#include "foo.h"

int main(....
```

为确保一旦 **foo.h** 发生变化该文件就重新编译，你必须在 **Makefile** 里把它加上：

```make,label=make
foo: foo.c foo.h
```

一旦项目变大，你自己需要维护的包含文件越来越多，跟踪所有包含文件以及依赖于它们的文件就会变成一件苦差事。如果你改动了某个包含文件，却忘记重新编译所有依赖于它的文件，后果将会是灾难性的。`clang` 有一个选项可以分析你的文件，并生成一份包含文件及其依赖关系的清单：`-MM`。

如果你把下面这段加入 **Makefile**：

```make,label=make
depend:
	cc -E -MM *.c > .depend
```

然后运行 `make depend`，就会生成 **.depend** 文件，其中列出目标文件、C 文件以及包含文件的依赖关系：

```make,label=make
foo.o: foo.c foo.h
```

如果你改动了 **foo.h**，下次运行 `make` 时，所有依赖于 **foo.h** 的文件都会重新编译。

每次给自己的某个文件添加包含文件时，都别忘了运行 `make depend`。

### 2.5.4. FreeBSD Makefile {#_2-5-4-freebsd-makefile}

makefile 有可能写得相当复杂。幸运的是，像 FreeBSD 这样基于 BSD 的系统自带了一些非常强大的 makefile。一个很好的例子就是 FreeBSD 的 Ports 系统。下面是一个典型 Port 的 **Makefile** 的核心部分：

```make,label=make
MASTER_SITES=   ftp://freefall.cdrom.com/pub/FreeBSD/LOCAL_PORTS/
DISTFILES=      scheme-microcode+dist-7.3-freebsd.tgz

.include <bsd.port.mk>
```

现在，如果我们进入这个 Port 的目录并输入 `make`，会发生以下事情：

1. 系统会检查该 Port 的源代码是否已经在系统中。
2. 如果不在，就会建立一条连接到 MASTER_SITES 中 URL 的 FTP 连接，以下载源代码。
3. 计算源代码的校验和，并将其与某个已知良品副本的校验和进行比较，以确保源代码在传输过程中没有损坏。
4. 应用为使源代码能在 FreeBSD 上工作而需要的任何改动——这称为 *patch*（打补丁）。
5. 完成源代码所需的任何特殊配置。（许多 UNIX® 程序发行包会试图判断自己正在哪个版本的 UNIX® 上编译，以及有哪些可选的 UNIX® 特性可用——在 FreeBSD Ports 的场景中，正是这里把相关信息提供给它们。）
6. 编译程序的源代码。实际上，我们会切换到源代码解包后的目录并执行 `make`——程序自带的 makefile 拥有构建该程序所需的信息。
7. 现在我们有了程序的已编译版本。如果愿意，此刻就可以测试它；当我们对它有了信心，可以输入 `make install`。这会把程序及其所需的任何支持文件复制到正确的位置；同时还会在 `package database`（包数据库）中做一条记录，以便日后如果我们改变主意，可以轻松卸载这个 Port。

我想你现在会同意，对一个只有四行的脚本来说，这相当了不起！

秘诀就在最后一行，它告诉 `make` 去查看名为 **bsd.port.mk** 的系统 makefile。这一行很容易被忽视，但所有巧妙的功能都出自这里——有人写好了一个 makefile，告诉 `make` 去完成上述所有事情（再加上若干我没提到的其他事情，包括处理可能出现的任何错误），而任何人只要在自己的 makefile 中写上一行，就能用上这些功能！

如果你想看看这些系统 makefile，它们位于 **/usr/share/mk**，但最好等你对 makefile 有了一些实践之后再看，因为它们非常复杂（如果你真去看了，记得手边备上一壶浓咖啡！）

### 2.5.5. `make` 的更高级用法 {#_2-5-5-make-的更高级用法}

`Make` 是一个非常强大的工具，能做的事远不止上面那个简单示例所示。遗憾的是，`make` 有若干个不同版本，它们之间差异很大。了解它们能做什么的最好办法，大概是去读文档——希望这个引言已经为你打下了基础，让你能够这样做。[make(1)](https://man.freebsd.org/cgi/man.cgi?query=make&sektion=1&format=html) 手册页对变量、参数以及如何使用 make 作了全面的讨论。

Ports 中的许多应用使用 GNU make，它有一套非常好的“info”页面。如果你安装了其中任何一个 Port，GNU make 就会作为 `gmake` 被自动安装。它本身也作为一个 Port 和包单独提供。

要查看 GNU make 的 info 页面，你需要编辑 **/usr/local/info** 目录中的 **dir** 文件，为它添加一条条目。这涉及往文件中加入类似下面的一行：

```ini,label=ini
 * Make: (make).                 The GNU Make utility.
```

一旦你完成了这一步，就可以输入 `info`，然后从菜单里选择 **make**（或者在 Emacs 中执行 `C-h i`）。

## 2.6. 调试 {#_2-6-调试}

### 2.6.1. 可用调试器简介 {#_2-6-1-可用调试器简介}

使用调试器可以在更加可控的环境下运行程序。通常，你可以逐行执行程序、查看变量的值、修改变量、告诉调试器运行到某个特定位置后停下，等等。你还可以附加到一个已在运行的程序上，或者加载一个 core 文件来调查程序崩溃的原因。

本节旨在快速介绍如何使用调试器，不涉及诸如内核调试这样的专门话题。关于这方面的更多信息，请参阅[内核调试](https://docs.freebsd.org/en/books/developers-handbook/kerneldebug/#kerneldebug)。

FreeBSD 自带的标准调试器叫做 `lldb`（LLVM 调试器）。由于它是该版本标准安装的一部分，因此无需任何特殊操作即可使用。它带有良好的命令帮助，可通过 `help` 命令访问，另外还有[网络教程和文档](https://lldb.llvm.org/)。

>**注意**
>
> `lldb` 命令也可以通过 [Ports 或包](https://docs.freebsd.org/en/books/handbook/ports/#ports-using) 以包 [devel/llvm](https://cgit.freebsd.org/ports/tree/devel/llvm/) 的形式获取。

FreeBSD 还提供了另一个调试器，叫做 `gdb`（GNU 调试器）。与 lldb 不同，它并非 FreeBSD 默认安装；要使用它，请从 Ports 或包中[安装](https://docs.freebsd.org/en/books/handbook/#ports-using) 包 [devel/gdb](https://cgit.freebsd.org/ports/tree/devel/gdb/)。它带有出色的在线帮助，以及一套 info 页面。

这两个调试器的功能集相似，因此用哪一个在很大程度上取决于个人喜好。如果只熟悉其中一个，那就用那个。如果对两者都不熟悉，或者两者都熟悉但想在 Emacs 内部使用其中一个，那就得用 `gdb`，因为 Emacs 不支持 `lldb`。否则，不妨两个都试试，看自己更喜欢哪个。

### 2.6.2. 使用 lldb {#_2-6-2-使用-lldb}

#### 2.6.2.1. 启动 lldb {#_2-6-2-1-启动-lldb}

输入下面的命令启动 lldb：

```sh,label=sh
% lldb -- progname
```

#### 2.6.2.2. 使用 lldb 运行程序 {#_2-6-2-2-使用-lldb-运行程序}

为了让 `lldb` 发挥最大作用，请用 `-g` 编译程序。不加 `-g` 它也能工作，但只会显示当前正在运行的函数名，而不会显示源代码。如果在设置断点时它显示出类似这样的行：

```sh,label=sh
Breakpoint 1: where = temp`main, address = …
```

（没有给出源代码文件名和行号），就说明程序没有用 `-g` 编译。

>**技巧**
>
> 大多数 `lldb` 命令都有可替代的简短形式。这里出于清晰起见使用了较长的形式。

在 `lldb` 提示符下，输入 `breakpoint set -n main`。这会告诉调试器不要显示被运行程序中的预备设置代码，并在程序代码的开头处停止执行。接着输入 `process launch` 真正启动程序——它会从设置代码的开头运行，然后在调用 `main()` 时被调试器停下。

要逐行单步执行程序，输入 `thread step-over`。当程序执行到函数调用时，输入 `thread step-in` 进入该函数。进入函数调用后，输入 `thread step-out` 从它返回，或者用 `up` 和 `down` 快速查看调用者。

下面是一个简单示例，演示如何用 `lldb` 发现程序中的错误。这是我们的程序（故意留了一个错误）：

```c,label=c
#include <stdio.h>

int bazz(int anint);

main() {
	int i;

	printf("This is my program\n");
	bazz(i);
	return 0;
}

int bazz(int anint) {
	printf("You gave me %d\n", anint);
	return anint;
}
```

这个程序把 `i` 设为 `5` 并把它传给函数 `bazz()`，该函数会打印出我们传给它的数字。

编译并运行该程序，会显示：

```sh,label=sh
% cc -g -o temp temp.c
% ./temp
This is my program
anint = -5360
```

这可不是我们期望的结果！是该看看出了什么事了！

```sh,label=sh
% lldb -- temp
(lldb) target create "temp"
Current executable set to 'temp' (x86_64).
(lldb) breakpoint set -n main				跳过设置代码
Breakpoint 1: where = temp`main + 15 at temp.c:8:2, address = 0x00000000002012ef	lldb 把断点设在 main()
(lldb) process launch					一直运行到 main()
Process 9992 launching
Process 9992 launched: '/home/pauamma/tmp/temp' (x86_64)	程序开始运行

Process 9992 stopped
* thread #1, name = 'temp', stop reason = breakpoint 1.1	lldb 停在 main()
    frame #0: 0x00000000002012ef temp`main at temp.c:8:2
   5	main() {
   6		int i;
   7
-> 8		printf("This is my program\n");			指示停下的行
   9		bazz(i);
   10		return 0;
   11	}
(lldb) thread step-over			跳到下一行
This is my program					程序打印输出
Process 9992 stopped
* thread #1, name = 'temp', stop reason = step over
    frame #0: 0x0000000000201300 temp`main at temp.c:9:7
   6		int i;
   7
   8		printf("This is my program\n");
-> 9		bazz(i);
   10		return 0;
   11	}
   12
(lldb) thread step-in			进入 bazz()
Process 9992 stopped
* thread #1, name = 'temp', stop reason = step in
    frame #0: 0x000000000020132b temp`bazz(anint=-5360) at temp.c:14:29	lldb 显示栈帧
   11	}
   12
   13	int bazz(int anint) {
-> 14		printf("You gave me %d\n", anint);
   15		return anint;
   16	}
(lldb)
```

等等！`anint` 怎么变成了 `-5360`？它在 `main()` 里不是被设为 `5` 了吗？让我们回到 `main()` 看看。

```sh,label=sh
(lldb) up		向上移动调用栈
frame #1: 0x000000000020130b temp`main at temp.c:9:2		lldb 显示栈帧
   6		int i;
   7
   8		printf("This is my program\n");
-> 9		bazz(i);
   10		return 0;
   11	}
   12
(lldb) frame variable i			显示 i 的值
(int) i = -5360							lldb 显示 -5360
```

哎呀！看看代码，我们忘了初始化 i。我们本意是写成：

```c,label=c
...
main() {
	int i;

	i = 5;
	printf("This is my program\n");
...
```

可是我们漏掉了 `i=5;` 这一行。由于没有初始化 i，它就带有程序运行时那块内存里碰巧存在的某个数值，在这个例子中恰好是 `-5360`。

>**注意**
>
> 每次进入或离开一个函数时，`lldb` 命令都会显示栈帧，即使我们正用 `up` 和 `down` 在调用栈中移动也是如此。这会显示函数名及其各参数的值，有助于我们随时掌握自己身处何处、正在发生什么。（栈是一块存储区域，程序在这里保存传给函数的参数，以及函数调用返回后该回到哪里等信息。）

#### 2.6.2.3. 使用 lldb 检查 core 文件 {#_2-6-2-3-使用-lldb-检查-core-文件}

core 文件基本上是一个包含进程崩溃时完整状态的文件。在“过去的好日子”里，程序员不得不打印出 core 文件的十六进制清单，对着机器码手册苦苦钻研，如今日子总算轻松了些。顺便一提，在 FreeBSD 和其他 4.4BSD 系统中，core 文件叫做 **progname.core**，而不只是 **core**，以便更清楚地表明某个 core 文件属于哪个程序。

要检查 core 文件，请在指定程序本身的同时再指定 core 文件的名称。不要像往常那样启动 `lldb`，而是输入 `lldb -c _progname_.core -- _progname_`。

调试器会显示类似下面的内容：

```sh,label=sh
% lldb -c progname.core -- progname
(lldb) target create "progname" --core "progname.core"
Core file '/home/pauamma/tmp/progname.core' (x86_64) was loaded.
(lldb)
```

在这个例子中，程序名为 **progname**，因此 core 文件名为 **progname.core**。调试器不会显示程序为何崩溃、在何处崩溃。要得到这些信息，请使用 `thread backtrace all`。这还会显示程序 core dump 时所在的函数是如何被调用的。

```sh,label=sh
(lldb) thread backtrace all
* thread #1, name = 'progname', stop reason = signal SIGSEGV
  * frame #0: 0x0000000000201347 progname`bazz(anint=5) at temp2.c:17:10
    frame #1: 0x0000000000201312 progname`main at temp2.c:10:2
    frame #2: 0x000000000020110f progname`_start(ap=<unavailable>, cleanup=<unavailable>) at crt1.c:76:7
(lldb)
```

`SIGSEGV` 表示程序试图访问一个不属于它的内存位置（通常是运行代码或读写数据），但没有给出任何具体信息。要弄清具体信息，请查看 temp2.c 文件第 10 行 `bazz()` 中的源代码。回溯还表明，在这个例子中，`bazz()` 是从 `main()` 中调用的。

#### 2.6.2.4. 使用 lldb 附加到正在运行的程序 {#_2-6-2-4-使用-lldb-附加到正在运行的程序}

`lldb` 最妙的功能之一，是它能附加到一个已经在运行的程序上。当然，这需要具备足够的权限。一个常见的问题，是在单步调试一个会 fork 的程序、想跟踪子进程时，调试器却只会跟踪父进程。

要做到这一点，启动另一个 `lldb`，用 `ps` 找出子进程的进程 ID，然后在 `lldb` 中执行：

```sh,label=sh
(lldb) process attach -p pid
```

随后照常调试即可。

为了让它顺利工作，调用 `fork` 创建子进程的那段代码需要做些类似下面这样的处理（承蒙 `gdb` 的 info 页面）：

```c,label=c
...
if ((pid = fork()) < 0)		/* _始终_ 检查这里 */
	error();
else if (pid == 0) {		/* 子进程 */
	int PauseMode = 1;

	while (PauseMode)
		sleep(10);	/* 等待有人附加到我们 */
	...
} else {			/* 父进程 */
	...
```

现在只需附加到子进程，用 `expr PauseMode = 0` 把 PauseMode 设为 `0`，然后等待 `sleep()` 调用返回即可。

### 2.6.3. 使用 LLDB 进行远程调试 {#_2-6-3-使用-lldb-进行远程调试}

>**注意**
>
> 所述功能从 LLDB 12.0.0 版本起可用。使用更早版本 LLDB 的 FreeBSD 发行版用户，或许会希望改用 [Ports 或包](https://docs.freebsd.org/en/books/handbook/ports/#ports-using) 中提供的快照版本，即包 [devel/llvm-devel](https://cgit.freebsd.org/ports/tree/devel/llvm-devel/)。

从 LLDB 12.0.0 起，FreeBSD 上支持远程调试。这意味着可以在一台主机上启动 `lldb-server` 来调试程序，而交互式的 `lldb` 客户端从另一台主机连接到它。

要启动一个待远程调试的新进程，请在远程服务器上输入下面的命令来运行 `lldb-server`：

```sh,label=sh
% lldb-server g host:port -- progname
```

该进程会在启动后立即停下，`lldb-server` 会等待客户端连接。

在本地启动 `lldb`，输入下面的命令连接到远程服务器：

```sh,label=sh
(lldb) gdb-remote host:port
```

`lldb-server` 也可以附加到一个正在运行的进程。为此，请在远程服务器上输入：

```sh,label=sh
% lldb-server g host:port --attach pid-or-name
```

### 2.6.4. 使用 gdb {#_2-6-4-使用-gdb}

#### 2.6.4.1. 启动 gdb {#_2-6-4-1-启动-gdb}

输入下面的命令启动 gdb：

```sh,label=sh
% gdb progname
```

不过许多人更喜欢在 Emacs 里运行它。要这样做，请输入：

```sh,label=sh
 M-x gdb RET progname RET
```

最后，对于那些觉得它基于文本的命令提示符风格难以接受的人来说，Ports Collection 中有一个它的图形前端（包 [devel/xxgdb](https://cgit.freebsd.org/ports/tree/devel/xxgdb/)）。

#### 2.6.4.2. 使用 gdb 运行程序 {#_2-6-4-2-使用-gdb-运行程序}

为了让 `gdb` 发挥最大作用，请用 `-g` 编译程序。不加 `-g` 它也能工作，但只会显示当前正在运行的函数名，而不会显示源代码。如果 `gdb` 启动时出现类似下面这样的一行：

```sh,label=sh
... (no debugging symbols found) ...
```

就说明程序没有用 `-g` 编译。

在 `gdb` 提示符下，输入 `break main`。这会告诉调试器跳过被运行程序的预备设置代码，并在程序代码的开头处停止执行。接着输入 `run` 启动程序——它会从设置代码的开头运行，然后在调用 `main()` 时被调试器停下。

要逐行单步执行程序，请按 `n`。当执行到函数调用时，按 `s` 进入该函数。进入函数调用后，按 `f` 从它返回，或者用 `up` 和 `down` 快速查看调用者。

下面是一个简单示例，演示如何用 `gdb` 发现程序中的错误。这是我们的程序（故意留了一个错误）：

```c,label=c
#include <stdio.h>

int bazz(int anint);

main() {
	int i;

	printf("This is my program\n");
	bazz(i);
	return 0;
}

int bazz(int anint) {
	printf("You gave me %d\n", anint);
	return anint;
}
```

这个程序把 `i` 设为 `5` 并把它传给函数 `bazz()`，该函数会打印出我们传给它的数字。

编译并运行该程序，会显示：

```sh,label=sh
% cc -g -o temp temp.c
% ./temp
This is my program
anint = 4231
```

这可不是我们期望的结果！是该看看出了什么事了！

```sh,label=sh
% gdb temp
GDB is free software and you are welcome to distribute copies of it
 under certain conditions; type "show copying" to see the conditions.
There is absolutely no warranty for GDB; type "show warranty" for details.
GDB 4.13 (i386-unknown-freebsd), Copyright 1994 Free Software Foundation, Inc.
(gdb) break main				跳过设置代码
Breakpoint 1 at 0x160f: file temp.c, line 9.	gdb 把断点设在 main()
(gdb) run					一直运行到 main()
Starting program: /home/james/tmp/temp		程序开始运行

Breakpoint 1, main () at temp.c:9		gdb 停在 main()
(gdb) n						跳到下一行
This is my program				程序打印输出
(gdb) s						进入 bazz()
bazz (anint=4231) at temp.c:17			gdb 显示栈帧
(gdb)
```

等等！`anint` 怎么变成了 `4231`？它在 `main()` 里不是被设为 `5` 了吗？让我们回到 `main()` 看看。

```sh,label=sh
(gdb) up				向上移动调用栈
#1  0x1625 in main () at temp.c:11		gdb 显示栈帧
(gdb) p i				显示 i 的值
$1 = 4231					gdb 显示 4231
```

哎呀！看看代码，我们忘了初始化 i。我们本意是写成：

```c,label=c
...
main() {
	int i;

	i = 5;
	printf("This is my program\n");
...
```

可是我们漏掉了 `i=5;` 这一行。由于没有初始化 i，它就带有程序运行时那块内存里碰巧存在的某个数值，在这个例子中恰好是 `4231`。

>**注意**
>
> 每次进入或离开一个函数时，`gdb` 命令都会显示栈帧，即使我们正用 `up` 和 `down` 在调用栈中移动也是如此。这会显示函数名及其各参数的值，有助于我们随时掌握自己身处何处、正在发生什么。（栈是一块存储区域，程序在这里保存传给函数的参数，以及函数调用返回后该回到哪里等信息。）

#### 2.6.4.3. 使用 gdb 检查 core 文件 {#_2-6-4-3-使用-gdb-检查-core-文件}

core 文件基本上是一个包含进程崩溃时完整状态的文件。在“过去的好日子”里，程序员不得不打印出 core 文件的十六进制清单，对着机器码手册苦苦钻研，如今日子总算轻松了些。顺便一提，在 FreeBSD 和其他 4.4BSD 系统中，core 文件叫做 **progname.core**，而不只是 **core**，以便更清楚地表明某个 core 文件属于哪个程序。

要检查 core 文件，请照常启动 `gdb`。不要输入 `break` 或 `run`，而是输入：

```sh,label=sh
(gdb) core progname.core
```

如果 core 文件不在当前目录中，请先输入 `dir /path/to/core/file`。

调试器应会显示类似下面的内容：

```sh,label=sh
% gdb progname
GDB is free software and you are welcome to distribute copies of it
 under certain conditions; type "show copying" to see the conditions.
There is absolutely no warranty for GDB; type "show warranty" for details.
GDB 4.13 (i386-unknown-freebsd), Copyright 1994 Free Software Foundation, Inc.
(gdb) core progname.core
Core was generated by `progname'.
Program terminated with signal 11, Segmentation fault.
Cannot access memory at address 0x7020796d.
#0  0x164a in bazz (anint=0x5) at temp.c:17
(gdb)
```

在这个例子中，程序名为 **progname**，因此 core 文件名为 **progname.core**。我们可以看到程序的崩溃原因是，在一个名为 `bazz` 的函数中试图访问一块它无权访问的内存区域。

有时，能够看到某个函数是如何被调用的会很有用，因为在复杂的程序中，问题可能出在调用栈很靠上的位置。`bt` 会让 `gdb` 打印出调用栈的回溯：

```sh,label=sh
(gdb) bt
#0  0x164a in bazz (anint=0x5) at temp.c:17
#1  0xefbfd888 in end ()
#2  0x162c in main () at temp.c:11
(gdb)
```

`end()` 函数在程序崩溃时被调用；在这个例子里，`bazz()` 函数是从 `main()` 中被调用的。

#### 2.6.4.4. 使用 gdb 附加到正在运行的程序 {#_2-6-4-4-使用-gdb-附加到正在运行的程序}

`gdb` 最妙的功能之一，是它能附加到一个已经在运行的程序上。当然，这需要具备足够的权限。一个常见的问题，是在单步调试一个会 fork 的程序、想跟踪子进程时，调试器却只会跟踪父进程。

要做到这一点，启动另一个 `gdb`，用 `ps` 找出子进程的进程 ID，然后在 `gdb` 中执行：

```sh,label=sh
(gdb) attach pid
```

随后照常调试即可。

为了让它顺利工作，调用 `fork` 创建子进程的那段代码需要做些类似下面这样的处理（承蒙 `gdb` 的 info 页面）：

```c,label=c
...
if ((pid = fork()) < 0)		/* _始终_ 检查这里 */
	error();
else if (pid == 0) {		/* 子进程 */
	int PauseMode = 1;

	while (PauseMode)
		sleep(10);	/* 等待有人附加到我们 */
	...
} else {			/* 父进程 */
	...
```

现在只需附加到子进程，把 PauseMode 设为 `0`，然后等待 `sleep()` 调用返回即可！

## 2.7. 使用 Emacs 作为开发环境 {#_2-7-使用-emacs-作为开发环境}

### 2.7.1. Emacs {#_2-7-1-emacs}

Emacs 是一个可高度定制的编辑器——事实上，它被定制到如此程度，以至于它更像一个操作系统，而不像编辑器！许多开发者和系统管理员确实几乎把所有工作时间都花在 Emacs 里面，只有注销时才会离开它。

要在这里详尽总结 Emacs 能做的事情是不可能的，不过下面列出一些开发者会感兴趣的功能：

* 极其强大的编辑器，支持对字符串和正则表达式（模式）进行查找替换、跳转到代码块的开头或结尾，等等，等等。
* 下拉菜单和在线帮助。
* 依赖语言的语法高亮和缩进。
* 完全可定制。
* 你可以在 Emacs 内部编译和调试程序。
* 编译出错时，你可以跳转到出错的源代码行。
* 对用于阅读 GNU 超文本文档（包括 Emacs 自身的文档）的 `info` 程序提供一个还算友好的前端。
* 对 `gdb` 提供友好的前端，让你能在单步执行程序时查看源代码。

毫无疑问还有许多功能被遗漏了。

Emacs 可以通过包 [editors/emacs](https://cgit.freebsd.org/ports/tree/editors/emacs/) 这个 Port 安装在 FreeBSD 上。

安装好之后，启动它并执行 `C-h t` 来阅读 Emacs 教程——意思是按住 Ctrl，按 `h`，松开 Ctrl，再按 `t`。（或者，你也可以用鼠标从 `Help` 菜单中选择 **Emacs Tutorial**。）

尽管 Emacs 确实有菜单，但学习键绑定非常值得，因为编辑东西时按几下键，要比去找鼠标、再点准位置快得多。而且，当你和资深的 Emacs 用户交谈时，会发现他们常常随口抛出类似 “`M-x replace-s RET foo RET bar RET`” 这样的表达式，所以知道它们是什么意思会很有用。无论如何，Emacs 实在有太多有用的功能，根本不可能全部塞进菜单栏。

幸运的是，掌握键绑定相当容易，因为它们就显示在菜单项旁边。我的建议是：先使用菜单项，比如说，打开文件，直到你理解它是如何工作的、并对此有了信心，然后再尝试 `C-x C-f`。等你对它满意了，再转向另一个菜单命令。

如果你记不住某个特定的按键组合是做什么的，从 `Help` 菜单中选择 **Describe Key**，然后把它按出来——Emacs 会告诉你它的作用。你也可以用 **Command Apropos** 菜单项，找出所有包含某个特定单词的命令，并看到它们旁边对应的键绑定。

顺便说一下，上面那个表达式的意思是：按住 Meta 键，按 `x`，松开 Meta 键，输入 `replace-s`（`replace-string` 的缩写——Emacs 的另一个特性是你可以缩写命令），按回车键，输入 `foo`（你想被替换的字符串），按回车键，输入 bar（你想用来替换 `foo` 的字符串），再按一次回车。随后 Emacs 就会执行你刚才请求的查找替换操作。

如果你纳闷 Meta 到底是什么，它是许多 UNIX® 工作站都有的一个特殊按键。遗憾的是 PC 上没有它，所以通常用 `Alt`（或者，如果你不走运，就用 `Esc` 键）。

对了，要退出 Emacs，请执行 `C-x C-c`（意思是按住 Ctrl 键，按 `x`，按 `c`，然后松开 Ctrl 键）。如果你还有未保存的文件打开着，Emacs 会问你是否要保存它们。（请忽略文档里说 `C-z` 是退出 Emacs 的常用方法那一段——那只会让 Emacs 悬挂在后台，只在你所处的系统没有虚拟终端时才真正有用。）

### 2.7.2. 配置 Emacs {#_2-7-2-配置-emacs}

Emacs 会做许多奇妙的事情；其中有些是内置的，有些则需要配置。

Emacs 没有为配置使用专有的宏语言，而是使用一种为编辑器特别改写的 Lisp 版本，称为 Emacs Lisp。如果你想进一步学习像 Common Lisp 这样的东西，接触 Emacs Lisp 会颇有帮助。Emacs Lisp 拥有 Common Lisp 的许多特性，尽管它要小得多（因而也更容易掌握）。

学习 Emacs Lisp 的最好办法是阅读在线的 [Emacs 参考](https://www.gnu.org/software/emacs/manual/elisp.html)手册。

不过，要着手配置 Emacs，其实并不需要真正懂 Lisp，因为我已经附上了一个示例 **.emacs**，它应该足以让你入门。只需把它复制到你的主目录中，如果 Emacs 已经在运行就重启它；它会从文件中读取命令，并且（但愿）为你提供一套有用的基本设置。

### 2.7.3. 一个示例 **.emacs** {#_2-7-3-一个示例-emacs}

遗憾的是，这里的内容太多，无法逐一详细解释；不过有一两点值得一提。

* 所有以 `;` 开头的内容都是注释，会被 Emacs 忽略。
* 在第一行里，`-*- Emacs-Lisp -*-` 是为了让我们能在 Emacs 内部编辑 **.emacs** 本身，并使用编辑 Emacs Lisp 的全部高级功能。Emacs 通常会根据文件名去猜这一点，但对 **.emacs** 可能猜不对。
* Tab 键在某些模式下绑定到一个缩进函数，因此你按下 Tab 键时，它会缩进当前这行代码。如果你想在所写内容中插入一个真正的制表符，请在按 Tab 键时按住 Ctrl 键。
* 该文件支持 C、C++、Perl、Lisp 和 Scheme 的语法高亮，方法是根据文件名猜测语言。
* Emacs 已有一个预定义的函数 `next-error`。在编译输出窗口中，它让你可以通过 `M-n` 从一个编译错误跳到下一个；我们定义了一个互补的函数 `previous-error`，让你可以通过 `M-p` 跳到上一个错误。最妙的是，`C-c C-c` 会打开发生错误的源文件，并跳转到相应的行。
* 我们启用了 Emacs 作为服务器的能力，这样，当你在 Emacs 之外做事情、想编辑某个文件时，只需输入

```sh,label=sh
  % emacsclient filename
```

  然后就能在你的 Emacs 中编辑该文件了！^\[[6](https://docs.freebsd.org/en/books/developers-handbook/tools/#_footnotedef_6 "查看脚注。")]^

**示例 1 .emacs**

```ini,label=ini
;; -*-Emacs-Lisp-*-

;; This file is designed to be re-evaled; use the variable first-time
;; to avoid any problems with this.
(defvar first-time t
  "Flag signifying this is the first time that .emacs has been evaled")

;; Meta
(global-set-key "\M- " 'set-mark-command)
(global-set-key "\M-\C-h" 'backward-kill-word)
(global-set-key "\M-\C-r" 'query-replace)
(global-set-key "\M-r" 'replace-string)
(global-set-key "\M-g" 'goto-line)
(global-set-key "\M-h" 'help-command)

;; Function keys
(global-set-key [f1] 'manual-entry)
(global-set-key [f2] 'info)
(global-set-key [f3] 'repeat-complex-command)
(global-set-key [f4] 'advertised-undo)
(global-set-key [f5] 'eval-current-buffer)
(global-set-key [f6] 'buffer-menu)
(global-set-key [f7] 'other-window)
(global-set-key [f8] 'find-file)
(global-set-key [f9] 'save-buffer)
(global-set-key [f10] 'next-error)
(global-set-key [f11] 'compile)
(global-set-key [f12] 'grep)
(global-set-key [C-f1] 'compile)
(global-set-key [C-f2] 'grep)
(global-set-key [C-f3] 'next-error)
(global-set-key [C-f4] 'previous-error)
(global-set-key [C-f5] 'display-faces)
(global-set-key [C-f8] 'dired)
(global-set-key [C-f10] 'kill-compilation)

;; Keypad bindings
(global-set-key [up] "\C-p")
(global-set-key [down] "\C-n")
(global-set-key [left] "\C-b")
(global-set-key [right] "\C-f")
(global-set-key [home] "\C-a")
(global-set-key [end] "\C-e")
(global-set-key [prior] "\M-v")
(global-set-key [next] "\C-v")
(global-set-key [C-up] "\M-\C-b")
(global-set-key [C-down] "\M-\C-f")
(global-set-key [C-left] "\M-b")
(global-set-key [C-right] "\M-f")
(global-set-key [C-home] "\M-<")
(global-set-key [C-end] "\M->")
(global-set-key [C-prior] "\M-<")
(global-set-key [C-next] "\M->")

;; Mouse
(global-set-key [mouse-3] 'imenu)

;; Misc
(global-set-key [C-tab] "\C-q\t")	; Control tab quotes a tab.
(setq backup-by-copying-when-mismatch t)

;; Treat 'y' or <CR> as yes, 'n' as no.
(fset 'yes-or-no-p 'y-or-n-p)
(define-key query-replace-map [return] 'act)
(define-key query-replace-map [?\C-m] 'act)

;; Load packages
(require 'desktop)
(require 'tar-mode)

;; Pretty diff mode
(autoload 'ediff-buffers "ediff" "Intelligent Emacs interface to diff" t)
(autoload 'ediff-files "ediff" "Intelligent Emacs interface to diff" t)
(autoload 'ediff-files-remote "ediff"
  "Intelligent Emacs interface to diff")

(if first-time
    (setq auto-mode-alist
	  (append '(("\\.cpp$" . c++-mode)
		    ("\\.hpp$" . c++-mode)
		    ("\\.lsp$" . lisp-mode)
		    ("\\.scm$" . scheme-mode)
		    ("\\.pl$" . perl-mode)
		    ) auto-mode-alist)))

;; Auto font lock mode
(defvar font-lock-auto-mode-list
  (list 'c-mode 'c++-mode 'c++-c-mode 'emacs-lisp-mode 'lisp-mode 'perl-mode 'scheme-mode)
  "List of modes to always start in font-lock-mode")

(defvar font-lock-mode-keyword-alist
  '((c++-c-mode . c-font-lock-keywords)
    (perl-mode . perl-font-lock-keywords))
  "Associations between modes and keywords")

(defun font-lock-auto-mode-select ()
  "Automatically select font-lock-mode if the current major mode is in font-lock-auto-mode-list"
  (if (memq major-mode font-lock-auto-mode-list)
      (progn
	(font-lock-mode t))
    )
  )

(global-set-key [M-f1] 'font-lock-fontify-buffer)

;; New dabbrev stuff
;(require 'new-dabbrev)
(setq dabbrev-always-check-other-buffers t)
(setq dabbrev-abbrev-char-regexp "\\sw\\|\\s_")
(add-hook 'emacs-lisp-mode-hook
	  '(lambda ()
	     (set (make-local-variable 'dabbrev-case-fold-search) nil)
	     (set (make-local-variable 'dabbrev-case-replace) nil)))
(add-hook 'c-mode-hook
	  '(lambda ()
	     (set (make-local-variable 'dabbrev-case-fold-search) nil)
	     (set (make-local-variable 'dabbrev-case-replace) nil)))
(add-hook 'text-mode-hook
	  '(lambda ()
	     (set (make-local-variable 'dabbrev-case-fold-search) t)
	     (set (make-local-variable 'dabbrev-case-replace) t)))

;; C++ and C mode...
(defun my-c++-mode-hook ()
  (setq tab-width 4)
  (define-key c++-mode-map "\C-m" 'reindent-then-newline-and-indent)
  (define-key c++-mode-map "\C-ce" 'c-comment-edit)
  (setq c++-auto-hungry-initial-state 'none)
  (setq c++-delete-function 'backward-delete-char)
  (setq c++-tab-always-indent t)
  (setq c-indent-level 4)
  (setq c-continued-statement-offset 4)
  (setq c++-empty-arglist-indent 4))

(defun my-c-mode-hook ()
  (setq tab-width 4)
  (define-key c-mode-map "\C-m" 'reindent-then-newline-and-indent)
  (define-key c-mode-map "\C-ce" 'c-comment-edit)
  (setq c-auto-hungry-initial-state 'none)
  (setq c-delete-function 'backward-delete-char)
  (setq c-tab-always-indent t)
;; BSD-ish indentation style
  (setq c-indent-level 4)
  (setq c-continued-statement-offset 4)
  (setq c-brace-offset -4)
  (setq c-argdecl-indent 0)
  (setq c-label-offset -4))

;; Perl mode
(defun my-perl-mode-hook ()
  (setq tab-width 4)
  (define-key c++-mode-map "\C-m" 'reindent-then-newline-and-indent)
  (setq perl-indent-level 4)
  (setq perl-continued-statement-offset 4))

;; Scheme mode...
(defun my-scheme-mode-hook ()
  (define-key scheme-mode-map "\C-m" 'reindent-then-newline-and-indent))

;; Emacs-Lisp mode...
(defun my-lisp-mode-hook ()
  (define-key lisp-mode-map "\C-m" 'reindent-then-newline-and-indent)
  (define-key lisp-mode-map "\C-i" 'lisp-indent-line)
  (define-key lisp-mode-map "\C-j" 'eval-print-last-sexp))

;; Add all of the hooks...
(add-hook 'c++-mode-hook 'my-c++-mode-hook)
(add-hook 'c-mode-hook 'my-c-mode-hook)
(add-hook 'scheme-mode-hook 'my-scheme-mode-hook)
(add-hook 'emacs-lisp-mode-hook 'my-lisp-mode-hook)
(add-hook 'lisp-mode-hook 'my-lisp-mode-hook)
(add-hook 'perl-mode-hook 'my-perl-mode-hook)

;; Complement to next-error
(defun previous-error (n)
  "Visit previous compilation error message and corresponding source code."
  (interactive "p")
  (next-error (- n)))

;; Misc...
(transient-mark-mode 1)
(setq mark-even-if-inactive t)
(setq visible-bell nil)
(setq next-line-add-newlines nil)
(setq compile-command "make")
(setq suggest-key-bindings nil)
(put 'eval-expression 'disabled nil)
(put 'narrow-to-region 'disabled nil)
(put 'set-goal-column 'disabled nil)
(if (>= emacs-major-version 21)
	(setq show-trailing-whitespace t))

;; Elisp archive searching
(autoload 'format-lisp-code-directory "lispdir" nil t)
(autoload 'lisp-dir-apropos "lispdir" nil t)
(autoload 'lisp-dir-retrieve "lispdir" nil t)
(autoload 'lisp-dir-verify "lispdir" nil t)

;; Font lock mode
(defun my-make-face (face color &optional bold)
  "Create a face from a color and optionally make it bold"
  (make-face face)
  (copy-face 'default face)
  (set-face-foreground face color)
  (if bold (make-face-bold face))
  )

(if (eq window-system 'x)
    (progn
      (my-make-face 'blue "blue")
      (my-make-face 'red "red")
      (my-make-face 'green "dark green")
      (setq font-lock-comment-face 'blue)
      (setq font-lock-string-face 'bold)
      (setq font-lock-type-face 'bold)
      (setq font-lock-keyword-face 'bold)
      (setq font-lock-function-name-face 'red)
      (setq font-lock-doc-string-face 'green)
      (add-hook 'find-file-hooks 'font-lock-auto-mode-select)

      (setq baud-rate 1000000)
      (global-set-key "\C-cmm" 'menu-bar-mode)
      (global-set-key "\C-cms" 'scroll-bar-mode)
      (global-set-key [backspace] 'backward-delete-char)
					;      (global-set-key [delete] 'delete-char)
      (standard-display-european t)
      (load-library "iso-transl")))

;; X11 or PC using direct screen writes
(if window-system
    (progn
      ;;      (global-set-key [M-f1] 'hilit-repaint-command)
      ;;      (global-set-key [M-f2] [?\C-u M-f1])
      (setq hilit-mode-enable-list
	    '(not text-mode c-mode c++-mode emacs-lisp-mode lisp-mode
		  scheme-mode)
	    hilit-auto-highlight nil
	    hilit-auto-rehighlight 'visible
	    hilit-inhibit-hooks nil
	    hilit-inhibit-rebinding t)
      (require 'hilit19)
      (require 'paren))
  (setq baud-rate 2400)			; For slow serial connections
  )

;; TTY type terminal
(if (and (not window-system)
	 (not (equal system-type 'ms-dos)))
    (progn
      (if first-time
	  (progn
	    (keyboard-translate ?\C-h ?\C-?)
	    (keyboard-translate ?\C-? ?\C-h)))))

;; Under UNIX
(if (not (equal system-type 'ms-dos))
    (progn
      (if first-time
	  (server-start))))

;; Add any face changes here
(add-hook 'term-setup-hook 'my-term-setup-hook)
(defun my-term-setup-hook ()
  (if (eq window-system 'pc)
      (progn
;;	(set-face-background 'default "red")
	)))

;; Restore the "desktop" - do this as late as possible
(if first-time
    (progn
      (desktop-load-default)
      (desktop-read)))

;; Indicate that this file has been read at least once
(setq first-time nil)

;; No need to debug anything now

(setq debug-on-error nil)

;; All done
(message "All done, %s%s" (user-login-name) ".")
```

### 2.7.4. 扩展 Emacs 能理解的语言范围 {#_2-7-4-扩展-emacs-能理解的语言范围}

好了，如果你只想用 **.emacs** 里已经照顾到的那些语言（C、C++、Perl、Lisp 和 Scheme）编程，那上面这些完全够用。可要是冒出一门叫做 “whizbang” 的新语言，充满了令人兴奋的特性，那又该怎么办呢？

首先要做的，是查明 whizbang 是否附带任何能让 Emacs 认识这门语言的文件。这类文件通常以 **.el** 结尾，是 “Emacs Lisp” 的缩写。例如，如果 whizbang 是一个 FreeBSD Port，我们可以这样定位这些文件：

```sh,label=sh
% find /usr/ports/lang/whizbang -name "*.el" -print
```

然后把它们复制到 Emacs 的 site Lisp 目录中安装。在 FreeBSD 上，这个目录是 **/usr/local/share/emacs/site-lisp**。

于是举例来说，如果 find 命令的输出是：

```sh,label=sh
/usr/ports/lang/whizbang/work/misc/whizbang.el
```

我们就会这样做：

```sh,label=sh
# cp /usr/ports/lang/whizbang/work/misc/whizbang.el /usr/local/share/emacs/site-lisp
```

接下来，我们需要确定 whizbang 源文件使用的扩展名。为了讨论方便，不妨假设它们都以 **.wiz** 结尾。我们需要在 **.emacs** 中加一条条目，以确保 Emacs 能够利用 **whizbang.el** 中的信息。

在 **.emacs** 中找到 auto-mode-alist 条目，为 whizbang 添加一行，例如：

```ini,label=ini
...
("\\.lsp$" . lisp-mode)
("\\.wiz$" . whizbang-mode)
("\\.scm$" . scheme-mode)
...
```

这意味着当你编辑以 **.wiz** 结尾的文件时，Emacs 会自动进入 `whizbang-mode`。

就在这下面，你会找到 font-lock-auto-mode-list 条目。把 `whizbang-mode` 加进去，像这样：

```ini,label=ini
;; Auto font lock mode
(defvar font-lock-auto-mode-list
  (list 'c-mode 'c++-mode 'c++-c-mode 'emacs-lisp-mode 'whizbang-mode 'lisp-mode 'perl-mode 'scheme-mode)
  "List of modes to always start in font-lock-mode")
```

这意味着在编辑 **.wiz** 文件时，Emacs 会始终启用 `font-lock-mode`（即语法高亮）。

这样就够了。如果你希望在打开 **.wiz** 时还自动完成别的事情，可以添加一个 `whizbang-mode hook`（参见 `my-scheme-mode-hook`，那里有一个添加 `auto-indent` 的简单示例）。

## 2.8. 进一步阅读 {#_2-8-进一步阅读}

关于如何搭建开发环境，以便为 FreeBSD 本身贡献修复，请参阅 [development(7)](https://man.freebsd.org/cgi/man.cgi?query=development&sektion=7&format=html)。

* Brian Harvey 与 Matthew Wright *Simply Scheme* MIT 1994。ISBN 0-262-08226-8
* Randall Schwartz *Learning Perl* O'Reilly 1993。ISBN 1-56592-042-2
* Patrick Henry Winston 与 Berthold Klaus Paul Horn *Lisp (3rd Edition)* Addison-Wesley 1989。ISBN 0-201-08319-1
* Brian W. Kernighan 与 Rob Pike *The Unix Programming Environment* Prentice-Hall 1984。ISBN 0-13-937681-X
* Brian W. Kernighan 与 Dennis M. Ritchie *The C Programming Language (2nd Edition)* Prentice-Hall 1988。ISBN 0-13-110362-8
* Bjarne Stroustrup *The C++ Programming Language* Addison-Wesley 1991。ISBN 0-201-53992-6
* W. Richard Stevens *Advanced Programming in the Unix Environment* Addison-Wesley 1992。ISBN 0-201-56317-7
* W. Richard Stevens *Unix Network Programming* Prentice-Hall 1990。ISBN 0-13-949876-1
