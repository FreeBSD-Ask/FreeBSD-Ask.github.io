+++
title = "FreeBSD 中的 Linux® 仿真"
template = "page.html"
weight = 27
date = 2026-12-15T22:32:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/freebsd-zhong-de-linux-fang-zhen.md"
nav_key = "project-articles/freebsd-zhong-de-linux-fang-zhen"
edit_path = "freebsd-zhong-de-linux-fang-zhen.md"
updated = "2026-12-15T22:32:05+08:00"
prev = { title = "LDAP 身份验证", path = "@/project-articles/ldap-shen-fen-yan-zheng.md" }
next = { title = "旧版 FreeBSD 发布工程", path = "@/project-articles/jiu-gongcheng.md" }
font_preload = [5, 6, 7, 9, 12, 13, 16, 27, 28, 29, 30, 31, 32, 33, 257]
critical_text = "FreeBSD 中的 Linux® 仿真\nFreeBSD 中的 Linux® 仿真 { freebsd 中的 linux® 仿真} 原文：Linux® emulation in FreeBSD 摘要 { 摘要} 本文对 FreeBSD 中 Linux® 仿真层的内部机制作技术性描述。 本篇硕士论文讨论 Linux® 仿真层（即所谓的 Linuxulator ）的更新。任务是让该层与 Linux® 2.6 的功能对齐，参考实现选用 Linux® 2.6.16 内核，整体构想部分借鉴 NetBSD。大部分工作于 2006 年夏季完成，属于 Google Summer of Code 学生项目的一部分。重点是把 NPTL （新的 POSIX® 线程库）支持引入仿真层，其中包括 TLS （线程本地存储）、 futex （快速用户空间互斥锁）、 PID 混淆 （PID mangling）以及另外一些次要事项。过程中发现并修复了许多小问题。这项工作已并入 FreeBSD 主源码库，将随即将发布的 7.0R 版本提供。我们仿真开发团队正在努力让 Linux® 2.6 仿真成为 FreeBSD 的默认仿真层。 1. 引言 { 1 引言} 近几年，基于 UNIX® 的开源操作系统开始广泛部署在服务器与客户端机器上。在这些系统当中，我想特别指出两个：一是 FreeBSD，它有 BSD 血统、久经考验的代码库以及许多有趣的特性；二是 Linux\nFreeBSD 中的 Linux® 仿真 {#freebsd-中的-linux®-仿真}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n2. 内部探讨…… {#_2-内部探讨}\n2.1. 什么是 UNIX® {#_2-1-什么是-unix®}\n2.2. 技术细节 {#_2-2-技术细节}\n2.2.1. 内核与用户空间进程之间的通信 {#_2-2-1-内核与用户空间进程之间的通信}\n2.2.2. 进程之间的通信 {#_2-2-2-进程之间的通信}\n2.2.3. 进程管理 {#_2-2-3-进程管理}\n2.2.4. 线程管理 {#_2-2-4-线程管理}\n2.3. 什么是 FreeBSD？ {#_2-3-什么是-freebsd}\n2.3.1. 技术细节 {#_2-3-1-技术细节}\n2.3.1.1. 系统入口 {#_2-3-1-1-系统入口}\n2.3.1.2. 系统调用 {#_2-3-1-2-系统调用}\n2.3.1.3. 陷阱 {#_2-3-1-3-陷阱}\n2.3.1.4. 退出 {#_2-3-1-4-退出}\n2.3.1.5. UNIX® 原语 {#_2-3-1-5-unix®-原语}\n2.4. 什么是 Linux® {#_2-4-什么是-linux®}\n2.4.1. 技术细节 {#_2-4-1-技术细节}\n2.4.1.1. 系统调用 {#_2-4-1-1-系统调用}\n2.4.1.2. 陷阱 {#_2-4-1-2-陷阱}\n2.4.1.3. 退出 {#_2-4-1-3-退出}\n2.4.1.4. UNIX® 原语 {#_2-4-1-4-unix®-原语}\n2.5. 什么是仿真 {#_2-5-什么是仿真}\n3. 仿真 {#_3-仿真}\n3.1. FreeBSD 中仿真的工作方式 {#_3-1-freebsd-中仿真的工作方式}\n3.2. FreeBSD 内核中的常见原语 {#_3-2-freebsd-内核中的常见原语}\n3.2.1. 锁原语 {#_3-2-1-锁原语}\n3.2.1.1. 原子操作与内存屏障 {#_3-2-1-1-原子操作与内存屏障}\n3.2.1.2. 引用计数 {#_3-2-1-2-引用计数}\n3.2.1.3. 锁 {#_3-2-1-3-锁}\n3.2.1.4. 自旋锁 {#_3-2-1-4-自旋锁}\n3.2.1.5. 阻塞 {#_3-2-1-5-阻塞}\n3.2.1.6. 睡眠 {#_3-2-1-6-睡眠}\n3.2.1.7. 调度屏障 {#_3-2-1-7-调度屏障}\n3.2.1.8. 临界区 {#_3-2-1-8-临界区}\n3.2.1.9. sched_pin/sched_unpin {#_3-2-1-9-sched-pin-sched-unpin}\n3.2.1.10. sched_bind/sched_unbind {#_3-2-1-10-sched-bind-sched-unbind}\n3.2.2. proc 结构 {#_3-2-2-proc-结构}\n3.2.3. VFS {#_3-2-3-vfs}\n3.2.3.1. namei {#_3-2-3-1-namei}\n3.2.3.2. vn_fullpath {#_3-2-3-2-vn-fullpath}\n3.2.3.3. vnode 操作 {#_3-2-3-3-vnode-操作}\n3.2.3.4. 文件句柄操作 {#_3-2-3-4-文件句柄操作}\n4. Linux® 仿真层——与机器相关部分（MD） {#_4-linux®-仿真层——与机器相关部分-md}\n4.1. 系统调用处理 {#_4-1-系统调用处理}\n4.1.1. Linux® prepsyscall {#_4-1-1-linux®-prepsyscall}\n4.1.2. 系统调用的编写 {#_4-1-2-系统调用的编写}\n4.1.3. 哑系统调用 {#_4-1-3-哑系统调用}\n4.2. 信号处理 {#_4-2-信号处理}\n4.2.1. Linux® sendsig {#_4-2-1-linux®-sendsig}\n4.2.2. linux_rt_sendsig {#_4-2-2-linux-rt-sendsig}\n4.2.3. linux_sigreturn {#_4-2-3-linux-sigreturn}\n4.3. Ptrace {#_4-3-ptrace}\n4.4. 陷阱 {#_4-4-陷阱}\n4.5. 栈修正 {#_4-5-栈修正}\n4.6. A.OUT 支持 {#_4-6-a-out-支持}\n5. Linux® 仿真层——与机器无关部分（MI） {#_5-linux®-仿真层——与机器无关部分-mi}\n5.1. NPTL 概述 {#_5-1-nptl-概述}\n5.2. Linux® 2.6 仿真基础设施 {#_5-2-linux®-2-6-仿真基础设施}\n5.2.1. 运行时确定 2.6 仿真 {#_5-2-1-运行时确定-2-6-仿真}\n5.2.2. Linux® 进程与线程标识符 {#_5-2-2-linux®-进程与线程标识符}\n5.2.3. PID 混淆 {#_5-2-3-pid-混淆}\n5.2.4. clone 系统调用 {#_5-2-4-clone-系统调用}\n5.2.5. 锁 {#_5-2-5-锁}\n5.3. TLS {#_5-3-tls}\n5.3.1. 线程简介 {#_5-3-1-线程简介}\n5.3.2. i386 上的段 {#_5-3-2-i386-上的段}\n5.3.3. Linux® i386 上的实现 {#_5-3-3-linux®-i386-上的实现}\n5.3.4. Linux® TLS 的仿真 {#_5-3-4-linux®-tls-的仿真}\n5.3.4.1. i386 {#_5-3-4-1-i386}\n5.3.4.2. amd64 {#_5-3-4-2-amd64}\n5.4. Futex {#_5-4-futex}\n5.4.1. 同步简介 {#_5-4-1-同步简介}\n5.4.2. Futex 简介 {#_5-4-2-futex-简介}\n5.4.3. Futex API {#_5-4-3-futex-api}\n5.4.3.1. FUTEX_WAIT {#_5-4-3-1-futex-wait}\n5.4.3.2. FUTEX_WAKE {#_5-4-3-2-futex-wake}\n5.4.3.3. FUTEX_FD {#_5-4-3-3-futex-fd}\n5.4.3.4. FUTEX_REQUEUE {#_5-4-3-4-futex-requeue}\n5.4.3.5. FUTEX_CMP_REQUEUE {#_5-4-3-5-futex-cmp-requeue}\n5.4.3.6. FUTEX_WAKE_OP {#_5-4-3-6-futex-wake-op}\n5.4.4. FreeBSD 中的 futex 仿真 {#_5-4-4-freebsd-中的-futex-仿真}\n5.4.4.1. futex_get / futex_put {#_5-4-4-1-futex-get-futex-put}\n5.4.4.2. futex_sleep {#_5-4-4-2-futex-sleep}\n5.4.4.3. futex_wake {#_5-4-4-3-futex-wake}\n5.4.4.4. futex_wake_op {#_5-4-4-4-futex-wake-op}\n5.4.4.5. futex 原子操作 {#_5-4-4-5-futex-原子操作}\n5.4.4.6. futex 加锁 {#_5-4-4-6-futex-加锁}\n5.5. 各类系统调用的实现 {#_5-5-各类系统调用的实现}\n5.5.1. `*at` 系列系统调用 {#_5-5-1-at-系列系统调用}\n5.5.1.1. 实现 {#_5-5-1-1-实现}\n5.5.2. Ioctl {#_5-5-2-ioctl}\n5.5.3. 调试 {#_5-5-3-调试}\n6. 结论 {#_6-结论}\n6.1. 结果 {#_6-1-结果}\n6.2. 后续工作 {#_6-2-后续工作}\n6.3. 团队 {#_6-3-团队}\n7. 参考文献 {#_7-参考文献}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# FreeBSD 中的 Linux® 仿真 {#freebsd-中的-linux®-仿真}

