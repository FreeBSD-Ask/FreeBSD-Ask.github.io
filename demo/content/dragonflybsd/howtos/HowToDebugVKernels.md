+++
title = "如何调试 vkernel"
template = "page.html"
weight = 61
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToDebugVKernels.md"
nav_key = "dragonflybsd/howtos/HowToDebugVKernels"
edit_path = "howtos/HowToDebugVKernels.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "如何获取核心转储", path = "@/dragonflybsd/howtos/HowToCreateACoreDump.md" }
next = { title = "如何安装 KVM 客户机", path = "@/dragonflybsd/howtos/HowToKvmGuest.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何调试 vkernel\n如何调试 vkernel { 如何调试 vkernel} 译者注： 下文“Gdb + vkernel 问题”一节中，原文把“stop”与“wait”两个状态都归于 vkernel，第一个 vkernel 应为 gdb；译文按语义写作 gdb。 简介 { 简介} 本文介绍如何调试 vkernel。vkernel 架构允许我们在用户态运行 DragonFly 内核。这些虚拟内核可以被 panic 或以其他方式滥用，而不会影响宿主操作系统。 为了让事情更有趣，我们将使用一个真实例子。 从前 { 从前} ……我写了一个使用 AIO 接口的简单程序。结果发现我们不支持该功能，但当时我并不知道。 $ gcc t aio.c o t aio Wall ansi pedantic $ ./t aio aio read: Function not implemented $ $ 对该进程执行 ktrace，并亲眼看看发生了什么，似乎是个好主意。有趣的部分来了。我误读了 ktrace(1) 手册页，输入了： $ ktrace c ./t aio 系统挂起。 我的本意是跟踪 t aio 的系统调用，但输入的命令实际上会禁用所有进程到 ktrace.out（默认跟踪文件）的跟踪。纯属运气，发现了一个缺陷。 设置 vkernel { 设置 vkernel} 要设置 vkernel，请参阅此手册页。非常直接。\n如何调试 vkernel {#如何调试-vkernel}\n简介 {#简介}\n从前 {#从前}\n设置 vkernel {#设置-vkernel}\n重现问题 {#重现问题}\nGdb {#gdb}\n可能的困惑之处 {#可能的困惑之处}\n附加说明 {#附加说明}\n访问 vkernel 内存 {#访问-vkernel-内存}\n缺陷 {#缺陷}\nGdb + vkernel 问题 {#gdb-vkernel-问题}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何调试 vkernel {#如何调试-vkernel}

> **译者注：** 下文“Gdb + vkernel 问题”一节中，原文把“stop”与“wait”两个状态都归于 vkernel，第一个 vkernel 应为 gdb；译文按语义写作 gdb。

## 简介 {#简介}

本文介绍如何调试 vkernel。vkernel 架构允许我们在用户态运行 DragonFly 内核。这些虚拟内核可以被 panic 或以其他方式滥用，而不会影响宿主操作系统。

为了让事情更有趣，我们将使用一个真实例子。

## 从前 {#从前}

……我写了一个使用 AIO 接口的简单程序。结果发现我们不支持该功能，但当时我并不知道。

    $ gcc t_aio.c -o t_aio -Wall -ansi -pedantic
    $ ./t_aio 
    aio_read: Function not implemented
    $ 
    $ 

对该进程执行 ktrace，并亲眼看看发生了什么，似乎是个好主意。有趣的部分来了。我误读了 [ktrace(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=ktrace&section=1) 手册页，输入了：

    $ ktrace -c ./t_aio

系统挂起。

我的本意是跟踪 t_aio 的系统调用，但输入的命令实际上会禁用所有进程到 ktrace.out（默认跟踪文件）的跟踪。纯属运气，发现了一个缺陷。

## 设置 vkernel {#设置-vkernel}

要设置 vkernel，请参阅[此手册页](https://leaf.dragonflybsd.org/cgi/web-man?command=vkernel&section=ANY)。非常直接。

## 重现问题 {#重现问题}

我们启动 vkernel：

    # cd /var/kernel
    # ./boot/kernel -m 64m -r rootimg.01 -I auto:bridge0
    [...]
    login: root
    #

然后尝试重现系统冻结：

    # ktrace -c ./t_aio

    Fatal trap 12: page fault while in kernel mode
    mp_lock = 00000001; cpuid = 1
    fault virtual address   = 0x0
    fault code              = supervisor read, page not present
    instruction pointer     = 0x1f:0x80aca52
    stack pointer           = 0x10:0x5709d914
    frame pointer           = 0x10:0x5709dbe0
    processor eflags        = interrupt enabled, resume, IOPL = 0
    current process         = 692 (ktrace)
    current thread          = pri 6 
     <- SMP: XXX
    kernel: type 12 trap, code=4

    CPU1 stopping CPUs: 0x00000001
     stopped
    Stopped at      0x80aca52:      movl    0(%eax),%eax
    db> 

这个 db\> 提示符来自 [ddb(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=ddb&section=4)，即交互式内核调试器。

    fault virtual address   = 0x0

字段表明内核内部发生了空指针解引用。

让我们获取出错处的回溯：

    db> trace
    ktrdestroy(57082700,5709dc5c,0,57082700,5709dca0) at 0x80aca52
    allproc_scan(80aca14,5709dc5c,be,2,0) at 0x80b2e91
    sys_ktrace(5709dca0,6,0,0,57082700) at 0x80acffe
    syscall2(5709dd40,6,57082700,0,0) at 0x8214b6d
    user_trap(5709dd40,570940e8,8214185,0,8215462) at 0x8214d9c
    go_user(5709dd38,0,0,7b,0) at 0x82151ac
    db> 

这里 sys_ktrace、allproc_scan 等代表函数名。函数按调用顺序的*反向*列出。因此在这个例子中，最后被调用的是 ktrdestroy()。括号中的十六进制值是栈上前五项。由于 ddb 并不真正知道函数接受多少参数，它总是打印五个。最后一个十六进制值是[指令地址](http://en.wikipedia.org/wiki/Program_counter)。

## Gdb {#gdb}

引用 [vkernel(7)](https://leaf.dragonflybsd.org/cgi/web-man?command=vkernel&section=7)：

可以直接 gdb 虚拟内核进程。建议执行 `handle SIGSEGV noprint` 忽略由虚拟内核自身处理的页错误，并执行 `handle SIGUSR1 noprint` 忽略用于模拟处理器间中断的信号（仅 SMP 构建）。

可以把这两条命令加入 ~/.gdbinit，省得反复输入。

    $ cat ~/.gdbinit
    handle SIGSEGV noprint
    handle SIGUSR1 noprint

那么我们将附加到 vkernel 进程：

    # ps aux | grep kernel
    root  25408  0.0  2.3 1053376 17772  p0  IL+   8:32PM   0:06.51 ./boot/kernel -m 64m -r rootimg.01 -I auto:bridge0
    # gdb kernel 25408
    GNU gdb 6.7.1
    [...]

从 gdb 内部获取回溯：

    (gdb) bt
    #0  0x282d60d0 in read () from /usr/lib/libc.so.6
    #1  0x2828389f in read () from /usr/lib/libthread_xu.so.2
    #2  0x0821cd86 in vconsgetc (private=0x56758168) at /usr/src/sys/platform/vkernel/platform/console.c:373
    #3  0x080e431d in cngetc () at /usr/src/sys/kern/tty_cons.c:482
    #4  0x080813d0 in db_readline (lstart=0x82806a0 "", lsize=120) at /usr/src/sys/ddb/db_input.c:314
    #5  0x08081c43 in db_read_line () at /usr/src/sys/ddb/db_lex.c:55
    #6  0x080804ff in db_command_loop () at /usr/src/sys/ddb/db_command.c:467
    #7  0x08082ef8 in db_trap (type=12, code=4) at /usr/src/sys/ddb/db_trap.c:71
    #8  0x082125aa in kdb_trap (type=12, code=4, regs=0x5746c8cc) at /usr/src/sys/platform/vkernel/i386/db_interface.c:151
    #9  0x082143e1 in trap_fatal (frame=0x5746c8cc, usermode=<value optimized out>, eva=0)
        at /usr/src/sys/platform/vkernel/i386/trap.c:1031
    #10 0x0821453e in trap_pfault (frame=0x5746c8cc, usermode=0, eva=0) at /usr/src/sys/platform/vkernel/i386/trap.c:948
    #11 0x0821468d in kern_trap (frame=0x5746c8cc) at /usr/src/sys/platform/vkernel/i386/trap.c:709
    #12 0x0821528c in exc_segfault (signo=11, info=0x5746cb98, ctxp=0x5746c8b8)
        at /usr/src/sys/platform/vkernel/i386/exception.c:181
    #13 <signal handler called>
    #14 0x080aca52 in ktrace_clear_callback (p=0x567480c0, data=0x5746cc5c) at /usr/src/sys/kern/kern_ktrace.c:347
    #15 0x080b2e91 in allproc_scan (callback=0x80aca14 <ktrace_clear_callback>, data=0x5746cc5c)
        at /usr/src/sys/kern/kern_proc.c:533
    #16 0x080acffe in sys_ktrace (uap=0x5746cca0) at /usr/src/sys/kern/kern_ktrace.c:276
    #17 0x08214b6d in syscall2 (frame=0x5746cd40) at /usr/src/sys/platform/vkernel/i386/trap.c:1273
    #18 0x08214d9c in user_trap (frame=0x5746cd40) at /usr/src/sys/platform/vkernel/i386/trap.c:413
    #19 0x082151ac in go_user (frame=0x5746cd38) at /usr/src/sys/platform/vkernel/i386/trap.c:1473
    #20 0x08215462 in pmsg4 () at /usr/src/sys/platform/vkernel/i386/fork_tramp.s:103
    (gdb) 

此时可以检查各种变量的数据。记住，裸地址在访问前必须转换为相应数据类型。例如：

    (gdb) print ((struct proc *)0x567480c0)->p_pid
    $6 = 690
    (gdb) 

这次让我们尝试在内核崩溃*之前*进入。sys_ktrace() 似乎是个好候选。停止旧 vkernel 并启动新的。登录后像之前一样附加：

    # gdb kernel 25532
    GNU gdb 6.7.1
    [...]
    (gdb) break sys_ktrace
    Breakpoint 1 at 0x80acf43: file ./machine/thread.h, line 83.
    (gdb) 

接下来在 gdb 提示符输入 `c` 恢复 vkernel 执行：

    (gdb) c
    Continuing.

现在切换到 vkernel，输入出问题的命令：

    # ktrace -c 

gdb 停止 vkernel 执行，gdb 缓冲区弹出消息：

    Breakpoint 1, sys_ktrace (uap=0x573e2ca0) at ./machine/thread.h:83
    83          __asm ("movl %%fs:globaldata,%0" : "=r" (gd) : "m"(__mycpu__dummy));
    (gdb) 

此时内核尚未 panic，因为我们在 sys_ktrace() 内部。用 gdb 的 `step` 与 `next` 命令浏览源代码。它们相同，只是 `step` 会步入函数调用。当我们遇到这个调用：

    276                     allproc_scan(ktrace_clear_callback, &info);

我们 `step` 进去。allproc_scan() 函数遍历进程列表，并为每个进程调用 ktrace_clear_callback()。之后我们看到：

    347                     if (p->p_tracenode->kn_vp == info->tracenode->kn_vp) {

这里 p 是指向当前进程的指针：

    (gdb) print p
    $1 = (struct proc *) 0x57098c00

看看该进程是否被跟踪（如果被跟踪，p-\>p_tracenode-\>kn_vp 应指向所有日志被定向到的 vnode）：

    (gdb) print p->p_tracenode
    $2 = (struct ktrace_node *) 0x0
    (gdb) 

糟糕。该进程没有任何指向 vnode 的跟踪。代码会尝试访问 p-\>p_tracenode-\>kn_vp，注定崩溃。这就是我们之前看到的*零虚拟地址*。看来内核试图不加区分地禁用所有进程的跟踪，甚至包括未被跟踪的进程。现在知道了问题根源，我们编写[补丁](http://gitweb.dragonflybsd.org/dragonfly.git/commit/a4a639859f6bc14f9f55142b4bd2289b2a56d7f2)，并请人审查/提交。

## 可能的困惑之处 {#可能的困惑之处}

    (gdb) bt
    #0  0x282d4c10 in sigsuspend () from /usr/lib/libc.so.6
    #1  0x28287eb2 in sigsuspend () from /usr/lib/libthread_xu.so.2
    #2  0x0821530a in stopsig (nada=24, info=0x40407d2c, ctxp=0x40407a4c) at /usr/src/sys/platform/vkernel/i386/exception.c:112
    #3  <signal handler called>
    #4  0x282d4690 in umtx_sleep () from /usr/lib/libc.so.6
    #5  0x08213bde in cpu_idle () at /usr/src/sys/platform/vkernel/i386/cpu_regs.c:722
    #6  0x00000000 in ?? ()
    (gdb) 

当 vkernel 停在 db\> 提示符时，除处理 db\> 提示符本身的线程外，代表虚拟 CPU 的所有 vkernel 线程都会暂停在 stopsig() 中。回溯只能看到 N 个线程中的一个。

## 附加说明 {#附加说明}

### 访问 vkernel 内存 {#访问-vkernel-内存}

如果你使用 HEAD，libkvm 已有所改动，现在可以直接通过 /proc/\$pid/mem 访问 vkernel 内存。

除其他外，可以使用 ps 查看 vkernel 的进程列表：

    # ps axl -M /proc/829/mem -N /var/vkernel/boot/kernel
    UID   PID  PPID CPU PRI  NI   VSZ  RSS WCHAN  STAT  TT       TIME COMMAND
     0     0    -1   1 152   0     0 3068 nowork DL    ??    0:00.00  (swapper)
     0     1     0   0 152   0   760 3068 wait   IL    ??    0:00.00  (init)
    77   212     1   0 152   0   788 3068 poll   S     ??    0:00.00  (dhclient)
     0   323     1   0 152   0  1288 3068 select S     ??    0:00.00  (syslogd)
     0   627     1 115 222   0  3332 3068 select I     ??    0:00.00  (sshd)
     0   641     1   0 152   0  3772 3068 select S     ??    0:00.00  (sendmail)
    25   645     1  22 165   0  3668 3068 pause  I     ??    0:00.00  (sendmail)
     0     0     0   0   0 -52     0    0 -      ?    con-   0:00.00  ()
     0     0     0   0   0 -52     0    0 -      ?    con-   0:00.00  ()
     0     0     0   0   0 -52     0    0 -      ?    con-   0:00.00  ()
     0   188     1   2 153   0   788 3068 poll   I     v0-   0:00.00  (dhclient) 

## 缺陷 {#缺陷}

### Gdb + vkernel 问题 {#gdb-vkernel-问题}

gdb 与 vkernel（无论是否 SMP）不再很好地配合。可能进入这样的状态：gdb 处于“stop”，vkernel 处于“wait”，一切都不再推进。唯一的帮助是杀掉 gdb，这要么让 vkernel 重新运行，要么也把它杀掉。

另见 [bugs.dragonflybsd.org/issues/1301](http://bugs.dragonflybsd.org/issues/1301)。

经验表明，以 -n1 运行 vkernel（即仅模拟 1 个 CPU）可缓解该问题。

> 上面提到的缺陷似乎已关闭，但在当前 STABLE 上似乎仍不工作。
>
>       [...] 4.4-RELEASE DragonFly v4.4.3.9.ge5cb2-RELEASE #0: Fri Jul 15 03:04:52 UTC 2016 [...]/X86_64_GENERIC x86_64
>
> 详情见 [bugs.dragonflybsd.org/issues/2931](http://bugs.dragonflybsd.org/issues/2931)。
>
> -- [tofergus](https://www.dragonflybsd.org/tofergus/)
