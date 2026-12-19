+++
title = "第 9 章 编写 FreeBSD 设备驱动程序"
template = "page.html"
weight = 15
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-9-zhang-bian-xie-freebsd-she-bei-qu-dong-cheng-xu.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-9-zhang-bian-xie-freebsd-she-bei-qu-dong-cheng-xu"
edit_path = "di-yi-bu-fen-nei-he/di-9-zhang-bian-xie-freebsd-she-bei-qu-dong-cheng-xu.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 8 章 SMPng 设计文档", path = "@/arch/di-yi-bu-fen-nei-he/di-8-zhang-smpng-she-ji-wen-dang.md" }
next = { title = "第 10 章 ISA 设备驱动程序", path = "@/arch/di-yi-bu-fen-nei-he/di-10-zhang-isa-she-bei-qu-dong-cheng-xu.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 9 章 编写 FreeBSD 设备驱动程序\n第 9 章 编写 FreeBSD 设备驱动程序 { 第 9 章 编写 freebsd 设备驱动程序} 9.1. 介绍 { 9 1 介绍} 本章简要介绍如何为 FreeBSD 编写设备驱动程序。在此上下文中，“设备”一词主要用于指属于系统的硬件相关内容，例如磁盘、打印机或带键盘的图形显示器。设备驱动程序是操作系统中控制特定设备的软件组件。还有所谓的伪设备：设备驱动程序用软件模拟设备的行为，而不依赖任何特定的底层硬件。设备驱动程序可以静态编译进系统，也可以通过动态内核链接器设施 按需加载。 在类 UNIX® 操作系统中，大多数设备通过设备节点访问，设备节点有时也称为特殊文件。这些文件通常位于文件系统层次结构中的 /dev 目录下。 设备驱动程序大致可以分为两类：字符设备驱动程序和网络设备驱动程序。 9.2. 动态内核链接器设施 KLD { 9 2 动态内核链接器设施 kld} 接口允许系统管理员动态地为运行中的系统添加和移除功能。这使设备驱动程序编写者可以把新的更改加载到运行中的内核，而不必反复重启来测试更改。 接口通过以下命令使用： 加载新的内核模块 卸载内核模块 列出已加载的模块 内核模块的骨架布局 9.2.1. Makefile { 9 2 1 makefile} FreeBSD 提供了系统 Makefile 来简化内核模块的编译。 使用此 Makefile 运行 将创建文件 s\n第 9 章 编写 FreeBSD 设备驱动程序 {#第-9-章-编写-freebsd-设备驱动程序}\n9.1. 介绍 {#_9-1-介绍}\n9.2. 动态内核链接器设施 - KLD {#_9-2-动态内核链接器设施-kld}\n9.2.1. Makefile {#_9-2-1-makefile}\nkldload -v ./skeleton.ko\n9.3. 字符设备 {#_9-3-字符设备}\necho -n \"Test Data\" > /dev/echo\ncat /dev/echo\n9.4. 块设备（已不复存在） {#_9-4-块设备-已不复存在}\n9.5. 网络驱动程序 {#_9-5-网络驱动程序}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 9 章 编写 FreeBSD 设备驱动程序 {#第-9-章-编写-freebsd-设备驱动程序}

## 9.1. 介绍 {#_9-1-介绍}

本章简要介绍如何为 FreeBSD 编写设备驱动程序。在此上下文中，“设备”一词主要用于指属于系统的硬件相关内容，例如磁盘、打印机或带键盘的图形显示器。设备驱动程序是操作系统中控制特定设备的软件组件。还有所谓的伪设备：设备驱动程序用软件模拟设备的行为，而不依赖任何特定的底层硬件。设备驱动程序可以静态编译进系统，也可以通过动态内核链接器设施 `kld` 按需加载。

在类 UNIX® 操作系统中，大多数设备通过设备节点访问，设备节点有时也称为特殊文件。这些文件通常位于文件系统层次结构中的 **/dev** 目录下。

设备驱动程序大致可以分为两类：字符设备驱动程序和网络设备驱动程序。

## 9.2. 动态内核链接器设施 - KLD {#_9-2-动态内核链接器设施-kld}

`kld` 接口允许系统管理员动态地为运行中的系统添加和移除功能。这使设备驱动程序编写者可以把新的更改加载到运行中的内核，而不必反复重启来测试更改。

`kld` 接口通过以下命令使用：

* `kldload` - 加载新的内核模块
* `kldunload` - 卸载内核模块
* `kldstat` - 列出已加载的模块

内核模块的骨架布局

```c,label=c
/*
 * KLD 骨架
 * 受 Andrew Reiter 的 Daemonnews 文章启发
 */

#include <sys/types.h>
#include <sys/systm.h>  /* uprintf */
#include <sys/errno.h>
#include <sys/param.h>  /* kernel.h 中使用的定义 */
#include <sys/module.h>
#include <sys/kernel.h> /* 模块初始化中使用的类型 */

/*
 * 处理 KLD 加载和卸载的加载处理程序。
 */

static int
skel_loader(struct module *m, int what, void *arg)
{
	int err = 0;

	switch (what) {
	case MOD_LOAD:                /* kldload */
		uprintf("Skeleton KLD loaded.\n");
		break;
	case MOD_UNLOAD:
		uprintf("Skeleton KLD unloaded.\n");
		break;
	default:
		err = EOPNOTSUPP;
		break;
	}
	return(err);
}

/* 向内核其余部分声明此模块 */

static moduledata_t skel_mod = {
	"skel",
	skel_loader,
	NULL
};

DECLARE_MODULE(skeleton, skel_mod, SI_SUB_KLD, SI_ORDER_ANY);
```

### 9.2.1. Makefile {#_9-2-1-makefile}

FreeBSD 提供了系统 Makefile 来简化内核模块的编译。

```make,label=make
SRCS=skeleton.c
KMOD=skeleton

.include <bsd.kmod.mk>
```

使用此 Makefile 运行 `make` 将创建文件 **skeleton.ko**，可以通过键入以下命令把它加载到内核中：

```bash,label=bash
# kldload -v ./skeleton.ko
```

## 9.3. 字符设备 {#_9-3-字符设备}

字符设备驱动程序直接与用户进程交换数据。这是最常见的设备驱动程序类型，源代码树中有大量简单的示例。

下面这个简单的伪设备示例会记住写入它的任何值，然后在读取时把它们回显出来。

**用于 FreeBSD 10.X - 12.X 的示例 echo 伪设备驱动程序**

```c,label=c
/*
 * 简单的 echo 伪设备 KLD
 *
 * Murray Stokely
 * Søren (Xride) Straarup
 * Eitan Adler
 */

#include <sys/types.h>
#include <sys/systm.h>  /* uprintf */
#include <sys/param.h>  /* kernel.h 中使用的定义 */
#include <sys/module.h>
#include <sys/kernel.h> /* 模块初始化中使用的类型 */
#include <sys/conf.h>   /* cdevsw struct */
#include <sys/uio.h>    /* uio struct */
#include <sys/malloc.h>

#define BUFFERSIZE 255

/* 函数原型 */
static d_open_t      echo_open;
static d_close_t     echo_close;
static d_read_t      echo_read;
static d_write_t     echo_write;

/* 字符设备入口点 */
static struct cdevsw echo_cdevsw = {
	.d_version = D_VERSION,
	.d_open = echo_open,
	.d_close = echo_close,
	.d_read = echo_read,
	.d_write = echo_write,
	.d_name = "echo",
};

struct s_echo {
	char msg[BUFFERSIZE + 1];
	int len;
};

/* 变量 */
static struct cdev *echo_dev;
static struct s_echo *echomsg;

MALLOC_DECLARE(M_ECHOBUF);
MALLOC_DEFINE(M_ECHOBUF, "echobuffer", "buffer for echo module");

/*
 * 此函数由 kld[un]load(2) 系统调用调用，
 * 用于确定模块加载或卸载时应采取什么操作。
 */
static int
echo_loader(struct module *m __unused, int what, void *arg __unused)
{
	int error = 0;

	switch (what) {
	case MOD_LOAD:                /* kldload */
		error = make_dev_p(MAKEDEV_CHECKNAME | MAKEDEV_WAITOK,
		    &echo_dev,
		    &echo_cdevsw,
		    0,
		    UID_ROOT,
		    GID_WHEEL,
		    0600,
		    "echo");
		if (error != 0)
			break;

		echomsg = malloc(sizeof(*echomsg), M_ECHOBUF, M_WAITOK |
		    M_ZERO);
		printf("Echo device loaded.\n");
		break;
	case MOD_UNLOAD:
		destroy_dev(echo_dev);
		free(echomsg, M_ECHOBUF);
		printf("Echo device unloaded.\n");
		break;
	default:
		error = EOPNOTSUPP;
		break;
	}
	return (error);
}

static int
echo_open(struct cdev *dev __unused, int oflags __unused, int devtype __unused,
    struct thread *td __unused)
{
	int error = 0;

	uprintf("Opened device \"echo\" successfully.\n");
	return (error);
}

static int
echo_close(struct cdev *dev __unused, int fflag __unused, int devtype __unused,
    struct thread *td __unused)
{

	uprintf("Closing device \"echo\".\n");
	return (0);
}

/*
 * read 函数只是取出通过 echo_write() 保存的 buf，
 * 并把它返回给用户态访问。uio(9)
 */
static int
echo_read(struct cdev *dev __unused, struct uio *uio, int ioflag __unused)
{
	size_t amt;
	int error;

	/*
	 * 这次读取操作有多大？要么是用户想要的大小，
	 * 要么是剩余数据的大小。注意 'len' 不包括
	 * 末尾的空字符。
	 */
	amt = MIN(uio->uio_resid, uio->uio_offset >= echomsg->len + 1 ? 0 :
	    echomsg->len + 1 - uio->uio_offset);

	if ((error = uiomove(echomsg->msg, amt, uio)) != 0)
		uprintf("uiomove failed!\n");

	return (error);
}

/*
 * echo_write 接受一个字符串，并把它保存到 buf 中，
 * 供以后访问。
 */
static int
echo_write(struct cdev *dev __unused, struct uio *uio, int ioflag __unused)
{
	size_t amt;
	int error;

	/*
	 * 我们要么从头写，要么在追加 -- 不
	 * 允许随机访问。
	 */
	if (uio->uio_offset != 0 && (uio->uio_offset != echomsg->len))
		return (EINVAL);

	/* 这是新消息，重置长度 */
	if (uio->uio_offset == 0)
		echomsg->len = 0;

	/* 把字符串从用户内存复制到内核内存 */
	amt = MIN(uio->uio_resid, (BUFFERSIZE - echomsg->len));

	error = uiomove(echomsg->msg + uio->uio_offset, amt, uio);

	/* 现在需要加上空字符结尾并记录长度 */
	echomsg->len = uio->uio_offset;
	echomsg->msg[echomsg->len] = 0;

	if (error != 0)
		uprintf("Write failed: bad address!\n");
	return (error);
}

DEV_MODULE(echo, echo_loader, NULL);
```

加载此驱动程序后，试试：

```bash,label=bash
# echo -n "Test Data" > /dev/echo
# cat /dev/echo
Opened device "echo" successfully.
Test Data
Closing device "echo".
```

真实硬件设备将在下一章介绍。

## 9.4. 块设备（已不复存在） {#_9-4-块设备-已不复存在}

其他 UNIX® 系统可能支持第二种磁盘设备，称为块设备。块设备是内核对之提供缓存的磁盘设备。这种缓存使块设备几乎无法使用，或者至少危险地不可靠。缓存会重排写操作的顺序，使应用程序无法知道任一时刻磁盘的确切内容。

这使磁盘上数据结构（文件系统、数据库等）的可预测且可靠的崩溃恢复成为不可能。由于写操作可能被延迟，内核无法向应用程序报告究竟是哪个写操作遇到了写入错误，这进一步加剧了一致性问题。

因此，没有严肃的应用程序依赖块设备；事实上，几乎所有直接访问磁盘的应用程序都煞费苦心地指明应始终使用字符（“原始”）设备。由于把每块磁盘（分区）别名到两个语义不同的设备的实现使相关内核代码大大复杂化，FreeBSD 在磁盘 I/O 基础设施现代化的过程中放弃了对缓存磁盘设备的支持。

## 9.5. 网络驱动程序 {#_9-5-网络驱动程序}

网络设备的驱动程序不通过设备节点来访问。它们的选用基于内核内部的其他决策，并且不使用 `open()`，通常通过系统调用 [socket(2)](https://man.freebsd.org/cgi/man.cgi?query=socket&sektion=2&format=html) 来使用网络设备。

更多信息参见 [ifnet(9)](https://man.freebsd.org/cgi/man.cgi?query=ifnet&sektion=9&format=html)，以及回环设备的源代码。
