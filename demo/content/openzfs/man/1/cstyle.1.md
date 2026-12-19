+++
title = "cstyle(1)"
template = "page.html"
weight = 79
date = 2026-10-21T18:11:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/1/cstyle.1.md"
nav_key = "openzfs/man/1/cstyle.1"
edit_path = "man/1/cstyle.1.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "故障排除", path = "@/openzfs/Basic-Concepts/Operations/Troubleshooting.md" }
next = { title = "dbufstat(1)", path = "@/openzfs/man/1/dbufstat.1.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "cstyle(1)\ncstyle(1) { cstyle 1} 名称 { 名称} — 检查 C 源文件中的常见风格错误 概述 { 概述} 说明 { 说明} 将检查 C 源文件（ 和 ）中的常见风格错误。它按文档所述的 C 风格规范进行检查：cstyle 文档。请注意，该文档中有许多内容都 无法 自动检查；仅仅因为你的代码通过了 检查，并不意味着你遵循了 Sun 的 C 风格。 代码风格责任自负 。 选项 { 选项} { c} 检查函数内部续行的缩进。Sun 的 C 风格规定，所有语句必须缩进到合适的制表位，且其后的续行必须从起始行 精确 缩进四个空格。此选项将启用一系列检查，仅用于发现函数内部的续行问题。检查存在一些限制，详见下文续行检查。 { p} 执行一些更严格的检查。包括 ANSI 的 else 和 endif 规则，并尝试检测类型转换后的空格。作为回写检查（putback checks）的一部分使用。 { v} 详细输出；包括出错行的文本。对于 选项，还会显示当前续行块中的第一条语句。 { p 1} 检查是否使用了非 POSIX 类型。过去曾使用过 u int 和 u long 这类类型，但如今已弃用，改用 POSIX 类型 uint t 、 ulong t 等。本选项用于检测那些弃用类型的使用，作为回写检查（putback check）的一部分。 { g} 同时输出 GitHub Actio\ncstyle(1) {#cstyle-1}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n选项 {#选项}\n`-c` {#c}\n`-p` {#p}\n`-v` {#v}\n`-P` {#p-1}\n`-g` {#g}\n环境 {#环境}\nCI {#ci}\n续行检查 {#续行检查}\n多条语句跨多行 {#多条语句跨多行}\nif/for/while 空语句未独占一行 {#if-for-while-空语句未独占一行}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# cstyle(1) {#cstyle-1}

## 名称 {#名称}

`cstyle` — 检查 C 源文件中的常见风格错误

## 概述 {#概述}

```sh,label=sh
cstyle [-chpvCP] [文件]…
```

## 说明 {#说明}

`cstyle` 将检查 C 源文件（`*.c` 和 `*.h`）中的常见风格错误。它按文档所述的 C 风格规范进行检查：[cstyle 文档](http://www.cis.upenn.edu/~lee/06cse480/data/cstyle.ms.pdf)。请注意，该文档中有许多内容都 **无法** 自动检查；仅仅因为你的代码通过了 `cstyle` 检查，并不意味着你遵循了 Sun 的 C 风格。 **代码风格责任自负** 。

## 选项 {#选项}

### `-c` {#c}

检查函数内部续行的缩进。Sun 的 C 风格规定，所有语句必须缩进到合适的制表位，且其后的续行必须从起始行 **精确** 缩进四个空格。此选项将启用一系列检查，仅用于发现函数内部的续行问题。检查存在一些限制，详见下文续行检查。

### `-p` {#p}

执行一些更严格的检查。包括 ANSI 的 **#else** 和 **#endif** 规则，并尝试检测类型转换后的空格。作为回写检查（putback checks）的一部分使用。

### `-v` {#v}

详细输出；包括出错行的文本。对于 `-c` 选项，还会显示当前续行块中的第一条语句。

### `-P` {#p-1}

检查是否使用了非 POSIX 类型。过去曾使用过 **u_int** 和 **u_long** 这类类型，但如今已弃用，改用 POSIX 类型 **uint_t** 、 **ulong_t** 等。本选项用于检测那些弃用类型的使用，作为回写检查（putback check）的一部分。

### `-g` {#g}

同时输出 GitHub Actions 风格的 `::error` 信息。

## 环境 {#环境}

### CI {#ci}

若设置了该变量且其值非空，则等同于使用 `-g` 选项。

## 续行检查 {#续行检查}

续行检查器是一个相对简单的状态机，它能了解 C 语言的布局规则，并能跨多行匹配括号等结构。但它存在一些限制：

1. 会导致括号不匹配的预处理宏（preprocessor macros）会干扰该行的检查。要修复此问题，需要确保每个 **#if** 分支的括号都是对称的。
2. 某些 cpp(1) 宏在其后不需要 **;** 。此类宏 **必须** 全部为大写字母（ALL_CAPS）；如果包含小写字母，会导致输出错误。

通常会在下次出现 **;** 、 **{** 或 **}** 时，自动修正错误的输出。

有些续行错误信息需要额外说明：

### 多条语句跨多行 {#多条语句跨多行}

如果一条多行的语句没有在语句边界处断开，将触发此错误。例如：

```c,label=c
if (this_is_a_long_variable == another_variable) a =
    b + c;
```

会触发错误。

正确写法应为：

```c,label=c
if (this_is_a_long_variable == another_variable)
    a = b + c;
```

### if/for/while 空语句未独占一行 {#if-for-while-空语句未独占一行}

为了可读性，if、for 和 while 语句的空语句应独占一行。例如：

```c,label=c
while (do_something(&x) == 0);
```

会触发错误。

正确写法应为：

```c,label=c
while (do_something(&x) == 0)
    ;
```


2022 年 4 月 4 日 Debian

