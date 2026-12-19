+++
title = "第 4 章 本地化和国际化——L10N 和 I18N"
template = "page.html"
weight = 8
date = 2026-12-11T16:29:52+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/developers-handbook/edit/main/di-yi-bu-fen-ji-chu/di-4-zhang-ben-di-hua-he-guo-ji-hua-l10n-he-i18n.md"
nav_key = "developers-handbook/di-yi-bu-fen-ji-chu/di-4-zhang-ben-di-hua-he-guo-ji-hua-l10n-he-i18n"
edit_path = "di-yi-bu-fen-ji-chu/di-4-zhang-ben-di-hua-he-guo-ji-hua-l10n-he-i18n.md"
updated = "2026-12-11T16:29:52+08:00"
prev = { title = "第 3 章 安全编程", path = "@/developers-handbook/di-yi-bu-fen-ji-chu/di-3-zhang-an-quan-bian-cheng.md" }
next = { title = "第 5 章 源代码树准则与规范", path = "@/developers-handbook/di-yi-bu-fen-ji-chu/di-5-zhang-yuan-dai-ma-shu-zhun-ze-yu-gui-fan.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 33, 257]
critical_text = "第 4 章 本地化和国际化——L10N 和 I18N\n第 4 章 本地化和国际化——L10N 和 I18N { 第 4 章 本地化和国际化——l10n 和 i18n} 4.1. 编写符合 I18N 标准的程序 { 4 1 编写符合 i18n 标准的程序} 为了让你的应用对其他语言的用户更有用，我们希望你能按照 I18N 标准来编程。GNU gcc 编译器以及 QT、GTK 这样的图形界面库都通过对字符串的特殊处理来支持 I18N。让程序符合 I18N 标准非常容易，它能让贡献者迅速把你的应用移植到其他语言。更多细节请参阅所用库专门的 I18N 文档。 与普遍看法相反，符合 I18N 的代码其实很容易编写。它通常只涉及用库特定的函数把你的字符串包装起来。此外，请务必支持宽字符或多字节字符。 4.1.1. 统一 I18N 工作的呼声 { 4 1 1 统一 i18n 工作的呼声} 我们注意到，各个国家各自的 I18N/L10N 工作一直在重复彼此的劳动。我们当中许多人在反复地、低效地重新发明轮子。我们希望 I18N 领域的各个主要团体能够汇聚起来，形成类似 Core Team 职责那样的集体协作。 目前，我们希望你在编写或移植 I18N 程序时，能把它发送到各国相关的 FreeBSD 邮件列表进行测试。将来，我们希望创造出无需任何肮脏技巧（dirty hack）就能开箱即用地以所有语言工作的应用。 FreeBSD 国际化邮件列表已经建立。如\n第 4 章 本地化和国际化——L10N 和 I18N {#第-4-章-本地化和国际化——l10n-和-i18n}\n4.1. 编写符合 I18N 标准的程序 {#_4-1-编写符合-i18n-标准的程序}\n4.1.1. 统一 I18N 工作的呼声 {#_4-1-1-统一-i18n-工作的呼声}\n4.1.2. Perl 与 Python {#_4-1-2-perl-与-python}\n4.2. 使用 POSIX.1 本地语言支持（NLS）实现消息本地化 {#_4-2-使用-posix-1-本地语言支持-nls-实现消息本地化}\n4.2.1. 将本地化消息组织成目录文件 {#_4-2-1-将本地化消息组织成目录文件}\n4.2.2. 在源代码中使用目录文件 {#_4-2-2-在源代码中使用目录文件}\n4.2.3. 一个实际示例 {#_4-2-3-一个实际示例}\n4.2.3.1. 减少需要本地化的字符串数量 {#_4-2-3-1-减少需要本地化的字符串数量}\n4.2.4. 利用 **bsd.nls.mk** {#_4-2-4-利用-bsd-nls-mk}\nFreeBSD 开发者手册\n目录\n商标\n概述\n第 1 章 简介\n第 2 章 编程工具\n第 3 章 安全编程\n第 4 章 本地化和国际化——L10N 和 I18N\n第 5 章 源代码树准则与规范\n第 6 章 回归测试与性能测试\n第 7 章 套接字\n第 8 章 IPv6 内部实现\n第 9 章 构建和安装 FreeBSD 内核\n第 10 章 内核调试\n参考文献"
+++
# 第 4 章 本地化和国际化——L10N 和 I18N {#第-4-章-本地化和国际化——l10n-和-i18n}

## 4.1. 编写符合 I18N 标准的程序 {#_4-1-编写符合-i18n-标准的程序}

为了让你的应用对其他语言的用户更有用，我们希望你能按照 I18N 标准来编程。GNU gcc 编译器以及 QT、GTK 这样的图形界面库都通过对字符串的特殊处理来支持 I18N。让程序符合 I18N 标准非常容易，它能让贡献者迅速把你的应用移植到其他语言。更多细节请参阅所用库专门的 I18N 文档。

与普遍看法相反，符合 I18N 的代码其实很容易编写。它通常只涉及用库特定的函数把你的字符串包装起来。此外，请务必支持宽字符或多字节字符。

### 4.1.1. 统一 I18N 工作的呼声 {#_4-1-1-统一-i18n-工作的呼声}

我们注意到，各个国家各自的 I18N/L10N 工作一直在重复彼此的劳动。我们当中许多人在反复地、低效地重新发明轮子。我们希望 I18N 领域的各个主要团体能够汇聚起来，形成类似 Core Team 职责那样的集体协作。

目前，我们希望你在编写或移植 I18N 程序时，能把它发送到各国相关的 FreeBSD 邮件列表进行测试。将来，我们希望创造出无需任何肮脏技巧（dirty hack）就能开箱即用地以所有语言工作的应用。

[FreeBSD 国际化邮件列表](https://lists.freebsd.org/subscription/freebsd-i18n)已经建立。如果你是一名 I18N/L10N 开发者，请把你的评论、想法、问题以及任何你认为相关的内容发送过去。

### 4.1.2. Perl 与 Python {#_4-1-2-perl-与-python}

Perl 和 Python 都有 I18N 和宽字符处理库。请使用它们来满足 I18N 要求。

## 4.2. 使用 POSIX.1 本地语言支持（NLS）实现消息本地化 {#_4-2-使用-posix-1-本地语言支持-nls-实现消息本地化}

在诸如支持各种输入编码，或支持不同小数分隔符等国家惯例这类基础 I18N 功能之上，I18N 还有一个更高的层次：把各程序写往输出的消息也本地化。一种常见的做法是使用 POSIX.1 NLS 函数，它们是作为 FreeBSD 基本系统的一部分提供的。

### 4.2.1. 将本地化消息组织成目录文件 {#_4-2-1-将本地化消息组织成目录文件}

POSIX.1 NLS 基于目录文件（catalog file），其中以所需编码存放本地化的消息。消息被组织成若干集合，每条消息在所属集合中用一个整数编号来标识。目录文件按惯例以它所包含本地化消息的语言环境命名，后接 `.msg` 扩展名。例如，ISO8859-2 编码的匈牙利语消息应存放在名为 **hu_HU.ISO8859-2** 的文件中。

这些目录文件是普通文本文件，内含带编号的消息。以 `$` 符号开头的行可以写注释。集合的边界也用特殊注释分隔，此时关键字 `set` 必须紧跟 `$` 符号。`set` 关键字后面再跟上集合编号。例如：

```sh,label=sh
$set 1
```

真正的消息条目以消息编号开头，后面跟着本地化的消息。这里接受 [printf(3)](https://man.freebsd.org/cgi/man.cgi?query=printf&sektion=3&format=html) 中那些众所周知的修饰符：

```sh,label=sh
15 "File not found: %s\n"
```

语言目录文件必须先编译成二进制形式，之后才能由程序打开。这一转换用 [gencat(1)](https://man.freebsd.org/cgi/man.cgi?query=gencat&sektion=1&format=html) 工具完成。它的第一个参数是编译后的目录文件名，其余参数则是输入的目录文件。本地化消息也可以组织到更多目录文件中，然后用 [gencat(1)](https://man.freebsd.org/cgi/man.cgi?query=gencat&sektion=1&format=html) 把它们全部一起处理。

### 4.2.2. 在源代码中使用目录文件 {#_4-2-2-在源代码中使用目录文件}

使用目录文件很简单。为了使用相关函数，必须包含 **nl_types.h**。在使用某个目录之前，必须先用 [catopen(3)](https://man.freebsd.org/cgi/man.cgi?query=catopen&sektion=3&format=html) 打开它。该函数接受两个参数。第一个参数是已安装并编译好的目录名，通常使用程序名，例如 grep。这个名字会被用来查找编译后的目录文件。[catopen(3)](https://man.freebsd.org/cgi/man.cgi?query=catopen&sektion=3&format=html) 会在 **/usr/share/nls/locale/catname** 和 **/usr/local/share/nls/locale/catname** 中查找该文件，其中 `locale` 是所用的语言环境，`catname` 就是我们正在讨论的目录名。第二个参数是一个常量，可以取以下两个值：

* `NL_CAT_LOCALE`，表示所用的目录文件将基于 `LC_MESSAGES`。
* `0`，表示必须使用 `LANG` 来打开相应的目录。

[catopen(3)](https://man.freebsd.org/cgi/man.cgi?query=catopen&sektion=3&format=html) 调用返回一个类型为 `nl_catd` 的目录标识符。可能返回的错误代码列表请参阅其手册页。

打开目录之后，可以用 [catgets(3)](https://man.freebsd.org/cgi/man.cgi?query=catgets&sektion=3&format=html) 来取出消息。第一个参数是 [catopen(3)](https://man.freebsd.org/cgi/man.cgi?query=catopen&sektion=3&format=html) 返回的目录标识符，第二个是集合编号，第三个是消息编号，第四个是回退消息，当无法从目录文件中取出所请求的消息时就会返回它。

使用完目录文件后，必须调用 [catclose(3)](https://man.freebsd.org/cgi/man.cgi?query=catclose&sektion=3&format=html) 把它关闭，该函数只有一个参数，即目录标识符。

### 4.2.3. 一个实际示例 {#_4-2-3-一个实际示例}

下面的示例将演示一种灵活使用 NLS 目录的简便方法。

以下代码行需要放入程序的公共头文件，并在所有需要本地化消息的源文件中包含该头文件：

```c,label=c
#ifdef WITHOUT_NLS
#define getstr(n)	 nlsstr[n]
#else
#include <nl_types.h>

extern nl_catd		 catalog;
#define getstr(n)	 catgets(catalog, 1, n, nlsstr[n])
#endif

extern char		*nlsstr[];
```

接着，把下面这些内容放进主源文件的全局声明部分：

```c,label=c
#ifndef WITHOUT_NLS
#include <nl_types.h>
nl_catd	 catalog;
#endif

/*
 * 当禁用 NLS 或找不到目录文件时使用的默认消息。
 */
char    *nlsstr[] = {
        "",
/* 1*/  "some random message",
/* 2*/  "some other message"
};
```

接下来是打开、读取和关闭目录的实际代码片段：

```c,label=c
#ifndef WITHOUT_NLS
	catalog = catopen("myapp", NL_CAT_LOCALE);
#endif

...

printf(getstr(1));

...

#ifndef WITHOUT_NLS
	catclose(catalog);
#endif
```

#### 4.2.3.1. 减少需要本地化的字符串数量 {#_4-2-3-1-减少需要本地化的字符串数量}

有一种很好的方法可以减少需要本地化的字符串，那就是使用 libc 的错误消息。这同样有助于避免重复，并为许多程序都可能遇到的常见错误提供一致的错误消息。

首先，下面是一个没有使用 libc 错误消息的例子：

```c,label=c
#include <err.h>
...
if (!S_ISDIR(st.st_mode))
	errx(1, "argument is not a directory");
```

这个例子可以改写为读取 `errno` 并据此打印错误消息的形式：

```c,label=c
#include <err.h>
#include <errno.h>
...
if (!S_ISDIR(st.st_mode)) {
	errno = ENOTDIR;
	err(1, NULL);
}
```

在这个例子中，自定义字符串被去掉了，因此翻译人员在本地化该程序时工作量更少，而用户遇到这个错误时会看到常见的 “Not a directory” 错误消息。这条消息对他们来说或许更加熟悉。请注意，为了直接访问 `errno`，必须包含 **errno.h**。

值得指出的是，在某些情况下 `errno` 会由先前的调用自动设置，因此不必显式设置它：

```c,label=c
#include <err.h>
...
if ((p = malloc(size)) == NULL)
	err(1, NULL);
```

### 4.2.4. 利用 **bsd.nls.mk** {#_4-2-4-利用-bsd-nls-mk}

使用目录文件需要若干重复的步骤，例如编译目录文件并把它们安装到正确位置。为了进一步简化这一过程，**bsd.nls.mk** 引入了一些宏。你无需显式包含 **bsd.nls.mk**，它会由常见的 Makefile（如 **bsd.prog.mk** 或 **bsd.lib.mk**）自动引入。

通常，只要定义 `NLSNAME`（它应包含 [catopen(3)](https://man.freebsd.org/cgi/man.cgi?query=catopen&sektion=3&format=html) 第一个参数中用到的目录名），并在 `NLS` 中列出各个目录文件（不带 `.msg` 扩展名）就够了。下面是一个示例，配合前面的代码示例可以把 NLS 关掉。必须定义 `WITHOUT_NLS` [make(1)](https://man.freebsd.org/cgi/man.cgi?query=make&sektion=1&format=html) 变量，才能构建不带 NLS 支持的程序。

```sh,label=sh
.if !defined(WITHOUT_NLS)
NLS=	es_ES.ISO8859-1
NLS+=	hu_HU.ISO8859-2
NLS+=	pt_BR.ISO8859-1
.else
CFLAGS+=	-DWITHOUT_NLS
.endif
```

按惯例，目录文件放在 **nls** 子目录下，这也是 **bsd.nls.mk** 的默认行为。不过，可以通过 `NLSSRCDIR` [make(1)](https://man.freebsd.org/cgi/man.cgi?query=make&sektion=1&format=html) 变量来覆盖目录文件的位置。预编译目录文件的默认名称同样遵循前面提到的命名惯例，不过也可以通过设置 `NLSNAME` 变量来覆盖它。还有一些其他选项可以对目录文件的处理进行微调，但通常并不需要，因此这里不再介绍。关于 **bsd.nls.mk** 的更多信息，请直接参阅该文件本身，它篇幅简短、易于理解。
