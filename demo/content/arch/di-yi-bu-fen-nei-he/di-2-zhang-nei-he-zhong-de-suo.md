+++
title = "第 2 章 内核中的锁"
template = "page.html"
weight = 8
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-2-zhang-nei-he-zhong-de-suo.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-2-zhang-nei-he-zhong-de-suo"
edit_path = "di-yi-bu-fen-nei-he/di-2-zhang-nei-he-zhong-de-suo.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 1 章 引导和内核初始化", path = "@/arch/di-yi-bu-fen-nei-he/di-1-zhang-yin-dao-he-nei-he-chu-shi-hua.md" }
next = { title = "第 3 章 内核对象", path = "@/arch/di-yi-bu-fen-nei-he/di-3-zhang-nei-he-dui-xiang.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 2 章 内核中的锁\n第 2 章 内核中的锁 { 第 2 章 内核中的锁} 本章由 FreeBSD SMP 下一代项目维护。 本文档概述 FreeBSD 内核中使用的锁机制，以便在内核中实现有效的多处理。有几种方式可以实现加锁。数据结构可以由互斥锁或 lockmgr(9) 锁保护。少数变量的保护方式很简单：访问它们时始终坚持使用原子操作。 2.1. 互斥锁 { 2 1 互斥锁} 互斥锁（mutex）就是一种用于保证互斥的锁。具体来说，同一时刻互斥锁只能由一个实体持有。如果另一个实体想获取已被持有的互斥锁，它必须等待该锁释放。在 FreeBSD 内核中，互斥锁由进程持有。 互斥锁可以递归获取，但设计上只应短时间持有。具体来说，持有互斥锁时不得睡眠。如果你需要跨越睡眠持有锁，请使用 lockmgr(9) 锁。 每个互斥锁都有几个值得关注的属性： 变量名 内核源代码中 变量的名称。 逻辑名 由 赋给互斥锁的名称。该名称会显示在 KTR 跟踪消息以及 witness 错误和警告中，并用于在 witness 代码中区分各个互斥锁。 类型 按 标志表示的互斥锁类型。各标志的含义参见 mutex(9) 中的说明。 睡眠互斥锁。 自旋互斥锁。 该互斥锁允许递归。 保护对象 该条目所保护的数据结构或数据结构成员的列表。对于数据结构成员，名称采用 . 的形式。 依赖函数 只有在持有该互斥锁时才能调用的函数。 互斥锁列表 变\n第 2 章 内核中的锁 {#第-2-章-内核中的锁}\n2.1. 互斥锁 {#_2-1-互斥锁}\n2.2. 共享独占锁 {#_2-2-共享独占锁}\n2.3. 原子保护的变量 {#_2-3-原子保护的变量}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 2 章 内核中的锁 {#第-2-章-内核中的锁}

*本章由 FreeBSD SMP 下一代项目维护。*

本文档概述 FreeBSD 内核中使用的锁机制，以便在内核中实现有效的多处理。有几种方式可以实现加锁。数据结构可以由互斥锁或 [lockmgr(9)](https://man.freebsd.org/cgi/man.cgi?query=lockmgr&sektion=9&format=html) 锁保护。少数变量的保护方式很简单：访问它们时始终坚持使用原子操作。

## 2.1. 互斥锁 {#_2-1-互斥锁}

互斥锁（mutex）就是一种用于保证互斥的锁。具体来说，同一时刻互斥锁只能由一个实体持有。如果另一个实体想获取已被持有的互斥锁，它必须等待该锁释放。在 FreeBSD 内核中，互斥锁由进程持有。

互斥锁可以递归获取，但设计上只应短时间持有。具体来说，持有互斥锁时不得睡眠。如果你需要跨越睡眠持有锁，请使用 [lockmgr(9)](https://man.freebsd.org/cgi/man.cgi?query=lockmgr&sektion=9&format=html) 锁。

每个互斥锁都有几个值得关注的属性：

**变量名**

内核源代码中 `struct mtx` 变量的名称。

**逻辑名**

由 `mtx_init` 赋给互斥锁的名称。该名称会显示在 KTR 跟踪消息以及 witness 错误和警告中，并用于在 witness 代码中区分各个互斥锁。

**类型**

按 `MTX_*` 标志表示的互斥锁类型。各标志的含义参见 [mutex(9)](https://man.freebsd.org/cgi/man.cgi?query=mutex&sektion=9&format=html) 中的说明。

**`MTX_DEF`**

睡眠互斥锁。

**`MTX_SPIN`**

自旋互斥锁。

**`MTX_RECURSE`**

该互斥锁允许递归。

**保护对象**

该条目所保护的数据结构或数据结构成员的列表。对于数据结构成员，名称采用 `结构名`.`成员名` 的形式。

**依赖函数**

只有在持有该互斥锁时才能调用的函数。

**互斥锁列表**

| 变量名 | 逻辑名 | 类型 | 保护对象 | 依赖函数 |
| :---: | :---: | :---: | :---: | :---: |
| `sched_lock` | "sched lock" | `MTX_SPIN` \| `MTX_RECURSE` | `_gmonparam`、`cnt.v_swtch`、`cp_time`、`curpriority`、`mtx`.`mtx_blocked`、`mtx`.`mtx_contested`、`proc`.`p_procq`、`proc`.`p_slpq`、`proc`.`p_sflag`、`proc`.`p_stat`、`proc`.`p_estcpu`、`proc`.`p_cpticks`、`proc`.`p_pctcpu`、`proc`.`p_wchan`、`proc`.`p_wmesg`、`proc`.`p_swtime`、`proc`.`p_slptime`、`proc`.`p_runtime`、`proc`.`p_uu`、`proc`.`p_su`、`proc`.`p_iu`、`proc`.`p_uticks`、`proc`.`p_sticks`、`proc`.`p_iticks`、`proc`.`p_oncpu`、`proc`.`p_lastcpu`、`proc`.`p_rqindex`、`proc`.`p_heldmtx`、`proc`.`p_blocked`、`proc`.`p_mtxname`、`proc`.`p_contested`、`proc`.`p_priority`、`proc`.`p_usrpri`、`proc`.`p_nativepri`、`proc`.`p_nice`、`proc`.`p_rtprio`、`pscnt`、`slpque`、`itqueuebits`、`itqueues`、`rtqueuebits`、`rtqueues`、`queuebits`、`queues`、`idqueuebits`、`idqueues`、`switchtime`、`switchticks` | `setrunqueue`、`remrunqueue`、`mi_switch`、`chooseproc`、`schedclock`、`resetpriority`、`updatepri`、`maybe_resched`、`cpu_switch`、`cpu_throw`、`need_resched`、`resched_wanted`、`clear_resched`、`aston`、`astoff`、`astpending`、`calcru`、`proc_compare` |
| `vm86pcb_lock` | "vm86pcb lock" | `MTX_DEF` | `vm86pcb` | `vm86_bioscall` |
| `Giant` | "Giant" | `MTX_DEF` \| `MTX_RECURSE` | 几乎所有对象 | 很多 |
| `callout_lock` | "callout lock" | `MTX_SPIN` \| `MTX_RECURSE` | `callfree`、`callwheel`、`nextsoftcheck`、`proc`.`p_itcallout`、`proc`.`p_slpcallout`、`softticks`、`ticks` | |

## 2.2. 共享独占锁 {#_2-2-共享独占锁}

这些锁提供基本的读写类型功能，可由睡眠中的进程持有。目前它们由 [lockmgr(9)](https://man.freebsd.org/cgi/man.cgi?query=lockmgr&sektion=9&format=html) 支撑。

**共享独占锁列表**

| 变量名 | 保护对象 |
| :---: | :---: |
| `allproc_lock` | `allproc` `zombproc` `pidhashtbl` `proc`.`p_list` `proc`.`p_hash` `nextpid` |
| `proctree_lock` | `proc`.`p_children` `proc`.`p_sibling` |

## 2.3. 原子保护的变量 {#_2-3-原子保护的变量}

原子保护的变量是一种特殊变量，不由显式的锁保护。相反，对它的所有数据访问都使用 [atomic(9)](https://man.freebsd.org/cgi/man.cgi?query=atomic&sektion=9&format=html) 中描述的特殊原子操作。只有极少数变量以这种方式处理，尽管互斥锁等其他同步原语本身就是用原子保护的变量实现的。

* `mtx`.`mtx_lock`
