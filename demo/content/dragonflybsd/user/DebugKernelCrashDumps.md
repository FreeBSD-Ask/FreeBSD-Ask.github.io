+++
title = "调试 DragonFly 内核"
template = "page.html"
weight = 24
date = 2026-12-16T19:01:17+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/user/DebugKernelCrashDumps.md"
nav_key = "dragonflybsd/user/DebugKernelCrashDumps"
edit_path = "user/DebugKernelCrashDumps.md"
updated = "2026-12-16T19:01:17+08:00"
prev = { title = "DragonFly BSD 源代码完整历史", path = "@/dragonflybsd/developer/dfly_source_full_history.md" }
next = { title = "在 DragonFly BSD 下进行 C 开发", path = "@/dragonflybsd/developer/c_development_under_dragonfly_bsd.md" }
font_preload = [5, 6, 9, 10, 13, 27, 28, 29, 30, 31, 257]
critical_text = "调试 DragonFly 内核\n调试 DragonFly 内核 { 调试 dragonfly 内核} 本章介绍内核 panic 后如何获取崩溃转储，以及如何从转储中提取对开发者有用的信息。 由 Matthias Schmidt 贡献 配置系统 { 配置系统} 通常，崩溃后转储会保存在交换分区中。下次重启时，savecore(8) 会从该分区提取转储并存入 。由于 是相对较小的分区，如果转储大小超过剩余空间，可能无法保存。 为绕开此问题，可以更改 中的默认设置： 变量 说明 表示系统崩溃时应把崩溃转储写入的设备（通常是交换分区）。 savecore(8) 会把该崩溃转储与内核副本保存到 dumpdir 变量指定的目录。默认值为 /var/crash。可以把它设为另一个分区上有更多空间的目录，以安全获得转储。 如果不确定交换分区设备，请使用 swapinfo(8) 或查看 ： swapinfo Device 1K blocks Used Avail Capacity Type /dev/ad0s1b 1048448 0 1048448 0% Interleaved cat /etc/fstab grep swap /dev/ad0s1b none swap sw 0 0 在自定义内核配置中启用调试选项 { 在自定义内核配置中启用调试选项} 如果运行自定义内核，必须添加以下行以编译带调试符号的内核： makeoptio\n调试 DragonFly 内核 {#调试-dragonfly-内核}\n配置系统 {#配置系统}\n在自定义内核配置中启用调试选项 {#在自定义内核配置中启用调试选项}\n崩溃是什么样子？ {#崩溃是什么样子}\n手动提取崩溃转储 {#手动提取崩溃转储}\n上传崩溃转储 {#上传崩溃转储}\n使用 kgdb 调试崩溃转储 {#使用-kgdb-调试崩溃转储}\nkgdb 扩展 {#kgdb-扩展}\n更多信息 {#更多信息}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 调试 DragonFly 内核 {#调试-dragonfly-内核}

本章介绍内核 panic 后如何获取崩溃转储，以及如何从转储中提取对开发者有用的信息。

***由 Matthias Schmidt 贡献***

## 配置系统 {#配置系统}

