+++
title = "第 3 章 安全编程"
template = "page.html"
weight = 7
date = 2026-12-11T16:29:52+08:00
updated = 2026-12-11T16:29:52+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/developers-handbook/edit/main/di-yi-bu-fen-ji-chu/di-3-zhang-an-quan-bian-cheng.md"
nav_key = "developers-handbook/di-yi-bu-fen-ji-chu/di-3-zhang-an-quan-bian-cheng.md"
edit_path = "di-yi-bu-fen-ji-chu/di-3-zhang-an-quan-bian-cheng.md"
updated = "2026-12-11T16:29:52+08:00"
prev = { title = "第 2 章 编程工具", path = "@/developers-handbook/di-yi-bu-fen-ji-chu/di-2-zhang-bian-cheng-gong-ju.md" }
next = { title = "第 4 章 本地化和国际化——L10N 和 I18N", path = "@/developers-handbook/di-yi-bu-fen-ji-chu/di-4-zhang-ben-di-hua-he-guo-ji-hua-l10n-he-i18n.md" }
font_preload = [5, 6, 7, 8, 9, 13, 16, 27, 28, 29, 30, 32, 257]
+++
# 第 3 章 安全编程 {#第-3-章-安全编程}

## 3.1. 概要 {#_3-1-概要}

本章介绍几十年来一直困扰 UNIX® 程序员的若干安全问题，以及一些可用于帮助程序员避免写出可被利用代码的新工具。

## 3.2. 安全设计方法论 {#_3-2-安全设计方法论}

编写安全的应用需要一种极其审慎且悲观的世界观。应用应按照“最小权限”原则运行，任何时候都不应让进程拥有的访问权限超过完成其功能所必需的最低限度。应尽可能复用已测试过的代码，以避免他人或许早已修复的常见错误。

UNIX® 环境的一个陷阱在于，人们太容易对环境是否正常作出假设。应用绝不应信任用户输入（无论以何种形式）、系统资源、进程间通信，或事件发生的时序。UNIX® 进程并非同步执行，因此逻辑操作极少是原子的。

## 3.3. 缓冲区溢出 {#_3-3-缓冲区溢出}

缓冲区溢出自冯·诺依曼架构[1](@/developers-handbook/di-si-bu-fen-fu-lu/can-kao-wen-xian.md)诞生之初便已存在，到 1988 年莫里斯互联网蠕虫事件时才首次广为人知。遗憾的是，同样基本的攻击手法至今依然有效。迄今为止最常见的缓冲区溢出攻击，是基于破坏栈的。

大多数现代计算机系统使用栈来向过程传递参数并存储局部变量。栈是位于进程映像高地址区的一块后进先出（LIFO）缓冲区。当程序调用一个函数时，会创建一个新的“栈帧”。这个栈帧由传给函数的参数以及数量可变的局部变量空间构成。“栈指针”是一个寄存器，保存当前栈顶的位置。由于每当有新值被压入栈顶时这个值都在不断变化，许多实现还提供了一个“帧指针”，它位于栈帧起始处附近，使得局部变量可以更方便地相对它来寻址。[1](@/developers-handbook/di-si-bu-fen-fu-lu/can-kao-wen-xian.md) 函数调用的返回地址同样存放在栈上，而这正是栈溢出漏洞的根源，因为溢出函数中的某个局部变量可能会覆盖该函数的返回地址，从而有可能让恶意用户执行其想要的任意代码。

尽管基于栈的攻击是迄今为止最常见的，但同样也可能通过基于堆（malloc/free）的攻击来溢出栈。

C 语言不像许多其他语言那样对数组或指针进行自动的边界检查。此外，标准 C 库中还充斥着一批非常危险的函数。

| 函数声明 | 风险说明 |
| :------: | :------: |
| `strcpy(char *dest, const char *src)` | 可能溢出 dest 缓冲区 |
| `strcat(char *dest, const char *src)` | 可能溢出 dest 缓冲区 |
| `getwd(char *buf)` | 可能溢出 buf 缓冲区 |
| `gets(char *s)` | 可能溢出 s 缓冲区 |
| `[vf]scanf(const char *format, ...)` | 可能溢出其参数 |
| `realpath(char *path, char resolved_path[])` | 可能溢出 path 缓冲区 |
| `[v]sprintf(char *str, const char *format, ...)` | 可能溢出 str 缓冲区 |

### 3.3.1. 缓冲区溢出示例 {#_3-3-1-缓冲区溢出示例}

下面的示例代码包含一个缓冲区溢出，其目的是覆盖返回地址，并跳过紧随函数调用之后的那条指令。（灵感来自 Phrack[4](@/developers-handbook/di-si-bu-fen-fu-lu/can-kao-wen-xian.md)）

