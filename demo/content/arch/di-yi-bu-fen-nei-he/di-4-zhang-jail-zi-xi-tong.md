+++
title = "第 4 章 jail 子系统"
template = "page.html"
weight = 10
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-4-zhang-jail-zi-xi-tong.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-4-zhang-jail-zi-xi-tong"
edit_path = "di-yi-bu-fen-nei-he/di-4-zhang-jail-zi-xi-tong.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 3 章 内核对象", path = "@/arch/di-yi-bu-fen-nei-he/di-3-zhang-nei-he-dui-xiang.md" }
next = { title = "第 5 章 SYSINIT 框架", path = "@/arch/di-yi-bu-fen-nei-he/di-5-zhang-sysinit-kuang-jia.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "第 4 章 jail 子系统\n第 4 章 jail 子系统 { 第 4 章 jail 子系统} 在大多数 UNIX® 系统上， 拥有无所不能的权力。这会削弱安全性。如果攻击者取得了系统上的 ，所有功能就尽在其掌握之中。FreeBSD 中有一些 sysctl 用来稀释 的权力，以尽量减小攻击者造成的损害。具体来说，其中一个功能称为 （安全级别）。与此类似，另一个自 FreeBSD 4.0 起就存在的功能是名为 jail(8) 的实用程序。Jail 对环境执行 chroot，并对在 jail 内派生的进程施加某些限制。例如，受 jail 限制的进程无法影响 jail 之外的进程，无法使用某些系统调用，也无法对宿主环境造成任何损害。 Jail 正在成为新的安全模型。人们在 jail 中运行 Apache、BIND 和 sendmail 等可能存在漏洞的服务器，这样即使攻击者在 jail 内取得 ，也只是一桩麻烦，而不会是一场灾难。本文主要关注 jail 的内部实现（源代码）。关于如何设置 jail，请参见手册中的 jail 条目。 4.1. 架构 { 4 1 架构} Jail 由两个领域组成：用户态程序 jail(8)，以及内核中实现的代码：jail(2) 系统调用及相关限制。我将先讨论用户态程序，然后讨论 jail 在内核中是如何实现的。 4.1.1. 用户态代码 { 4 1 1 用户态代码} 用户态 jail 的\n第 4 章 jail 子系统 {#第-4-章-jail-子系统}\n4.1. 架构 {#_4-1-架构}\n4.1.1. 用户态代码 {#_4-1-1-用户态代码}\n4.1.1.1. 数据结构 {#_4-1-1-1-数据结构}\n4.1.1.2. 网络 {#_4-1-1-2-网络}\n4.1.1.3. 把进程关进 jail {#_4-1-1-3-把进程关进-jail}\n4.1.2. 内核空间 {#_4-1-2-内核空间}\n4.1.2.1. Sysctl {#_4-1-2-1-sysctl}\n4.1.2.2. [jail(2)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=2&format=html) 系统调用 {#_4-1-2-2-jail-2-系统调用}\n4.2. 限制 {#_4-2-限制}\n4.2.1. SysV IPC {#_4-2-1-sysv-ipc}\n4.2.2. 套接字 {#_4-2-2-套接字}\n4.2.3. 伯克利数据包过滤器 {#_4-2-3-伯克利数据包过滤器}\n4.2.4. 协议 {#_4-2-4-协议}\n4.2.5. 文件系统 {#_4-2-5-文件系统}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 4 章 jail 子系统 {#第-4-章-jail-子系统}

在大多数 UNIX® 系统上，`root` 拥有无所不能的权力。这会削弱安全性。如果攻击者取得了系统上的 `root`，所有功能就尽在其掌握之中。FreeBSD 中有一些 sysctl 用来稀释 `root` 的权力，以尽量减小攻击者造成的损害。具体来说，其中一个功能称为 `secure levels`（安全级别）。与此类似，另一个自 FreeBSD 4.0 起就存在的功能是名为 [jail(8)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8&format=html) 的实用程序。Jail 对环境执行 chroot，并对在 jail 内派生的进程施加某些限制。例如，受 jail 限制的进程无法影响 jail 之外的进程，无法使用某些系统调用，也无法对宿主环境造成任何损害。

Jail 正在成为新的安全模型。人们在 jail 中运行 Apache、BIND 和 sendmail 等可能存在漏洞的服务器，这样即使攻击者在 jail 内取得 `root`，也只是一桩麻烦，而不会是一场灾难。本文主要关注 jail 的内部实现（源代码）。关于如何设置 jail，请参见[手册中的 jail 条目](https://docs.freebsd.org/en/books/handbook/jails/)。

## 4.1. 架构 {#_4-1-架构}

Jail 由两个领域组成：用户态程序 [jail(8)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8&format=html)，以及内核中实现的代码：[jail(2)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=2&format=html) 系统调用及相关限制。我将先讨论用户态程序，然后讨论 jail 在内核中是如何实现的。

### 4.1.1. 用户态代码 {#_4-1-1-用户态代码}

用户态 jail 的源代码位于 **/usr/src/usr.sbin/jail**，只包含一个文件 **jail.c**。该程序接受这些参数：jail 的路径、主机名、IP 地址以及要执行的命令。

#### 4.1.1.1. 数据结构 {#_4-1-1-1-数据结构}

在 **jail.c** 中，我首先要指出的是一个重要结构的声明 `struct jail j;`，它来自 **/usr/include/sys/jail.h**。

`jail` 结构的定义是：

```c,label=c
/usr/include/sys/jail.h:

struct jail {
        u_int32_t       version;
        char            *path;
        char            *hostname;
        u_int32_t       ip_number;
};
```

如你所见，传给 [jail(8)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8&format=html) 程序的每个参数都有一个对应条目，而且它们确实是在程序执行期间赋值的。

```c,label=c
/usr/src/usr.sbin/jail/jail.c
char path[PATH_MAX];
...
if (realpath(argv[0], path) == NULL)
    err(1, "realpath: %s", argv[0]);
if (chdir(path) != 0)
    err(1, "chdir: %s", path);
memset(&j, 0, sizeof(j));
j.version = 0;
j.path = path;
j.hostname = argv[1];
```

#### 4.1.1.2. 网络 {#_4-1-1-2-网络}

传给 [jail(8)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8&format=html) 程序的参数之一是通过网络访问该 jail 所用的 IP 地址。[jail(8)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8&format=html) 把给定的 IP 地址转换为主机字节序，然后存储到 `j`（`jail` 结构）中。

```c,label=c
/usr/src/usr.sbin/jail/jail.c:
struct in_addr in;
...
if (inet_aton(argv[2], &in) == 0)
    errx(1, "Could not make sense of ip-number: %s", argv[2]);
j.ip_number = ntohl(in.s_addr);
```

[inet_aton(3)](https://man.freebsd.org/cgi/man.cgi?query=inet_aton&sektion=3&format=html) 函数“把指定的字符串解释为互联网地址，并将该地址放入所提供的结构中”。`jail` 结构中的 `ip_number` 成员，只有在 [inet_aton(3)](https://man.freebsd.org/cgi/man.cgi?query=inet_aton&sektion=3&format=html) 放入 `in` 结构的 IP 地址经 [ntohl(3)](https://man.freebsd.org/cgi/man.cgi?query=ntohl&sektion=3&format=html) 转换为主机字节序之后才会被设置。

#### 4.1.1.3. 把进程关进 jail {#_4-1-1-3-把进程关进-jail}

最后，用户态程序把进程关进 jail。此时 jail 自身也成为一个被囚禁的进程，然后用 [execv(3)](https://man.freebsd.org/cgi/man.cgi?query=execv&sektion=3&format=html) 执行给定的命令。

```c,label=c
/usr/src/usr.sbin/jail/jail.c
i = jail(&j);
...
if (execv(argv[3], argv + 3) != 0)
    err(1, "execv: %s", argv[3]);
```

如你所见，程序调用了 `jail()` 函数，其参数是已用程序接收到的参数填充好的 `jail` 结构。最后，执行你指定的程序。现在我将讨论 jail 在内核中是如何实现的。

### 4.1.2. 内核空间 {#_4-1-2-内核空间}

现在我们来看文件 **/usr/src/sys/kern/kern_jail.c**。[jail(2)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=2&format=html) 系统调用、相应的 sysctl 以及网络函数都定义在这个文件中。

#### 4.1.2.1. Sysctl {#_4-1-2-1-sysctl}

在 **kern_jail.c** 中定义了以下 sysctl：

```c,label=c
/usr/src/sys/kern/kern_jail.c:
int     jail_set_hostname_allowed = 1;
SYSCTL_INT(_security_jail, OID_AUTO, set_hostname_allowed, CTLFLAG_RW,
    &jail_set_hostname_allowed, 0,
    "Processes in jail can set their hostnames");

int     jail_socket_unixiproute_only = 1;
SYSCTL_INT(_security_jail, OID_AUTO, socket_unixiproute_only, CTLFLAG_RW,
    &jail_socket_unixiproute_only, 0,
    "Processes in jail are limited to creating UNIX/IPv4/route sockets only");

int     jail_sysvipc_allowed = 0;
SYSCTL_INT(_security_jail, OID_AUTO, sysvipc_allowed, CTLFLAG_RW,
    &jail_sysvipc_allowed, 0,
    "Processes in jail can use System V IPC primitives");

static int jail_enforce_statfs = 2;
SYSCTL_INT(_security_jail, OID_AUTO, enforce_statfs, CTLFLAG_RW,
    &jail_enforce_statfs, 0,
    "Processes in jail cannot see all mounted file systems");

int    jail_allow_raw_sockets = 0;
SYSCTL_INT(_security_jail, OID_AUTO, allow_raw_sockets, CTLFLAG_RW,
    &jail_allow_raw_sockets, 0,
    "Prison root can create raw sockets");

int    jail_chflags_allowed = 0;
SYSCTL_INT(_security_jail, OID_AUTO, chflags_allowed, CTLFLAG_RW,
    &jail_chflags_allowed, 0,
    "Processes in jail can alter system file flags");

int     jail_mount_allowed = 0;
SYSCTL_INT(_security_jail, OID_AUTO, mount_allowed, CTLFLAG_RW,
    &jail_mount_allowed, 0,
    "Processes in jail can mount/unmount jail-friendly file systems");
```

用户可以通过 [sysctl(8)](https://man.freebsd.org/cgi/man.cgi?query=sysctl&sektion=8&format=html) 程序访问这些 sysctl 中的每一个。整个内核都通过这些 sysctl 的名称来识别它们。例如，第一个 sysctl 的名称是 `security.jail.set_hostname_allowed`。

#### 4.1.2.2. [jail(2)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=2&format=html) 系统调用 {#_4-1-2-2-jail-2-系统调用}

与所有系统调用一样，[jail(2)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=2&format=html) 系统调用接受两个参数：`struct thread *td` 和 `struct jail_args *uap`。`td` 是指向描述调用线程的 `thread` 结构的指针。在此上下文中，`uap` 是指向一个结构的指针，该结构中包含一个指针，指向用户态 **jail.c** 传递的 `jail` 结构。我在前面描述用户态程序时，你已看到 [jail(2)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=2&format=html) 系统调用接收一个 `jail` 结构作为其参数。

```c,label=c
/usr/src/sys/kern/kern_jail.c:
/*
 * struct jail_args {
 *  struct jail *jail;
 * };
 */
int
jail(struct thread *td, struct jail_args *uap)
```

因此，可以用 `uap->jail` 访问传给系统调用的 `jail` 结构。接下来，系统调用使用 [copyin(9)](https://man.freebsd.org/cgi/man.cgi?query=copyin&sektion=9&format=html) 函数把 `jail` 结构复制到内核空间。[copyin(9)](https://man.freebsd.org/cgi/man.cgi?query=copyin&sektion=9&format=html) 接受三个参数：要复制到内核空间的数据地址 `uap->jail`，存储位置 `j`，以及存储区的大小。它把 `uap->jail` 指向的 `jail` 结构复制到内核空间，存放到另一个 `jail` 结构 `j` 中。

```c,label=c
/usr/src/sys/kern/kern_jail.c:
error = copyin(uap->jail, &j, sizeof(j));
```

**jail.h** 中还定义了另一个重要的结构：`prison` 结构。`prison` 结构仅在内核空间中使用。以下是 `prison` 结构的定义。

```c,label=c
/usr/include/sys/jail.h:
struct prison {
        LIST_ENTRY(prison) pr_list;                     /* (a) 所有 prison */
        int              pr_id;                         /* (c) prison ID */
        int              pr_ref;                        /* (p) 引用计数 */
        char             pr_path[MAXPATHLEN];           /* (c) chroot 路径 */
        struct vnode    *pr_root;                       /* (c) 指向 rdir 的 vnode */
        char             pr_host[MAXHOSTNAMELEN];       /* (p) jail 主机名 */
        u_int32_t        pr_ip;                         /* (c) 主机 IP 地址 */
        void            *pr_linux;                      /* (p) linux ABI */
        int              pr_securelevel;                /* (p) 安全级别 */
        struct task      pr_task;                       /* (d) 销毁任务 */
        struct mtx       pr_mtx;
      void            **pr_slots;                     /* (p) 附加数据 */
};
```

随后，[jail(2)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=2&format=html) 系统调用为 `prison` 结构分配内存，并在 `jail` 和 `prison` 结构之间复制数据。

```c,label=c
/usr/src/sys/kern/kern_jail.c:
MALLOC(pr, struct prison *, sizeof(*pr), M_PRISON, M_WAITOK | M_ZERO);
...
error = copyinstr(j.path, &pr->pr_path, sizeof(pr->pr_path), 0);
if (error)
    goto e_killmtx;
...
error = copyinstr(j.hostname, &pr->pr_host, sizeof(pr->pr_host), 0);
if (error)
     goto e_dropvnref;
pr->pr_ip = j.ip_number;
```

接下来，我们将讨论另一个重要的系统调用 [jail_attach(2)](https://man.freebsd.org/cgi/man.cgi?query=jail_attach&sektion=2&format=html)，它实现了把进程放入 jail 的功能。

```c,label=c
/usr/src/sys/kern/kern_jail.c:
/*
 * struct jail_attach_args {
 *      int jid;
 * };
 */
int
jail_attach(struct thread *td, struct jail_attach_args *uap)
```

该系统调用所做的更改可以把受 jail 限制的进程与未受限制的进程区分开来。为了理解 [jail_attach(2)](https://man.freebsd.org/cgi/man.cgi?query=jail_attach&sektion=2&format=html) 为我们做了什么，需要一些背景信息。

在 FreeBSD 上，每个内核可见的线程都由其 `thread` 结构标识，而进程则由其 `proc` 结构描述。你可以在 **/usr/include/sys/proc.h** 中找到 `thread` 和 `proc` 结构的定义。例如，如前所述，任何系统调用中的 `td` 参数实际上是指向调用线程的 `thread` 结构的指针。`td` 指向的 `thread` 结构中的 `td_proc` 成员是指向 `proc` 结构的指针，该 `proc` 结构表示一个进程，其中包含 `td` 代表的线程。`proc` 结构包含描述所有者身份（`p_ucred`）、进程资源限制（`p_limit`）等信息的成员。在 `proc` 结构的 `p_ucred` 成员所指向的 `ucred` 结构中，有一个指向 `prison` 结构的指针（`cr_prison`）。

```c,label=c
/usr/include/sys/proc.h:
struct thread {
    ...
    struct proc *td_proc;
    ...
};
struct proc {
    ...
    struct ucred *p_ucred;
    ...
};
/usr/include/sys/ucred.h
struct ucred {
    ...
    struct prison *cr_prison;
    ...
};
```

在 **kern_jail.c** 中，`jail()` 函数随后以给定的 `jid` 调用 `jail_attach()`。而 `jail_attach()` 调用 `change_root()` 函数来更改调用进程的根目录。随后，`jail_attach()` 创建一个新的 `ucred` 结构，并在成功把 `prison` 结构附加到 `ucred` 结构之后，把新创建的 `ucred` 结构附加到调用进程。从那时起，调用进程就被识别为受 jail 限制。当内核以新创建的 `ucred` 结构为参数调用内核例程 `jailed()` 时，它返回 1，表示该凭据与某个 jail 相关联。jail 内派生的所有进程的共同祖先进程，就是运行 [jail(8)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8&format=html) 的进程，因为它调用了 [jail(2)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=2&format=html) 系统调用。当程序通过 [execve(2)](https://man.freebsd.org/cgi/man.cgi?query=execve&sektion=2&format=html) 执行时，它继承父进程 `ucred` 结构中的 jail 属性，因此它拥有受 jail 限制的 `ucred` 结构。

```c,label=c
/usr/src/sys/kern/kern_jail.c
int
jail(struct thread *td, struct jail_args *uap)
{
...
    struct jail_attach_args jaa;
...
    error = jail_attach(td, &jaa);
    if (error)
        goto e_dropprref;
...
}

int
jail_attach(struct thread *td, struct jail_attach_args *uap)
{
    struct proc *p;
    struct ucred *newcred, *oldcred;
    struct prison *pr;
...
    p = td->td_proc;
...
    pr = prison_find(uap->jid);
...
    change_root(pr->pr_root, td);
...
    newcred->cr_prison = pr;
    p->p_ucred = newcred;
...
}
```

当进程从其父进程派生时，[fork(2)](https://man.freebsd.org/cgi/man.cgi?query=fork&sektion=2&format=html) 系统调用使用 `crhold()` 维持新派生进程的凭据。这本质上保持了新派生子进程的凭据与其父进程一致，因此子进程同样受 jail 限制。

```c,label=c
/usr/src/sys/kern/kern_fork.c:
p2->p_ucred = crhold(td->td_ucred);
...
td2->td_ucred = crhold(p2->p_ucred);
```

## 4.2. 限制 {#_4-2-限制}

整个内核中都有针对受 jail 限制进程的访问限制。通常，这些限制只检查进程是否受 jail 限制，如果是，就返回错误。例如：

```c,label=c
if (jailed(td->td_ucred))
    return (EPERM);
```

### 4.2.1. SysV IPC {#_4-2-1-sysv-ipc}

System V IPC 基于消息。进程可以互相发送这些消息，告诉对方如何行事。处理消息的函数有：[msgctl(3)](https://man.freebsd.org/cgi/man.cgi?query=msgctl&sektion=3&format=html)、[msgget(3)](https://man.freebsd.org/cgi/man.cgi?query=msgget&sektion=3&format=html)、[msgsnd(3)](https://man.freebsd.org/cgi/man.cgi?query=msgsnd&sektion=3&format=html) 和 [msgrcv(3)](https://man.freebsd.org/cgi/man.cgi?query=msgrcv&sektion=3&format=html)。前面我提到，你可以开启或关闭某些 sysctl 来影响 jail 的行为。其中一个 sysctl 是 `security.jail.sysvipc_allowed`。默认情况下，该 sysctl 被设为 0。如果把它设为 1，就会破坏设立 jail 的全部目的：jail 内的特权用户将能够影响 jail 环境之外的进程。消息与信号的区别在于，消息只包含信号编号。

**/usr/src/sys/kern/sysv_msg.c**：

* `msgget(key, msgflg)`：`msgget` 返回（并可能创建）一个消息描述符，它指定一个消息队列，供其他函数使用。
* `msgctl(msgid, cmd, buf)`：进程可以使用该函数查询消息描述符的状态。
* `msgsnd(msgid, msgp, msgsz, msgflg)`：`msgsnd` 向进程发送一条消息。
* `msgrcv(msgid, msgp, msgsz, msgtyp, msgflg)`：进程使用该函数接收消息。

在与这些函数对应的每个系统调用中，都有这样的条件判断：

```c,label=c
/usr/src/sys/kern/sysv_msg.c:
if (!jail_sysvipc_allowed && jailed(td->td_ucred))
    return (ENOSYS);
```

信号量系统调用允许进程通过对一组信号量原子地执行一组操作来同步执行。基本上，信号量为进程锁定资源提供了另一种方式。然而，进程等待一个正被使用的信号量时，会一直睡眠，直到资源被释放。以下信号量系统调用在 jail 内被阻止：[semget(2)](https://man.freebsd.org/cgi/man.cgi?query=semget&sektion=2&format=html)、[semctl(2)](https://man.freebsd.org/cgi/man.cgi?query=semctl&sektion=2&format=html) 和 [semop(2)](https://man.freebsd.org/cgi/man.cgi?query=semop&sektion=2&format=html)。

**/usr/src/sys/kern/sysv_sem.c**：

* `semctl(semid, semnum, cmd, ...)`：`semctl` 对 `semid` 指示的信号量队列执行指定的 `cmd`。
* `semget(key, nsems, flag)`：`semget` 创建与 `key` 对应的信号量数组。
  `key` 和 `flag` 的含义与 `msgget` 中相同。
* `semop(semid, array, nops)`：`semop` 对 `semid` 标识的信号量集合执行 `array` 指示的一组操作。

System V IPC 允许进程共享内存。进程可以通过共享各自虚拟地址空间的一部分，然后读写存储在共享内存中的数据，来直接互相通信。以下系统调用在 jail 环境中被阻止：[shmdt(2)](https://man.freebsd.org/cgi/man.cgi?query=shmdt&sektion=2&format=html)、[shmat(2)](https://man.freebsd.org/cgi/man.cgi?query=shmat&sektion=2&format=html)、[shmctl(2)](https://man.freebsd.org/cgi/man.cgi?query=shmctl&sektion=2&format=html) 和 [shmget(2)](https://man.freebsd.org/cgi/man.cgi?query=shmget&sektion=2&format=html)。

**/usr/src/sys/kern/sysv_shm.c**：

* `shmctl(shmid, cmd, buf)`：`shmctl` 对 `shmid` 标识的共享内存区域执行各种控制操作。
* `shmget(key, size, flag)`：`shmget` 访问或创建大小为 `size` 字节的共享内存区域。
* `shmat(shmid, addr, flag)`：`shmat` 把 `shmid` 标识的共享内存区域附加到进程的地址空间。
* `shmdt(addr)`：`shmdt` 分离先前附加在 `addr` 处的共享内存区域。

### 4.2.2. 套接字 {#_4-2-2-套接字}

Jail 以特殊方式对待 [socket(2)](https://man.freebsd.org/cgi/man.cgi?query=socket&sektion=2&format=html) 系统调用及相关的底层套接字函数。为了确定是否允许创建某个套接字，它首先检查 sysctl `security.jail.socket_unixiproute_only` 是否被设置。如果设置了，则只有指定的协议族为 `PF_LOCAL`、`PF_INET` 或 `PF_ROUTE` 时才允许创建套接字；否则返回错误。

```c,label=c
/usr/src/sys/kern/uipc_socket.c:
int
socreate(int dom, struct socket **aso, int type, int proto,
    struct ucred *cred, struct thread *td)
{
    struct protosw *prp;
...
    if (jailed(cred) && jail_socket_unixiproute_only &&
        prp->pr_domain->dom_family != PF_LOCAL &&
        prp->pr_domain->dom_family != PF_INET &&
        prp->pr_domain->dom_family != PF_ROUTE) {
        return (EPROTONOSUPPORT);
    }
...
}
```

### 4.2.3. 伯克利数据包过滤器 {#_4-2-3-伯克利数据包过滤器}

伯克利数据包过滤器（BPF）以协议无关的方式提供对数据链路层的原始接口。如今，BPF 能否在 jail 环境中使用，由 [devfs(8)](https://man.freebsd.org/cgi/man.cgi?query=devfs&sektion=8&format=html) 决定。

### 4.2.4. 协议 {#_4-2-4-协议}

有些协议非常常见，例如 TCP、UDP、IP 和 ICMP。IP 和 ICMP 处于同一层级：网络层 2。只有在 `nam` 参数被设置时，才会采取某些预防措施，防止受 jail 限制的进程把协议绑定到某个地址。`nam` 是指向 `sockaddr` 结构的指针，该结构描述要绑定服务的地址。更准确的定义是：`sockaddr`“可用作引用每个地址的标识标签和长度的模板”。在函数 `in_pcbbind_setup()` 中，`sin` 是指向 `sockaddr_in` 结构的指针，该结构包含要绑定的套接字的端口、地址、长度和域族。基本上，这不允许 jail 中的任何进程指定不属于该调用进程所在 jail 的地址。

```c,label=c
/usr/src/sys/netinet/in_pcb.c:
int
in_pcbbind_setup(struct inpcb *inp, struct sockaddr *nam, in_addr_t *laddrp,
    u_short *lportp, struct ucred *cred)
{
    ...
    struct sockaddr_in *sin;
    ...
    if (nam) {
        sin = (struct sockaddr_in *)nam;
        ...
        if (sin->sin_addr.s_addr != INADDR_ANY)
            if (prison_ip(cred, 0, &sin->sin_addr.s_addr))
                return(EINVAL);
        ...
        if (lport) {
            ...
            if (prison && prison_ip(cred, 0, &sin->sin_addr.s_addr))
                return (EADDRNOTAVAIL);
            ...
        }
    }
    if (lport == 0) {
        ...
        if (laddr.s_addr != INADDR_ANY)
            if (prison_ip(cred, 0, &laddr.s_addr))
                return (EINVAL);
        ...
    }
...
    if (prison_ip(cred, 0, &laddr.s_addr))
        return (EINVAL);
...
}
```

你可能会好奇 `prison_ip()` 函数是做什么的。`prison_ip()` 接受三个参数：指向凭据的指针（由 `cred` 表示）、任意标志以及一个 IP 地址。如果该 IP 地址不属于该 jail，它返回 1，否则返回 0。从代码中可以看出，如果该地址确实是不属于 jail 的 IP 地址，则不允许协议绑定到该地址。

```c,label=c
/usr/src/sys/kern/kern_jail.c:
int
prison_ip(struct ucred *cred, int flag, u_int32_t *ip)
{
    u_int32_t tmp;

    if (!jailed(cred))
        return (0);
    if (flag)
        tmp = *ip;
    else
        tmp = ntohl(*ip);
    if (tmp == INADDR_ANY) {
        if (flag)
            *ip = cred->cr_prison->pr_ip;
        else
            *ip = htonl(cred->cr_prison->pr_ip);
        return (0);
    }
    if (tmp == INADDR_LOOPBACK) {
        if (flag)
            *ip = cred->cr_prison->pr_ip;
        else
            *ip = htonl(cred->cr_prison->pr_ip);
        return (0);
    }
    if (cred->cr_prison->pr_ip != tmp)
        return (1);
    return (0);
}
```

### 4.2.5. 文件系统 {#_4-2-5-文件系统}

如果 securelevel 大于 0，即使是 jail 内的 `root` 用户，也不允许取消或修改任何文件标志，例如不可变、仅追加和不可删除标志。

```c,label=c
/usr/src/sys/ufs/ufs/ufs_vnops.c:
static int
ufs_setattr(ap)
    ...
{
    ...
        if (!priv_check_cred(cred, PRIV_VFS_SYSFLAGS, 0)) {
            if (ip->i_flags
                & (SF_NOUNLINK | SF_IMMUTABLE | SF_APPEND)) {
                    error = securelevel_gt(cred, 0);
                    if (error)
                        return (error);
            }
            ...
        }
}
/usr/src/sys/kern/kern_priv.c
int
priv_check_cred(struct ucred *cred, int priv, int flags)
{
    ...
    error = prison_priv_check(cred, priv);
    if (error)
        return (error);
    ...
}
/usr/src/sys/kern/kern_jail.c
int
prison_priv_check(struct ucred *cred, int priv)
{
    ...
    switch (priv) {
    ...
    case PRIV_VFS_SYSFLAGS:
        if (jail_chflags_allowed)
            return (0);
        else
            return (EPERM);
    ...
    }
    ...
}
```
