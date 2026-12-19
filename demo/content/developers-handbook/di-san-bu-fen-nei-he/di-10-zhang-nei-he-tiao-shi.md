+++
title = "第 10 章 内核调试"
template = "page.html"
weight = 14
date = 2026-12-11T16:29:52+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/developers-handbook/edit/main/di-san-bu-fen-nei-he/di-10-zhang-nei-he-tiao-shi.md"
nav_key = "developers-handbook/di-san-bu-fen-nei-he/di-10-zhang-nei-he-tiao-shi"
edit_path = "di-san-bu-fen-nei-he/di-10-zhang-nei-he-tiao-shi.md"
updated = "2026-12-11T16:29:52+08:00"
prev = { title = "第 9 章 构建和安装 FreeBSD 内核", path = "@/developers-handbook/di-san-bu-fen-nei-he/di-9-zhang-gou-jian-he-an-zhuang-freebsd-nei-he.md" }
next = { title = "参考文献", path = "@/developers-handbook/di-si-bu-fen-fu-lu/can-kao-wen-xian.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "第 10 章 内核调试\n第 10 章 内核调试 { 第 10 章 内核调试} 10.1. 获取内核崩溃转储 { 10 1 获取内核崩溃转储} 在运行开发版内核（例如 FreeBSD CURRENT）时，例如让内核处于极端条件下（极高的平均负载、数万个连接、异常庞大的并发用户数、数百个 jail(8) 等等），或者在 FreeBSD STABLE 上使用新特性或设备驱动（例如 PAE）时，内核有时会 panic。一旦发生 panic，本章将演示如何从一次崩溃中提取有用的信息。 内核一旦 panic，系统重启就在所难免。系统一旦重启，物理内存（RAM）的内容就会丢失，panic 之前位于交换设备上的任何数据也同样丢失。为保住物理内存中的数据，内核利用交换设备作为临时场所，用来在崩溃后跨越一次重启保存 RAM 中的数据。这样一来，FreeBSD 在崩溃后启动时，就能提取出内核映像并着手调试。 注意 一块被配置为转储设备的交换设备，仍然照常充当交换设备。目前不支持转储到非交换设备（例如磁带或 CDRW）。这里的“交换设备”与“交换分区”同义。 可用的内核崩溃转储有几种类型： 完整内存转储 ： 包含物理内存的完整内容。 小型转储 ： 只包含内核正在使用的内存页。 文本转储 ： 包含捕获下来的、脚本化的或交互式的调试器输出。 小型转储是默认的转储类型，在大多数情况下，它足以捕获完整内存转储中所有必需的信息，因为大多数\n第 10 章 内核调试 {#第-10-章-内核调试}\n10.1. 获取内核崩溃转储 {#_10-1-获取内核崩溃转储}\n10.1.1. 配置转储设备 {#_10-1-1-配置转储设备}\n10.1.2. 提取内核转储 {#_10-1-2-提取内核转储}\n10.1.3. 测试内核转储配置 {#_10-1-3-测试内核转储配置}\nshutdown now\nmount -a -u -r\nsysctl debug.kdb.panic=1\n10.2. 使用 `kgdb` 调试内核崩溃转储 {#_10-2-使用-kgdb-调试内核崩溃转储}\nkgdb -n N\nkgdb -n last\nkgdb /boot/kernel/kernel /var/crash/vmcore.0\n10.3. 使用 DDB 进行在线内核调试 {#_10-3-使用-ddb-进行在线内核调试}\nsysctl debug.kdb.enter=1\n10.4. 使用远程 GDB 进行在线内核调试 {#_10-4-使用远程-gdb-进行在线内核调试}\nsysctl debug.kdb.current=gdb\nsysctl debug.kdb.enter=1\ncd /usr/obj/usr/src/amd64.amd64/sys/GENERIC/\nkgdb kernel\n10.5. 调试控制台驱动 {#_10-5-调试控制台驱动}\n10.6. 调试死锁 {#_10-6-调试死锁}\n10.7. 使用 Dcons 进行内核调试 {#_10-7-使用-dcons-进行内核调试}\n10.7.1. 通过 FireWire® 使用 Dcons {#_10-7-1-通过-firewire®-使用-dcons}\n10.7.1.1. 在目标机器上启用 FireWire® 与 Dcons 支持 {#_10-7-1-1-在目标机器上启用-firewire®-与-dcons-支持}\ncd /sys/boot/i386 && make clean && make && make install\n10.7.1.2. 在主机机器上启用 FireWire® 与 Dcons 支持 {#_10-7-1-2-在主机机器上启用-firewire®-与-dcons-支持}\nkldload firewire\ndconschat -e \\# -br -G 12345 -t 00-11-22-33-44-55-66-77\n10.7.1.3. 一些通用提示 {#_10-7-1-3-一些通用提示}\nconscontrol delete ttyd0\t     # 串口控制台\nconscontrol delete consolectl\t# 视频/键盘\n10.7.2. 配合 KVM 使用 Dcons {#_10-7-2-配合-kvm-使用-dcons}\n10.7.2.1. 配合 KVM 使用 Dcons {#_10-7-2-1-配合-kvm-使用-dcons}\ndconschat -1\ndconschat -1 -M vmcore.XX\nfwcontrol -m target_eui64\nkgdb kernel /dev/fwmem0.2\n10.8. 用于调试的内核选项词汇表 {#_10-8-用于调试的内核选项词汇表}\nFreeBSD 开发者手册\n目录\n商标\n概述\n第 1 章 简介\n第 2 章 编程工具\n第 3 章 安全编程\n第 4 章 本地化和国际化——L10N 和 I18N\n第 5 章 源代码树准则与规范\n第 6 章 回归测试与性能测试\n第 7 章 套接字\n第 8 章 IPv6 内部实现\n第 9 章 构建和安装 FreeBSD 内核\n第 10 章 内核调试\n参考文献"
+++
# 第 10 章 内核调试 {#第-10-章-内核调试}

## 10.1. 获取内核崩溃转储 {#_10-1-获取内核崩溃转储}

在运行开发版内核（例如 FreeBSD-CURRENT）时，例如让内核处于极端条件下（极高的平均负载、数万个连接、异常庞大的并发用户数、数百个 [jail(8)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8&format=html) 等等），或者在 FreeBSD-STABLE 上使用新特性或设备驱动（例如 PAE）时，内核有时会 panic。一旦发生 panic，本章将演示如何从一次崩溃中提取有用的信息。

内核一旦 panic，系统重启就在所难免。系统一旦重启，物理内存（RAM）的内容就会丢失，panic 之前位于交换设备上的任何数据也同样丢失。为保住物理内存中的数据，内核利用交换设备作为临时场所，用来在崩溃后跨越一次重启保存 RAM 中的数据。这样一来，FreeBSD 在崩溃后启动时，就能提取出内核映像并着手调试。

>**注意**
>
> 一块被配置为转储设备的交换设备，仍然照常充当交换设备。目前不支持转储到非交换设备（例如磁带或 CDRW）。这里的“交换设备”与“交换分区”同义。

可用的内核崩溃转储有几种类型：

**完整内存转储**：
包含物理内存的完整内容。

**小型转储**：
只包含内核正在使用的内存页。

**文本转储**：
包含捕获下来的、脚本化的或交互式的调试器输出。

小型转储是默认的转储类型，在大多数情况下，它足以捕获完整内存转储中所有必需的信息，因为大多数问题仅凭内核状态就能定位。

### 10.1.1. 配置转储设备 {#_10-1-1-配置转储设备}

在内核将其物理内存内容转储到转储设备之前，必须先配置好转储设备。转储设备是通过 [dumpon(8)](https://man.freebsd.org/cgi/man.cgi?query=dumpon&sektion=8&format=html) 命令指定给内核的，告诉它把内核崩溃转储保存到哪里。[dumpon(8)](https://man.freebsd.org/cgi/man.cgi?query=dumpon&sektion=8&format=html) 程序必须在使用 [swapon(8)](https://man.freebsd.org/cgi/man.cgi?query=swapon&sektion=8&format=html) 配置好交换分区之后调用。这通常通过在 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 中把 `dumpdev` 变量设为交换设备的路径（提取内核转储的推荐方式），或设为 `AUTO` 以使用第一个已配置的交换设备来处理。在 HEAD 中，`dumpdev` 默认为 `AUTO`，而在 RELENG_* 分支上则改为 `NO`（RELENG_7 除外，它仍设为 `AUTO`）。在 FreeBSD 9.0-RELEASE 及之后版本中，bsdinstall 会在安装过程中询问是否在目标系统上启用崩溃转储。

>**技巧**
>
> 查看 **/etc/fstab** 或 [swapinfo(8)](https://man.freebsd.org/cgi/man.cgi?query=swapinfo&sektion=8&format=html)，即可获得交换设备列表。

>**重要**
>
> 务必在内核崩溃之前，确认 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 中指定的 `dumpdir` 已经存在！
>
>```sh
># mkdir /var/crash
># chmod 700 /var/crash
>```
>
> 另外请记住，**/var/crash** 的内容是敏感的，极有可能包含密码之类的机密信息。

### 10.1.2. 提取内核转储 {#_10-1-2-提取内核转储}

转储一旦写入转储设备，就必须在挂载交换设备之前提取出来。要从转储设备提取转储，请使用 [savecore(8)](https://man.freebsd.org/cgi/man.cgi?query=savecore&sektion=8&format=html) 程序。如果 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 中设置了 `dumpdev`，那么崩溃后的第一次多用户启动时，[savecore(8)](https://man.freebsd.org/cgi/man.cgi?query=savecore&sektion=8&format=html) 会在挂载交换设备之前被自动调用。提取出的核心文件位置由 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 的 `dumpdir` 值决定，默认为 **/var/crash**，文件名则为 **vmcore.0**。

如果 **/var/crash**（或 `dumpdir` 所指的任何目录）中已经存在一个名为 **vmcore.0** 的文件，内核会在每次崩溃时递增末尾的数字，以免覆盖现有的 **vmcore**（例如 **vmcore.1**）。转储保存之后，[savecore(8)](https://man.freebsd.org/cgi/man.cgi?query=savecore&sektion=8&format=html) 总会创建一个名为 **vmcore.last** 的符号链接，位于 **/var/crash**。通过这个符号链接，可以找到最近一次转储的文件名。

[crashinfo(8)](https://man.freebsd.org/cgi/man.cgi?query=crashinfo&sektion=8&format=html) 工具会生成一个文本文件，包含从完整内存转储或小型转储中提取的信息摘要。如果 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 中设置了 `dumpdev`，[crashinfo(8)](https://man.freebsd.org/cgi/man.cgi?query=crashinfo&sektion=8&format=html) 会在 [savecore(8)](https://man.freebsd.org/cgi/man.cgi?query=savecore&sektion=8&format=html) 之后被自动调用。输出会保存到 `dumpdir` 下名为 **core.txt.N** 的文件中。

>**技巧**
>
> 如果你在测试一个新内核，但需要启动另一个内核才能让系统重新跑起来，就在引导提示符下用 `-s` 标志只引导到单用户模式，然后执行下列步骤：
>
>```sh
># fsck -p
># mount -a -t ufs       # 确保 /var/crash 可写
># savecore /var/crash /dev/ad0s1b
># exit                  # 退出到多用户模式
>```
>
> 这会指示 [savecore(8)](https://man.freebsd.org/cgi/man.cgi?query=savecore&sektion=8&format=html) 从 **/dev/ad0s1b** 提取内核转储，并把内容放到 **/var/crash**。别忘了确保目标目录 **/var/crash** 有足够空间存放转储。同时，也别忘了指定指向你交换设备的正确路径，因为它很可能与 **/dev/ad0s1b** 不同！

### 10.1.3. 测试内核转储配置 {#_10-1-3-测试内核转储配置}

内核包含一个用于请求内核 panic 的 [sysctl(8)](https://man.freebsd.org/cgi/man.cgi?query=sysctl&sektion=8&format=html) 节点。可以用它来验证系统是否已正确配置为能保存内核崩溃转储。在触发崩溃之前，你或许希望在单用户模式下把现有文件系统重新挂载为只读，以防数据丢失。

```sh,label=sh
# shutdown now
...
Enter full pathname of shell or RETURN for /bin/sh:
# mount -a -u -r
# sysctl debug.kdb.panic=1
debug.kdb.panic:panic: kdb_sysctl_panic
...
```

重启之后，你的系统应当会把一份转储连同 [crashinfo(8)](https://man.freebsd.org/cgi/man.cgi?query=crashinfo&sektion=8&format=html) 生成的对应摘要一起保存到 **/var/crash**。

## 10.2. 使用 `kgdb` 调试内核崩溃转储 {#_10-2-使用-kgdb-调试内核崩溃转储}

>**注意**
>
> 本节介绍 [kgdb(1)](https://man.freebsd.org/cgi/man.cgi?query=kgdb&sektion=1&format=html)。最新版本包含在包 [devel/gdb](https://cgit.freebsd.org/ports/tree/devel/gdb/) 中。

要进入调试器并开始从转储中获取信息，请启动 kgdb：

```sh,label=sh
# kgdb -n N
```

其中 *N* 是要检查的 **vmcore.N** 的后缀。要打开最近的转储，请使用：

```sh,label=sh
# kgdb -n last
```

通常，[kgdb(1)](https://man.freebsd.org/cgi/man.cgi?query=kgdb&sektion=1&format=html) 应能找到转储生成时正在运行的内核。如果它找不到正确的内核，就把内核和转储的路径作为两个参数传给 kgdb：

```sh,label=sh
# kgdb /boot/kernel/kernel /var/crash/vmcore.0
```

你可以像调试任何其他程序一样，借助内核源代码来调试这个崩溃转储。

这份转储来自一个 5.2-BETA 内核，崩溃发生在内核很深处。下面的输出经过修改，在左侧加上了行号。第一个跟踪检查指令指针并获取回溯。第 41 行 `list` 命令所用的地址就是指令指针，可在第 17 行找到。如果你自己无法调试这个问题，大多数开发者会要求至少把这份信息发给他们。不过，如果你确实解决了问题，请务必让你的补丁通过问题报告、邮件列表或直接提交的方式进入源码树！

```sh,label=sh
 1:# cd /usr/obj/usr/src/sys/KERNCONF
 2:# kgdb kernel.debug /var/crash/vmcore.0
 3:GNU gdb 5.2.1 (FreeBSD)
 4:Copyright 2002 Free Software Foundation, Inc.
 5:GDB is free software, covered by the GNU General Public License, and you are
 6:welcome to change it and/or distribute copies of it under certain conditions.
 7:Type "show copying" to see the conditions.
 8:There is absolutely no warranty for GDB.  Type "show warranty" for details.
 9:This GDB was configured as "i386-undermydesk-freebsd"...
10:panic: page fault
11:panic messages:
12:---
13:Fatal trap 12: page fault while in kernel mode
14:cpuid = 0; apic id = 00
15:fault virtual address   = 0x300
16:fault code:             = supervisor read, page not present
17:instruction pointer     = 0x8:0xc0713860
18:stack pointer           = 0x10:0xdc1d0b70
19:frame pointer           = 0x10:0xdc1d0b7c
20:code segment            = base 0x0, limit 0xfffff, type 0x1b
21:                        = DPL 0, pres 1, def32 1, gran 1
22:processor eflags        = resume, IOPL = 0
23:current process         = 14394 (uname)
24:trap number             = 12
25:panic: page fault
26      cpuid = 0;
27:Stack backtrace:
28
29:syncing disks, buffers remaining... 2199 2199 panic: mi_switch: switch in a critical section
30:cpuid = 0;
31:Uptime: 2h43m19s
32:Dumping 255 MB
33: 16 32 48 64 80 96 112 128 144 160 176 192 208 224 240
34:---
35:Reading symbols from /boot/kernel/snd_maestro3.ko...done.
36:Loaded symbols for /boot/kernel/snd_maestro3.ko
37:Reading symbols from /boot/kernel/snd_pcm.ko...done.
38:Loaded symbols for /boot/kernel/snd_pcm.ko
39:#0  doadump () at /usr/src/sys/kern/kern_shutdown.c:240
40:240             dumping++;
41:(kgdb) list *0xc0713860
42:0xc0713860 is in lapic_ipi_wait (/usr/src/sys/i386/i386/local_apic.c:663).
43:658                     incr = 0;
44:659                     delay = 1;
45:660             } else
46:661                     incr = 1;
47:662             for (x = 0; x < delay; x += incr) {
48:663                     if ((lapic->icr_lo & APIC_DELSTAT_MASK) == APIC_DELSTAT_IDLE)
49:664                             return (1);
50:665                     ia32_pause();
51:666             }
52:667             return (0);
53:(kgdb) backtrace
54:#0  doadump () at /usr/src/sys/kern/kern_shutdown.c:240
55:#1  0xc055fd9b in boot (howto=260) at /usr/src/sys/kern/kern_shutdown.c:372
56:#2  0xc056019d in panic () at /usr/src/sys/kern/kern_shutdown.c:550
57:#3  0xc0567ef5 in mi_switch () at /usr/src/sys/kern/kern_synch.c:470
58:#4  0xc055fa87 in boot (howto=256) at /usr/src/sys/kern/kern_shutdown.c:312
59:#5  0xc056019d in panic () at /usr/src/sys/kern/kern_shutdown.c:550
60:#6  0xc0720c66 in trap_fatal (frame=0xdc1d0b30, eva=0)
61:    at /usr/src/sys/i386/i386/trap.c:821
62:#7  0xc07202b3 in trap (frame=
63:      {tf_fs = -1065484264, tf_es = -1065484272, tf_ds = -1065484272, tf_edi = 1, tf_esi = 0, tf_ebp = -602076292, tf_isp = -602076324, tf_ebx = 0, tf_edx = 0, tf_ecx = 1000000, tf_eax = 243, tf_trapno = 12, tf_err = 0, tf_eip = -1066321824, tf_cs = 8, tf_eflags = 65671, tf_esp = 243, tf_ss = 0})
64:    at /usr/src/sys/i386/i386/trap.c:250
65:#8  0xc070c9f8 in calltrap () at {standard input}:94
66:#9  0xc07139f3 in lapic_ipi_vectored (vector=0, dest=0)
67:    at /usr/src/sys/i386/i386/local_apic.c:733
68:#10 0xc0718b23 in ipi_selected (cpus=1, ipi=1)
69:    at /usr/src/sys/i386/i386/mp_machdep.c:1115
70:#11 0xc057473e in kseq_notify (ke=0xcc05e360, cpu=0)
71:    at /usr/src/sys/kern/sched_ule.c:520
72:#12 0xc0575cad in sched_add (td=0xcbcf5c80)
73:    at /usr/src/sys/kern/sched_ule.c:1366
74:#13 0xc05666c6 in setrunqueue (td=0xcc05e360)
75:    at /usr/src/sys/kern/kern_switch.c:422
76:#14 0xc05752f4 in sched_wakeup (td=0xcbcf5c80)
77:    at /usr/src/sys/kern/sched_ule.c:999
78:#15 0xc056816c in setrunnable (td=0xcbcf5c80)
79:    at /usr/src/sys/kern/kern_synch.c:570
80:#16 0xc0567d53 in wakeup (ident=0xcbcf5c80)
81:    at /usr/src/sys/kern/kern_synch.c:411
82:#17 0xc05490a8 in exit1 (td=0xcbcf5b40, rv=0)
83:    at /usr/src/sys/kern/kern_exit.c:509
84:#18 0xc0548011 in sys_exit () at /usr/src/sys/kern/kern_exit.c:102
85:#19 0xc0720fd0 in syscall (frame=
86:      {tf_fs = 47, tf_es = 47, tf_ds = 47, tf_edi = 0, tf_esi = -1, tf_ebp = -1077940712, tf_isp = -602075788, tf_ebx = 672411944, tf_edx = 10, tf_ecx = 672411600, tf_eax = 1, tf_trapno = 12, tf_err = 2, tf_eip = 671899563, tf_cs = 31, tf_eflags = 642, tf_esp = -1077940740, tf_ss = 47})
87:    at /usr/src/sys/i386/i386/trap.c:1010
88:#20 0xc070ca4d in Xint0x80_syscall () at {standard input}:136
89:---Can't read userspace from dump, or kernel process---
90:(kgdb) quit
```

>**技巧**
>
> 如果你的系统频繁崩溃、磁盘空间又快用完了，删除 **/var/crash** 中旧的 **vmcore** 文件也许能省下可观的磁盘空间！

## 10.3. 使用 DDB 进行在线内核调试 {#_10-3-使用-ddb-进行在线内核调试}

`kgdb` 作为离线调试器提供了非常高水准的用户界面，但有些事情它做不到。其中最重要的两件，就是对内核代码设置断点和单步执行。

如果你需要对内核进行低层调试，有一个名为 DDB 的在线调试器可用。它允许设置断点、单步执行内核函数、检查并修改内核变量等等。然而它无法访问内核源文件，而且只能访问全局符号和静态符号，不像 `kgdb` 那样拥有完整的调试信息。

要把 DDB 配置进内核，请把选项

```sh,label=sh
options KDB
```

```sh,label=sh
options DDB
```

加入你的配置文件，然后重新构建。（关于配置 FreeBSD 内核的细节，请参见 [FreeBSD 手册](https://docs.freebsd.org/en/books/handbook/)）。

一旦你的 DDB 内核运行起来，有几种方式可以进入 DDB。第一种、也是最早的一种，是使用引导标志 `-d`。内核会以调试模式启动，并在任何设备探测之前进入 DDB。因此，你甚至可以调试设备探测/附加函数。要使用这一方式，请退出 loader 的启动菜单，并在 loader 提示符下输入 `boot -d`。

第二种情形是在系统启动之后进入调试器。有两种简单的做法。如果你想从命令提示符转入调试器，只需输入命令：

```sh,label=sh
# sysctl debug.kdb.enter=1
```

另一种做法是，如果你身处系统控制台，可以使用键盘上的热键。默认的转入调试器的按键序列是 Ctrl+Alt+ESC。对 syscons 来说，这个序列可以重新映射，而且市面上一些发布出来的映射表确实这么做了，所以务必确认你用的是正确的序列。对于串行控制台，有一个可用的选项，允许在控制台线路上使用串行线路 BREAK 来进入 DDB（内核配置文件中的 `options BREAK_TO_DEBUGGER`）。这不是默认设置，因为周围有很多串行适配器会无缘无故地产生 BREAK 状态，例如拔掉线缆时。

第三种情形是，如果内核被配置为使用 DDB，那么任何 panic 情形都会转入 DDB。正因如此，为无人值守的机器配置一个带 DDB 的内核并不明智。

要获得无人值守功能，请把

```sh,label=sh
options	KDB_UNATTENDED
```

加入内核配置文件，然后重新构建/重新安装。

DDB 命令大致与某些 `gdb` 命令相似。你首先需要做的，大概是设置一个断点：

```sh,label=sh
 break function-name address
```

数字默认按十六进制解释，但为了与符号名区分开，以字母 `a-f` 开头的十六进制数字需要前置 `0x`（其他数字则不必）。允许使用简单的表达式，例如：`function-name + 0x103`。

要退出调试器并继续执行，请输入：

```sh,label=sh
 continue
```

要获取当前线程的栈回溯，请使用：

```sh,label=sh
 trace
```

要获取任意线程的栈回溯，请把进程 ID 或线程 ID 作为第二个参数传给 `trace`。

如果你想删除一个断点，请使用

```sh,label=sh
 del
 del address-expression
```

第一种形式会在断点命中之后立即被接受，并删除当前断点。第二种形式可以删除任何断点，但你需要指定确切的地址；这个地址可以从下面的命令中获得：

```sh,label=sh
 show b
```

或者：

```sh,label=sh
 show break
```

要对内核进行单步执行，请尝试：

```sh,label=sh
 s
```

这会步入函数，但你也可以让 DDB 跟踪这些函数，直到遇见匹配的 return 语句，方法是：

```sh,label=sh
 n
```

>**注意**
>
> 这与 `gdb` 的 `next` 语句不同；它类似于 `gdb` 的 `finish`。多次按下 `n` 会导致继续执行。

要检查内存中的数据，请使用（例如）：

```sh,label=sh
 x/wx 0xf0133fe0,40
 x/hd db_symtab_space
 x/bc termbuf,10
 x/s stringbuf
```

分别用于字/半字/字节访问，以及十六进制/十进制/字符/字符串显示。逗号后的数字是对象数量。要显示接下来的 0x10 项，只需使用：

```sh,label=sh
 x ,10
```

类似地，使用

```sh,label=sh
 x/ia foofunc,10
```

可以反汇编 `foofunc` 的前 0x10 条指令，并连同它们相对于 `foofunc` 起始位置的偏移一并显示出来。

要修改内存，请使用写命令：

```sh,label=sh
 w/b termbuf 0xa 0xb 0
 w/w 0xf0010030 0 0
```

命令修饰符（`b`/`h`/`w`）指定要写入的数据大小，紧随其后的第一个表达式是要写入的地址，其余部分则被解释为依次写入后续内存位置的数据。

如果你需要知道当前的寄存器，请使用：

```sh,label=sh
 show reg
```

或者，你可以这样显示单个寄存器的值，例如：

```sh,label=sh
 p $eax
```

并这样修改它：

```sh,label=sh
 set $eax new-value
```

如果你需要从 DDB 调用某些内核函数，只要输入：

```sh,label=sh
 call func(arg1, arg2, ...)
```

返回值会被打印出来。

要获得所有正在运行进程的 [ps(1)](https://man.freebsd.org/cgi/man.cgi?query=ps&sektion=1&format=html) 式摘要，请使用：

```sh,label=sh
 ps
```

现在你已经查明了内核为何失败，想要重启。记住，取决于先前故障的严重程度，内核的某些部分可能已经无法按预期工作。请执行下列操作之一来关闭并重启系统：

```sh,label=sh
 panic
```

这会让内核转储并重启，以便你之后用 [kgdb(1)](https://man.freebsd.org/cgi/man.cgi?query=kgdb&sektion=1&format=html) 在更高层面分析这份核心转储。

```sh,label=sh
 call boot(0)
```

这或许是干净地关闭正在运行的系统、`sync()` 所有磁盘并最终（在某些情况下）重启的一个好办法。只要内核的磁盘和文件系统接口没有受损，这可以算是一种近乎干净的关机方式。

```sh,label=sh
 reset
```

这是逃离灾难的最后手段，几乎等同于按下大红按钮。

如果你需要一份简短的命令摘要，只要输入：

```sh,label=sh
 help
```

强烈建议在调试会话期间手边备有一份 [ddb(4)](https://man.freebsd.org/cgi/man.cgi?query=ddb&sektion=4&format=html) 手册页的打印件。记住，在单步执行内核时，再去看在线手册是很困难的。

## 10.4. 使用远程 GDB 进行在线内核调试 {#_10-4-使用远程-gdb-进行在线内核调试}

FreeBSD 内核提供了第二个用于在线调试的 KDB 后端：[gdb(4)](https://man.freebsd.org/cgi/man.cgi?query=gdb&sektion=4&format=html)。

GDB 长期以来一直支持*远程调试*。这是通过一个非常简单的协议、沿串行线路完成的。与上述其他调试方法不同，这种方式需要两台机器。一台是提供调试环境的主机，其中包括全部源代码，以及带完整符号的内核二进制副本。另一台是运行同一份内核副本的目标机器（可以选择剥离调试信息）。

要使用远程 GDB，请确保内核配置中包含以下选项：

```sh,label=sh
makeoptions     DEBUG=-g
options         KDB
options         GDB
```

注意，在 -STABLE 和 -RELEASE 分支的 `GENERIC` 内核中，`GDB` 选项默认是关闭的，而在 -CURRENT 中则是启用的。

构建完成之后，把内核复制到目标机器并启动它。把目标机器上 uart 设备设置了 “flags 080” 的那条串行线路，连接到调试主机任意一条串行线路上。关于如何在 uart 设备上设置标志，请参见 [uart(4)](https://man.freebsd.org/cgi/man.cgi?query=uart&sektion=4&format=html)。

目标机器必须被引导进入 GDB 后端，方式可以是发生 panic，也可以是刻意触发一次进入调试器的陷门。在做这件事之前，先选择 GDB 调试后端：

```sh,label=sh
# sysctl debug.kdb.current=gdb
debug.kdb.current: ddb -> gdb
```

>**注意**
>
> 可以通过 `debug.kdb.available` sysctl 列出受支持的后端。如果内核配置包含 `options DDB`，那么默认会选中 [ddb(4)](https://man.freebsd.org/cgi/man.cgi?query=ddb&sektion=4&format=html)。如果 `gdb` 没有出现在可用后端列表里，那么调试串口可能没有配置正确。

然后，强制进入调试器：

```sh,label=sh
# sysctl debug.kdb.enter=1
debug.kdb.enter: 0KDB: enter: sysctl debug.kdb.enter
```

目标机器现在会等待来自远程 GDB 客户端的连接。在调试机器上，进入目标内核的编译目录，并启动 `gdb`：

```sh,label=sh
# cd /usr/obj/usr/src/amd64.amd64/sys/GENERIC/
# kgdb kernel
GNU gdb (GDB) 10.2 [GDB v10.2 for FreeBSD]
Copyright (C) 2021 Free Software Foundation, Inc.
...
Reading symbols from kernel...
Reading symbols from /usr/obj/usr/src/amd64.amd64/sys/GENERIC/kernel.debug...
(kgdb)
```

通过下面的命令初始化远程调试会话（假设使用的是第一个串口）：

```sh,label=sh
(kgdb) target remote /dev/cuau0
```

你的宿主机 GDB 现在将取得对目标内核的控制：

```sh,label=sh
Remote debugging using /dev/cuau0
kdb_enter (why=<optimized out>, msg=<optimized out>) at /usr/src/sys/kern/subr_kdb.c:506
506                     kdb_why = KDB_WHY_UNSET;
(kgdb)
```

>**技巧**
>
> 取决于所用的编译器，有些局部变量可能会显示为 `<optimized out>`，使 `gdb` 无法直接检查它们。如果这在调试过程中造成麻烦，可以降低优化级别来构建内核，这或许能改善某些变量的可见性。具体做法是把 `COPTFLAGS=-O1` 传给 [make(1)](https://man.freebsd.org/cgi/man.cgi?query=make&sektion=1&format=html)。不过，某些类别的内核 bug 在改变优化级别后可能会表现不同（甚至不再出现）。

你几乎可以像使用任何其他 GDB 会话一样使用这个会话，包括完全访问源代码、在 Emacs 窗口内以 gud-mode 运行它（这会在另一个 Emacs 窗口中自动显示源代码），等等。

## 10.5. 调试控制台驱动 {#_10-5-调试控制台驱动}

由于运行 DDB 本身就需要一个控制台驱动，如果控制台驱动自身出了故障，事情就会更棘手。你也许会想到使用串行控制台（要么修改引导块，要么在 `Boot:` 提示符下指定 `-h`），并把一个标准终端接到你的第一个串行端口上。DDB 可以在任何已配置的控制台驱动上工作，包括串行控制台。

## 10.6. 调试死锁 {#_10-6-调试死锁}

你可能会遇到所谓的死锁，即系统停止做有用工作的状况。在这种情况下，要提供一份有用的 bug 报告，请按前一节所述使用 [ddb(4)](https://man.freebsd.org/cgi/man.cgi?query=ddb&sektion=4&format=html)。在报告里附上可疑进程的 `ps` 和 `trace` 输出。

如果可能，考虑作进一步调查。如果你怀疑死锁发生在 VFS 层，下面的配方尤其有用。把这些选项加入内核配置文件。

```sh,label=sh
makeoptions 	DEBUG=-g
options 	INVARIANTS
options 	INVARIANT_SUPPORT
options 	WITNESS
options 	WITNESS_SKIPSPIN
options 	DEBUG_LOCKS
options 	DEBUG_VFS_LOCKS
options 	DIAGNOSTIC
```

发生死锁时，除了 `ps` 命令的输出之外，还要提供 `show pcpu`、`show allpcpu`、`show locks`、`show alllocks`、`show lockedvnods` 和 `alltrace` 的信息。

要为线程化的进程获得有意义的回溯，请用 `thread thread-id` 切换到线程栈，再用 `where` 做一次回溯。

## 10.7. 使用 Dcons 进行内核调试 {#_10-7-使用-dcons-进行内核调试}

[dcons(4)](https://man.freebsd.org/cgi/man.cgi?query=dcons&sektion=4&format=html) 是一个非常简单的控制台驱动，它不直接与任何物理设备相连，只在内核或 loader 中的一块缓冲区之间读写字符。由于其简单性，它在内核调试中非常有用，尤其是在配合 FireWire® 设备时。目前，FreeBSD 提供了两种从内核外部通过 [dconschat(8)](https://man.freebsd.org/cgi/man.cgi?query=dconschat&sektion=8&format=html) 与这块缓冲区交互的方式。

### 10.7.1. 通过 FireWire® 使用 Dcons {#_10-7-1-通过-firewire®-使用-dcons}

大多数 FireWire®（IEEE1394）主机控制器都基于 OHCI 规范，支持对主机内存的物理访问。这意味着，主机控制器一旦初始化完成，我们就能在不需要软件（内核）帮助的情况下访问主机内存。我们可以利用这一能力与 [dcons(4)](https://man.freebsd.org/cgi/man.cgi?query=dcons&sektion=4&format=html) 交互。[dcons(4)](https://man.freebsd.org/cgi/man.cgi?query=dcons&sektion=4&format=html) 提供与串行控制台类似的功能。它模拟两个串行端口，一个用于控制台和 DDB，另一个用于 GDB。由于远程内存访问完全由硬件处理，即使系统崩溃，[dcons(4)](https://man.freebsd.org/cgi/man.cgi?query=dcons&sektion=4&format=html) 缓冲区仍然可访问。

FireWire® 设备并不限于集成在主板上的那些。台式机有 PCI 卡可用，笔记本则可以购买 CardBus 接口卡。

#### 10.7.1.1. 在目标机器上启用 FireWire® 与 Dcons 支持 {#_10-7-1-1-在目标机器上启用-firewire®-与-dcons-支持}

要在*目标机器*的内核中启用 FireWire® 与 Dcons 支持：

* 确保你的内核支持 `dcons`、`dcons_crom` 和 `firewire`。`Dcons` 应与内核静态链接。对于 `dcons_crom` 和 `firewire`，用模块形式应该也没问题。
* 确保物理 DMA 已启用。你可能需要把 `hw.firewire.phydma_enable=1` 加到 **/boot/loader.conf** 中。
* 添加调试选项。
* 如果你要通过 FireWire® 使用 GDB，请在 **/boot/loader.conf** 中加入 `dcons_gdb=1`。
* 在 **/etc/ttys** 中启用 `dcons`。
* 可选地，要强制让 `dcons` 成为高层控制台，请把 `hw.firewire.dcons_crom.force_console=1` 加到 **loader.conf** 中。

要在 i386 或 amd64 上于 [loader(8)](https://man.freebsd.org/cgi/man.cgi?query=loader&sektion=8&format=html) 中启用 FireWire® 与 Dcons 支持：

在 **/etc/make.conf** 中加入 `LOADER_FIREWIRE_SUPPORT=YES`，并重新构建 [loader(8)](https://man.freebsd.org/cgi/man.cgi?query=loader&sektion=8&format=html)：

```sh,label=sh
# cd /sys/boot/i386 && make clean && make && make install
```

要把 [dcons(4)](https://man.freebsd.org/cgi/man.cgi?query=dcons&sektion=4&format=html) 启用为活动的低层控制台，请把 `boot_multicons="YES"` 加到 **/boot/loader.conf** 中。

下面是一些配置示例。一个示例内核配置文件会包含：

```sh,label=sh
device dcons
device dcons_crom
options KDB
options DDB
options GDB
options ALT_BREAK_TO_DEBUGGER
```

而一个示例 **/boot/loader.conf** 会包含：

```sh,label=sh
dcons_crom_load="YES"
dcons_gdb=1
boot_multicons="YES"
hw.firewire.phydma_enable=1
hw.firewire.dcons_crom.force_console=1
```

#### 10.7.1.2. 在主机机器上启用 FireWire® 与 Dcons 支持 {#_10-7-1-2-在主机机器上启用-firewire®-与-dcons-支持}

要在*主机机器*的内核中启用 FireWire® 支持：

```sh,label=sh
# kldload firewire
```

查明 FireWire® 主机控制器的 EUI64（唯一的 64 位标识符），并用 [fwcontrol(8)](https://man.freebsd.org/cgi/man.cgi?query=fwcontrol&sektion=8&format=html) 或 `dmesg` 查明目标机器的 EUI64。

运行 [dconschat(8)](https://man.freebsd.org/cgi/man.cgi?query=dconschat&sektion=8&format=html)：

```sh,label=sh
# dconschat -e \# -br -G 12345 -t 00-11-22-33-44-55-66-77
```

[dconschat(8)](https://man.freebsd.org/cgi/man.cgi?query=dconschat&sektion=8&format=html) 运行起来之后，可以使用以下按键组合：

| `~+.` | 断开连接 |
| :---: | :------: |
| `~` | ALT BREAK |
| `~` | 重置目标 |
| `~` | 挂起 dconschat |

通过以远程调试会话方式启动 [kgdb(1)](https://man.freebsd.org/cgi/man.cgi?query=kgdb&sektion=1&format=html) 来附加远程 GDB：

```sh,label=sh
 kgdb -r :12345 kernel
```

#### 10.7.1.3. 一些通用提示 {#_10-7-1-3-一些通用提示}

以下是一些通用提示：

要充分利用 FireWire® 的速度，请禁用其他较慢的控制台驱动：

```sh,label=sh
# conscontrol delete ttyd0	     # 串口控制台
# conscontrol delete consolectl	# 视频/键盘
```

存在一个用于 [emacs(1)](https://man.freebsd.org/cgi/man.cgi?query=emacs&sektion=1&format=html) 的 GDB 模式；你需要在 **.emacs** 中加入以下内容：

```sh,label=sh
(setq gud-gdba-command-name "kgdb -a -a -a -r :12345")
(setq gdb-many-windows t)
(xterm-mouse-mode 1)
M-x gdba
```

### 10.7.2. 配合 KVM 使用 Dcons {#_10-7-2-配合-kvm-使用-dcons}

对于运行中的系统，我们可以通过 **/dev/mem** 直接读取 [dcons(4)](https://man.freebsd.org/cgi/man.cgi?query=dcons&sektion=4&format=html) 缓冲区；对于崩溃的系统，则可从核心转储中读取。这些输出与 `dmesg -a` 类似，但 [dcons(4)](https://man.freebsd.org/cgi/man.cgi?query=dcons&sektion=4&format=html) 缓冲区包含的信息更多。

#### 10.7.2.1. 配合 KVM 使用 Dcons {#_10-7-2-1-配合-kvm-使用-dcons}

要配合 KVM 使用 [dcons(4)](https://man.freebsd.org/cgi/man.cgi?query=dcons&sektion=4&format=html)：

转储运行中系统的 [dcons(4)](https://man.freebsd.org/cgi/man.cgi?query=dcons&sektion=4&format=html) 缓冲区：

```sh,label=sh
# dconschat -1
```

转储崩溃转储中的 [dcons(4)](https://man.freebsd.org/cgi/man.cgi?query=dcons&sektion=4&format=html) 缓冲区：

```sh,label=sh
# dconschat -1 -M vmcore.XX
```

实时核心调试可以通过下面的方式完成：

```sh,label=sh
# fwcontrol -m target_eui64
# kgdb kernel /dev/fwmem0.2
```

## 10.8. 用于调试的内核选项词汇表 {#_10-8-用于调试的内核选项词汇表}

本节简要列出用于调试的编译期内核选项：

* `options KDB`：把内核调试器框架编译进内核。`options DDB` 和 `options GDB` 都依赖它。几乎不带来性能开销，甚至没有开销。默认情况下，panic 时会进入调试器，而不是自动重启。
* `options KDB_UNATTENDED`：把 `debug.debugger_on_panic` sysctl 的默认值改为 0，该 sysctl 控制系统在 panic 时是否进入调试器。当内核未编译进 `options KDB` 时，行为是在 panic 时自动重启；当内核编译进了 `options KDB` 时，默认行为是落入调试器，除非编译了 `options KDB_UNATTENDED`。如果你想把内核调试器保留在内核中，但又希望系统能自行恢复（除非你正好在现场使用调试器做诊断），请使用这个选项。
* `options KDB_TRACE`：把 `debug.trace_on_panic` sysctl 的默认值改为 1，该 sysctl 控制 debugger 在 panic 时是否自动打印栈回溯。尤其是在启用 `options KDB_UNATTENDED` 运行时，这对于在串口或 FireWire 控制台上收集基本调试信息、同时仍能重启恢复很有帮助。
* `options DDB`：编译进对控制台调试器 DDB 的支持。这个交互式调试器运行在系统当前的活动低层控制台上，包括视频控制台、串行控制台或 FireWire 控制台。它提供基本的集成调试设施，例如栈回溯、进程与线程列表、锁状态转储、VM 状态、文件系统状态以及内核内存管理。DDB 既不需要在第二台机器上运行软件，也不需要生成核心转储或完整的调试内核符号，它能在运行时提供详细的内核诊断。许多 bug 仅凭 DDB 输出就能完全诊断。此选项依赖于 `options KDB`。
* `options GDB`：编译进对远程调试器 GDB 的支持，它可以通过串行线缆或 FireWire 工作。进入调试器时，可以附加 GDB 来检查结构内容、生成栈回溯等等。有些内核状态在 GDB 里访问起来比在 DDB 里更别扭，因为 DDB 能自动生成有用的内核状态摘要，例如自动遍历锁调试或内核内存管理结构，而 GDB 需要另一台机器来运行调试器。另一方面，GDB 结合了内核源代码与完整调试符号的信息，了解完整的数据结构定义和局部变量，并且可以编写脚本。在内核核心转储上运行 GDB 并不需要这个选项。此选项依赖于 `options KDB`。
* `options BREAK_TO_DEBUGGER`、`options ALT_BREAK_TO_DEBUGGER`：允许在控制台上通过 break 信号或替代信号进入调试器。如果系统在没有 panic 的情况下挂起，这是进入调试器的一个有用办法。由于当前的内核锁定机制，在串行控制台上产生的 break 信号在进入调试器方面要可靠得多，因此一般推荐这种办法。此选项对性能几乎没有或完全没有影响。
* `options INVARIANTS`：把大量运行时断言检查和测试编译进内核，这些检查和测试不断地验证内核数据结构的完整性以及内核算法的不变性。这些测试开销可能很高，因此默认并不编译进去，但它们有助于提供有用的“故障即停”行为——在内核数据损坏发生之前，某些类型的不良行为会先进入调试器，从而更易于调试。这些测试包括内存擦洗和释放后使用（use-after-free）检测，后者是相当重要的开销来源。此选项依赖于 `options INVARIANT_SUPPORT`。
* `options INVARIANT_SUPPORT`：`options INVARIANTS` 中的许多测试需要修改过的数据结构，或需要定义额外的内核符号。
* `options WITNESS`：此选项启用运行时锁顺序跟踪与校验，是诊断死锁的无价之宝。WITNESS 按锁类型维护一幅已获取的锁顺序图，并在每次获取锁时检查图中是否存在环（隐式或显式）。如果检测到环，就会向控制台生成一条警告和栈回溯，表明可能已经发生了潜在的死锁。要使用 DDB 的 `show locks`、`show witness` 和 `show alllocks` 命令，就要求启用 WITNESS。这个调试选项带来显著的性能开销，可以通过 `options WITNESS_SKIPSPIN` 在某种程度上加以缓解。详细文档可参见 [witness(4)](https://man.freebsd.org/cgi/man.cgi?query=witness&sektion=4&format=html)。
* `options WITNESS_SKIPSPIN`：禁用 WITNESS 对自旋锁锁顺序的运行时检查。由于自旋锁在调度器中被获取得最频繁，而调度器事件又经常发生，这个选项能显著加快运行 WITNESS 的系统的速度。此选项依赖于 `options WITNESS`。
* `options WITNESS_KDB`：把 `debug.witness.kdb` sysctl 的默认值改为 1，这会使 WITNESS 在检测到锁顺序违规时进入调试器，而不只是打印一条警告。此选项依赖于 `options WITNESS`。
* `options SOCKBUF_DEBUG`：对套接字缓冲区执行广泛的运行时一致性检查，这对于调试套接字相关的 bug 以及与套接字交互的协议和设备驱动中的竞争条件都很有用。此选项会显著影响网络性能，并且可能改变设备驱动竞争条件中的时序。
* `options DEBUG_VFS_LOCKS`：跟踪 lockmgr/vnode 锁的锁获取点，从而扩充 DDB 中 `show lockedvnods` 所显示的信息量。此选项对性能有可测量的影响。
* `options DEBUG_MEMGUARD`：它是 [malloc(9)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=9&format=html) 内核内存分配器的一个替代品，利用 VM 系统来检测在已分配内存被释放之后对它进行的读取或写入。详情可参见 [memguard(9)](https://man.freebsd.org/cgi/man.cgi?query=memguard&sektion=9&format=html)。此选项性能开销显著，但在调试内核内存损坏类 bug 时可能非常有帮助。
* `options DIAGNOSTIC`：启用一些类似 `options INVARIANTS` 的、开销更大的附加诊断测试。
* `options KASAN`：启用内核地址消毒器（Kernel Address Sanitizer）。它会启用编译器插桩，可用于检测内核中的非法内存访问，例如释放后使用和缓冲区溢出。这在很大程度上取代了 `options DEBUG_MEMGUARD`。详情以及当前受支持的平台，请参见 [kasan(9)](https://man.freebsd.org/cgi/man.cgi?query=kasan&sektion=9&format=html)。
* `options KMSAN`：启用内核内存消毒器（Kernel Memory Sanitizer）。它会启用编译器插桩，可用于检测对未初始化内存的使用。详情以及当前受支持的平台，请参见 [kmsan(9)](https://man.freebsd.org/cgi/man.cgi?query=kmsan&sektion=9&format=html)。
