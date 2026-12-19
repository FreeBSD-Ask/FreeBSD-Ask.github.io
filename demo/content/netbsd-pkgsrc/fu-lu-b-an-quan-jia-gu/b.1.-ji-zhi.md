+++
title = "B.1.机制"
template = "page.html"
weight = 168
date = 2026-12-17T11:01:24+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/fu-lu-b-an-quan-jia-gu/b.1.-ji-zhi.md"
nav_key = "netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/b.1.-ji-zhi"
edit_path = "fu-lu-b-an-quan-jia-gu/b.1.-ji-zhi.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "附录 B 安全加固", path = "@/netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/_index.md" }
next = { title = "B.2.注意事项", path = "@/netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/b.2.-zhu-yi-shi-xiang.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 32, 257]
critical_text = "B.1.机制\nB.1.机制 { b 1 机制} B.1.1.默认启用 { b 1 1 默认启用} B.1.1.1.PKGSRC USE FORTIFY { b 1 1 1 pkgsrc use fortify} 它让一些常用库函数改用替代 wrapper；这些函数没有内建的边界检查，但在某些情况下本可以有。 有两种缓解级别： “weak”：只在编译期检查。 “strong”：在编译期和运行时都检查。 自 pkgsrc 2017Q3 起，“strong”已默认启用。 B.1.1.2.PKGSRC USE SSP { b 1 1 2 pkgsrc use ssp} 它启用一种栈溢出保护缓解机制。实现方式是为含有易受攻击对象的函数添加一个守护变量。函数进入时初始化守护变量，函数退出时检查它。如果在此期间变量被修改，守护检查会失败并强制退出程序。缓冲区溢出或内存破坏时可能发生这种情况，从而暴露这些缺陷。 可用的缓解级别有： “yes”：只保护编译器认为易受攻击的函数； “all”：保护每个函数； “strong”（默认）：在上述两种设置之间取得更好的平衡。 GCC 与 clang 都支持这种缓解。其他编译器也可能支持，名称可能不同。它尤其适用于不安全的编程语言，例如 C/C++。 自 pkgsrc 2017Q3 起，在已知支持的平台上默认启用“yes”。 自 pkgsrc 2021Q4 起，在已知支持的\nB.1.机制 {#b-1-机制}\nB.1.1.默认启用 {#b-1-1-默认启用}\nB.1.1.1.PKGSRC_USE_FORTIFY {#b-1-1-1-pkgsrc-use-fortify}\nB.1.1.2.PKGSRC_USE_SSP {#b-1-1-2-pkgsrc-use-ssp}\nB.1.1.3.PKGSRC_MKPIE {#b-1-1-3-pkgsrc-mkpie}\nB.1.1.4.PKGSRC_USE_RELRO {#b-1-1-4-pkgsrc-use-relro}\nB.1.2.默认不启用 {#b-1-2-默认不启用}\nB.1.2.1.PKGSRC_MKREPRO {#b-1-2-1-pkgsrc-mkrepro}\nB.1.2.2.PKGSRC_USE_STACK_CHECK {#b-1-2-2-pkgsrc-use-stack-check}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# B.1.机制 {#b-1-机制}

## B.1.1.默认启用 {#b-1-1-默认启用}

### B.1.1.1.PKGSRC_USE_FORTIFY {#b-1-1-1-pkgsrc-use-fortify}

它让一些常用库函数改用替代 wrapper；这些函数没有内建的边界检查，但在某些情况下本可以有。

有两种缓解级别：

- “weak”：只在编译期检查。
- “strong”：在编译期和运行时都检查。

自 pkgsrc-2017Q3 起，“strong”已默认启用。

### B.1.1.2.PKGSRC_USE_SSP {#b-1-1-2-pkgsrc-use-ssp}

它启用一种栈溢出保护缓解机制。实现方式是为含有易受攻击对象的函数添加一个守护变量。函数进入时初始化守护变量，函数退出时检查它。如果在此期间变量被修改，守护检查会失败并强制退出程序。缓冲区溢出或内存破坏时可能发生这种情况，从而暴露这些缺陷。

可用的缓解级别有：

- “yes”：只保护编译器认为易受攻击的函数；
- “all”：保护每个函数；
- “strong”（默认）：在上述两种设置之间取得更好的平衡。

GCC 与 clang 都支持这种缓解。其他编译器也可能支持，名称可能不同。它尤其适用于不安全的编程语言，例如 C/C++。

- 自 pkgsrc-2017Q3 起，在已知支持的平台上默认启用“yes”。
- 自 pkgsrc-2021Q4 起，在已知支持的平台上默认启用“strong”。

更多细节见：[维基百科上的缓冲区溢出保护](https://en.wikipedia.org/wiki/Buffer_overflow_protection)。

### B.1.1.3.PKGSRC_MKPIE {#b-1-1-3-pkgsrc-mkpie}

它要求为所有可执行文件创建 PIE（位置无关可执行文件）。PIE 机制通常用于共享库，使其可在运行时加载到不同地址。PIE 本身并没有有用的安全属性；但要充分利用某些安全属性（例如 ASLR），它却是必需的。有些操作系统支持地址空间布局随机化（ASLR），使程序每次运行时使用不同地址。这让攻击者更难猜测地址，从而使漏洞利用更难构造。有了 PIE，ASLR 才能真正作用于整个程序，而不仅是栈和堆。

只有已知支持 PIE 的工具链才会构建 PIE 可执行文件。目前这意味着 x86、ARM、SPARC64、m68k 与 MIPS 上的 NetBSD。

在 pkgsrc-2021Q3 分支之后，`PKGSRC_MKPIE` 已默认启用。

### B.1.1.4.PKGSRC_USE_RELRO {#b-1-1-4-pkgsrc-use-relro}

它也在某些情况下使一些安全漏洞的利用更加困难。

有两种缓解级别：

- partial（默认）：重排 ELF 节，使内部数据节位于程序自身数据节之前，非 PLT GOT 为只读；
- full：在 partial RELRO 之外，程序启动时立即执行所有重定位，使整个 GOT 只读。这可能大幅减慢大型程序的启动。

目前 GCC 支持该特性。许多软件发行版现在默认在“partial”级别启用此特性。

更多细节见：[使用只读重定位（RELRO）加固 ELF 二进制文件](https://www.redhat.com/en/blog/hardening-elf-binaries-using-relocation-read-only-relro)。

## B.1.2.默认不启用 {#b-1-2-默认不启用}

### B.1.2.1.PKGSRC_MKREPRO {#b-1-2-1-pkgsrc-mkrepro}

启用该选项后，pkgsrc 会尝试以可复现的方式构建软件包。这使得从同一棵树、使用相同选项构建的软件包产生逐位相同的结果。该选项应与 ASLR 和 `PKGSRC_MKPIE` 结合使用，以避免攻击者在尝试利用安全漏洞时得到可预测的地址偏移。

更多细节见：[可复现构建——一套从源码到二进制代码建立可独立验证路径的软件开发实践](https://reproducible-builds.org/)。

在 pkgsrc 完全可复现之前，很可能还需要做更多工作。

### B.1.2.2.PKGSRC_USE_STACK_CHECK {#b-1-2-2-pkgsrc-use-stack-check}

它使用 GCC 的 `-fstack-check` 实现另一种栈保护缓解机制。

它要求编译器生成验证代码，确保不会破坏栈。根据 GCC 手册页，这实际上只对多线程程序有用。