```c,label=c
#include <stdio.h>

void manipulate(char *buffer) {
  char newbuffer[80];
  strcpy(newbuffer,buffer);
}

int main() {
  char ch,buffer[4096];
  int i=0;

  while ((buffer[i++] = getchar()) != '\n') {};

  i=1;
  manipulate(buffer);
  i=2;
  printf("The value of i is : %d\n",i);
  return 0;
}
```

让我们看看，如果在这个小程序里输入 160 个空格再按回车，该进程的内存映像会是什么样子。

[ XXX 此处应有插图！ ]

显然，还可以构造出更具恶意性的输入，用来执行真正编译好的指令（例如 exec(/bin/sh)）。

### 3.3.2. 避免缓冲区溢出 {#_3-3-2-避免缓冲区溢出}

解决栈溢出问题最直接的办法，是始终使用限制长度的内存操作函数和字符串复制函数。`strncpy` 和 `strncat` 是标准 C 库的一部分。这些函数接受一个长度值作为参数，该值不应大于目标缓冲区的大小。随后这些函数会从源向目标最多复制 'length' 个字节。不过这些函数存在若干问题。当输入缓冲区的大小与目标一样大时，这两个函数都不保证以 NUL 结尾。此外，长度参数在 strncpy 和 strncat 之间的用法并不一致，因此程序员很容易搞混它们的正确用法。与 `strcpy` 相比，把短字符串复制进大缓冲区时还会有明显的性能损失，因为 `strncpy` 会用 NUL 填满所指定的大小。

还有另一种内存复制实现可以绕开这些问题。当给定一个非零长度参数时，`strlcpy` 和 `strlcat` 函数保证目标字符串总是以 null 结尾。

#### 3.3.2.1. 基于编译器的运行时边界检查 {#_3-3-2-1-基于编译器的运行时边界检查}

遗憾的是，公开使用的代码中仍有种类繁多的情况会盲目地复制内存，而不使用我们刚才讨论的任何有界复制例程。幸运的是，有一种办法可以帮助防止这类攻击——运行时边界检查，若干 C/C++ 编译器都实现了它。

