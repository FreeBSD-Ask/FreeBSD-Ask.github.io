+++
title = "第 11 章 PCI 设备"
template = "page.html"
weight = 17
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-11-zhang-pci-she-bei.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-11-zhang-pci-she-bei"
edit_path = "di-yi-bu-fen-nei-he/di-11-zhang-pci-she-bei.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 10 章 ISA 设备驱动程序", path = "@/arch/di-yi-bu-fen-nei-he/di-10-zhang-isa-she-bei-qu-dong-cheng-xu.md" }
next = { title = "第 12 章 公共存取模型 SCSI 控制器", path = "@/arch/di-yi-bu-fen-nei-he/di-12-zhang-gong-gong-cun-qu-mo-xing-scsi-kong-zhi-qi.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 11 章 PCI 设备\n第 11 章 PCI 设备 { 第 11 章 pci 设备} 本章讨论在 PCI 总线上为设备编写设备驱动程序的 FreeBSD 机制。 11.1. 探测与连接 { 11 1 探测与连接} 这里介绍 PCI 总线代码如何遍历未连接的设备，并查看新加载的 kld 是否会连接到其中某个设备。 11.1.1. 示例驱动程序源代码（ mypci.c ） { 11 1 1 示例驱动程序源代码 mypci c} 11.1.2. 示例驱动程序的 Makefile { 11 1 2 示例驱动程序的 makefile} 如果把上面的源文件和 Makefile 放进一个目录，就可以运行 编译示例驱动程序。此外，还可以运行 把驱动程序加载到当前运行的内核中，加载后运行 卸载它。 11.1.3. 其他资源 { 11 1 3 其他资源} PCI 特别兴趣组 《PCI System Architecture》，第四版，Tom Shanley 等著。 11.2. 总线资源 { 11 2 总线资源} FreeBSD 提供面向对象的机制，用于从父总线请求资源。几乎所有设备都是某种总线（PCI、ISA、USB、SCSI 等）的子成员，这些设备需要从父总线获取资源（例如内存段、中断线或 DMA 通道）。 11.2.1. 基址寄存器 { 11 2 1 基址寄存器} 要对 PCI 设备做任何真正有用的事，你需要从 PCI \n第 11 章 PCI 设备 {#第-11-章-pci-设备}\n11.1. 探测与连接 {#_11-1-探测与连接}\n11.1.1. 示例驱动程序源代码（**mypci.c**） {#_11-1-1-示例驱动程序源代码-mypci-c}\n11.1.2. 示例驱动程序的 **Makefile** {#_11-1-2-示例驱动程序的-makefile}\nmypci 驱动程序的 Makefile\n11.1.3. 其他资源 {#_11-1-3-其他资源}\n11.2. 总线资源 {#_11-2-总线资源}\n11.2.1. 基址寄存器 {#_11-2-1-基址寄存器}\n11.2.2. 中断 {#_11-2-2-中断}\n11.2.3. DMA {#_11-2-3-dma}\n11.2.4. 释放资源 {#_11-2-4-释放资源}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 11 章 PCI 设备 {#第-11-章-pci-设备}

本章讨论在 PCI 总线上为设备编写设备驱动程序的 FreeBSD 机制。

## 11.1. 探测与连接 {#_11-1-探测与连接}

这里介绍 PCI 总线代码如何遍历未连接的设备，并查看新加载的 kld 是否会连接到其中某个设备。

### 11.1.1. 示例驱动程序源代码（**mypci.c**） {#_11-1-1-示例驱动程序源代码-mypci-c}

```c,label=c
/*
 * 用于试验 PCI 函数的简单 KLD。
 *
 * Murray Stokely
 */

#include <sys/param.h>		/* kernel.h 中使用的定义 */
#include <sys/module.h>
#include <sys/systm.h>
#include <sys/errno.h>
#include <sys/kernel.h>		/* 模块初始化中使用的类型 */
#include <sys/conf.h>		/* cdevsw 结构 */
#include <sys/uio.h>		/* uio 结构 */
#include <sys/malloc.h>
#include <sys/bus.h>		/* 结构、PCI 总线相关内容的原型以及 DEVMETHOD 宏！ */

#include <machine/bus.h>
#include <sys/rman.h>
#include <machine/resource.h>

#include <dev/pci/pcivar.h>	/* 用于 pci_get 宏！ */
#include <dev/pci/pcireg.h>

/* softc 保存我们每个实例的数据。 */
struct mypci_softc {
	device_t	my_dev;
	struct cdev	*my_cdev;
};

/* 函数原型 */
static d_open_t		mypci_open;
static d_close_t	mypci_close;
static d_read_t		mypci_read;
static d_write_t	mypci_write;

/* 字符设备入口点 */

static struct cdevsw mypci_cdevsw = {
	.d_version =	D_VERSION,
	.d_open =	mypci_open,
	.d_close =	mypci_close,
	.d_read =	mypci_read,
	.d_write =	mypci_write,
	.d_name =	"mypci",
};

/*
 * 在 cdevsw 例程中，我们通过 struct cdev 的 si_drv1 成员找到 softc。
 * 在 attach 例程中创建 /dev 条目时，我们把这个变量设为指向我们的 softc。
 */

int
mypci_open(struct cdev *dev, int oflags, int devtype, struct thread *td)
{
	struct mypci_softc *sc;

	/* 查找我们的 softc。 */
	sc = dev->si_drv1;
	device_printf(sc->my_dev, "Opened successfully.\n");
	return (0);
}

int
mypci_close(struct cdev *dev, int fflag, int devtype, struct thread *td)
{
	struct mypci_softc *sc;

	/* 查找我们的 softc。 */
	sc = dev->si_drv1;
	device_printf(sc->my_dev, "Closed.\n");
	return (0);
}

int
mypci_read(struct cdev *dev, struct uio *uio, int ioflag)
{
	struct mypci_softc *sc;

	/* 查找我们的 softc。 */
	sc = dev->si_drv1;
	device_printf(sc->my_dev, "Asked to read %zd bytes.\n", uio->uio_resid);
	return (0);
}

int
mypci_write(struct cdev *dev, struct uio *uio, int ioflag)
{
	struct mypci_softc *sc;

	/* 查找我们的 softc。 */
	sc = dev->si_drv1;
	device_printf(sc->my_dev, "Asked to write %zd bytes.\n", uio->uio_resid);
	return (0);
}

/* PCI 支持函数 */

/*
 * 把此设备的设备 ID 与此驱动程序支持的 ID 比较。
 * 如果匹配，则设置描述并返回成功。
 */
static int
mypci_probe(device_t dev)
{

	device_printf(dev, "MyPCI Probe\nVendor ID : 0x%x\nDevice ID : 0x%x\n",
	    pci_get_vendor(dev), pci_get_device(dev));

	if (pci_get_vendor(dev) == 0x11c1) {
		printf("We've got the Winmodem, probe successful!\n");
		device_set_desc(dev, "WinModem");
		return (BUS_PROBE_DEFAULT);
	}
	return (ENXIO);
}

/* 只有探测成功才会调用 attach 函数。 */

static int
mypci_attach(device_t dev)
{
	struct mypci_softc *sc;

	printf("MyPCI Attach for : deviceID : 0x%x\n", pci_get_devid(dev));

	/* 查找我们的 softc 并初始化其字段。 */
	sc = device_get_softc(dev);
	sc->my_dev = dev;

	/*
	 * 为此设备创建 /dev 条目。内核会自动为我们
	 * 分配主设备号。我们用此设备的单元号
	 * 作为次设备号，并把字符设备命名为
	 * "mypci<unit>"。
	 */
	sc->my_cdev = make_dev(&mypci_cdevsw, device_get_unit(dev),
	    UID_ROOT, GID_WHEEL, 0600, "mypci%u", device_get_unit(dev));
	sc->my_cdev->si_drv1 = sc;
	printf("Mypci device loaded.\n");
	return (0);
}

/* 断开设备。 */

static int
mypci_detach(device_t dev)
{
	struct mypci_softc *sc;

	/* 拆除 attach 例程中创建的 softc 状态。 */
	sc = device_get_softc(dev);
	destroy_dev(sc->my_cdev);
	printf("Mypci detach!\n");
	return (0);
}

/* 在系统关闭、同步之后调用。 */

static int
mypci_shutdown(device_t dev)
{

	printf("Mypci shutdown!\n");
	return (0);
}

/*
 * 设备挂起例程。
 */
static int
mypci_suspend(device_t dev)
{

	printf("Mypci suspend!\n");
	return (0);
}

/*
 * 设备恢复例程。
 */
static int
mypci_resume(device_t dev)
{

	printf("Mypci resume!\n");
	return (0);
}

static device_method_t mypci_methods[] = {
	/* 设备接口 */
	DEVMETHOD(device_probe,		mypci_probe),
	DEVMETHOD(device_attach,	mypci_attach),
	DEVMETHOD(device_detach,	mypci_detach),
	DEVMETHOD(device_shutdown,	mypci_shutdown),
	DEVMETHOD(device_suspend,	mypci_suspend),
	DEVMETHOD(device_resume,	mypci_resume),

	DEVMETHOD_END
};

static devclass_t mypci_devclass;

DEFINE_CLASS_0(mypci, mypci_driver, mypci_methods, sizeof(struct mypci_softc));
DRIVER_MODULE(mypci, pci, mypci_driver, mypci_devclass, 0, 0);
```

### 11.1.2. 示例驱动程序的 **Makefile** {#_11-1-2-示例驱动程序的-makefile}

```make,label=make
# mypci 驱动程序的 Makefile

KMOD=	mypci
SRCS=	mypci.c
SRCS+=	device_if.h bus_if.h pci_if.h

.include <bsd.kmod.mk>
```

如果把上面的源文件和 **Makefile** 放进一个目录，就可以运行 `make` 编译示例驱动程序。此外，还可以运行 `make load` 把驱动程序加载到当前运行的内核中，加载后运行 `make unload` 卸载它。

### 11.1.3. 其他资源 {#_11-1-3-其他资源}

* [PCI 特别兴趣组](https://pcisig.com/)
* 《PCI System Architecture》，第四版，Tom Shanley 等著。

## 11.2. 总线资源 {#_11-2-总线资源}

FreeBSD 提供面向对象的机制，用于从父总线请求资源。几乎所有设备都是某种总线（PCI、ISA、USB、SCSI 等）的子成员，这些设备需要从父总线获取资源（例如内存段、中断线或 DMA 通道）。

### 11.2.1. 基址寄存器 {#_11-2-1-基址寄存器}

要对 PCI 设备做任何真正有用的事，你需要从 PCI 配置空间获取基址寄存器（BAR）。获取 BAR 的 PCI 特定细节被抽象在 `bus_alloc_resource()` 函数中。

例如，典型的驱动程序可能在 `attach()` 函数中有类似这样的代码：

```c,label=c
    sc->bar0id = PCIR_BAR(0);
    sc->bar0res = bus_alloc_resource(dev, SYS_RES_MEMORY, &sc->bar0id,
				  0, ~0, 1, RF_ACTIVE);
    if (sc->bar0res == NULL) {
        printf("Memory allocation of PCI base register 0 failed!\n");
        error = ENXIO;
        goto fail1;
    }

    sc->bar1id = PCIR_BAR(1);
    sc->bar1res = bus_alloc_resource(dev, SYS_RES_MEMORY, &sc->bar1id,
				  0, ~0, 1, RF_ACTIVE);
    if (sc->bar1res == NULL) {
        printf("Memory allocation of PCI base register 1 failed!\n");
        error =  ENXIO;
        goto fail2;
    }
    sc->bar0_bt = rman_get_bustag(sc->bar0res);
    sc->bar0_bh = rman_get_bushandle(sc->bar0res);
    sc->bar1_bt = rman_get_bustag(sc->bar1res);
    sc->bar1_bh = rman_get_bushandle(sc->bar1res);
```

每个基址寄存器的句柄都保存在 `softc` 结构中，以便以后用于写入设备。

然后可以用 `bus_space_*` 函数通过这些句柄读写设备寄存器。例如，驱动程序可能包含一个从板卡特定寄存器读取的简写函数，如下：

```c,label=c
uint16_t
board_read(struct ni_softc *sc, uint16_t address)
{
    return bus_space_read_2(sc->bar1_bt, sc->bar1_bh, address);
}
```

同样，可以用以下方式写入寄存器：

```c,label=c
void
board_write(struct ni_softc *sc, uint16_t address, uint16_t value)
{
    bus_space_write_2(sc->bar1_bt, sc->bar1_bh, address, value);
}
```

这些函数有 8 位、16 位和 32 位版本，你应相应地使用 `bus_space_{read|write}_{1|2|4}`。

> **注意**
>
> 在 FreeBSD 7.0 及更高版本中，可以用 `bus_*` 函数代替 `bus_space_*`。`bus_*` 函数接受 `struct resource *` 指针，而不是总线标签和句柄。因此，你可以从 `softc` 中去掉总线标签和总线句柄成员，并把 `board_read()` 函数改写为：
>
> ```c
> uint16_t
> board_read(struct ni_softc *sc, uint16_t address)
> {
> 	return (bus_read(sc->bar1res, address));
> }
> ```

### 11.2.2. 中断 {#_11-2-2-中断}

中断以类似内存资源的方式从面向对象的总线代码中分配。首先必须从父总线分配 IRQ 资源，然后设置中断处理程序来处理该 IRQ。

同样，来自设备 `attach()` 函数的示例胜过千言万语。

```c,label=c
/* 获取 IRQ 资源 */

    sc->irqid = 0x0;
    sc->irqres = bus_alloc_resource(dev, SYS_RES_IRQ, &(sc->irqid),
				  0, ~0, 1, RF_SHAREABLE | RF_ACTIVE);
    if (sc->irqres == NULL) {
	printf("IRQ allocation failed!\n");
	error = ENXIO;
	goto fail3;
    }

    /* 现在应设置中断处理程序 */

    error = bus_setup_intr(dev, sc->irqres, INTR_TYPE_MISC,
			   my_handler, sc, &(sc->handler));
    if (error) {
	printf("Couldn't set up irq\n");
	goto fail4;
    }
```

在驱动程序的 detach 例程中必须小心。你必须让设备的中断流静止，并移除中断处理程序。一旦 `bus_teardown_intr()` 返回，你就知道中断处理程序不会再被调用，所有可能正在执行该中断处理程序的线程都已返回。由于此函数可能睡眠，调用它时不得持有任何互斥锁。

### 11.2.3. DMA {#_11-2-3-dma}

本节已过时，仅为历史原因保留。处理这些问题的正确方法是改用 `bus_space_dma*()` 函数。当本节更新以反映该用法时，可以删除这段文字。不过，目前 API 还有些变动，一旦稳定下来，最好更新本节以反映其用法。

在 PC 上，希望进行总线主控 DMA 的外设必须处理物理地址。这是个问题，因为 FreeBSD 使用虚拟内存，几乎只处理虚拟地址。幸运的是，有一个函数 `vtophys()` 可以提供帮助。

```c,label=c
#include <vm/vm.h>
#include <vm/pmap.h>

#define vtophys(virtual_address) (...)
```

然而在 alpha 上解决方案略有不同，我们真正想要的是一个名为 `vtobus()` 的函数。

```c,label=c
#if defined(__alpha__)
#define vtobus(va)      alpha_XXX_dmamap((vm_offset_t)va)
#else
#define vtobus(va)      vtophys(va)
#endif
```

### 11.2.4. 释放资源 {#_11-2-4-释放资源}

释放 `attach()` 期间分配的所有资源非常重要。即使在失败情况下也必须小心释放正确的资源，这样即使你的驱动程序失败退出，系统仍能保持可用。