- 原文：[Linux® emulation in FreeBSD](https://docs.freebsd.org/en/articles/linux-emulation/)

## 摘要 {#摘要}

本文对 FreeBSD 中 Linux® 仿真层的内部机制作技术性描述。

本篇硕士论文讨论 Linux® 仿真层（即所谓的 *Linuxulator*）的更新。任务是让该层与 Linux® 2.6 的功能对齐，参考实现选用 Linux® 2.6.16 内核，整体构想部分借鉴 NetBSD。大部分工作于 2006 年夏季完成，属于 Google Summer of Code 学生项目的一部分。重点是把 *NPTL*（新的 POSIX® 线程库）支持引入仿真层，其中包括 *TLS*（线程本地存储）、*futex*（快速用户空间互斥锁）、*PID 混淆*（PID mangling）以及另外一些次要事项。过程中发现并修复了许多小问题。这项工作已并入 FreeBSD 主源码库，将随即将发布的 7.0R 版本提供。我们仿真开发团队正在努力让 Linux® 2.6 仿真成为 FreeBSD 的默认仿真层。

## 1. 引言 {#_1-引言}

近几年，基于 UNIX® 的开源操作系统开始广泛部署在服务器与客户端机器上。在这些系统当中，我想特别指出两个：一是 FreeBSD，它有 BSD 血统、久经考验的代码库以及许多有趣的特性；二是 Linux®，它有庞大的用户群、热情的开源开发者社区以及来自大公司的支持。FreeBSD 多用于承担繁重网络任务的服务器级机器，在普通用户的桌面机器上用得相对较少。Linux® 在服务器上的用途与之相同，但家用用户使用得更多。这就形成一种局面：许多仅以二进制形式提供的程序是为 Linux® 准备的，却不支持 FreeBSD。

很自然地，人们产生了在 FreeBSD 系统上运行 Linux® 二进制文件的需求，而这正是本文的主题：在 FreeBSD 操作系统中仿真 Linux® 内核。

2006 年夏季，Google 公司资助了一个项目，重点是扩展 FreeBSD 中的 Linux® 仿真层（即所谓的 Linuxulator），使其包含 Linux® 2.6 的设施。本文即为该项目的一部分。

## 2. 内部探讨…… {#_2-内部探讨}

本节介绍文中涉及的每一个操作系统：它们如何处理系统调用、陷阱帧（trapframe）等一切底层细节。我们还会说明它们如何理解 PID、线程这类常见的 UNIX® 原语。第三小节讨论一般而言“UNIX® 上的 UNIX®”仿真该如何实现。

### 2.1. 什么是 UNIX® {#_2-1-什么是-unix®}

UNIX® 是一款历史悠久的操作系统，几乎影响了目前在使用中的每一个操作系统。它从 20 世纪 60 年代起步，开发延续至今（尽管分散在不同的项目中）。UNIX® 的开发很快分叉为两大流派：BSD 家族与 System III/V 家族。两者相互影响，共同孕育出统一的 UNIX® 标准。源自 BSD 的贡献可以举出虚拟内存、TCP/IP 网络、FFS 等等；System V 分支则贡献了 SysV 进程间通信原语、写时复制等。UNIX® 本身已不复存在，但它的思想被全世界众多操作系统采用，从而形成了所谓的类 UNIX® 操作系统。如今影响最大的是 Linux®、Solaris，或许还有（在一定程度上）FreeBSD。也存在公司内部的 UNIX® 衍生系统（AIX、HP-UX 等），但它们越来越多地迁移到前述系统上。下面总结 UNIX® 的典型特征。

### 2.2. 技术细节 {#_2-2-技术细节}

每个运行中的程序都构成一个进程，代表计算过程的某种状态。运行中的进程分为内核空间与用户空间两部分。有些操作只能在内核空间完成（例如与硬件打交道），但进程的大部分生命期应当处在用户空间。进程管理、硬件管理与底层细节都在内核中进行。内核向用户空间提供统一的标准 UNIX® API，其中最重要的几项见下文。

#### 2.2.1. 内核与用户空间进程之间的通信 {#_2-2-1-内核与用户空间进程之间的通信}

通用的 UNIX® API 把系统调用定义为用户空间进程向内核发出命令的方式。最常见的实现是使用中断或专用指令（例如 ia32 的 `SYSENTER`/`SYSCALL` 指令）。系统调用以编号区分。例如在 FreeBSD 中，编号 85 的系统调用是 [swapon(2)](https://man.freebsd.org/cgi/man.cgi?query=swapon&sektion=2&format=html)，编号 132 的是 [mkfifo(2)](https://man.freebsd.org/cgi/man.cgi?query=mkfifo&sektion=2&format=html)。有些系统调用需要参数，参数以各种方式（取决于实现）从用户空间传入内核空间。系统调用是同步的。

另一种通信方式是使用*陷阱*（trap）。陷阱在某个事件（除零、缺页等）发生之后异步出现。陷阱对进程可能是透明的（缺页），也可能引起反应，例如发送*信号*（除零）。

#### 2.2.2. 进程之间的通信 {#_2-2-2-进程之间的通信}

还有其他 API（System V IPC、共享内存等），但最重要的单一 API 是信号。信号由进程或内核发出，由进程接收。有些信号可以被忽略，或由用户提供的例程处理；另一些则导致预定义的动作，既不能更改也不能忽略。

#### 2.2.3. 进程管理 {#_2-2-3-进程管理}

系统中最先创建的是内核进程（即所谓的 init）。每个运行中的进程都可以用 [fork(2)](https://man.freebsd.org/cgi/man.cgi?query=fork&sektion=2&format=html) 系统调用创建自身的副本。此后引入过这一系统调用的若干变体，但基本语义相同。每个运行中的进程都可以用 [exec(3)](https://man.freebsd.org/cgi/man.cgi?query=exec&sektion=3&format=html) 系统调用变为另一个进程。这一系统调用也有若干变体，但用途相同。进程通过调用 [exit(2)](https://man.freebsd.org/cgi/man.cgi?query=exit&sektion=2&format=html) 系统调用结束生命。每个进程都有一个唯一的编号标识，称为 PID。每个进程都有确定的父进程（以其 PID 标识）。

#### 2.2.4. 线程管理 {#_2-2-4-线程管理}

传统 UNIX® 既未定义线程 API，也未规定其实现；POSIX® 定义了线程 API，但实现方式未作规定。传统上有两种实现线程的方式：把线程当作独立进程处理（1:1 线程），或把整个线程组包进一个进程并在用户空间管理线程（1:N 线程）。下面比较两种方式的主要特性：

**1:1 线程**

- 缺点：重量级线程
- 缺点：用户无法改变调度（POSIX® API 对此略有缓解）
- 优点：无需包装系统调用
- 优点：可以利用多个 CPU

**1:N 线程**

- 优点：轻量级线程
- 优点：用户可以轻松改变调度
- 缺点：系统调用必须包装
- 缺点：无法利用多于一个 CPU

### 2.3. 什么是 FreeBSD？ {#_2-3-什么是-freebsd}

FreeBSD 项目是现存最古老的开源操作系统之一，可供日常使用。它直接源自真正的 UNIX®，因此可以说它是真正的 UNIX®，只是许可证问题不允许这样宣称。项目始于 20 世纪 90 年代初，当时一群 BSD 同好为 386BSD 操作系统打补丁。在这个补丁集的基础上，诞生了新的操作系统，因其宽松的许可证而得名 FreeBSD。另一组人怀着不同的目标创建了 NetBSD 操作系统。我们只关注 FreeBSD。

FreeBSD 是基于 UNIX® 的现代操作系统，具备 UNIX® 的全部特性：抢占式多任务、多用户设施、TCP/IP 网络、内存保护、对称多处理支持、虚拟内存与缓冲区缓存合并，一应俱全。其中一个有趣且极其实用的特性是能够仿真其他类 UNIX® 操作系统。截至 2006 年 12 月与 7-CURRENT 开发阶段，支持以下仿真功能：

- 在 FreeBSD/amd64 上仿真 FreeBSD/i386
- 在 FreeBSD/ia64 上仿真 FreeBSD/i386
- 在 FreeBSD 上仿真 Linux® 操作系统（Linux® 仿真）
- 仿真 Windows 网络驱动接口的 NDIS
- 仿真 NetBSD 操作系统
- 对 PECoff 格式 FreeBSD 可执行文件的 PECoff 支持
- 仿真 System V revision 4 UNIX®（SVR4）

活跃开发的仿真是 Linux® 层以及各种 FreeBSD-on-FreeBSD 层。其余仿真如今既不应期待正常工作，也不可指望可用。

#### 2.3.1. 技术细节 {#_2-3-1-技术细节}

FreeBSD 是传统意义上的 UNIX®：进程的运行分为两半，即内核空间运行与用户空间运行。进入内核有两种方式：系统调用与陷阱。返回则只有一种方式。后续各节将描述进出内核的三道门。以下描述适用于 i386 架构，因为 Linuxulator 只存在于该架构，但概念在其他架构上类似。相关资料取自文献 [1] 与源代码。

##### 2.3.1.1. 系统入口 {#_2-3-1-1-系统入口}

FreeBSD 有一个称为执行类加载器（execution class loader）的抽象，它嵌入到 [execve(2)](https://man.freebsd.org/cgi/man.cgi?query=execve&sektion=2&format=html) 系统调用之中。它使用 `sysentvec` 结构，用来描述某个可执行文件的 ABI。该结构包含 errno 转换表、信号转换表，以及为系统调用服务的各种函数（栈修正、核心转储等）。FreeBSD 内核想要支持的每种 ABI 都必须定义这个结构，因为系统调用处理代码及其他一些地方会用到它。系统入口由陷阱处理器处理，在那里可以同时访问内核空间与用户空间。

##### 2.3.1.2. 系统调用 {#_2-3-1-2-系统调用}

FreeBSD 的系统调用通过执行中断 `0x80` 发出，发出时寄存器 `%eax` 置为所需的系统调用编号，参数通过栈传递。

进程发出中断 `0x80` 时，会进入 `int0x80` 系统调用陷阱处理器（定义在 **sys/i386/i386/exception.s**），它准备调用 C 函数 [syscall(2)](https://man.freebsd.org/cgi/man.cgi?query=syscall&sektion=2&format=html)（定义在 **sys/i386/i386/trap.c**）所需的参数（即把参数复制到栈上），该函数处理传入的陷阱帧。处理过程包括：准备系统调用（视 `sysvec` 表项而定），判断该系统调用是 32 位还是 64 位（这会改变参数大小），然后复制参数，系统调用编号也一并复制。接着执行真正的系统调用函数，并处理返回码（对 `ERESTART` 与 `EJUSTRETURN` 错误做特殊处理）。最后调度 `userret()`，把进程切回用户空间。传给实际系统调用处理函数的参数形式为 `struct thread *td`、`struct syscall args *`，其中第二个参数是指向已复制进来的参数结构的指针。

##### 2.3.1.3. 陷阱 {#_2-3-1-3-陷阱}

FreeBSD 中陷阱的处理与系统调用类似。每当陷阱发生，就会调用汇编处理器。视陷阱类型，可能是 alltraps、压入寄存器的 alltraps 或 calltrap。该处理器为调用 C 函数 `trap()`（定义在 **sys/i386/i386/trap.c**）准备参数，后者处理已发生的陷阱。处理完成后，它可能向进程发送信号，也可能通过 `userret()` 返回用户态，两者亦可并用。

##### 2.3.1.4. 退出 {#_2-3-1-4-退出}

无论内核是通过陷阱还是通过系统调用进入的，从内核返回用户空间都使用汇编例程 `doreti`。它从栈上恢复程序状态并返回用户空间。

##### 2.3.1.5. UNIX® 原语 {#_2-3-1-5-unix®-原语}

FreeBSD 操作系统遵循传统的 UNIX® 方案：每个进程都有唯一的标识号，即所谓的 *PID*（进程 ID）。PID 编号在 `0` 到 `PID_MAX` 范围内按线性或随机方式分配。PID 编号的分配通过对 PID 空间作线性查找完成。进程中每个线程调用 [getpid(2)](https://man.freebsd.org/cgi/man.cgi?query=getpid&sektion=2&format=html) 都得到相同的 PID。

FreeBSD 目前有两种实现线程的方式。第一种是 M:N 线程，随后是 1:1 线程模型。默认使用的库是 M:N 线程（`libpthread`），你可以在运行时切换到 1:1 线程（`libthr`）。计划不久后默认改用 1:1 库。这两个库虽然使用相同的内核原语，但经由不同的 API 访问。M:N 库使用 `kse_*` 系列系统调用，1:1 库使用 `thr_*` 系列系统调用。因此，内核与用户空间之间没有通用的线程 ID 概念。当然，两个线程库都实现了 pthread 线程 ID API。每个内核线程（由 `struct thread` 描述）都有 `td_tid` 标识符，但它无法从用户态直接访问，只服务于内核自身的需要。1:1 线程库也把它用作 pthread 的线程 ID，但相关处理属于库的内部事务，不能依赖。

如前所述，FreeBSD 中有两种线程实现。M:N 库把工作分摊到内核空间与用户空间。线程是在内核中被调度的实体，但它可以代表若干用户空间线程。M 个用户空间线程映射到 N 个内核线程，这样既节省资源，又保留了利用多处理器并行的能力。有关实现的更多信息可查阅手册页或文献 [1]。1:1 库把用户态线程直接映射到内核线程，从而大幅简化了方案。这两种设计都没有实现公平性机制（曾实现过此类机制，但因其造成严重性能下降、使代码更难处理，最近被移除）。

### 2.4. 什么是 Linux® {#_2-4-什么是-linux®}

Linux® 是类 UNIX® 内核，最初由 Linus Torvalds 开发，如今由全世界大批程序员共同贡献。从最初的雏形到今天，在 IBM、Google 等公司的广泛支持下，Linux® 以开发节奏快、硬件支持完整以及“仁慈的独裁者”式组织模式著称。

Linux® 的开发始于 1991 年，当时是芬兰赫尔辛基大学的业余项目。此后它具备了现代类 UNIX® 操作系统的全部特性：多处理、多用户支持、虚拟内存、网络，基本上一应俱全。此外还有虚拟化等相当高级的特性。

到 2006 年，Linux® 似乎是用得最广的开源操作系统，并得到 Oracle、RealNetworks、Adobe 等独立软件厂商的支持。为 Linux® 分发的大部分商业软件只以二进制形式提供，因此无法为其他操作系统重新编译。

Linux® 的大部分开发工作在 Git 版本控制系统中进行。Git 是分布式系统，因此 Linux® 代码没有中心源码库，但某些分支被视为重要且官方。Linux® 采用的版本号方案由四个数字组成：A.B.C.D。目前开发在 2.6.C.D 中进行，其中 C 表示主版本，新特性在此加入或变更；D 是次版本，只做错误修复。

更多信息可查阅文献 [3]。

#### 2.4.1. 技术细节 {#_2-4-1-技术细节}

Linux® 遵循传统的 UNIX® 方案，把进程的运行分为内核与用户空间两半。进入内核有两种方式：陷阱与系统调用。返回只有一种方式。以下描述适用于 i386™ 架构上的 Linux® 2.6。相关资料取自文献 [2]。

##### 2.4.1.1. 系统调用 {#_2-4-1-1-系统调用}

Linux® 的系统调用（在用户空间）通过 `syscallX` 宏执行，其中 X 替换为代表该系统调用参数个数的数字。该宏翻译成一段代码：把系统调用编号装入 `%eax` 寄存器，并执行中断 `0x80`。随后调用系统调用返回处理，它把负的返回值转换为正的 `errno` 值，并在出错时把 `res` 置为 `-1`。每当调用中断 `0x80`，进程就在系统调用陷阱处理器中进入内核。该例程把所有寄存器保存到栈上，并调用选定的系统调用入口。请注意，Linux® 调用约定要求通过寄存器传递系统调用参数，如下所示：

1. 参数 → `%ebx`
2. 参数 → `%ecx`
3. 参数 → `%edx`
4. 参数 → `%esi`
5. 参数 → `%edi`
6. 参数 → `%ebp`

也有例外，Linux® 在此使用不同的调用约定（最显著的是 `clone` 系统调用）。

##### 2.4.1.2. 陷阱 {#_2-4-1-2-陷阱}

陷阱处理器定义在 **arch/i386/kernel/traps.c**，其中大多数处理器位于 **arch/i386/kernel/entry.S**，陷阱的处理就在那里发生。

##### 2.4.1.3. 退出 {#_2-4-1-3-退出}

从系统调用返回由系统调用 [exit(3)](https://man.freebsd.org/cgi/man.cgi?query=exit&sektion=3&format=html) 管理，它先检查进程是否有未完成的工作，再检查是否使用了用户提供的选择子。若确实如此，就进行栈修正，最后从栈上恢复寄存器，进程返回用户空间。

##### 2.4.1.4. UNIX® 原语 {#_2-4-1-4-unix®-原语}

Linux® 2.6 重新定义了一些传统 UNIX® 原语，尤其是 PID、TID 与线程。PID 被定义为不唯一对应每个进程，因此对某些进程（线程）而言，[getppid(2)](https://man.freebsd.org/cgi/man.cgi?query=getppid&sektion=2&format=html) 返回相同的值。进程的唯一标识由 TID 提供。这是因为 *NPTL*（新的 POSIX® 线程库）把线程定义为普通进程（即所谓的 1:1 线程）。Linux® 2.6 中创建新进程使用 `clone` 系统调用（fork 的各个变体都以它重新实现）。这个 clone 系统调用定义了一组标志，影响克隆出的进程在线程实现方面的行为。其语义有些模糊，因为没有单个标志明确告诉系统调用要创建线程。

已实现的 clone 标志有：

- `CLONE_VM`：进程共享其内存空间
- `CLONE_FS`：共享 umask、cwd 与命名空间
- `CLONE_FILES`：共享已打开的文件
- `CLONE_SIGHAND`：共享信号处理函数与阻塞的信号
- `CLONE_PARENT`：共享父进程
- `CLONE_THREAD`：成为线程（详见下文）
- `CLONE_NEWNS`：新命名空间
- `CLONE_SYSVSEM`：共享 SysV undo 结构
- `CLONE_SETTLS`：在给定地址设置 TLS
- `CLONE_PARENT_SETTID`：在父进程中设置 TID
- `CLONE_CHILD_CLEARTID`：在子进程中清除 TID
- `CLONE_CHILD_SETTID`：在子进程中设置 TID

`CLONE_PARENT` 把真正的父进程设为调用者的父进程。这对线程有用：如果线程 A 创建了线程 B，我们希望线程 B 的父进程是整个线程组的父进程。`CLONE_THREAD` 做的事情与 `CLONE_PARENT`、`CLONE_VM`、`CLONE_SIGHAND` 完全相同，还把 PID 改写为与调用者的 PID 相同，把退出信号设为无，并加入线程组。`CLONE_SETTLS` 为 TLS 处理设置 GDT 表项。`CLONE_*_*TID` 这组标志把用户提供的地址设置为 TID 或 0。

由此可见，`CLONE_THREAD` 承担了大部分工作，却似乎并不太符合这套方案。其最初意图并不清楚（按代码注释所说，连作者本人也不清楚），但我认为原本只有一个线程标志，后来被拆分到许多其他标志之中，而这种拆分从未彻底完成。这种划分有什么好处也不清楚，因为 glibc 并不使用它，只有手写调用 clone 的程序员才能用到这些特性。

对非线程程序，PID 与 TID 相同。对多线程程序，第一个线程的 PID 与 TID 相同，其后创建的每个线程共享同一个 PID，并获得唯一的 TID（因为传入了 `CLONE_THREAD`），同时构成该多线程程序的所有进程共享父进程。

NPTL 中实现 [pthread_create(3)](https://man.freebsd.org/cgi/man.cgi?query=pthread_create&sektion=3&format=html) 的代码这样定义 clone 标志：

```c,label=c
int clone_flags = (CLONE_VM | CLONE_FS | CLONE_FILES | CLONE_SIGNAL

 | CLONE_SETTLS | CLONE_PARENT_SETTID

| CLONE_CHILD_CLEARTID | CLONE_SYSVSEM
#if __ASSUME_NO_CLONE_DETACHED == 0

| CLONE_DETACHED
#endif

| 0);
```

`CLONE_SIGNAL` 的定义是

```c,label=c
#define CLONE_SIGNAL (CLONE_SIGHAND | CLONE_THREAD)
```

末尾的 0 表示任一线程退出时都不发送信号。

### 2.5. 什么是仿真 {#_2-5-什么是仿真}

按词典的定义，仿真是程序或设备模仿另一程序或设备的能力。实现方式是：对被仿对象受到的给定刺激给出相同的反应。在实践中，软件界大致看到三类仿真：用于模仿整台机器的程序（QEMU、各种游戏机模拟器等）、对硬件设施的软件仿真（OpenGL 仿真器、浮点单元仿真等）以及操作系统仿真（可以在操作系统内核中实现，也可以作为用户空间程序实现）。

仿真通常用在直接使用原有组件不可行、甚至不可能的地方。例如，某人想使用为另一种操作系统开发的程序，而自己用的并不是该系统，这时仿真就派上用场。有时除了仿真别无他法，例如你尝试使用的硬件设备（暂时或永久）不存在，那就只能仿真。把操作系统移植到新的（尚不存在的）平台时，这种情况很常见。有时则只是仿真更便宜。

从实现角度看，仿真主要有两种做法。你可以仿真整个对象：接受原对象可能的输入，维护内部状态，并根据状态和/或输入产生正确的输出。这类仿真不需要特殊条件，基本上可以在任何地方为任何设备/程序实现。缺点是实现起来相当困难、耗时且容易出错。某些情况下可以采用更简单的做法。设想你想在一台从右向左打印的打印机上仿真一台从左向右打印的打印机。显然不需要复杂的仿真层，只要把打印出的文本反转即可。有时仿真环境与被仿真环境非常相似，只需薄薄一层转换就能提供完整的仿真！如你所见，这种做法实现起来轻松得多，因而比前一种做法更省时、更少出错。但必要条件是两个环境必须足够相似。第三种做法结合了前两种。多数时候两个对象的能力并不相同，因此要在能力较弱的一方仿真能力较强的一方，就必须用前面所说的完全仿真来补齐缺失的特性。

本篇硕士论文讨论的是 UNIX® 上的 UNIX® 仿真，这恰恰是只需薄薄一层转换就能提供完整仿真的情形。UNIX® API 由一组系统调用构成，它们通常自成一体，不影响某些全局内核状态。

也有少数系统调用会影响内部状态，但这可以通过提供一些结构来维护额外状态加以解决。

没有完美的仿真，仿真往往缺少某些部分，但这通常不会造成严重的缺陷。设想一个仿真一切、唯独不仿真音乐输出的游戏机模拟器。毫无疑问游戏仍可游玩，模拟器也可使用。它可能不如原版游戏机那样舒适，但这是价格与舒适之间可接受的折中。

UNIX® API 也是如此。多数程序只需一小部分系统调用可用即可存活。这些系统调用往往是最古老的那些（[read(2)](https://man.freebsd.org/cgi/man.cgi?query=read&sektion=2&format=html)/[write(2)](https://man.freebsd.org/cgi/man.cgi?query=write&sektion=2&format=html)、[fork(2)](https://man.freebsd.org/cgi/man.cgi?query=fork&sektion=2&format=html) 系列、[signal(3)](https://man.freebsd.org/cgi/man.cgi?query=signal&sektion=3&format=html) 处理、[exit(3)](https://man.freebsd.org/cgi/man.cgi?query=exit&sektion=3&format=html)、[socket(2)](https://man.freebsd.org/cgi/man.cgi?query=socket&sektion=2&format=html) API），因此容易仿真，因为它们的语义在当今存在的所有 UNIX® 中都一致。

## 3. 仿真 {#_3-仿真}

### 3.1. FreeBSD 中仿真的工作方式 {#_3-1-freebsd-中仿真的工作方式}

如前所述，FreeBSD 支持运行来自其他若干 UNIX® 的二进制文件。这之所以可行，是因为 FreeBSD 有一个称为执行类加载器的抽象。它嵌入到 [execve(2)](https://man.freebsd.org/cgi/man.cgi?query=execve&sektion=2&format=html) 系统调用之中，因此当 [execve(2)](https://man.freebsd.org/cgi/man.cgi?query=execve&sektion=2&format=html) 即将执行某个二进制文件时，会检查其类型。

FreeBSD 中的二进制文件基本上有两类：以 `#!` 作为前两个字符标识的 shell 类文本脚本，以及普通的（通常是 *ELF*）二进制文件，即编译后的可执行对象的表示。FreeBSD 中绝大多数（可以说全部）二进制文件都属 ELF 类型。ELF 文件包含一个头部，其中指明该 ELF 文件的 OS ABI。通过读取这一信息，操作系统可以准确判断给定文件属于哪种二进制类型。

每种 OS ABI 都必须在 FreeBSD 内核中注册，FreeBSD 原生 OS ABI 也不例外。因此，[execve(2)](https://man.freebsd.org/cgi/man.cgi?query=execve&sektion=2&format=html) 执行二进制文件时会遍历已注册的 ABI 列表，找到正确的一项后就开始使用该 OS ABI 描述中的信息（其系统调用表、`errno` 转换表等）。这样，进程每次调用系统调用时，使用的都是自己那套系统调用，而不是某个全局的。这实际上提供了一种优雅而简便的方式来支持执行各种二进制格式。

仿真不同操作系统（以及其他一些子系统）的需求，促使开发者引入处理函数事件机制。内核中有多处会调用一组事件处理函数。每个子系统都可以注册事件处理函数，它们会按相应顺序被调用。例如，进程退出时会调用一个处理函数，它可能会清理该子系统需要清理的内容。

这些简单的设施基本上提供了仿真基础设施所需的一切，事实上实现 Linux® 仿真层基本只需要这些。

### 3.2. FreeBSD 内核中的常见原语 {#_3-2-freebsd-内核中的常见原语}

仿真层需要操作系统提供某些支持。下面介绍 FreeBSD 操作系统支持的若干原语。

#### 3.2.1. 锁原语 {#_3-2-1-锁原语}

贡献者：Attilio Rao <attilio@FreeBSD.org>

FreeBSD 的同步原语集合基于这样的思路：提供数量相当多的不同原语，以便针对每种具体且合适的情形选用较好的那一种。

从较高层次看，可以把 FreeBSD 内核中的同步原语分为三类：

- 原子操作与内存屏障
- 锁
- 调度屏障

下文分别描述这三个家族。对每一把锁，只要手册页存在，你就应当查阅它以获得更详细的说明。

##### 3.2.1.1. 原子操作与内存屏障 {#_3-2-1-1-原子操作与内存屏障}

原子操作由一组函数实现，这些函数以相对于外部事件（中断、抢占等）的原子方式对内存操作数做简单算术运算。原子操作只能对小数据类型（量级为 `.long.` 架构 C 数据类型）保证原子性，因此在最终层面的代码中应很少直接使用，除非只用于非常简单的操作（例如在位图中设置标志）。事实上，仅凭原子操作写出错误语义（通常称为无锁）是相当简单而常见的。FreeBSD 内核提供了一种把原子操作与内存屏障结合使用的方式。内存屏障保证原子操作相对于其他内存访问按指定顺序发生。例如，如果我们需要某个原子操作恰好在所有其他挂起的写入（就指令重排缓冲区的活动而言）完成之后发生，就需要在这项原子操作旁显式使用内存屏障。由此不难理解内存屏障为何在构建更高层的锁（如引用计数、互斥锁等）中起关键作用。关于原子操作的详细说明，请参阅 [atomic(9)](https://man.freebsd.org/cgi/man.cgi?query=atomic&sektion=9&format=html)。不过也应当注意，原子操作（以及内存屏障）理想上只应被用于构建前置的锁（如互斥锁）。

##### 3.2.1.2. 引用计数 {#_3-2-1-2-引用计数}

引用计数是处理引用计数器的接口。它们基于原子操作实现，只适用于引用计数器是唯一受保护对象的场合，因此即便自旋互斥锁之类也被弃用。对已经使用互斥锁保护的结构使用引用计数接口往往是错误的，因为在某些已受保护的路径上我们可能还需要关闭引用计数器。目前没有讨论引用计数的手册页，可查看 **sys/refcount.h** 了解现有 API 的概况。

##### 3.2.1.3. 锁 {#_3-2-1-3-锁}

FreeBSD 内核中的锁分成庞大的类别。每把锁都由某些特有属性定义，但最重要的也许是争用持有者所关联的事件（换言之，无法获取该锁的线程的行为）。FreeBSD 的锁方案为争用者提供三种不同行为：

1. 自旋
2. 阻塞
3. 睡眠

> **注意**
>
> 这里的编号并非随意排列。

##### 3.2.1.4. 自旋锁 {#_3-2-1-4-自旋锁}

自旋锁让等待者不断自旋，直到能获取锁为止。需要处理的一个重要问题是：线程在争用自旋锁时是否会被取消调度。由于 FreeBSD 内核是抢占式的，这就使自旋锁面临死锁的风险，只能通过在获取锁期间禁用中断来化解。由于这一点以及其他原因（例如缺少优先级传播支持、CPU 之间负载均衡方案不佳等），自旋锁旨在保护非常小的代码路径，若非明确要求（后文会说明），理想情况下根本不应使用。

##### 3.2.1.5. 阻塞 {#_3-2-1-5-阻塞}

阻塞锁让等待者被取消调度并阻塞，直到锁的持有者释放锁并唤醒一个或多个争用者。为避免饥饿问题，阻塞锁把优先级从等待者传播给持有者。阻塞锁必须通过 turnstile 接口实现，在没有特殊条件的情况下，它们应当是内核中最常用的一类锁。

##### 3.2.1.6. 睡眠 {#_3-2-1-6-睡眠}

睡眠锁让等待者被取消调度并入睡，直到锁的持有者释放锁并唤醒一个或多个等待者。由于睡眠锁旨在保护较大的代码路径并应付异步事件，它们不做任何形式的优先级传播。它们必须通过 [sleepqueue(9)](https://man.freebsd.org/cgi/man.cgi?query=sleepqueue&sektion=9&format=html) 接口实现。

获取锁的顺序非常重要，这不仅因为锁序颠倒可能导致死锁，还因为获取锁应当遵循与锁的性质相关的特定规则。若你查看上文的列表，实用规则是：线程若持有 n 级的锁（级别即列表中该类锁旁边的编号），就不允许获取级别更高的锁，因为这会破坏某条路径所规定的语义。例如，线程若持有阻塞锁（2 级），可以获取自旋锁（1 级），但不能获取睡眠锁（3 级），因为阻塞锁旨在保护比睡眠锁更小的路径（这些规则与原子操作、调度屏障无关）。

下面是各种锁及其行为的列表：

- 自旋互斥锁：自旋；[mutex(9)](https://man.freebsd.org/cgi/man.cgi?query=mutex&sektion=9&format=html)
- 睡眠互斥锁：阻塞；[mutex(9)](https://man.freebsd.org/cgi/man.cgi?query=mutex&sektion=9&format=html)
- 池互斥锁：阻塞；[mtx(9)](https://man.freebsd.org/cgi/man.cgi?query=mtx&sektion=9&format=html)
- 睡眠家族：睡眠；[sleep(9)](https://man.freebsd.org/cgi/man.cgi?query=sleep&sektion=9&format=html) pause tsleep msleep msleep spin msleep rw msleep sx
- 条件变量：睡眠；[condvar(9)](https://man.freebsd.org/cgi/man.cgi?query=condvar&sektion=9&format=html)
- 读写锁：阻塞；[rwlock(9)](https://man.freebsd.org/cgi/man.cgi?query=rwlock&sektion=9&format=html)
- sx 锁：睡眠；[sx(9)](https://man.freebsd.org/cgi/man.cgi?query=sx&sektion=9&format=html)
- lockmgr：睡眠；[lockmgr(9)](https://man.freebsd.org/cgi/man.cgi?query=lockmgr&sektion=9&format=html)
- 信号量：睡眠；[sema(9)](https://man.freebsd.org/cgi/man.cgi?query=sema&sektion=9&format=html)

这些锁当中，只有互斥锁、sx 锁、读写锁与 lockmgr 旨在支持递归，但目前只有互斥锁与 lockmgr 支持递归。

##### 3.2.1.7. 调度屏障 {#_3-2-1-7-调度屏障}

调度屏障旨在用来驱动线程的调度。它们主要由三种不同的桩组成：

- 临界区（以及抢占）
- sched_bind
- sched_pin

一般而言，它们只在特定语境中使用；即便它们常常可以替代锁，也应避免，因为它们无助于用锁调试工具（如 [witness(4)](https://man.freebsd.org/cgi/man.cgi?query=witness&sektion=4&format=html)）诊断可能出现的简单问题。

##### 3.2.1.8. 临界区 {#_3-2-1-8-临界区}

FreeBSD 内核之所以做成抢占式，基本上是为了应付中断线程。事实上，为避免中断延迟过高，分时优先级的线程可以被中断线程抢占（这样它们无需像普通路径那样等待被调度）。然而抢占引入了需要处理的新竞态点。处理抢占时最简便的办法往往是彻底禁用它。临界区定义一段代码（以 [critical_enter(9)](https://man.freebsd.org/cgi/man.cgi?query=critical_enter&sektion=9&format=html) 与 [critical_exit(9)](https://man.freebsd.org/cgi/man.cgi?query=critical_exit&sektion=9&format=html) 这对函数为边界），在此期间保证不会发生抢占（直到受保护的代码完全执行完毕）。这常常可以有效替代锁，但应谨慎使用，以免丧失抢占带来的全部好处。

##### 3.2.1.9. sched_pin/sched_unpin {#_3-2-1-9-sched-pin-sched-unpin}

另一种处理抢占的方式是 `sched_pin()` 接口。如果一段代码被 `sched_pin()` 与 `sched_unpin()` 这对函数包住，就保证相应线程即使可能被抢占，也总在同一个 CPU 上执行。在需要访问每 CPU 数据、并假定其他线程不会改动这些数据的情形下，固定（pinning）非常有效。后一个条件会使临界区成为对这段代码而言过于严格的条件。

##### 3.2.1.10. sched_bind/sched_unbind {#_3-2-1-10-sched-bind-sched-unbind}

`sched_bind` 是一个 API，用于在线程执行代码的整个期间把它绑定到特定 CPU，直到调用 `sched_unbind` 函数解除绑定。在无法信任 CPU 当前状态的情形下（例如引导的极早期），这一特性起关键作用，因为你不希望自己的线程迁移到未激活的 CPU 上。由于 `sched_bind` 与 `sched_unbind` 会操作调度器内部结构，使用时必须把它们包在获取/释放 `sched_lock` 的区间内。

#### 3.2.2. proc 结构 {#_3-2-2-proc-结构}

各种仿真层有时需要一些额外的每进程数据。它可以为每个进程管理保存这些数据的独立结构（列表、树等），但这往往很慢且耗费内存。为解决这一问题，FreeBSD 的 `proc` 结构中包含 `p_emuldata`，它是一个指向某个仿真层专有数据的 void 指针。这个 `proc` 表项由 proc 互斥锁保护。

FreeBSD 的 `proc` 结构包含 `p_sysent` 表项，用以标识该进程正在运行的 ABI。事实上它是指向前面介绍过的 `sysentvec` 的指针。因此，把这个指针与给定 ABI 的 `sysentvec` 结构存放地址相比较，就能有效判断进程是否属于我们的仿真层。代码通常如下：

```c,label=c
if (__predict_true(p->p_sysent != &elf_Linux(R)_sysvec))
	  return;
```

如你所见，我们使用 `__predict_true` 修饰符把最常见的情形（FreeBSD 进程）压缩为简单的返回操作，从而保持高性能。这段代码应当改为宏，因为目前它不够灵活，例如我们既不支持 Linux®64 仿真，也不支持 i386 上的 A.OUT Linux® 进程。

#### 3.2.3. VFS {#_3-2-3-vfs}

FreeBSD 的 VFS 子系统非常复杂，但 Linux® 仿真层只通过定义良好的 API 使用其中的一小部分。它既可以操作 vnode，也可以操作文件句柄。vnode 表示虚拟 vnode，即 VFS 中某个节点的表示。另一种表示是文件句柄，它从进程的角度表示一个已打开的文件。文件句柄可以表示套接字或普通文件。文件句柄包含指向其 vnode 的指针。多个文件句柄可以指向同一个 vnode。

##### 3.2.3.1. namei {#_3-2-3-1-namei}

[namei(9)](https://man.freebsd.org/cgi/man.cgi?query=namei&sektion=9&format=html) 例程是路径名查找与转换的中心入口。它使用 VFS 内部的查找函数，从起点到终点逐点遍历路径。[namei(9)](https://man.freebsd.org/cgi/man.cgi?query=namei&sektion=9&format=html) 系统调用可以处理符号链接、绝对路径与相对路径。用 [namei(9)](https://man.freebsd.org/cgi/man.cgi?query=namei&sektion=9&format=html) 查找路径时，路径会输入名称缓存。这一行为可以抑制。该例程在内核中到处都在使用，其性能至关重要。

##### 3.2.3.2. vn_fullpath {#_3-2-3-2-vn-fullpath}

[vn_fullpath(9)](https://man.freebsd.org/cgi/man.cgi?query=vn_fullpath&sektion=9&format=html) 函数尽力遍历 VFS 名称缓存，返回给定（已加锁的）vnode 的路径。这一过程并不可靠，但对最常见的情形工作正常。不可靠的原因是它依赖 VFS 缓存（不遍历介质上的结构），也无法处理硬链接等。该例程在 Linuxulator 中有几处使用。

##### 3.2.3.3. vnode 操作 {#_3-2-3-3-vnode-操作}

- `fgetvp`：给定线程与文件描述符号，返回关联的 vnode
- [vn_lock(9)](https://man.freebsd.org/cgi/man.cgi?query=vn_lock&sektion=9&format=html)：锁定 vnode
- `vn_unlock`：解锁 vnode
- [VOP_READDIR(9)](https://man.freebsd.org/cgi/man.cgi?query=VOP_READDIR&sektion=9&format=html)：读取 vnode 引用的目录
- [VOP_GETATTR(9)](https://man.freebsd.org/cgi/man.cgi?query=VOP_GETATTR&sektion=9&format=html)：获取 vnode 引用的文件或目录的属性
- [VOP_LOOKUP(9)](https://man.freebsd.org/cgi/man.cgi?query=VOP_LOOKUP&sektion=9&format=html)：在给定目录中查找路径
- [VOP_OPEN(9)](https://man.freebsd.org/cgi/man.cgi?query=VOP_OPEN&sektion=9&format=html)：打开 vnode 引用的文件
- [VOP_CLOSE(9)](https://man.freebsd.org/cgi/man.cgi?query=VOP_CLOSE&sektion=9&format=html)：关闭 vnode 引用的文件
- [vput(9)](https://man.freebsd.org/cgi/man.cgi?query=vput&sektion=9&format=html)：递减 vnode 的使用计数并解锁
- [vrele(9)](https://man.freebsd.org/cgi/man.cgi?query=vrele&sektion=9&format=html)：递减 vnode 的使用计数
- [vref(9)](https://man.freebsd.org/cgi/man.cgi?query=vref&sektion=9&format=html)：递增 vnode 的使用计数

##### 3.2.3.4. 文件句柄操作 {#_3-2-3-4-文件句柄操作}

- `fget`：给定线程与文件描述符号，返回关联的文件句柄并增加其引用
- `fdrop`：释放对文件句柄的引用
- `fhold`：增加对文件句柄的引用

## 4. Linux® 仿真层——与机器相关部分（MD） {#_4-linux®-仿真层——与机器相关部分-md}

本节讨论 Linux® 仿真层在 FreeBSD 操作系统中的实现。首先介绍与机器相关的部分，说明用户态与内核之间的交互如何实现、在何处实现，涉及系统调用、信号、ptrace、陷阱与栈修正。这部分以 i386 为对象，但写得较为通用，其他架构不应有太大差别。接下来是与机器无关的部分，即 Linuxulator 的其余内容。本节只涉及 i386 与 ELF 处理。A.OUT 已过时且未经测试。

### 4.1. 系统调用处理 {#_4-1-系统调用处理}

系统调用处理主要写在 **linux_sysvec.c** 中，它覆盖了 `sysentvec` 结构所指出的绝大多数例程。当运行在 FreeBSD 上的 Linux® 进程发出系统调用时，通用系统调用例程会为 Linux® ABI 调用 Linux 的 prepsyscall 例程。

#### 4.1.1. Linux® prepsyscall {#_4-1-1-linux®-prepsyscall}

Linux® 通过寄存器向系统调用传参（这正是 i386 上参数限制为 6 个的原因），而 FreeBSD 使用栈。Linux® 的 prepsyscall 例程必须把参数从寄存器复制到栈上。寄存器的顺序是：`%ebx`、`%ecx`、`%edx`、`%esi`、`%edi`、`%ebp`。问题在于这只对*大多数*系统调用成立。有些系统调用（最显著的是 `clone`）使用不同的顺序，但好在只需在 `linux_clone` 原型中插入一个哑参数就能修正。

#### 4.1.2. 系统调用的编写 {#_4-1-2-系统调用的编写}

在 Linuxulator 中实现的每个系统调用都必须在 **syscalls.master** 中带有标注各种标志的原型。该文件的形式是：

```sh,label=sh
...
	AUE_FORK STD		{ int linux_fork(void); }
...
	AUE_CLOSE NOPROTO	{ int close(int fd); }
...
```

第一列表示系统调用编号。第二列用于审计支持。第三列表示系统调用类型，取值为 `STD`、`OBSOL`、`NOPROTO` 与 `UNIMPL`。`STD` 是带完整原型与实现的标准系统调用。`OBSOL` 表示已过时，只定义原型。`NOPROTO` 表示该系统调用在别处实现，因此不要加 ABI 前缀等。`UNIMPL` 表示该系统调用将被 `nosys` 系统调用替换（后者只打印一条消息说明该系统调用未实现，并返回 `ENOSYS`）。

脚本会从 **syscalls.master** 生成三个文件：**linux_syscall.h**、**linux_proto.h** 与 **linux_sysent.c**。**linux_syscall.h** 包含系统调用名称及其数值的定义，例如：

```c,label=c
...
#define LINUX_SYS_linux_fork 2
...
#define LINUX_SYS_close 6
...
```

**linux_proto.h** 包含每个系统调用参数的结构体定义，例如：

```c,label=c
struct linux_fork_args {
  register_t dummy;
};
```

最后，**linux_sysent.c** 包含描述系统入口表的结构，用于实际分派系统调用，例如：

```c,label=c
{ 0, (sy_call_t *)linux_fork, AUE_FORK, NULL, 0, 0 }, /* 2 = linux_fork */
{ AS(close_args), (sy_call_t *)close, AUE_CLOSE, NULL, 0, 0 }, /* 6 = close */
```

如你所见，`linux_fork` 在 Linuxulator 自身中实现，因此定义属于 `STD` 类型且没有参数，这体现在那个哑参数结构上。另一方面，`close` 只是真正的 FreeBSD [close(2)](https://man.freebsd.org/cgi/man.cgi?query=close&sektion=2&format=html) 的别名，因此没有关联的 Linux 参数结构，在系统入口表中也不加 linux 前缀，因为它调用的是内核中真正的 [close(2)](https://man.freebsd.org/cgi/man.cgi?query=close&sektion=2&format=html)。

#### 4.1.3. 哑系统调用 {#_4-1-3-哑系统调用}

Linux® 仿真层并不完整，因为有些系统调用未正确实现，有些则完全没实现。仿真层采用一种设施，用 `DUMMY` 宏标记未实现的系统调用。这些哑定义以 `DUMMY(syscall);` 的形式放在 **linux_dummy.c** 中，随后被转换到各种系统调用辅助文件中，其实现是打印一条消息，说明该系统调用未实现。之所以不使用 `UNIMPL` 原型，是因为我们希望识别被调用系统调用的名称，从而知道哪些系统调用更值得实现。

### 4.2. 信号处理 {#_4-2-信号处理}

信号处理一般由 FreeBSD 内核为所有二进制兼容性完成，并调用一个依赖兼容层的函数。Linux® 兼容层为此定义了 `linux_sendsig` 例程。

#### 4.2.1. Linux® sendsig {#_4-2-1-linux®-sendsig}

该例程首先检查信号是否以 `SA_SIGINFO` 安装，若是则改为调用 `linux_rt_sendsig` 例程。此外，它分配（或复用已有的）信号处理上下文，然后为信号处理函数构建参数列表。它依据信号转换表转换信号编号，指定处理函数，并转换 sigset。接着为 `sigreturn` 例程保存上下文（各种寄存器、转换后的陷阱号与信号掩码）。最后，它把信号上下文复制到用户空间，并为实际的信号处理函数准备好运行上下文。

#### 4.2.2. linux_rt_sendsig {#_4-2-2-linux-rt-sendsig}

该例程与 `linux_sendsig` 类似，只是信号上下文的准备方式不同。它加入 `siginfo`、`ucontext` 以及一些 POSIX® 部分。也许值得考虑把这两个函数合并，以减少代码重复，甚至可能执行得更快。

#### 4.2.3. linux_sigreturn {#_4-2-3-linux-sigreturn}

该系统调用用于从信号处理函数返回。它做一些安全检查并恢复原来的进程上下文。它还在进程信号掩码中解除该信号的屏蔽。

### 4.3. Ptrace {#_4-3-ptrace}

许多 UNIX® 衍生系统实现 [ptrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ptrace&sektion=2&format=html) 系统调用，以提供各种跟踪与调试功能。这一设施使跟踪进程能够获取被跟踪进程的各种信息，如寄存器转储、进程地址空间中任意内存等，也能以单步执行指令或在系统入口（系统调用与陷阱）之间跟踪进程。[ptrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ptrace&sektion=2&format=html) 还允许你在被跟踪进程中设置各种信息（寄存器等）。[ptrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ptrace&sektion=2&format=html) 是全 UNIX® 通行的标准，世界上大多数 UNIX® 都有实现。

FreeBSD 中的 Linux® 仿真在 **linux_ptrace.c** 中实现 [ptrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ptrace&sektion=2&format=html) 设施，包括在 Linux® 与 FreeBSD 之间转换寄存器的例程，以及实际的 [ptrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ptrace&sektion=2&format=html) 系统调用仿真。该系统调用是一个很长的 switch 块，为每个 [ptrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ptrace&sektion=2&format=html) 命令实现其在 FreeBSD 中的对应物。Linux® 与 FreeBSD 的 [ptrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ptrace&sektion=2&format=html) 命令大多相同，因此通常只需少量修改。例如，Linux® 中的 `PT_GETREGS` 直接操作数据，而 FreeBSD 使用指向数据的指针，因此在执行（原生）[ptrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ptrace&sektion=2&format=html) 系统调用之后，必须做一次 copyout 以保持 Linux® 语义。

Linuxulator 中 [ptrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ptrace&sektion=2&format=html) 的实现有一些已知弱点。在 Linuxulator 环境中使用 `strace`（[ptrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ptrace&sektion=2&format=html) 的使用者）时曾出现过 panic。此外 `PT_SYSCALL` 未实现。

### 4.4. 陷阱 {#_4-4-陷阱}

每当仿真层中运行的 Linux® 进程触发陷阱，陷阱本身都会被透明处理，唯一的例外是陷阱转换。Linux® 与 FreeBSD 对陷阱的理解不同，这一点在此处理。代码其实很短：

```c,label=c
static int
translate_traps(int signal, int trap_code)
{

  if (signal != SIGBUS)
    return signal;

  switch (trap_code) {

    case T_PROTFLT:
    case T_TSSFLT:
    case T_DOUBLEFLT:
    case T_PAGEFLT:
      return SIGSEGV;

    default:
      return signal;
  }
}
```

### 4.5. 栈修正 {#_4-5-栈修正}

RTLD 运行时链接编辑器在执行 `execve` 期间期待栈上有所谓的 AUX 标签，因此必须做修正来保证这一点。当然，每个 RTLD 系统都不相同，所以仿真层必须提供自己的栈修正例程来完成此事，Linuxulator 也是如此。`elf_linux_fixup` 只是把 AUX 标签复制到栈上，并把用户空间进程的栈调整为指向这些标签之后，这样 RTLD 就能聪明地工作。

### 4.6. A.OUT 支持 {#_4-6-a-out-支持}

i386 上的 Linux® 仿真层也支持 Linux® A.OUT 二进制文件。前面各节描述的内容几乎都必须为 A.OUT 支持实现（陷阱转换与信号发送除外）。对 A.OUT 二进制文件的维护工作不再进行，尤其是 2.6 仿真与之不兼容，但这不会带来任何问题，因为 Ports 中的 linux-base 大概根本不支持 A.OUT 二进制文件。这一支持未来很可能会移除。加载 Linux® A.OUT 二进制文件所需的大部分内容位于 **imgact_linux.c** 文件中。

## 5. Linux® 仿真层——与机器无关部分（MI） {#_5-linux®-仿真层——与机器无关部分-mi}

本节讨论 Linuxulator 中与机器无关的部分，涵盖 Linux® 2.6 仿真所需的仿真基础设施、（i386 上的）线程本地存储（TLS）实现以及 futex，最后简要介绍一些系统调用。

### 5.1. NPTL 概述 {#_5-1-nptl-概述}

Linux® 2.6 开发中取得重大进展的领域之一是线程。在 2.6 之前，Linux® 的线程支持在 linuxthreads 库中实现。该库是 POSIX® 线程的部分实现。线程用独立进程实现，每个线程都是一个进程，通过 `clone` 系统调用让它们共享地址空间（以及其他东西）。这种做法的主要弱点是每个线程的 PID 都不同、信号处理（从 pthreads 角度看）是坏的，等等。性能也不太好（用 `SIGUSR` 信号做线程同步、消耗内核资源等），因此为克服这些问题开发了新的线程系统，命名为 NPTL。

NPTL 库主要关注两件事，但第三件事也随之而来，通常也被视为 NPTL 的一部分。那两件事是把线程嵌入进程结构以及 futex。附加的第三件事是 TLS，它并非 NPTL 直接需要，但整个 NPTL 用户空间库都依赖它。这些改进带来了性能与标准符合性的显著提升。如今 NPTL 是 Linux® 系统中的标准线程库。

FreeBSD 的 Linuxulator 实现主要在三个方面向 NPTL 靠拢：TLS、futex 与 PID 混淆，后者用于模拟 Linux® 线程。后续各节分别描述这三个方面。

### 5.2. Linux® 2.6 仿真基础设施 {#_5-2-linux®-2-6-仿真基础设施}

以下几节讨论 Linux® 线程的管理方式，以及我们如何在 FreeBSD 中模拟它。

#### 5.2.1. 运行时确定 2.6 仿真 {#_5-2-1-运行时确定-2-6-仿真}

FreeBSD 中的 Linux® 仿真层支持在运行时设置被仿真的版本。这通过 [sysctl(8)](https://man.freebsd.org/cgi/man.cgi?query=sysctl&sektion=8&format=html) 完成，具体是 `compat.linux.osrelease`。设置该 [sysctl(8)](https://man.freebsd.org/cgi/man.cgi?query=sysctl&sektion=8&format=html) 会影响仿真层的运行时行为。设为 2.6.x 时，它把 `linux_use_linux26` 置位；设为其他值时则保持未置位。这个变量（以及同一类型的每 prison 变量）决定代码中是否使用 2.6 基础设施（主要是 PID 混淆）。版本设置是系统范围的，会影响所有 Linux® 进程。运行任何 Linux® 二进制程序时都不应改动该 [sysctl(8)](https://man.freebsd.org/cgi/man.cgi?query=sysctl&sektion=8&format=html)，因为它可能造成损害。

#### 5.2.2. Linux® 进程与线程标识符 {#_5-2-2-linux®-进程与线程标识符}

Linux® 线程的语义有些令人困惑，所用术语也与 FreeBSD 完全不同。Linux® 中的进程由一个 `struct task` 构成，其中内嵌两个标识字段：PID 与 TGID。PID *并非*进程 ID，而是线程 ID。TGID 标识线程组，换言之标识进程。对单线程进程，PID 等于 TGID。

NPTL 中的线程只是普通进程，只不过它的 TGID 不等于 PID，组长不是它自己（当然还共享 VM 等）。其余一切与普通进程相同。共享状态没有像 FreeBSD 那样分离到某个外部结构中。这造成信息重复，并可能导致数据不一致。Linux® 内核似乎在某些地方使用 task → group 信息，在别处又使用 task 信息，确实很不一致，看起来容易出错。

每个 NPTL 线程都是通过以一组特定标志调用 `clone` 系统调用创建的（详见下一小节）。NPTL 实现严格的 1:1 线程。

在 FreeBSD 中，我们用共享 VM 空间等的普通 FreeBSD 进程来仿真 NPTL 线程，所谓 PID 体操只是在附加于进程的仿真专用结构中模仿。附加于进程的结构如下：

```c,label=c
struct linux_emuldata {
  pid_t pid;

  int *child_set_tid; /* 在 clone() 中：克隆时要设置的子进程 TID */
  int *child_clear_tid;/* 在 clone() 中：退出时要清除的子进程 TID */

  struct linux_emuldata_shared *shared;

  int pdeath_signal; /* 父进程死亡信号 */

  LIST_ENTRY(linux_emuldata) threads; /* Linux 线程列表 */
};
```

PID 用于标识附加了该结构的 FreeBSD 进程。`child_se_tid` 与 `child_clear_tid` 用于在进程创建与退出时向 TID 地址做 copyout。`shared` 指针指向线程间共享的结构。`pdeath_signal` 变量标识父进程死亡信号，`threads` 指针用于把该结构链接到线程列表。`linux_emuldata_shared` 结构如下：

```c,label=c
struct linux_emuldata_shared {

  int refs;

  pid_t group_pid;

  LIST_HEAD(, linux_emuldata) threads; /* Linux 线程列表头 */
};
```

`refs` 是引用计数器，用于判断何时可以释放该结构以避免内存泄漏。`group_pid` 用于标识整个进程（即线程组）的 PID（= TGID）。`threads` 指针是进程中线程列表的头。

`linux_emuldata` 结构可以通过 `em_find` 从进程获得。该函数的原型是：

```c,label=c
struct linux_emuldata *em_find(struct proc *, int locked);
```

这里 `proc` 是我们要从中取得 emuldata 结构的进程，locked 参数决定是否加锁。可取的值为 `EMUL_DOLOCK` 与 `EMUL_DOUNLOCK`。关于加锁的更多内容见后文。

#### 5.2.3. PID 混淆 {#_5-2-3-pid-混淆}

由于 FreeBSD 与 Linux® 对进程 ID 与线程 ID 的理解不同，我们必须以某种方式转换这种视角，这就是 PID 混淆。这意味着我们在内核与用户空间之间伪造 PID（= TGID）与 TID（= PID）。经验法则是：在内核中（Linuxulator 内）PID = PID 且 TGID = shared -> group pid，而呈现给用户空间的是 `PID = shared -> group_pid` 与 `TID = proc -> p_pid`。`linux_emuldata structure` 的 PID 成员是 FreeBSD PID。

以上主要影响 getpid、getppid、gettid 系统调用，我们在其中分别使用 PID/TGID。在 `child_clear_tid` 与 `child_set_tid` 中做 TID 的 copyout 时，我们复制的是 FreeBSD PID。

#### 5.2.4. clone 系统调用 {#_5-2-4-clone-系统调用}

`clone` 系统调用是 Linux® 中创建线程的方式。该系统调用的原型如下：

```c,label=c
int linux_clone(l_int flags, void *stack, void *parent_tidptr, int dummy,
void * child_tidptr);
```

`flags` 参数告诉系统调用究竟应如何克隆进程。如上所述，Linux® 可以创建以各种方式独立共享资源的进程，例如两个进程可以共享文件描述符但不共享 VM，等等。`flags` 参数的最后一个字节是新创建进程的退出信号。`stack` 参数若不为 `NULL`，则指明线程栈的位置；若为 `NULL`，我们应当对调用进程的栈做写时复制（即做普通 [fork(2)](https://man.freebsd.org/cgi/man.cgi?query=fork&sektion=2&format=html) 例程所做的事）。`parent_tidptr` 参数用作地址，在进程已经充分实例化但还不可运行时向其复制出进程 PID（即线程 ID）。`dummy` 参数之所以存在，是因为该系统调用在 i386 上有着非常奇怪的调用约定。它直接使用寄存器，不让编译器插手，结果就需要一个哑参数。`child_tidptr` 参数用作地址，在进程完成 fork 之后以及进程退出时向其复制出 PID。

该系统调用本身会根据传入的标志设置相应标志。例如，`CLONE_VM` 映射为 RFMEM（共享 VM），等等。唯一的小问题是 `CLONE_FS` 与 `CLONE_FILES`，因为 FreeBSD 不允许单独设置它们，所以我们的伪造办法是：只要其中之一被定义，就不设置 RFFDG（复制 fd 表及其他 fs 信息）。这不会带来任何问题，因为这些标志总是同时设置。设置完标志后，使用内部的 `fork1` 例程 fork 进程，并做处理使该进程不被放入运行队列，即不置为可运行。fork 完成后，我们可能重新指定新创建进程的父进程，以仿真 `CLONE_PARENT` 语义。下一步是创建仿真数据。Linux® 中的线程不会向父进程发信号，因此我们把退出信号设为 0 来禁用。之后设置 `child_set_tid` 与 `child_clear_tid`，使后续代码中的功能得以生效。此时我们把 PID 复制出到 `parent_tidptr` 指定的地址。进程栈的设置通过直接改写线程帧中的 `%esp` 寄存器（在 amd64 上是 `%rsp`）完成。下一步是为新创建的进程设置 TLS。此后可能会仿真 [vfork(2)](https://man.freebsd.org/cgi/man.cgi?query=vfork&sektion=2&format=html) 语义，最后把新创建的进程放入运行队列，并通过 `clone` 的返回值把它的 PID 复制给父进程。

`clone` 系统调用能够、事实上也确实被用于仿真经典的 [fork(2)](https://man.freebsd.org/cgi/man.cgi?query=fork&sektion=2&format=html) 与 [vfork(2)](https://man.freebsd.org/cgi/man.cgi?query=vfork&sektion=2&format=html) 系统调用。在 2.6 内核的情形下，较新的 glibc 使用 `clone` 来实现 [fork(2)](https://man.freebsd.org/cgi/man.cgi?query=fork&sektion=2&format=html) 与 [vfork(2)](https://man.freebsd.org/cgi/man.cgi?query=vfork&sektion=2&format=html) 系统调用。

#### 5.2.5. 锁 {#_5-2-5-锁}

加锁的实现按子系统划分，因为我们不预期这些锁上会有很多争用。这里有两把锁：`emul_lock` 用于保护对 `linux_emuldata` 的操作，`emul_shared_lock` 用于操作 `linux_emuldata_shared`。`emul_lock` 是不可睡眠的阻塞互斥锁，而 `emul_shared_lock` 是可睡眠的阻塞 `sx_lock`。由于采用按子系统加锁，我们可以合并一些锁，这也是 em_find 提供不加锁访问方式的原因。

### 5.3. TLS {#_5-3-tls}

本节讨论 TLS，即线程本地存储。

#### 5.3.1. 线程简介 {#_5-3-1-线程简介}

计算机科学中的线程是进程内部可以彼此独立调度的实体。进程中的线程共享进程级数据（文件描述符等），但也各有自己的栈以存放自己的数据。有时需要让进程级数据专属于某个给定线程，例如线程在执行时的名字之类。传统 UNIX® 线程 API（pthreads）借助 [pthread_key_create(3)](https://man.freebsd.org/cgi/man.cgi?query=pthread_key_create&sektion=3&format=html)、[pthread_setspecific(3)](https://man.freebsd.org/cgi/man.cgi?query=pthread_setspecific&sektion=3&format=html) 与 [pthread_getspecific(3)](https://man.freebsd.org/cgi/man.cgi?query=pthread_getspecific&sektion=3&format=html) 提供了一种做法：线程可以为线程本地数据创建一个键，并用 [pthread_getspecific(3)](https://man.freebsd.org/cgi/man.cgi?query=pthread_getspecific&sektion=3&format=html) 或 [pthread_getspecific(3)](https://man.freebsd.org/cgi/man.cgi?query=pthread_getspecific&sektion=3&format=html) 操作这些数据。你很容易看出，这并不是能达到这一目的的最舒适方式。于是 C/C++ 编译器的各个厂商引入了更好的办法。他们定义了一个新的修饰关键字 thread，用来指明变量是线程专有的。访问这类变量的新方法也随之发展出来（至少 i386 上是这样）。pthreads 的做法往往在用户空间中实现为一张简单的查找表，这种方案的性能并不好。新方法（在 i386 上）使用段寄存器来寻址存放 TLS 区域的段，因此访问线程变量时只需把段寄存器附加到地址上，从而通过它来寻址。常用的段寄存器是 `%gs` 与 `%fs`，它们起段选择子的作用。每个线程都有自己的区域存放线程本地数据，因此每次上下文切换都必须装入段。这种方法非常快，几乎被整个 i386 UNIX® 世界独占使用。FreeBSD 与 Linux® 都实现了这种做法，效果很好。唯一的缺点是每次上下文切换都要重新装入段，这可能拖慢上下文切换。FreeBSD 力图只用 1 个段描述符来避免这一开销，而 Linux® 用了 3 个。有趣的是，几乎没有什么东西会用到多于 1 个描述符（似乎只有 Wine 用到 2 个），因此 Linux® 为上下文切换付出了不必要的代价。

#### 5.3.2. i386 上的段 {#_5-3-2-i386-上的段}

i386 架构实现了所谓的段。段是对内存区域的描述：内存区域的基址（下界）、末端（上界）、类型、保护属性等。段所描述的内存可以通过段选择子寄存器（`%cs`、`%ds`、`%ss`、`%es`、`%fs`、`%gs`）访问。举例来说，假设有一个基址为 0x1234 的段，并有下面这段代码：

```sh,label=sh
mov %edx,%gs:0x10
```

这会把 `%edx` 寄存器的内容装入内存位置 0x1244。有些段寄存器有特殊用途，例如 `%cs` 用于代码段，`%ss` 用于栈段，而 `%fs` 与 `%gs` 一般不用。段要么存放在全局的 GDT 表中，要么存放在局部的 LDT 表中。LDT 通过 GDT 中的一个表项访问。LDT 可以存放更多类型的段。LDT 可以按进程设置。两张表最多各定义 8191 个表项。

#### 5.3.3. Linux® i386 上的实现 {#_5-3-3-linux®-i386-上的实现}

Linux® 中设置 TLS 主要有两种方式：在克隆进程时通过 `clone` 系统调用设置，或调用 `set_thread_area`。当进程向 `clone` 传入 `CLONE_SETTLS` 标志时，内核期待 `%esi` 寄存器指向的内存中存放着段的 Linux® 用户空间表示，它会被转换成段的机器表示并装入某个 GDT 槽位。GDT 槽位可以用编号指定，也可以用 -1 表示由系统自行选择第一个空闲槽位。实践中，绝大多数程序只用一个 TLS 表项，也不关心表项的编号。我们在仿真中利用了这一点，事实上还依赖它。

#### 5.3.4. Linux® TLS 的仿真 {#_5-3-4-linux®-tls-的仿真}

##### 5.3.4.1. i386 {#_5-3-4-1-i386}

为当前线程加载 TLS 通过调用 `set_thread_area` 完成，而在 `clone` 中为第二个进程加载 TLS 则在 `clone` 内单独的代码块中完成。这两个函数非常相似，唯一的差别是 GDT 段的实际装入：对新创建的进程，装入发生在下一次上下文切换时，而 `set_thread_area` 必须直接装入。代码基本上是这样做的：从用户态复制 Linux® 形式的段描述符。代码会检查描述符的编号，但由于 FreeBSD 与 Linux® 在这一点上不同，我们略作伪装。我们只支持编号 6、3 与 -1。6 是 Linux® 的真实编号，3 是 FreeBSD 的真实编号，-1 表示自动选择。接着我们把描述符编号设为常量 3，并把它复制到用户空间。我们依赖用户空间进程使用描述符中的编号，但这在大多数情况下有效（从未见过失效的情形），因为用户空间进程通常传入 1。然后我们把描述符从 Linux® 形式转换为与机器相关的形式（即与操作系统无关的形式），并复制到 FreeBSD 定义的段描述符中。最后就可以装入它。我们把描述符赋给线程的 PCB（进程控制块），并使用 `load_gs` 装入 `%gs` 段。这一装入必须在临界区中完成，以免被打断。`CLONE_SETTLS` 的情形与此完全相同，只是不执行 `load_gs` 装入。用于此目的的段（编号为 3 的段）在 FreeBSD 进程与 Linux® 进程之间共享，因此 Linux® 仿真层相比纯 FreeBSD 没有增加任何开销。

##### 5.3.4.2. amd64 {#_5-3-4-2-amd64}

amd64 的实现与 i386 类似，但最初没有用于此目的的 32 位段描述符（因此连原生 32 位 TLS 用户都无法工作），所以我们不得不新增这样一个段，并在每次上下文切换时（当表示使用 32 位的标志置位时）实现其装入。除此之外，TLS 装入完全相同，只是段编号不同，描述符格式与装入方式略有差别。

### 5.4. Futex {#_5-4-futex}

#### 5.4.1. 同步简介 {#_5-4-1-同步简介}

线程需要某种同步，POSIX® 提供了其中一些：用于互斥的互斥锁、用于互斥且读写比例有偏的读写锁，以及用于通告状态变化的条件变量。有趣的是，POSIX® 线程 API 缺少对信号量的支持。这些同步例程的实现严重依赖于我们所拥有的线程支持类型。在纯粹的 1:M（用户空间）模型中，实现可以完全放在用户空间，因而非常快（条件变量大概最终会用信号实现，那就不快了）且简单。在 1:1 模型中情况也很清楚：线程必须借助内核设施同步（这很慢，因为必须执行系统调用）。混合的 M:N 场景则只是把前两种做法结合起来，或者完全依赖内核。线程同步是启用线程的编程中至关重要的部分，其性能对最终程序影响很大。近来在 FreeBSD 操作系统上的基准测试显示，改进后的 sx_lock 实现使 *ZFS*（sx 锁的重度用户）提速 40%，这属于内核内部的东西，但清楚地说明同步原语的性能有多么重要。

应尽量以尽可能少的锁争用来编写多线程程序。否则线程不是在干有用的活，只是在等锁。因此，写得最好的多线程程序表现出很小的锁争用。

#### 5.4.2. Futex 简介 {#_5-4-2-futex-简介}

Linux® 实现 1:1 线程，即必须使用内核内同步原语。如前所述，写得好的多线程程序锁争用很小。因此典型的序列可以表现为两次原子的互斥锁引用计数增减，这非常快，如下例所示：

```c,label=c
pthread_mutex_lock(&mutex);
...
pthread_mutex_unlock(&mutex);
```

1:1 线程迫使我们必须为这些互斥锁调用执行两次系统调用，这非常慢。

Linux® 2.6 实现的解决方案称为 futex。futex 在用户空间完成争用检查，只在出现争用时才调用内核原语。因此典型情形无需任何内核介入。这带来了相当快速且灵活的同步原语实现。

#### 5.4.3. Futex API {#_5-4-3-futex-api}

futex 系统调用看起来像这样：

```c,label=c
int futex(void *uaddr, int op, int val, struct timespec *timeout, void *uaddr2, int val3);
```

在此例中，`uaddr` 是用户空间中互斥锁的地址，`op` 是即将执行的操作，其他参数的含义随操作而定。

futex 实现以下操作：

- `FUTEX_WAIT`
- `FUTEX_WAKE`
- `FUTEX_FD`
- `FUTEX_REQUEUE`
- `FUTEX_CMP_REQUEUE`
- `FUTEX_WAKE_OP`

##### 5.4.3.1. FUTEX_WAIT {#_5-4-3-1-futex-wait}

该操作核实地址 `uaddr` 上写有值 `val`。若不是，返回 `EWOULDBLOCK`；否则把线程排入该 futex 的队列并挂起。若参数 `timeout` 非零，它指定睡眠的最长时间，否则睡眠无限期。

##### 5.4.3.2. FUTEX_WAKE {#_5-4-3-2-futex-wake}

该操作取出 `uaddr` 处的 futex，唤醒排队在该 futex 上的前 `val` 个线程。

##### 5.4.3.3. FUTEX_FD {#_5-4-3-3-futex-fd}

该操作为给定 futex 关联一个文件描述符。

##### 5.4.3.4. FUTEX_REQUEUE {#_5-4-3-4-futex-requeue}

该操作取出排队在 `uaddr` 处 futex 上的 `val` 个线程并唤醒它们，再取出接下来的 `val2` 个线程，把它们重新排队到 `uaddr2` 处的 futex 上。

##### 5.4.3.5. FUTEX_CMP_REQUEUE {#_5-4-3-5-futex-cmp-requeue}

该操作与 `FUTEX_REQUEUE` 相同，但先检查 `val3` 是否等于 `val`。

##### 5.4.3.6. FUTEX_WAKE_OP {#_5-4-3-6-futex-wake-op}

该操作对 `val3`（其中编码了另一个值）与 `uaddr` 执行原子操作。然后唤醒 `uaddr` 处 futex 上的 `val` 个线程；若原子操作返回正数，再唤醒 `uaddr2` 处 futex 上的 `val2` 个线程。

`FUTEX_WAKE_OP` 中实现的操作有：

- `FUTEX_OP_SET`
- `FUTEX_OP_ADD`
- `FUTEX_OP_OR`
- `FUTEX_OP_AND`
- `FUTEX_OP_XOR`

> **注意**
>
> futex 原型中没有 `val2` 参数。对 `FUTEX_REQUEUE`、`FUTEX_CMP_REQUEUE` 与 `FUTEX_WAKE_OP` 这三个操作，`val2` 取自 `struct timespec *timeout` 参数。

#### 5.4.4. FreeBSD 中的 futex 仿真 {#_5-4-4-freebsd-中的-futex-仿真}

FreeBSD 中的 futex 仿真取自 NetBSD，并由我们进一步扩展。它放在 `linux_futex.c` 与 **linux_futex.h** 文件中。`futex` 结构如下：

```c,label=c
struct futex {
  void *f_uaddr;
  int f_refcount;

  LIST_ENTRY(futex) f_list;

  TAILQ_HEAD(lf_waiting_paroc, waiting_proc) f_waiting_proc;
};
```

而 `waiting_proc` 结构是：

```c,label=c
struct waiting_proc {

  struct thread *wp_t;

  struct futex *wp_new_futex;

  TAILQ_ENTRY(waiting_proc) wp_list;
};
```

##### 5.4.4.1. futex_get / futex_put {#_5-4-4-1-futex-get-futex-put}

futex 通过 `futex_get` 函数获取，它在线性 futex 列表中查找并返回找到的那个，或创建新的 futex。用完后释放 futex 时调用 `futex_put` 函数，它递减 futex 的引用计数，引用计数归零时释放该 futex。

##### 5.4.4.2. futex_sleep {#_5-4-4-2-futex-sleep}

当 futex 把一个线程排队等待睡眠时，它创建 `working_proc` 结构，把该结构放入 futex 结构内部的列表，然后只是执行 [tsleep(9)](https://man.freebsd.org/cgi/man.cgi?query=tsleep&sektion=9&format=html) 挂起线程。睡眠可以设超时。[tsleep(9)](https://man.freebsd.org/cgi/man.cgi?query=tsleep&sektion=9&format=html) 返回后（线程被唤醒或超时），`working_proc` 结构从列表中移除并销毁。这一切都在 `futex_sleep` 函数中完成。如果我们是因 `futex_wake` 而被唤醒的，那么 `wp_new_futex` 已被设置，我们就在它上面睡眠。实际的重新排队就是在这个函数中完成的。

##### 5.4.4.3. futex_wake {#_5-4-4-3-futex-wake}

唤醒在 futex 上睡眠的线程在 `futex_wake` 函数中完成。首先，我们在这个函数里模仿 Linux® 的奇怪行为：对所有操作它都唤醒 N 个线程，唯一的例外是 REQUEUE 类操作作用于 N+1 个线程。但这通常无关紧要，因为我们会唤醒所有线程。接着在函数的循环中唤醒 n 个线程，之后检查是否有用于重新排队的新 futex。若有，就把最多 n2 个线程重新排队到新 futex 上。这与 `futex_sleep` 配合工作。

##### 5.4.4.4. futex_wake_op {#_5-4-4-4-futex-wake-op}

`FUTEX_WAKE_OP` 操作相当复杂。首先我们获取地址 `uaddr` 与 `uaddr2` 处的两个 futex，然后用 `val3` 与 `uaddr2` 执行原子操作。接着唤醒第一个 futex 上的 `val` 个等待者；若原子操作的条件成立，再唤醒第二个 futex 上的 `val2`（即 `timeout`）个等待者。

##### 5.4.4.5. futex 原子操作 {#_5-4-4-5-futex-原子操作}

原子操作接受两个参数：`encoded_op` 与 `uaddr`。编码后的操作包含操作本身、比较值、操作参数与比较参数。该操作的伪代码如下：

```sh,label=sh
oldval = *uaddr2
*uaddr2 = oldval OP oparg
```

而这是原子完成的。首先把 `uaddr` 处的数复制进来，然后执行操作。代码会处理缺页，若未发生缺页，则用 cmp 比较器把 `oldval` 与 `cmparg` 参数比较。

##### 5.4.4.6. futex 加锁 {#_5-4-4-6-futex-加锁}

futex 实现使用两个锁列表，保护 `sx_lock` 与全局锁（Giant 或另一个 `sx_lock`）。每个操作从头到尾都在加锁状态下执行。

### 5.5. 各类系统调用的实现 {#_5-5-各类系统调用的实现}

本节介绍一些较小的系统调用，它们值得提及，或者因为实现并不显然，或者因为从其他角度看颇有意思。

#### 5.5.1. `*at` 系列系统调用 {#_5-5-1-at-系列系统调用}

在 Linux® 2.6.16 内核的开发过程中新增了 `*at` 系列系统调用。这些系统调用（例如 `openat`）的工作方式与不带 at 的对应版本完全相同，只有 `dirfd` 参数是个小例外。这个参数改变了系统调用所要作用的文件的位置。当 `filename` 参数是绝对路径时，`dirfd` 被忽略；当文件路径是相对路径时，它就派上用场。`dirfd` 参数是一个目录，相对路径名相对于它来解析。`dirfd` 参数是某个目录的文件描述符或 `AT_FDCWD`。举例来说，`openat` 系统调用可以是这样：

```sh,label=sh
文件描述符 123 = /tmp/foo/，当前工作目录 = /tmp/

openat(123, /tmp/bah\, flags, mode)	/* 打开 /tmp/bah */
openat(123, bah\, flags, mode)		/* 打开 /tmp/foo/bah */
openat(AT_FDWCWD, bah\, flags, mode)	/* 打开 /tmp/bah */
openat(stdio, bah\, flags, mode)	/* 返回错误，因为 stdio 不是目录 */
```

这套基础设施是必要的，用于避免在工作目录之外打开文件时的竞态。设想一个进程有两个线程，线程 A 与线程 B。线程 A 发出 `open(./tmp/foo/bah., flags, mode)`，在返回之前被抢占，线程 B 开始运行。线程 B 不关心线程 A 的需要，重命名或删除了 **/tmp/foo/**。于是出现竞态。为避免这种情况，我们可以打开 **/tmp/foo** 并用它作为 `openat` 系统调用的 `dirfd`。这也使用户能够实现按线程的工作目录。

Linux® 的 `*at` 系列系统调用包括：`linux_openat`、`linux_mkdirat`、`linux_mknodat`、`linux_fchownat`、`linux_futimesat`、`linux_fstatat64`、`linux_unlinkat`、`linux_renameat`、`linux_linkat`、`linux_symlinkat`、`linux_readlinkat`、`linux_fchmodat` 与 `linux_faccessat`。它们都通过修改过的 [namei(9)](https://man.freebsd.org/cgi/man.cgi?query=namei&sektion=9&format=html) 例程以及简单的包装层实现。

##### 5.5.1.1. 实现 {#_5-5-1-1-实现}

实现方式是对 [namei(9)](https://man.freebsd.org/cgi/man.cgi?query=namei&sektion=9&format=html) 例程（前面介绍过）加以修改，使其 `nameidata` 结构接受额外的 `dirfd` 参数，用来指定路径名查找的起点，而不是每次都使用当前工作目录。把 `dirfd` 从文件描述符号解析为 vnode 的工作在原生 `*at` 系统调用中完成。当 `dirfd` 为 `AT_FDCWD` 时，`nameidata` 结构中的 `dvp` 表项为 `NULL`；当 `dirfd` 是其他编号时，我们为该文件描述符取得文件，检查该文件是否有效，若它附有 vnode 则取得 vnode，然后检查该 vnode 是否为目录。在实际的 [namei(9)](https://man.freebsd.org/cgi/man.cgi?query=namei&sektion=9&format=html) 例程中，我们只是用 `dvp` vnode 替换 [namei(9)](https://man.freebsd.org/cgi/man.cgi?query=namei&sektion=9&format=html) 函数中决定起点的 `dp` 变量。[namei(9)](https://man.freebsd.org/cgi/man.cgi?query=namei&sektion=9&format=html) 并非直接使用，而是经由不同层次上的一系列函数调用。例如 `openat` 的调用链是这样的：

```sh,label=sh
openat() --> kern_openat() --> vn_open() -> namei()
```

因此必须修改 `kern_open` 与 `vn_open`，以纳入额外的 `dirfd` 参数。没有为它们创建兼容层，因为使用者不多，而且这些使用者可以轻易转换。这种通用实现使 FreeBSD 能够实现自己的 `*at` 系统调用。此事目前正在讨论中。

#### 5.5.2. Ioctl {#_5-5-2-ioctl}

ioctl 接口因其通用性而相当脆弱。我们必须牢记 Linux® 与 FreeBSD 的设备不同，因此要做好 ioctl 仿真需要格外小心。ioctl 的处理在 **linux_ioctl.c** 中实现，其中定义了 `linux_ioctl` 函数。该函数只是遍历若干组 ioctl 处理函数，找出实现给定命令的那个。ioctl 系统调用有三个参数：文件描述符、命令与参数。命令是 16 位数，理论上分为高 8 位与低 8 位，高 8 位决定 ioctl 命令的类别，低 8 位是给定类别中的实际命令。仿真利用了这种划分。我们为每个类别实现处理函数，例如 `sound_handler` 或 `disk_handler`。每个处理函数都定义了最大命令与最小命令，用于判断选用哪个处理函数。这种做法有小的麻烦，因为 Linux® 并不一致地使用类别划分，所以有时属于其他类别的 ioctl 会出现在不该属于的类别中（例如 SCSI 通用 ioctl 出现在 cdrom 类别中）。与 NetBSD 等相比，FreeBSD 目前实现的 Linux® ioctl 并不多，但计划从 NetBSD 移植。趋势是即便在 FreeBSD 原生驱动中也使用 Linux® ioctl，以便于应用程序移植。

#### 5.5.3. 调试 {#_5-5-3-调试}

每个系统调用都应可调试。为此我们引入一套小型基础设施。我们有 ldebug 设施，用于说明给定系统调用是否应被调试（可通过 sysctl 设置）。打印方面我们有 LMSG 与 ARGS 宏。它们用于替换可打印字符串，以产生统一的调试消息。

## 6. 结论 {#_6-结论}

### 6.1. 结果 {#_6-1-结果}

截至 2007 年 4 月，Linux® 仿真层能够相当好地仿真 Linux® 2.6.16 内核。遗留问题涉及 futex、尚未完成的 `*at` 系列系统调用、有问题的信号投递、缺失的 `epoll` 与 `inotify`，以及可能还有我们尚未发现的错误。尽管如此，我们基本能够运行 FreeBSD Ports Collection 中随 Fedora Core 4（2.6.16）提供的全部 Linux® 程序，也有一些关于 Fedora Core 6（2.6.16）成功的初步报告。Fedora Core 6 的 linux_base 最近已提交，使仿真层得以进一步测试，并给我们更多提示，指出应在何处着力实现缺失的功能。

我们能够运行最常用的应用，如 `www/linux-firefox`、`net-im/skype` 以及 Ports Collection 中的一些游戏。有些程序在 2.6 仿真下表现不佳，但目前正在调查，希望能尽快修复。已知无法运行的唯一大型应用是 Linux® Java™ Development Kit，原因是它需要 `epoll` 设施，而该设施与 Linux® 2.6 内核并无直接关系。

我们希望在 FreeBSD 7.0 发布之后的某个时候默认启用 2.6.16 仿真，至少让 2.6 仿真的各部分得到更广泛的测试。一旦完成，就可以切换到 Fedora Core 6 的 linux_base，这是最终计划。

### 6.2. 后续工作 {#_6-2-后续工作}

后续工作应集中于修复 futex 的遗留问题、实现 `*at` 系列系统调用的其余部分、修复信号投递，并尽可能实现 `epoll` 与 `inotify` 设施。

我们希望能尽快无瑕疵地运行最重要的程序，从而可以默认切换到 2.6 仿真，并让 Fedora Core 6 成为默认 linux_base，因为目前使用的 Fedora Core 4 已不再受支持。

另一个可能的目标是与 NetBSD 和 DragonflyBSD 共享代码。NetBSD 对 2.6 仿真有一些支持，但远未完成，也未真正测试过。DragonflyBSD 表示过对移植 2.6 改进的兴趣。

总体而言，随着 Linux® 发展，我们希望跟上其开发，实现新增的系统调用。首先想到的是 splice。某些已经实现的系统调用也非最优，例如 `mremap` 等。还可以做一些性能改进，例如更细粒度的锁等。

### 6.3. 团队 {#_6-3-团队}

我在这个项目中与以下人员合作（按字母顺序）：

- John Baldwin <jhb@FreeBSD.org>
- Konstantin Belousov <kib@FreeBSD.org>
- Emmanuel Dreyfus
- Scot Hetzel
- Jung-uk Kim <jkim@FreeBSD.org>
- Alexander Leidinger <netchild@FreeBSD.org>
- Suleiman Souhlal <ssouhlal@FreeBSD.org>
- Li Xiao
- David Xu <davidxu@FreeBSD.org>

我要感谢所有这些人给予的建议、代码审查与总体支持。

## 7. 参考文献 {#_7-参考文献}

1. Marshall Kirk McKusick - George V. Neville-Neil. Design and Implementation of the FreeBSD operating system. Addison-Wesley, 2005.
2. [https://tldp.org](https://tldp.org)
3. [https://www.kernel.org](https://www.kernel.org)