ProPolice 就是这样一个编译器特性，已集成到 [gcc(1)](https://man.freebsd.org/cgi/man.cgi?query=gcc&sektion=1&format=html) 4.1 及以后版本中。它取代并扩展了更早的 StackGuard [gcc(1)](https://man.freebsd.org/cgi/man.cgi?query=gcc&sektion=1&format=html) 扩展。

ProPolice 通过在调用任何函数之前向栈中的关键区域放置伪随机数，帮助防范基于栈的缓冲区溢出及其他攻击。函数返回时，会检查这些“金丝雀”值，一旦发现它们被改动过，可执行文件便会立即中止。因此，任何试图修改返回地址或栈上其他变量以图运行恶意代码的行为都很难得逞，因为攻击者还必须设法保持这些伪随机金丝雀值原封不动。

用 ProPolice 重新编译你的应用，是阻止大多数缓冲区溢出攻击的一种有效手段，但它仍有可能被攻破。

#### 3.3.2.2. 基于库的运行时边界检查 {#_3-3-2-2-基于库的运行时边界检查}

对于无法重新编译的纯二进制软件，基于编译器的机制完全无用。针对这种情况，有一些库重新实现了 C 库中的不安全函数（`strcpy`、`fscanf`、`getwd` 等），并确保这些函数永远不会越过栈指针写入。

* libsafe
* libverify
* libparanoia

遗憾的是，这些基于库的防护措施存在若干缺点。这些库只能防范极少数与安全相关的问题，并且忽略了去解决真正的问题。如果应用是用 -fomit-frame-pointer 编译的，这些防护可能会失效。此外，LD_PRELOAD 和 LD_LIBRARY_PATH 环境变量可能被用户覆盖或取消设置。

## 3.4. SetUID 问题 {#_3-4-setuid-问题}

任何一个给定进程都至少与 6 种不同的 ID 相关联，因此你必须非常小心地处理你的进程在任何给定时刻所拥有的访问权限。特别是，所有 seteuid 应用都应在其权限不再需要时立即放弃它们。

真实用户 ID 只能由超级用户进程更改。登录程序在用户初次登录时设置它，此后很少更改。

如果程序设置了它的 seteuid 位，那么有效用户 ID 就由 `exec()` 函数设置。应用可以随时调用 `seteuid()`，把有效用户 ID 设为真实用户 ID 或已保存的 set-user-ID。当有效用户 ID 由 `exec()` 函数设置时，先前的值会保存到已保存的 set-user-ID 中。

## 3.5. 限制程序的运行环境 {#_3-5-限制程序的运行环境}

限制进程的传统方法是使用 `chroot()` 系统调用。该系统调用会更改某个进程及其所有子进程引用其他所有路径时所依据的根目录。要使此调用成功，进程必须对所指的目录拥有执行（搜索）权限。新环境实际上要等你 `chdir()` 进入新环境之后才会真正生效。还应指出的是，如果进程拥有 root 权限，它可以轻易地逃出 chroot 环境。这可以通过创建设备节点来读取内核内存、将调试器附加到 [chroot(8)](https://man.freebsd.org/cgi/man.cgi?query=chroot&sektion=8&format=html) 环境之外的进程，或以许多其他富有创意的方式来实现。

`chroot()` 系统调用的行为可以在某种程度上由 `sysctl` 变量 kern.chroot_allow_open_directories 控制。当该值设为 0 时，如果有任何目录处于打开状态，`chroot()` 会以 EPERM 失败。若设为默认值 1，则当有目录打开并且进程已经受过一次 `chroot()` 调用时，`chroot()` 会以 EPERM 失败。对于任何其他值，对打开目录的检查将被完全绕过。

### 3.5.1. FreeBSD 的 jail 功能 {#_3-5-1-freebsd-的-jail-功能}

Jail 的概念在 `chroot()` 的基础上加以扩展，通过限制超级用户的权力来创建一个真正的“虚拟服务器”。一旦设定了一个 Jail，所有网络通信都必须通过指定的 IP 地址进行，而且该 Jail 中“root 权限”的威力受到严重约束。

身处 Jail 之中时，内核中任何通过 `suser()` 调用对超级用户权限的检验都会失败。不过，某些对 `suser()` 的调用已改为新接口 `suser_xxx()`。该函数负责识别或拒绝被囚禁进程对超级用户权限的访问。

被 jail 环境中的超级用户进程拥有以下权力：

* 通过 `setuid`、`seteuid`、`setgid`、`setegid`、`setgroups`、`setreuid`、`setregid`、`setlogin` 操作用户凭证
* 通过 `setrlimit` 设置资源限制
* 修改某些 sysctl 节点（kern.hostname）
* `chroot()`
* 在 vnode 上设置标志：`chflags`、`fchflags`
* 设置 vnode 的属性，如文件权限、所有者、所属组、大小、访问时间和修改时间
* 在 Internet 域中绑定特权端口（端口 < 1024）

`Jail` 是在安全环境中运行应用程序的一个非常有用的工具，但它确实有一些缺点。目前，IPC 机制尚未转换到 `suser_xxx`，因此像 MySQL 这样的应用无法在 Jail 内运行。超级用户访问权限在 Jail 内的含义可能非常有限，但无法确切说明“非常有限”究竟指什么。

### 3.5.2. POSIX®.1e 进程能力 {#_3-5-2-posix®-1e-进程能力}

POSIX® 发布了一份工作草案，新增了事件审计、访问控制列表、细粒度特权、信息标记和强制访问控制。

这是一项仍在进行中的工作，也是 [TrustedBSD](http://www.trustedbsd.org/) 项目的重点。部分初期工作已提交到 FreeBSD-CURRENT（cap_set_proc(3)）。

## 3.6. 信任 {#_3-6-信任}

应用绝不应假设用户环境的任何方面是正常的。这包括（但绝不限于）：用户输入、信号、环境变量、资源、IPC、mmap、文件系统工作目录、文件描述符、打开文件的数量，等等。

你绝不应假设自己能够捕获用户可能提供的所有形式的非法输入。相反，你的应用应使用正向过滤，只允许你认为安全的那一小部分输入。不当的数据校验一直是许多漏洞的根源，在万维网上的 CGI 脚本中尤其如此。对于文件名，你需要格外小心路径（"../"、"/"）、符号链接和 shell 转义字符。

Perl 有一个非常酷的特性，叫做“Taint”（污染）模式，可用于防止脚本以不安全的方式使用源自程序外部的数据。该模式会检查命令行参数、环境变量、区域设置信息、某些系统调用的结果（`readdir()`、`readlink()`、`getpwxxx()`）以及所有文件输入。

## 3.7. 竞争条件 {#_3-7-竞争条件}

竞争条件是由对事件相对时序的意外依赖所引起的异常行为。换句话说，程序员错误地假定某个特定事件总会发生在另一个事件之前。

竞争条件的一些常见成因是信号、访问检查和文件打开。信号本质上是异步事件，因此在处理它们时必须格外小心。先以 `access(2)` 检查访问权限、再 `open(2)` 的做法显然不是原子的。用户可以在两次调用之间移走文件。特权应用应当改为先 `seteuid()`，然后直接调用 `open()`。同理，应用应始终在 `open()` 之前设置恰当的 umask，从而省去那些多余的 `chmod()` 调用。