通常，崩溃后转储会保存在交换分区中。下次重启时，[savecore(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=savecore&section=8) 会从该分区提取转储并存入 `/var/crash`。由于 `/var` 是相对较小的分区，如果转储大小超过剩余空间，可能无法保存。

为绕开此问题，可以更改 `/etc/rc.conf` 中的默认设置：

| 变量 | 说明 |
| --- | --- |
| `dumpdev` | 表示系统崩溃时应把崩溃转储写入的设备（通常是交换分区）。 |
| `dumpdir` | savecore(8) 会把该崩溃转储与内核副本保存到 dumpdir 变量指定的目录。默认值为 /var/crash。可以把它设为另一个分区上有更多空间的目录，以安全获得转储。 |

如果不确定交换分区设备，请使用 [swapinfo(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=swapinfo&section=8) 或查看 `/etc/fstab`：

    # swapinfo 
    Device          1K-blocks     Used    Avail Capacity  Type
    /dev/ad0s1b       1048448        0  1048448     0%    Interleaved

    # cat /etc/fstab | grep swap
    /dev/ad0s1b             none            swap    sw              0       0

### 在自定义内核配置中启用调试选项 {#在自定义内核配置中启用调试选项}

如果运行自定义内核，必须添加以下行以编译带调试符号的内核：

    makeoptions     DEBUG=-g                # 使用 gdb(1) 调试符号构建内核

如果还想支持交互式内核调试器 [ddb(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=ddb&section=4) 与不变量调试，也请添加这些行：

    # 开发用调试
    options         DDB
    options         DDB_TRACE
    options         INVARIANTS

默认 GENERIC 内核已启用调试，无需做任何事。

## 崩溃是什么样子？ {#崩溃是什么样子}

简单回答：系统停止工作。复杂回答：系统发生 [panic(9)](https://leaf.dragonflybsd.org/cgi/web-man?command=panic&section=9)，并进入 [ddb(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=ddb&section=4)，即交互式内核调试器。

崩溃时的输出可能如下：

    Fatal trap 12: page fault while in kernel mode
    fault virtual address   = 0xd0686f55
    fault code              = supervisor read, page not present
    instruction pointer     = 0x8:0xc02ddb9a
    stack pointer           = 0x10:0xcec0fb18
    frame pointer           = 0x10:0xcec0fb18
    code segment            = base 0x0, limit 0xfffff, type 0x1b
                            = DPL 0, pres 1, def32 1, gran 1
    processor eflags        # interrupt enabled, resume, IOPL  0
    current process         = 50725 (sysctl)
    current thread          = pri 6

    panic: from debugger

机器重启前，崩溃转储会保存到交换分区（如果有且未禁用崩溃转储）。把转储写入磁盘需要一些时间，取决于机器与已安装 RAM 量。可能如下：

    dumping to dev #ad/0x20001, blockno 1049088
    dump 511 510 509 508 507 506 505 
    [...]
    26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1 0 succeeded

现在机器重启、检查文件系统，最后从交换分区把崩溃转储提取到 `dumpdir`（见上面的 `rc.conf` 设置）。如果 `/var` 分区太小，会看到类似错误：

    savecore: reboot after panic: from debugger
    savecore: no dump, not enough free space on device (231420 available, need 541840)

如果发生这种情况，必须自行提取崩溃转储。见下一节。

### 手动提取崩溃转储 {#手动提取崩溃转储}

可以用 [savecore(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=savecore&section=8) 把当前运行的内核与相关崩溃转储复制到指定目录（示例中使用 `/usr/crash`）：

    # mkdir -p /usr/crash
    # chmod 700 /usr/crash
    # savecore /usr/crash/
    [...]

这会花费一些时间，取决于机器速度。更多可用选项见 `savecore(8)` 手册页。

### 上传崩溃转储 {#上传崩溃转储}

如果你没有能力或技能自行调试崩溃，请把崩溃目录的完整内容上传到某处私有位置（例如带密码的云盘、你的 leaf 账户），并提交详细缺陷报告。请压缩打包崩溃转储以节省磁盘空间与带宽。

**警告**：保存的核心文件（位于 `/var/crash`）包含*敏感*数据，例如密码、证书、已解密的私钥。因此，*不要*把它上传到任何可公开访问的地方！

## 使用 kgdb 调试崩溃转储 {#使用-kgdb-调试崩溃转储}

[kgdb(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=kgdb&section=1) 工具是基于 gdb(1) 的调试器，允许调试内核核心文件。

### kgdb 扩展 {#kgdb-扩展}

要获得一些方便的辅助命令，请在启动 kgdb 前执行：

    source /usr/src/test/debug/gdb.kernel

这会给你几个新命令，例如 kldstat（显示所有已加载模块）或 psx（显示所有运行进程）。

如下启动 kgdb：

    # cd /usr/crash
    # ls -l
    -rw-r--r--  1 root  wheel     2B Jan  7 17:07 bounds
    -rw-r--r--  1 root  wheel    17M Jan  7 17:08 kernel.0
    -rw-------  1 root  wheel   512M Jan  7 17:08 vmcore.0
    # kgdb kernel.0 vmcore.0

启动后 kgdb(1) 会显示 panic 消息。首先要做的是用 ***bt*** 命令获取***回溯***：

    Unread portion of the kernel message buffer:

    Fatal trap 12: page fault while in kernel mode
    fault virtual address   = 0xd0686f55
    fault code              = supervisor read, page not present
    instruction pointer     = 0x8:0xc02ddb9a
    stack pointer           = 0x10:0xcec0fb18
    frame pointer           = 0x10:0xcec0fb18
    code segment            = base 0x0, limit 0xfffff, type 0x1b
    current process         = 50725 (sysctl)
    current thread          = pri 6 

    panic: from debugger

    Fatal trap 3: breakpoint instruction fault while in kernel mode
    instruction pointer     = 0x8:0xc03136a4
    stack pointer           = 0x10:0xcec0f92c
    frame pointer           = 0x10:0xcec0f934
    code segment            = base 0x0, limit 0xfffff, type 0x1b
                            = DPL 0, pres 1, def32 1, gran 1
    processor eflags        # interrupt enabled, IOPL  0
    current process         = 50725 (sysctl)
    current thread          = pri 6 

    panic: from debugger
    Uptime: 3h57m22s

    dumping to dev #ad/0x20001, blockno 1049088
    dump 511 510 509 508 507 506 505 504 503 502 501 500 499 498 
    [...]
    40 39 38 37 36 35 34 33 32 31 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1 0 

    GNU gdb 6.2.1
    Copyright 2004 Free Software Foundation, Inc.
    GDB is free software, covered by the GNU General Public License, and you are
    welcome to change it and/or distribute copies of it under certain conditions.
    Type "show copying" to see the conditions.
    There is absolutely no warranty for GDB.  Type "show warranty" for details.
    This GDB was configured as "i386-dragonfly".
    (kgdb) bt
    #0  dumpsys () at thread.h:83
    #1  0xc01c4e1b in boot (howto=260) at /usr/src/sys/kern/kern_shutdown.c:375
    #2  0xc01c4f3c in panic (fmt=Variable "fmt" is not available.
    ) at /usr/src/sys/kern/kern_shutdown.c:800
    #3  0xc0149be5 in db_panic (addr=Could not find the frame base for "db_panic".
    ) at /usr/src/sys/ddb/db_command.c:447
    #4  0xc014a250 in db_command_loop () at /usr/src/sys/ddb/db_command.c:343
    #5  0xc014c7bc in db_trap (type#12, code0) at /usr/src/sys/ddb/db_trap.c:71
    #6  0xc03137f7 in kdb_trap (type#12, code0, regs=0xcec0fad0) at /usr/src/sys/platform/pc32/i386/db_interface.c:148
    #7  0xc032384b in trap_fatal (frame#0xcec0fad0, evaVariable "eva" is not available.
    ) at /usr/src/sys/platform/pc32/i386/trap.c:1091
    #8  0xc03239b0 in trap_pfault (frame#0xcec0fad0, usermode0, eva=3496505173)
        at /usr/src/sys/platform/pc32/i386/trap.c:997
    #9  0xc03241a0 in trap (frame=0xcec0fad0) at /usr/src/sys/platform/pc32/i386/trap.c:680
    #10 0xc0314506 in calltrap () at /usr/src/sys/platform/pc32/i386/exception.s:783
    #11 0xc02ddb9a in strlen (str=0xd0686f55 <Address 0xd0686f55 out of bounds>) at /usr/src/sys/libkern/strlen.c:41
    #12 0xc02c2153 in sysctl_vm_zone (oidp#0xc03b42a0, arg10x0, arg2=0, req=0xcec0fc08) at /usr/src/sys/vm/vm_zone.c:447
    #13 0xc01cf935 in sysctl_root (oidp=Variable "oidp" is not available.
    ) at /usr/src/sys/kern/kern_sysctl.c:1193
    #14 0xc01cfa27 in userland_sysctl (name#0xcec0fc90, namelen2, old=0x0, oldlenp=0xbfbfe8f0, inkernel=0, new=0x0, 
        newlen#0, retval0xcec0fc8c) at /usr/src/sys/kern/kern_sysctl.c:1268
    #15 0xc01cfc28 in sys___sysctl (uap=0xcec0fcf0) at /usr/src/sys/kern/kern_sysctl.c:1211
    #16 0xc0323ccb in syscall2 (frame=0xcec0fd40) at /usr/src/sys/platform/pc32/i386/trap.c:1339
    #17 0xc03145a5 in Xint0x80_syscall () at /usr/src/sys/platform/pc32/i386/exception.s:872
    #18 0x08055d38 in ?? ()
    #19 0xbfbfe86c in ?? ()
    #20 0x0000002f in ?? ()
    #21 0x00000000 in ?? ()
    #22 0x00000000 in ?? ()
    #23 0x00000000 in ?? ()
    #24 0x00000000 in ?? ()
    #25 0x13c4b000 in ?? ()
    #26 0x00000001 in ?? ()
    #27 0xc03c2bf8 in intr_info_ary ()
    #28 0xcec0f8d4 in ?? ()    
    #29 0xcec0f8c4 in ?? ()
    #30 0xc8076300 in ?? ()
    #31 0xc01cac5a in lwkt_preempt (ntd#0x2, critpriCannot access memory at address 0xbfbfe8a4
    ) at /usr/src/sys/kern/lwkt_thread.c:893
    Previous frame inner to this frame (corrupt stack?)

kgdb(1) 使你能够查看特定帧、显示变量内容并获取源代码（如果内核编译时使用了 -g）：

    (kgdb) f 13
    #13 0xc01cf935 in sysctl_root (oidp=Variable "oidp" is not available.
    ) at /usr/src/sys/kern/kern_sysctl.c:1193
    1193                    error = oid->oid_handler(oid, oid->oid_arg1, oid->oid_arg2,
    (kgdb) l
    1188
    1189            if ((oid->oid_kind & CTLTYPE) # CTLTYPE_NODE)
    1190                    error = oid->oid_handler(oid, (int *)arg1 + indx, arg2 - indx,
    1191                        req);
    1192            else
    1193                    error = oid->oid_handler(oid, oid->oid_arg1, oid->oid_arg2,
    1194                        req);
    1195            return (error);
    1196    }
    1197
    (kgdb) p *oid
    $1 # {oid_parent  0xc03cbda8, oid_link = {sle_next = 0x0}, oid_number = 283, oid_kind = -2147483645, oid_arg1 = 0x0, 
      oid_arg2 # 0, oid_name  0xc03616ad "zone", oid_handler = 0xc02c20fa <sysctl_vm_zone>, oid_fmt = 0xc036a56f "A", 
      oid_refcnt # 0, oid_descr  0xc036906a "Zone Info"}

## 更多信息 {#更多信息}

关于如何使用调试器的更多信息，见：

- [kgdb(1) 手册页](https://leaf.dragonflybsd.org/cgi/web-man?command=kgdb&section=1)

- [gdb(1) 手册页](https://leaf.dragonflybsd.org/cgi/web-man?command=gdb&section=1)

- [如何从内核模块获取符号](https://leaf.dragonflybsd.org/mailarchive/kernel/2005-11/msg00065.html)

- [FreeBSD 开发者手册](http://www.freebsd.org/doc/en_US.ISO8859-1/books/developers-handbook/book.html#KERNELDEBUG)

- [GDB 手册](http://sourceware.org/gdb/documentation/)

- [Greg Lehey 的调试教程](http://www.lemis.com/grog/Papers/Debug-tutorial/tutorial.pdf)
