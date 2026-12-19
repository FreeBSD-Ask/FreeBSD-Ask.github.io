+++
title = "第 10 章 ISA 设备驱动程序"
template = "page.html"
weight = 16
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-10-zhang-isa-she-bei-qu-dong-cheng-xu.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-10-zhang-isa-she-bei-qu-dong-cheng-xu"
edit_path = "di-yi-bu-fen-nei-he/di-10-zhang-isa-she-bei-qu-dong-cheng-xu.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 9 章 编写 FreeBSD 设备驱动程序", path = "@/arch/di-yi-bu-fen-nei-he/di-9-zhang-bian-xie-freebsd-she-bei-qu-dong-cheng-xu.md" }
next = { title = "第 11 章 PCI 设备", path = "@/arch/di-yi-bu-fen-nei-he/di-11-zhang-pci-she-bei.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 10 章 ISA 设备驱动程序\n第 10 章 ISA 设备驱动程序 { 第 10 章 isa 设备驱动程序} 10.1. 概要 { 10 1 概要} 本章介绍编写 ISA 设备驱动程序时需要考虑的问题。这里给出的伪代码相当详细，令人联想到真实代码，但仍然只是伪代码。它避开了与讨论主题无关的细节。实际的示例可以在真实驱动程序的源代码中找到，特别是 和 驱动程序是很好的信息来源。 10.2. 基本信息 { 10 2 基本信息} 典型的 ISA 驱动程序需要以下头文件： 它们描述了 ISA 和通用总线子系统特有的内容。 总线子系统以面向对象的方式实现，其主要结构通过关联的方法函数访问。 ISA 驱动程序实现的总线方法列表与其他总线相同。对于一个假设的、名为“xxx”的驱动程序，它们将是： 通常用于总线驱动程序，而不是设备驱动程序。但对于 ISA 设备，此方法可能有特殊用途：如果设备提供某种设备特定（非 PnP）的自动检测方式，该例程可以实现它。 在已知（或 PnP）位置探测设备。该例程也可以处理部分配置设备的设备特定参数自动检测。 连接并初始化设备。 在卸载驱动程序模块之前断开设备。 在系统关闭之前对设备执行关闭操作。 在系统进入节能状态之前挂起设备。也可以中止向节能状态的转换。 从节能状态返回后恢复设备活动。 和 是必需的，其余例程视设备需要而定，是可选的。 驱动程序通过下面这组描述与系统链接。 这里 是设备特定的结\n第 10 章 ISA 设备驱动程序 {#第-10-章-isa-设备驱动程序}\n10.1. 概要 {#_10-1-概要}\n10.2. 基本信息 {#_10-2-基本信息}\n10.3. `device_t` 指针 {#_10-3-device-t-指针}\n10.4. 配置文件与自动配置期间识别和探测的顺序 {#_10-4-配置文件与自动配置期间识别和探测的顺序}\n10.5. 资源 {#_10-5-资源}\n10.6. 总线内存映射 {#_10-6-总线内存映射}\n10.7. DMA {#_10-7-dma}\n10.8. xxx_isa_probe {#_10-8-xxx-isa-probe}\n10.9. xxx_isa_attach {#_10-9-xxx-isa-attach}\n10.10. xxx_isa_detach {#_10-10-xxx-isa-detach}\n10.11. xxx_isa_shutdown {#_10-11-xxx-isa-shutdown}\n10.12. xxx_intr {#_10-12-xxx-intr}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 10 章 ISA 设备驱动程序 {#第-10-章-isa-设备驱动程序}

## 10.1. 概要 {#_10-1-概要}

本章介绍编写 ISA 设备驱动程序时需要考虑的问题。这里给出的伪代码相当详细，令人联想到真实代码，但仍然只是伪代码。它避开了与讨论主题无关的细节。实际的示例可以在真实驱动程序的源代码中找到，特别是 `ep` 和 `aha` 驱动程序是很好的信息来源。

## 10.2. 基本信息 {#_10-2-基本信息}

典型的 ISA 驱动程序需要以下头文件：

```c,label=c
#include <sys/module.h>
#include <sys/bus.h>
#include <machine/bus.h>
#include <machine/resource.h>
#include <sys/rman.h>

#include <isa/isavar.h>
#include <isa/pnpvar.h>
```

它们描述了 ISA 和通用总线子系统特有的内容。

总线子系统以面向对象的方式实现，其主要结构通过关联的方法函数访问。

ISA 驱动程序实现的总线方法列表与其他总线相同。对于一个假设的、名为“xxx”的驱动程序，它们将是：

* `static void xxx_isa_identify (driver_t *, device_t);` 通常用于总线驱动程序，而不是设备驱动程序。但对于 ISA 设备，此方法可能有特殊用途：如果设备提供某种设备特定（非 PnP）的自动检测方式，该例程可以实现它。
* `static int xxx_isa_probe (device_t dev);` 在已知（或 PnP）位置探测设备。该例程也可以处理部分配置设备的设备特定参数自动检测。
* `static int xxx_isa_attach (device_t dev);` 连接并初始化设备。
* `static int xxx_isa_detach (device_t dev);` 在卸载驱动程序模块之前断开设备。
* `static int xxx_isa_shutdown (device_t dev);` 在系统关闭之前对设备执行关闭操作。
* `static int xxx_isa_suspend (device_t dev);` 在系统进入节能状态之前挂起设备。也可以中止向节能状态的转换。
* `static int xxx_isa_resume (device_t dev);` 从节能状态返回后恢复设备活动。

`xxx_isa_probe()` 和 `xxx_isa_attach()` 是必需的，其余例程视设备需要而定，是可选的。

驱动程序通过下面这组描述与系统链接。

```c,label=c
    /* 支持的总线方法表 */
    static device_method_t xxx_isa_methods[] = {
        /* 列出驱动程序支持的所有总线方法函数 */
        /* 省略不支持的方法 */
        DEVMETHOD(device_identify,  xxx_isa_identify),
        DEVMETHOD(device_probe,     xxx_isa_probe),
        DEVMETHOD(device_attach,    xxx_isa_attach),
        DEVMETHOD(device_detach,    xxx_isa_detach),
        DEVMETHOD(device_shutdown,  xxx_isa_shutdown),
        DEVMETHOD(device_suspend,   xxx_isa_suspend),
        DEVMETHOD(device_resume,    xxx_isa_resume),

	DEVMETHOD_END
    };

    static driver_t xxx_isa_driver = {
        "xxx",
        xxx_isa_methods,
        sizeof(struct xxx_softc),
    };

    static devclass_t xxx_devclass;

    DRIVER_MODULE(xxx, isa, xxx_isa_driver, xxx_devclass,
        load_function, load_argument);
```

这里 `xxx_softc` 是设备特定的结构，包含驱动程序私有的数据以及驱动程序资源的描述符。总线代码会按需为每个设备自动分配一个 softc 描述符。

如果驱动程序实现为可加载模块，那么在驱动程序被加载或卸载时会调用 `load_function()` 执行驱动程序特定的初始化或清理，`load_argument` 作为其参数之一传入。如果驱动程序不支持动态加载（换句话说，它必须始终链接进内核），则这些值应设为 0，最后的定义如下：

```c,label=c
 DRIVER_MODULE(xxx, isa, xxx_isa_driver,
       xxx_devclass, 0, 0);
```

如果驱动程序针对的是支持 PnP 的设备，则必须定义受支持的 PnP ID 表。该表由此驱动程序支持的 PnP ID 列表，以及具有这些 ID 的硬件类型和型号的易读描述组成。它看起来像：

```c,label=c
    static struct isa_pnp_id xxx_pnp_ids[] = {
        /* 每个受支持的 PnP ID 占一行 */
        { 0x12345678,   "Our device model 1234A" },
        { 0x12345679,   "Our device model 1234B" },
        { 0,        NULL }, /* 表结束 */
    };
```

如果驱动程序不支持 PnP 设备，它仍然需要一个空的 PnP ID 表，如下：

```c,label=c
    static struct isa_pnp_id xxx_pnp_ids[] = {
        { 0,        NULL }, /* 表结束 */
    };
```

## 10.3. `device_t` 指针 {#_10-3-device-t-指针}

`device_t` 是设备结构的指针类型。这里我们只考虑从设备驱动程序编写者角度看有意思的方法。用于操作设备结构中值的方法有：

* `device_t device_get_parent(dev)` 获取设备的父总线。
* `driver_t device_get_driver(dev)` 获取指向其驱动程序结构的指针。
* `char *device_get_name(dev)` 获取驱动程序名称，例如我们的示例中为 `"xxx"`。
* `int device_get_unit(dev)` 获取单元号（对于与每个驱动程序关联的设备，单元号从 0 开始编号）。
* `char *device_get_nameunit(dev)` 获取包含单元号的设备名，例如 "xxx0"、"xxx1" 等。
* `char *device_get_desc(dev)` 获取设备描述。通常它以易读形式描述设备的确切型号。
* `device_set_desc(dev, desc)` 设置描述。这使设备描述指向字符串 desc，此后 desc 不得被释放或更改。
* `device_set_desc_copy(dev, desc)` 设置描述。描述被复制到内部动态分配的缓冲区，因此之后可以更改字符串 desc 而不产生不良影响。
* `void *device_get_softc(dev)` 获取指向与此设备关联的设备描述符（`xxx_softc` 结构）的指针。
* `u_int32_t device_get_flags(dev)` 获取配置文件中为该设备指定的标志。

便利函数 `device_printf(dev, fmt, ...)` 可用于打印来自设备驱动程序的消息。它会自动在消息前加上单元名和冒号。

device_t 的方法实现在文件 **kern/bus_subr.c** 中。

## 10.4. 配置文件与自动配置期间识别和探测的顺序 {#_10-4-配置文件与自动配置期间识别和探测的顺序}

ISA 设备在内核配置文件中这样描述：

```ini,label=ini
device xxx0 at isa? port 0x300 irq 10 drq 5
       iomem 0xd0000 flags 0x1 sensitive
```

port、IRQ 等值会被转换成与设备关联的资源值。它们是可选的，取决于设备的需求和自动配置能力。例如，有些设备根本不需要 DRQ，有些则允许驱动程序从设备配置端口读取 IRQ 设置。如果机器有多条 ISA 总线，可以在配置行中指定确切的总线，例如 `isa0` 或 `isa1`，否则将在所有 ISA 总线上搜索该设备。

`sensitive` 是一种资源请求，表示该设备必须在所有非敏感设备之前被探测。它受支持，但目前的驱动程序似乎都没有使用它。

对于传统 ISA 设备，许多情况下驱动程序仍能检测配置参数。但系统中要配置的每个设备都必须有一行配置。如果系统中安装了两个某种类型的设备，而对应驱动程序只有一行配置，即：

```ini,label=ini
device xxx0 at isa?
```

那么只配置一个设备。

但对于通过即插即用或某种专有协议支持自动识别的设备，一行配置就足以配置系统中的所有设备，如上例，或者简单地为：

```ini,label=ini
device xxx at isa?
```

如果驱动程序同时支持自动识别的设备和传统设备，且两种设备同时安装在一台机器中，那么只需在配置文件中描述传统设备。自动识别的设备会自动添加。

ISA 总线自动配置时，事件按如下顺序发生：

所有驱动程序的 identify 例程（包括识别所有 PnP 设备的 PnP identify 例程）以任意顺序被调用。识别出设备后，它们把设备添加到 ISA 总线上的列表。通常驱动程序的 identify 例程会把自己的驱动程序与新设备关联。PnP identify 例程尚不知道其他驱动程序，因此不会把它添加的新设备与任何驱动程序关联。

使用 PnP 协议让 PnP 设备进入睡眠，以防它们被当作传统设备探测。

调用标记为 `sensitive` 的非 PnP 设备的 probe 例程。如果设备的探测成功，则为其调用 attach 例程。

同样调用所有非 PnP 设备的 probe 和 attach 例程。

把 PnP 设备从睡眠状态唤醒，并分配它们请求的资源：I/O 和内存地址范围、IRQ 和 DRQ，所有这些都不与已连接的传统设备冲突。

然后对每个 PnP 设备，调用所有已存在的 ISA 驱动程序的 probe 例程。第一个认领该设备的驱动程序会被连接。可能有多个驱动程序以不同优先级认领该设备；在这种情况下，优先级最高的驱动程序获胜。probe 例程必须调用 `ISA_PNP_PROBE()`，把实际 PnP ID 与驱动程序支持的 ID 列表比较，如果 ID 不在表中则返回失败。这意味着绝对每个驱动程序，即使不支持任何 PnP 设备，也必须调用 `ISA_PNP_PROBE()`，至少要用一个空 PnP ID 表，以便对未知 PnP 设备返回失败。

probe 例程出错时返回正值（错误码），成功时返回零或负值。

负返回值用于 PnP 设备支持多个接口的情况。例如，一个较旧的兼容接口和一个较新的高级接口，它们由不同的驱动程序支持。那么两个驱动程序都会检测到该设备。probe 例程中返回较高值的驱动程序优先（换句话说，返回 0 的优先级最高，其次是 -1，然后是 -2，依此类推）。结果是，只支持旧接口的设备将由旧驱动程序处理（它应从 probe 例程返回 -1），而同时支持新接口的设备将由新驱动程序处理（它应从 probe 例程返回 0）。如果多个驱动程序返回相同的值，则先被调用的获胜。因此，如果驱动程序返回 0，它可以确信自己在优先级仲裁中获胜。

设备特定的 identify 例程还可以为设备指定一个驱动程序类，而不是单个驱动程序。然后会对该类中的所有驱动程序探测该设备，就像 PnP 的情况一样。此功能未在任何现有驱动程序中实现，本文档不再进一步讨论。

由于探测传统设备时 PnP 设备被禁用，它们不会被连接两次（一次作为传统设备，一次作为 PnP 设备）。但对于依赖设备的 identify 例程，驱动程序有责任确保同一设备不会被驱动程序连接两次：一次作为用户配置的传统设备，一次作为自动识别的设备。

对自动识别的设备（PnP 和设备特定）来说，另一个实际后果是无法从内核配置文件向它们传递标志。因此它们要么根本不使用标志，要么对所有的自动识别设备都使用设备单元 0 的标志，要么使用 sysctl 接口代替标志。

其他不寻常的配置可以通过 `resource_query_*()` 和 `resource_*_value()` 系列函数直接访问配置资源来满足。它们的实现位于 **kern/subr_bus.c**。旧的 IDE 磁盘驱动程序 **i386/isa/wd.c** 包含此类用法的示例。但始终应优先使用标准配置手段。把配置资源的解析留给总线配置代码。

## 10.5. 资源 {#_10-5-资源}

用户在内核配置文件中输入的信息会被处理，并作为配置资源传给内核。这些信息由总线配置代码解析，并转换为 device_t 结构的值以及与之关联的总线资源。对于更复杂的配置情况，驱动程序可以使用 `resource_*` 函数直接访问配置资源。不过，通常既不需要也不推荐这样做，因此这里不再进一步讨论。

总线资源与每个设备关联。它们按类型和类型内的编号来标识。对于 ISA 总线，定义了以下类型：

* *SYS_RES_IRQ* - 中断号
* *SYS_RES_DRQ* - ISA DMA 通道号
* *SYS_RES_MEMORY* - 映射到系统内存空间中的设备内存范围
* *SYS_RES_IOPORT* - 设备 I/O 寄存器范围

类型内的枚举从 0 开始，因此如果一个设备有两个内存区域，它将有编号为 0 和 1 的 `SYS_RES_MEMORY` 类型资源。资源类型与 C 语言类型无关，所有资源值都是 C 语言类型 `unsigned long`，必须按需强制转换。资源编号不必连续，尽管对于 ISA 通常连续。ISA 设备允许的资源编号为：

```ini,label=ini
          IRQ: 0-1
          DRQ: 0-1
          MEMORY: 0-3
          IOPORT: 0-7
```

所有资源都表示为范围，包含起始值和计数。对于 IRQ 和 DRQ 资源，计数通常等于 1。内存的值指物理地址。

可以对资源执行三类活动：

* 设置/获取
* 分配/释放
* 激活/停用

设置操作设定资源使用的范围。分配保留所请求的范围，使其他驱动程序无法保留它（并检查没有其他驱动程序已经保留了该范围）。激活通过执行必要操作（例如，对于内存，映射到内核虚拟地址空间）使驱动程序可以访问资源。

操作资源的函数有：

* `int bus_set_resource(device_t dev, int type, int rid, u_long start, u_long count)`

  为资源设置范围。成功返回 0，否则返回错误码。通常，只有 `type`、`rid`、`start` 或 `count` 之一的值超出允许范围时，该函数才会返回错误。

  * **dev** - 驱动程序的设备
  * **type** - 资源类型，SYS_RES_*
  * **rid** - 类型内的资源编号（ID）
  * **start, count** - 资源范围

* `int bus_get_resource(device_t dev, int type, int rid, u_long *startp, u_long *countp)`

  获取资源范围。成功返回 0，如果资源尚未定义则返回错误码。

* `u_long bus_get_resource_start(device_t dev, int type, int rid) u_long bus_get_resource_count (device_t dev, int type, int rid)`

  仅获取起始值或计数的便利函数。出错时返回 0，因此如果资源起始值的合法值中包含 0，就无法判断该值是 0 还是出了错。幸运的是，附加设备的 ISA 资源起始值不可能为 0。

* `void bus_delete_resource(device_t dev, int type, int rid)`

  删除资源，使其未定义。

* `struct resource * bus_alloc_resource(device_t dev, int type, int *rid, u_long start, u_long end, u_long count, u_int flags)`

  在 start 与 end 之间分配一段长度为 count、未被他人分配的资源范围。唉，不支持对齐。如果资源尚未设置，则自动创建。start 为 0、end 为 ~0（全 1）的特殊值表示必须改用先前由 `bus_set_resource()` 设置的值：start 和 count 用其自身，end=(start+count)；这种情况下，如果资源之前未定义，则返回错误。虽然 rid 按引用传递，但 ISA 总线的资源分配代码并不会修改它。（其他总线可能采用不同做法并修改它。）

  flags 是位图，对调用者而言重要的标志有：

  * *RF_ACTIVE* - 使资源在分配后自动激活。
  * *RF_SHAREABLE* - 资源可同时被多个驱动程序共享。
  * *RF_TIMESHARE* - 资源可被多个驱动程序分时使用，即许多驱动程序同时分配，但在任何给定时刻只有一个驱动程序激活它。
  * 出错时返回 0。分配到的值可以用 `rhand_*()` 方法从返回的句柄中获取。

* `int bus_release_resource(device_t dev, int type, int rid, struct resource *r)`

  释放资源，r 是 `bus_alloc_resource()` 返回的句柄。成功返回 0，否则返回错误码。

* `int bus_activate_resource(device_t dev, int type, int rid, struct resource *r) int bus_deactivate_resource(device_t dev, int type, int rid, struct resource *r)`

  激活或停用资源。成功返回 0，否则返回错误码。如果资源是分时共享的且当前被另一个驱动程序激活，则返回 `EBUSY`。

* `int bus_setup_intr(device_t dev, struct resource *r, int flags, driver_intr_t *handler, void *arg, void **cookiep) int bus_teardown_intr(device_t dev, struct resource *r, void *cookie)`

  把中断处理程序与设备关联或解除关联。成功返回 0，否则返回错误码。

  * r - 描述 IRQ 的已激活资源句柄

  flags - 中断优先级，取值之一：

  * `INTR_TYPE_TTY` - 终端和其他类似的字符型设备。要屏蔽它们，使用 `spltty()`。
  * `(INTR_TYPE_TTY | INTR_TYPE_FAST)` - 输入缓冲区较小、输入时对数据丢失敏感的终端型设备（例如老式串口）。要屏蔽它们，使用 `spltty()`。
  * `INTR_TYPE_BIO` - 块型设备，CAM 控制器上的除外。要屏蔽它们，使用 `splbio()`。
  * `INTR_TYPE_CAM` - CAM（公共访问方法）总线控制器。要屏蔽它们，使用 `splcam()`。
  * `INTR_TYPE_NET` - 网络接口控制器。要屏蔽它们，使用 `splimp()`。
  * `INTR_TYPE_MISC` - 杂项设备。除了用 `splhigh()`（它屏蔽所有中断）之外，没有其他方式屏蔽它们。

  中断处理程序执行时，所有与其优先级相匹配的其他中断都会被屏蔽。唯一的例外是 MISC 级别，它不屏蔽任何其他中断，也不被任何其他中断屏蔽。

  * *handler* - 指向处理函数的指针，类型 driver_intr_t 定义为 `void driver_intr_t(void *)`
  * *arg* - 传给处理程序以标识特定设备的参数。处理程序把它从 void* 转换为任何真实类型。ISA 中断处理程序的旧约定是使用单元号作为参数，新的（推荐的）约定是使用指向设备 softc 结构的指针。
  * *cookie[p]* - 从 `setup()` 收到的值，在传给 `teardown()` 时用于标识处理程序

定义了许多方法来操作资源句柄（struct resource *）。设备驱动程序编写者感兴趣的有：

* `u_long rman_get_start(r) u_long rman_get_end(r)` 获取已分配资源范围的起始和结束值。
* `void *rman_get_virtual(r)` 获取已激活内存资源的虚拟地址。

## 10.6. 总线内存映射 {#_10-6-总线内存映射}

在许多情况下，驱动程序与设备之间通过内存交换数据。有两种可能的变体：

(a) 内存位于设备卡上

(b) 内存是计算机的主存

在情况 (a) 中，驱动程序总是根据需要把数据在卡上内存与主存之间来回复制。要把卡上内存映射到内核虚拟地址空间，必须把卡上内存的物理地址和长度定义为 `SYS_RES_MEMORY` 资源。然后可以分配并激活该资源，并使用 `rman_get_virtual()` 获取其虚拟地址。较早的驱动程序为此使用 `pmap_mapdev()` 函数，但现在不应再直接使用它。它现已是资源激活的内部步骤之一。

大多数 ISA 卡的内存会被配置在 640KB-1MB 范围内的某个物理位置。有些 ISA 卡需要更大的内存范围，应放在 16MB 以下的某个位置（因为 ISA 总线有 24 位地址限制）。在这种情况下，如果机器的内存超过设备内存的起始地址（换句话说，它们重叠），则必须在设备使用的地址范围配置一个内存空洞。许多 BIOS 允许在从 14MB 或 15MB 开始的位置配置 1MB 的内存空洞。如果 BIOS 正确报告，FreeBSD 能正确处理内存空洞（此功能在旧 BIOS 上可能失效）。

在情况 (b) 中，只把数据的地址发送给设备，由设备使用 DMA 实际访问主存中的数据。存在两个限制：第一，ISA 卡只能访问 16MB 以下的内存。第二，虚拟地址空间中连续的页在物理地址空间中可能不连续，因此设备可能不得不执行分散/聚集操作。总线子系统为其中一些问题提供了现成的解决方案，其余必须由驱动程序自己完成。

有两个结构用于 DMA 内存分配：`bus_dma_tag_t` 和 `bus_dmamap_t`。标签描述 DMA 内存所需的属性。映射表示根据这些属性分配的内存块。多个映射可以关联同一个标签。

标签组织成树状层次结构，属性可继承。子标签继承父标签的所有要求，可以使之更严格，但绝不能更宽松。

通常为每个设备单元创建一个顶层标签（无父标签）。如果每个设备需要多个具有不同要求的内存区域，则可以为每个区域创建作为父标签子标签的标签。

标签可以通过两种方式用于创建映射。

第一，可以分配（随后可以释放）符合标签要求的一块连续内存。这通常用于分配相对长期存在、用于与设备通信的内存区域。把这样的内存装入映射很简单：它总是被视为相应物理内存范围内的一个块。

第二，可以把任意虚拟内存区域装入映射。该内存的每一页都会被检查是否符合映射要求。如果符合，则留在原位置。如果不符合，则分配一个符合要求的“反弹页”（bounce page）作为中间存储。写入时，来自不符合要求的原始页的数据会先复制到反弹页，然后从反弹页传输到设备。读取时，数据从设备到反弹页，再复制到不符合要求的原始页。原始页与反弹页之间的复制过程称为同步。这通常按每次传输进行：为每次传输装填缓冲区，完成传输后卸载缓冲区。

操作 DMA 内存的函数有：

* `int bus_dma_tag_create(bus_dma_tag_t parent, bus_size_t alignment, bus_size_t boundary, bus_addr_t lowaddr, bus_addr_t highaddr, bus_dma_filter_t *filter, void *filterarg, bus_size_t maxsize, int nsegments, bus_size_t maxsegsz, int flags, bus_dma_tag_t *dmat)`

  创建新标签。成功返回 0，否则返回错误码。

  * **parent** - 父标签，或 NULL 以创建顶层标签。
  * **alignment** - 为此标签要分配的内存区域所需的物理对齐。值 1 表示“不对齐”。只适用于以后的 `bus_dmamem_alloc()` 调用，不适用于 `bus_dmamap_create()`。
  * **boundary** - 分配内存时不得跨越的物理地址边界。值 0 表示“无边界”。只适用于以后的 `bus_dmamem_alloc()` 调用，不适用于 `bus_dmamap_create()`。必须是 2 的幂。如果计划以非级联 DMA 模式使用内存（即 DMA 地址不是由设备本身提供，而是由 ISA DMA 控制器提供），则由于 DMA 硬件的限制，边界不得大于 64KB（64*1024）。
  * **lowaddr, highaddr** - 名称略有误导；这些值用于限制分配内存所用的物理地址的允许范围。确切含义取决于计划的未来用途：
    * 对于 `bus_dmamem_alloc()`，从 0 到 lowaddr-1 的所有地址都被视为允许，更高的地址被禁止。
    * 对于 `bus_dmamap_create()`，闭区间 [lowaddr; highaddr] 之外的所有地址都被视为可访问。区间内各页的地址会被传给过滤函数，由它决定它们是否可访问。如果未提供过滤函数，则整个区间都被视为不可访问。
    * 对于 ISA 设备，通常的值（不使用过滤函数）为：

      lowaddr = BUS_SPACE_MAXADDR_24BIT

      highaddr = BUS_SPACE_MAXADDR

  * **filter, filterarg** - 过滤函数及其参数。如果 filter 传入 NULL，则执行 `bus_dmamap_create()` 时整个 [lowaddr, highaddr] 区间被视为不可访问。否则，区间 [lowaddr; highaddr] 中每个尝试的页的物理地址都会被传给过滤函数，由它决定是否可访问。过滤函数的原型是：`int filterfunc(void *arg, bus_addr_t paddr)`。如果页可访问，它必须返回 0，否则返回非零。
  * **maxsize** - 通过此标签可能分配的内存最大大小（字节）。如果难以估计或可能任意大，ISA 设备的值可为 `BUS_SPACE_MAXSIZE_24BIT`。
  * **nsegments** - 设备支持的最大分散/聚集段数。若无限制，应使用值 `BUS_SPACE_UNRESTRICTED`。建议父标签使用该值，实际限制再在子标签中指定。nsegments 等于 `BUS_SPACE_UNRESTRICTED` 的标签不能用于实际装填映射，只能作为父标签使用。nsegments 的实际限制似乎约为 250-300，更高的值会导致内核栈溢出（无论如何硬件通常也无法支持那么多分散/聚集缓冲区）。
  * **maxsegsz** - 设备支持的单个分散/聚集段的最大大小。ISA 设备的最大值为 `BUS_SPACE_MAXSIZE_24BIT`。
  * **flags** - 标志位图。唯一有意思的标志是：
    * *BUS_DMA_ALLOCNOW* - 创建标签时请求分配所有可能需要的反弹页。
  * **dmat** - 指向用于返回新标签的存储的指针。

* `int bus_dma_tag_destroy(bus_dma_tag_t dmat)`

  销毁标签。成功返回 0，否则返回错误码。

  dmat - 要销毁的标签。

* `int bus_dmamem_alloc(bus_dma_tag_t dmat, void** vaddr, int flags, bus_dmamap_t *mapp)`

  分配由标签描述的连续内存区域。要分配的内存大小是标签的 maxsize。成功返回 0，否则返回错误码。结果仍须通过 `bus_dmamap_load()` 装填后才能用于获取内存的物理地址。

  * **dmat** - 标签
  * **vaddr** - 指向用于返回所分配区域内核虚拟地址的存储的指针。
  * **flags** - 标志位图。唯一有意思的标志是：
    * *BUS_DMA_NOWAIT* - 如果内存不能立即可用则返回错误。如果未设置此标志，则该例程可以睡眠直到内存可用。
  * **mapp** - 指向用于返回新映射的存储的指针。

* `void bus_dmamem_free(bus_dma_tag_t dmat, void *vaddr, bus_dmamap_t map)`

  释放由 `bus_dmamem_alloc()` 分配的内存。目前尚未实现释放带 ISA 限制的内存。因此推荐的使用模型是尽可能长时间地保留并复用已分配的区域。不要轻易释放某区域，然后很快又重新分配它。这并不意味着完全不应使用 `bus_dmamem_free()`：希望它尽快得到正确实现。

  * **dmat** - 标签
  * **vaddr** - 内存的内核虚拟地址
  * **map** - 内存的映射（由 `bus_dmamem_alloc()` 返回）

* `int bus_dmamap_create(bus_dma_tag_t dmat, int flags, bus_dmamap_t *mapp)`

  为标签创建映射，供以后 `bus_dmamap_load()` 使用。成功返回 0，否则返回错误码。

  * **dmat** - 标签
  * **flags** - 理论上标志的位图。但尚未定义任何标志，因此目前总是 0。
  * **mapp** - 指向用于返回新映射的存储的指针

* `int bus_dmamap_destroy(bus_dma_tag_t dmat, bus_dmamap_t map)`

  销毁映射。成功返回 0，否则返回错误码。

  * dmat - 映射所关联的标签
  * map - 要销毁的映射

* `int bus_dmamap_load(bus_dma_tag_t dmat, bus_dmamap_t map, void *buf, bus_size_t buflen, bus_dmamap_callback_t *callback, void *callback_arg, int flags)`

  把缓冲区装入映射（映射必须先前由 `bus_dmamap_create()` 或 `bus_dmamem_alloc()` 创建）。缓冲区的所有页都会检查是否符合标签要求，对不符合的页分配反弹页。随后构建物理段描述符数组并传给回调例程。然后由回调例程以某种方式处理它。系统中的反弹缓冲区数量有限，因此如果需要反弹缓冲区但不能立即可用，请求将被排队，并在反弹缓冲区可用时调用回调。如果回调立即执行则返回 0，如果请求被排队等待将来执行则返回 `EINPROGRESS`。在后一种情况下，与排队的回调例程同步是驱动程序的责任。

  * **dmat** - 标签
  * **map** - 映射
  * **buf** - 缓冲区的内核虚拟地址
  * **buflen** - 缓冲区的长度
  * **callback, callback_arg** - 回调函数及其参数

  回调函数的原型是：`void callback(void *arg, bus_dma_segment_t *seg, int nseg, int error)`

  * **arg** - 与传给 `bus_dmamap_load()` 的 callback_arg 相同
  * **seg** - 段描述符数组
  * **nseg** - 数组中的描述符数量
  * **error** - 表示段号溢出：如果设为 `EFBIG`，则缓冲区无法容纳在标签允许的最大段数内。此时数组中只有允许数量的描述符。如何处理这种情况由驱动程序决定：根据所需语义，它可以视之为错误，也可以把缓冲区一分为二并单独处理第二部分

  段数组中的每个条目包含字段：

  * **ds_addr** - 段的物理总线地址
  * **ds_len** - 段的长度

* `void bus_dmamap_unload(bus_dma_tag_t dmat, bus_dmamap_t map)`

  卸载映射。

  * **dmat** - 标签
  * **map** - 已装填的映射

* `void bus_dmamap_sync (bus_dma_tag_t dmat, bus_dmamap_t map, bus_dmasync_op_t op)`

  在向设备传输或从设备传输之前和之后，把已装填的缓冲区与其反弹页同步。这个函数执行原始缓冲区与其映射版本之间所有必要的数据复制。传输前后都必须同步缓冲区。

  * **dmat** - 标签
  * **map** - 已装填的映射
  * **op** - 要执行的同步操作类型：
    * `BUS_DMASYNC_PREREAD` - 在从设备读入缓冲区之前
    * `BUS_DMASYNC_POSTREAD` - 在从设备读入缓冲区之后
    * `BUS_DMASYNC_PREWRITE` - 在把缓冲区写入设备之前
    * `BUS_DMASYNC_POSTWRITE` - 在把缓冲区写入设备之后

目前 PREREAD 和 POSTWRITE 是空操作，但将来可能改变，因此驱动程序中不能忽略它们。从 `bus_dmamem_alloc()` 获得的内存不需要同步。

在 `bus_dmamap_load()` 调用回调函数之前，段数组存储在栈上。它按标签允许的最大段数预先分配。因此，在 i386 架构上段数的实际限制约为 250-300（内核栈为 4KB 减去用户结构的大小，一个段数组条目为 8 字节，还必须留出一些空间）。由于数组按最大值分配，该值不得设得高于实际需要。幸运的是，对大多数硬件来说，支持的最大段数要低得多。但如果驱动程序想处理具有大量分散/聚集段的缓冲区，应分部分进行：装填缓冲区的一部分，传输到设备，再装填下一部分，依此类推。

另一个实际后果是段数可能限制缓冲区大小。如果缓冲区中所有页恰好物理不连续，那么这种碎片情况下支持的最大缓冲区大小为（nsegments * page_size）。例如，如果最大支持 10 个段，则在 i386 上保证支持的最大缓冲区大小为 40K。如果需要更大，驱动程序应使用特殊技巧。

如果硬件根本不支持分散/聚集，或者驱动程序即使缓冲区严重碎片化也想支持某种缓冲区大小，解决方案是在驱动程序中分配一个连续缓冲区，在原始缓冲区不合适时用作中间存储。

下面是根据映射用途而定的典型调用序列。字符 `->` 用于表示时间流向。

对于在设备连接与断开之间实际上保持不变的缓冲区：

```
bus_dmamem_alloc -> bus_dmamap_load -> ...使用缓冲区... -> -> bus_dmamap_unload -> bus_dmamem_free
```

对于频繁变化、由驱动程序外部传入的缓冲区：

```c,label=c
          bus_dmamap_create ->
          -> bus_dmamap_load -> bus_dmamap_sync(PRE...) -> 执行传输 ->
          -> bus_dmamap_sync(POST...) -> bus_dmamap_unload ->
          ...
          -> bus_dmamap_load -> bus_dmamap_sync(PRE...) -> 执行传输 ->
          -> bus_dmamap_sync(POST...) -> bus_dmamap_unload ->
          -> bus_dmamap_destroy
```

装填由 `bus_dmamem_alloc()` 创建的映射时，传入的缓冲区地址和大小必须与 `bus_dmamem_alloc()` 中使用的相同。在这种情况下，保证整个缓冲区被映射为一个段（因此回调可以基于这一假设），并且请求会立即执行（绝不会返回 EINPROGRESS）。此情况下回调只需保存物理地址。

一个典型的例子是：

```c,label=c
          static void
        alloc_callback(void *arg, bus_dma_segment_t *seg, int nseg, int error)
        {
          *(bus_addr_t *)arg = seg[0].ds_addr;
        }

          ...
          int error;
          struct somedata {
            ....
          };
          struct somedata *vsomedata; /* 虚拟地址 */
          bus_addr_t psomedata; /* 物理总线相对地址 */
          bus_dma_tag_t tag_somedata;
          bus_dmamap_t map_somedata;
          ...

          error=bus_dma_tag_create(parent_tag, alignment,
           boundary, lowaddr, highaddr, /*filter*/ NULL, /*filterarg*/ NULL,
           /*maxsize*/ sizeof(struct somedata), /*nsegments*/ 1,
           /*maxsegsz*/ sizeof(struct somedata), /*flags*/ 0,
           &tag_somedata);
          if(error)
          return error;

          error = bus_dmamem_alloc(tag_somedata, &vsomedata, /* flags*/ 0,
             &map_somedata);
          if(error)
             return error;

          bus_dmamap_load(tag_somedata, map_somedata, (void *)vsomedata,
             sizeof (struct somedata), alloc_callback,
             (void *) &psomedata, /*flags*/0);
```

看起来有点长和复杂，但就是这样做的。实际结论是：如果有多个内存区域总是一起分配，把它们合并到同一个结构中并作为一个整体分配是个非常好的主意（如果对齐和边界限制允许）。

把任意缓冲区装入由 `bus_dmamap_create()` 创建的映射时，必须采取特殊措施以防回调被延迟时与其同步。代码大致如下：

```c,label=c
          {
           int s;
           int error;

           s = splsoftvm();
           error = bus_dmamap_load(
               dmat,
               dmamap,
               buffer_ptr,
               buffer_len,
               callback,
               /*callback_arg*/ buffer_descriptor,
               /*flags*/0);
           if (error == EINPROGRESS) {
               /*
                * 做任何必要的事情来确保与回调同步。
                * 保证直到我们执行 splx() 或 tsleep()
                * 回调才会开始。
                */
              }
           splx(s);
          }
```

处理请求有两种可能的方法：

1. 如果请求通过显式标记为完成来完成（例如 CAM 请求），那么把所有后续处理放入回调驱动程序中会更简单，由它在完成时标记请求。这样需要的额外同步就不多。出于流控制的原因，在此请求完成之前冻结请求队列可能是个好主意。

2. 如果请求在函数返回时完成（例如字符设备上的经典读或写请求），则应在缓冲区描述符中设置同步标志并调用 `tsleep()`。稍后回调被调用时，它会进行处理并检查该同步标志。如果已设置，回调应发出 wakeup。在此方法中，回调函数既可以完成所有需要的处理（就像上一种情况），也可以简单地把段数组保存在缓冲区描述符中。回调完成后，调用函数可以使用保存的段数组并完成所有处理。

## 10.7. DMA {#_10-7-dma}

直接内存访问（DMA）在 ISA 总线中通过 DMA 控制器实现（实际上是两个控制器，但这是无关紧要的细节）。为使早期的 ISA 设备简单廉价，总线控制和地址生成的逻辑集中在 DMA 控制器中。幸运的是，FreeBSD 提供了一组函数，基本上把 DMA 控制器令人烦恼的细节对设备驱动程序隐藏起来。

最简单的情况是相当智能的设备。像 PCI 上的总线主控设备一样，它们可以自行生成总线周期和内存地址。它们真正需要 DMA 控制器做的只是总线仲裁。为此，它们假装是级联的从属 DMA 控制器。而系统 DMA 控制器唯一需要做的，是在连接驱动程序时调用以下函数，在某个 DMA 通道上启用级联模式：

`void isa_dmacascade(int channel_number)`

其余所有活动都通过编程设备完成。断开驱动程序时无需调用任何与 DMA 相关的函数。

对于更简单的设备，事情就更复杂。使用的函数有：

* `int isa_dma_acquire(int chanel_number)`

  保留一个 DMA 通道。成功返回 0，如果该通道已被此驱动程序或其他驱动程序保留则返回 EBUSY。大多数 ISA 设备本来也无法共享 DMA 通道，因此通常在连接设备时调用此函数。现代的总线资源接口使这一保留变得多余，但仍必须与后者一起使用。如果不使用，稍后其他 DMA 例程将 panic。

* `int isa_dma_release(int chanel_number)`

  释放先前保留的 DMA 通道。释放通道时不得有传输正在进行（此外，设备不得在通道释放后尝试发起传输）。

* `void isa_dmainit(int chan, u_int bouncebufsize)`

  为指定通道分配一个反弹缓冲区。请求的缓冲区大小不能超过 64KB。如果传输缓冲区恰好物理不连续、位于 ISA 总线可访问内存之外或跨越 64KB 边界，稍后将自动使用此反弹缓冲区。如果传输总是在符合这些条件的缓冲区上进行（例如用带适当限制的 `bus_dmamem_alloc()` 分配的那些），则不必调用 `isa_dmainit()`。但使用 DMA 控制器传输任意数据时它相当方便。反弹缓冲区会自动处理分散/聚集问题。

  * **chan** - 通道号
  * **bouncebufsize** - 反弹缓冲区大小（字节）

* `void isa_dmastart(int flags, caddr_t addr, u_int nbytes, int chan)`

  准备开始 DMA 传输。在设备上实际开始传输之前，必须调用此函数设置 DMA 控制器。它会检查缓冲区是否连续且位于 ISA 内存范围内，如果不是则自动使用反弹缓冲区。如果需要反弹缓冲区，但它未由 `isa_dmainit()` 设置，或对于请求的传输大小来说太小，系统将 panic。对于带反弹缓冲区的写请求，数据会自动复制到反弹缓冲区。

  * flags - 确定要执行的操作类型的位掩码。方向位 B_READ 和 B_WRITE 互斥。
    * B_READ - 从 ISA 总线读入内存
    * B_WRITE - 从内存写入 ISA 总线
    * B_RAW - 如果设置，DMA 控制器将记住该缓冲区，并在传输结束后自动重新初始化自身以再次重复同一缓冲区的传输（当然，驱动程序可以在设备上发起下一次传输之前更改缓冲区中的数据）。如果未设置，则参数只对一次传输有效，必须在发起下一次传输之前再次调用 `isa_dmastart()`。只有在不使用反弹缓冲区时 B_RAW 才有意义。
  * addr - 缓冲区的虚拟地址
  * nbytes - 缓冲区的长度。必须小于或等于 64KB。不允许长度为 0：DMA 控制器会把它理解为 64KB，而内核代码会把它理解为 0，这会导致不可预测的后果。对于通道 4 及更高编号的通道，长度必须为偶数，因为这些通道一次传输 2 字节。长度为奇数时最后一个字节不会被传输。
  * chan - 通道号

* `void isa_dmadone(int flags, caddr_t addr, int nbytes, int chan)`

  设备报告传输完成后同步内存。如果那是带反弹缓冲区的读操作，则数据将从反弹缓冲区复制到原始缓冲区。参数与 `isa_dmastart()` 相同。允许 B_RAW 标志，但它不会以任何方式影响 `isa_dmadone()`。

* `int isa_dmastatus(int channel_number)`

  返回当前传输中剩余待传输的字节数。如果在 `isa_dmastart()` 中设置了 B_READ 标志，返回的数字永远不会等于零。传输结束时它会自动重置回缓冲区长度。通常的用法是在设备发出传输完成信号后检查剩余字节数。如果字节数不为 0，则那次传输可能出了问题。

* `int isa_dmastop(int channel_number)`

  中止当前传输，并返回剩余未传输的字节数。

## 10.8. xxx_isa_probe {#_10-8-xxx-isa-probe}

此函数探测设备是否存在。如果驱动程序支持自动检测部分设备配置（例如中断向量或内存地址），则必须在此例程中完成自动检测。

与任何其他总线一样，如果无法检测到设备，或检测到设备但自检失败或发生其他问题，则返回正的错误值。如果设备不存在，必须返回 `ENXIO`。其他错误值可能表示其他情况。零或负值表示成功。大多数驱动程序返回零表示成功。

负返回值用于 PnP 设备支持多个接口的情况。例如，一个较旧的兼容接口和一个较新的高级接口，它们由不同的驱动程序支持。那么两个驱动程序都会检测到该设备。probe 例程中返回较高值的驱动程序优先（换句话说，返回 0 的优先级最高，其次是 -1，然后是 -2，依此类推）。结果是，只支持旧接口的设备将由旧驱动程序处理（它应从 probe 例程返回 -1），而同时支持新接口的设备将由新驱动程序处理（它应从 probe 例程返回 0）。

设备描述符 struct xxx_softc 在调用 probe 例程之前由系统分配。如果 probe 例程返回错误，描述符将由系统自动释放。因此，如果探测出错，驱动程序必须确保探测期间使用的所有资源都被释放，且没有任何东西妨碍描述符被安全释放。如果探测成功完成，描述符将由系统保留，稍后传给例程 `xxx_isa_attach()`。如果驱动程序返回负值，它不能确定自己会有最高优先级、其 attach 例程会被调用。因此在这种情况下，它也必须在返回前释放所有资源，必要时在 attach 例程中重新分配。当 `xxx_isa_probe()` 返回 0 时，在返回前释放资源也是个好主意，行为良好的驱动程序应当这样做。但在释放资源出现问题的情况下，允许驱动程序在 probe 例程返回 0 之后、attach 例程执行之前保留资源。

典型的 probe 例程首先获取设备描述符和单元号：

```c,label=c
         struct xxx_softc *sc = device_get_softc(dev);
          int unit = device_get_unit(dev);
          int pnperror;
          int error = 0;

          sc->dev = dev; /* 链接回去 */
          sc->unit = unit;
```

然后检查 PnP 设备。检查通过一个表进行，该表包含此驱动程序支持的 PnP ID 列表，以及对应于这些 ID 的设备型号的易读描述。

```c,label=c

        pnperror=ISA_PNP_PROBE(device_get_parent(dev), dev,
        xxx_pnp_ids); if(pnperror == ENXIO) return ENXIO;
```

ISA_PNP_PROBE 的逻辑如下：如果此卡（设备单元）未被检测为 PnP，则返回 ENOENT。如果被检测为 PnP，但其检测到的 ID 与表中的任何 ID 都不匹配，则返回 ENXIO。最后，如果它有 PnP 支持且与表中的一个 ID 匹配，则返回 0，并由 `device_set_desc()` 设置表中相应的描述。

如果驱动程序只支持 PnP 设备，条件如下：

```c,label=c
          if(pnperror != 0)
              return pnperror;
```

不支持 PnP 的驱动程序不需要特殊处理，因为它们传入空的 PnP ID 表，对 PnP 卡调用时总是得到 ENXIO。

probe 例程通常至少需要一小部分资源，例如用于找到并探测卡的 I/O 端口号。视硬件而定，驱动程序可能能够自动发现其他必要资源。PnP 设备的资源都已由 PnP 子系统预先设置，因此驱动程序无需自己发现它们。

通常，访问设备所需的最少信息是 I/O 端口号。另外，有些设备允许从设备配置寄存器获取其余信息（不过并非所有设备都如此）。因此首先尝试获取端口起始值：

```c,label=c
 sc->port0 = bus_get_resource_start(dev,
        SYS_RES_IOPORT, 0 /*rid*/); if(sc->port0 == 0) return ENXIO;
```

基端口地址保存在 softc 结构中供将来使用。如果它会非常频繁地使用，那么每次都调用资源函数会慢得不可接受。如果拿不到端口，就直接返回错误。有些设备驱动程序可以更聪明地尝试探测所有可能的端口，如下：

```c,label=c

          /* 此设备所有可能的基 I/O 端口地址表 */
          static struct xxx_allports {
              u_short port; /* 端口地址 */
              short used; /* 标志：此端口是否已被某个单元使用 */
          } xxx_allports = {
              { 0x300, 0 },
              { 0x320, 0 },
              { 0x340, 0 },
              { 0, 0 } /* 表结束 */
          };

          ...
          int port, i;
          ...

          port =  bus_get_resource_start(dev, SYS_RES_IOPORT, 0 /*rid*/);
          if(port !=0 ) {
              for(i=0; xxx_allports[i].port!=0; i++) {
                  if(xxx_allports[i].used || xxx_allports[i].port != port)
                      continue;

                  /* 找到了 */
                  xxx_allports[i].used = 1;
                  /* 在已知端口上探测 */
                  return xxx_really_probe(dev, port);
              }
              return ENXIO; /* 端口未知或已被使用 */
          }

          /* 只有需要猜测端口时才会到这里 */
          for(i=0; xxx_allports[i].port!=0; i++) {
              if(xxx_allports[i].used)
                  continue;

              /* 标记为已使用 - 即使在此端口什么也没找到
               * 至少将来不会再探测它
               */
               xxx_allports[i].used = 1;

              error = xxx_really_probe(dev, xxx_allports[i].port);
              if(error == 0) /* 在该端口找到了设备 */
                  return 0;
          }
          /* 已探测所有可能地址，都不行 */
          return ENXIO;
```

当然，通常这类事情应放在驱动程序的 `identify()` 例程中。但可能有一个正当理由说明为什么放在 `probe()` 中更好：如果这次探测会干扰某个其他敏感设备。probe 例程按 `sensitive` 标志排序：敏感设备先被探测，其余设备稍后。但 `identify()` 例程在任何探测之前被调用，因此它们不会考虑敏感设备，可能扰乱它们。

现在，取得起始端口之后，需要设置端口计数（PnP 设备除外），因为内核在配置文件中没有这一信息。

```c,label=c

         if(pnperror /* 仅适用于非 PnP 设备 */
         && bus_set_resource(dev, SYS_RES_IOPORT, 0, sc->port0,
         XXX_PORT_COUNT)<0)
             return ENXIO;
```

最后分配并激活一段端口地址空间（start 和 end 的特殊值表示“使用我们通过 `bus_set_resource()` 设置的值”）：

```c,label=c

          sc->port0_rid = 0;
          sc->port0_r = bus_alloc_resource(dev, SYS_RES_IOPORT,
          &sc->port0_rid,
              /*start*/ 0, /*end*/ ~0, /*count*/ 0, RF_ACTIVE);

          if(sc->port0_r == NULL)
              return ENXIO;
```

现在有了对端口映射寄存器的访问，我们可以用某种方式操作设备，检查它的反应是否符合预期。如果不符合，则该地址上可能有其他设备，或者根本没有设备。

通常驱动程序直到 attach 例程才设置中断处理程序。它们在 probe 中改用轮询模式，并用 `DELAY()` 函数作为超时。probe 例程绝不能永远挂起，所有对设备的等待都必须带超时。如果设备在时限内没有响应，它可能已损坏或配置错误，驱动程序必须返回错误。确定超时间隔时，为稳妥起见应给设备留出额外时间：虽然 `DELAY()` 在任何机器上理论上都应延迟相同的时间，但它有一定误差范围，具体取决于 CPU。

如果 probe 例程确实想检查中断是否真的工作，它也可以配置并探测中断。但不推荐这样做。

```c,label=c

          /* 以非常设备特定的方式实现 */
          if(error = xxx_probe_ports(sc))
              goto bad; /* 返回前会释放资源 */
```

函数 `xxx_probe_ports()` 还可以根据发现的确切设备型号设置设备描述。但如果只支持一种设备型号，也可以硬编码完成。当然，对于 PnP 设备，PnP 支持会自动从表中设置描述。

```c,label=c
          if(pnperror)
              device_set_desc(dev, "Our device model 1234");
```

然后 probe 例程应通过读取设备配置寄存器发现所有资源的范围，或者确保用户已显式设置它们。我们将以板载内存为例来讨论。probe 例程应尽可能非侵入式，因此（除端口之外）其余资源的分配和功能检查最好留给 attach 例程。

内存地址可以在内核配置文件中指定，在某些设备上也可能在非易失性配置寄存器中预先配置。如果两个来源都可用且不同，应该用哪一个？大概如果用户费心在内核配置文件中显式设置了地址，他们知道自己在做什么，应以该值为准。一个实现示例可以是：

```c,label=c

          /* 先尝试找出配置地址 */
          sc->mem0_p = bus_get_resource_start(dev, SYS_RES_MEMORY, 0 /*rid*/);
          if(sc->mem0_p == 0) { /* 不，用户未指定 */
              sc->mem0_p = xxx_read_mem0_from_device_config(sc);

          if(sc->mem0_p == 0)
                  /* 也无法从设备配置寄存器获取 */
                  goto bad;
          } else {
              if(xxx_set_mem0_address_on_device(sc) < 0)
                  goto bad; /* 设备不支持该地址 */
          }

          /* 就像端口一样，设置内存大小，
           * 对某些设备来说内存大小不是固定的，
           * 而应从设备配置寄存器读取，
           * 以适应不同型号的设备。另一种选择
           * 是让用户通过“msize”配置资源设置
           * 内存大小，由 ISA 总线自动处理。
           */
           if(pnperror) { /* 仅适用于非 PnP 设备 */
              sc->mem0_size = bus_get_resource_count(dev, SYS_RES_MEMORY, 0 /*rid*/);
              if(sc->mem0_size == 0) /* 用户未指定 */
                  sc->mem0_size = xxx_read_mem0_size_from_device_config(sc);

              if(sc->mem0_size == 0) {
                  /* 假设这是非常旧的设备型号，没有
                   * 自动配置功能，用户也没有偏好，
                   * 因此假定最小情况
                   * （当然，实际值因驱动程序而异）
                   */
                  sc->mem0_size = 8*1024;
              }

              if(xxx_set_mem0_size_on_device(sc) < 0)
                  goto bad; /* 设备不支持该大小 */

              if(bus_set_resource(dev, SYS_RES_MEMORY, /*rid*/0,
                      sc->mem0_p, sc->mem0_size)<0)
                  goto bad;
          } else {
              sc->mem0_size = bus_get_resource_count(dev, SYS_RES_MEMORY, 0 /*rid*/);
          }
```

IRQ 和 DRQ 的资源可以类比轻松检查。

如果一切顺利，则释放所有资源并返回成功。

```c,label=c
          xxx_free_resources(sc);
          return 0;
```

最后，处理麻烦的情况。返回之前应释放所有资源。我们利用一个事实：softc 结构传给我们之前已被清零，因此可以判断某个资源是否已分配：其描述符不为零。

```c,label=c
          bad:

          xxx_free_resources(sc);
          if(error)
                return error;
          else /* 确切错误未知 */
              return ENXIO;
```

probe 例程就这些。资源释放发生在多个地方，因此把它移到一个函数中，大致如下：

```c,label=c
static void
           xxx_free_resources(sc)
              struct xxx_softc *sc;
          {
              /* 检查每个资源，若非零则释放 */

              /* 中断处理程序 */
              if(sc->intr_r) {
                  bus_teardown_intr(sc->dev, sc->intr_r, sc->intr_cookie);
                  bus_release_resource(sc->dev, SYS_RES_IRQ, sc->intr_rid,
                      sc->intr_r);
                  sc->intr_r = 0;
              }

              /* 我们可能分配的各种内存映射 */
              if(sc->data_p) {
                  bus_dmamap_unload(sc->data_tag, sc->data_map);
                  sc->data_p = 0;
              }
               if(sc->data) { /* sc->data_map 可能合法地等于 0 */
                  /* 该映射也会被释放 */
                  bus_dmamem_free(sc->data_tag, sc->data, sc->data_map);
                  sc->data = 0;
              }
              if(sc->data_tag) {
                  bus_dma_tag_destroy(sc->data_tag);
                  sc->data_tag = 0;
              }

              ... 释放其他映射和标签（如果有）...

              if(sc->parent_tag) {
                  bus_dma_tag_destroy(sc->parent_tag);
                  sc->parent_tag = 0;
              }

              /* 释放所有总线资源 */
              if(sc->mem0_r) {
                  bus_release_resource(sc->dev, SYS_RES_MEMORY, sc->mem0_rid,
                      sc->mem0_r);
                  sc->mem0_r = 0;
              }
              ...
              if(sc->port0_r) {
                  bus_release_resource(sc->dev, SYS_RES_IOPORT, sc->port0_rid,
                      sc->port0_r);
                  sc->port0_r = 0;
              }
          }
```

## 10.9. xxx_isa_attach {#_10-9-xxx-isa-attach}

如果 probe 例程返回成功，且系统选择连接该驱动程序，则 attach 例程实际把驱动程序连接到系统。如果 probe 例程返回 0，则 attach 例程可以期望收到完整的设备结构 softc，如同 probe 例程设置的那样。此外，如果 probe 例程返回 0，它还可以期望系统将来某个时刻会调用该设备的 attach 例程。如果 probe 例程返回负值，则驱动程序不能做这些假设中的任何一个。

attach 例程成功完成时返回 0，否则返回错误码。

attach 例程的开始与 probe 例程一样，先把一些经常使用的数据放入更易访问的变量中。

```c,label=c
          struct xxx_softc *sc = device_get_softc(dev);
          int unit = device_get_unit(dev);
          int error = 0;
```

然后分配并激活所有必要的资源。由于 probe 通常在返回前释放端口范围，所以必须再次分配。我们期望 probe 例程已正确设置所有资源范围，并把它们保存在 softc 结构中。如果 probe 例程留下了某些已分配资源，则无需再次分配（再次分配会被视为错误）。

```c,label=c
          sc->port0_rid = 0;
          sc->port0_r = bus_alloc_resource(dev, SYS_RES_IOPORT,  &sc->port0_rid,
              /*start*/ 0, /*end*/ ~0, /*count*/ 0, RF_ACTIVE);

          if(sc->port0_r == NULL)
               return ENXIO;

          /* 板载内存 */
          sc->mem0_rid = 0;
          sc->mem0_r = bus_alloc_resource(dev, SYS_RES_MEMORY,  &sc->mem0_rid,
              /*start*/ 0, /*end*/ ~0, /*count*/ 0, RF_ACTIVE);

          if(sc->mem0_r == NULL)
                goto bad;

          /* 获取其虚拟地址 */
          sc->mem0_v = rman_get_virtual(sc->mem0_r);
```

DMA 请求通道（DRQ）同样被分配。要初始化它，使用 `isa_dma*()` 系列函数。例如：

`isa_dmacascade(sc->drq0);`

中断请求线（IRQ）有点特殊。除了分配之外，还应把驱动程序的中断处理程序与它关联。历史上，在旧的 ISA 驱动程序中，系统传给中断处理程序的参数是设备单元号。但在现代驱动程序中，约定建议传入指向 softc 结构的指针。重要的原因是：当 softc 结构动态分配时，从 softc 获取单元号很容易，而从单元号获取 softc 则很困难。此外，这一约定使不同总线的驱动程序看起来更统一，并允许它们共享代码：每条总线有自己的 probe、attach、detach 及其他总线特定例程，而驱动程序代码的大部分可以在它们之间共享。

```c,label=c

          sc->intr_rid = 0;
          sc->intr_r = bus_alloc_resource(dev, SYS_RES_MEMORY,  &sc->intr_rid,
                /*start*/ 0, /*end*/ ~0, /*count*/ 0, RF_ACTIVE);

          if(sc->intr_r == NULL)
              goto bad;

          /*
           * XXX_INTR_TYPE 应根据驱动程序的类型定义，
           * 例如 CAM 驱动程序定义为 INTR_TYPE_CAM
           */
          error = bus_setup_intr(dev, sc->intr_r, XXX_INTR_TYPE,
              (driver_intr_t *) xxx_intr, (void *) sc, &sc->intr_cookie);
          if(error)
              goto bad;
```

如果设备需要向主存做 DMA，则应按前面所述分配该内存：

```c,label=c
          error=bus_dma_tag_create(NULL, /*alignment*/ 4,
              /*boundary*/ 0, /*lowaddr*/ BUS_SPACE_MAXADDR_24BIT,
              /*highaddr*/ BUS_SPACE_MAXADDR, /*filter*/ NULL, /*filterarg*/ NULL,
              /*maxsize*/ BUS_SPACE_MAXSIZE_24BIT,
              /*nsegments*/ BUS_SPACE_UNRESTRICTED,
              /*maxsegsz*/ BUS_SPACE_MAXSIZE_24BIT, /*flags*/ 0,
              &sc->parent_tag);
          if(error)
              goto bad;

          /* 许多东西从父标签继承而来
           * sc->data 应指向包含共享数据的结构，
           * 例如对于环形缓冲区它可以是：
           * struct {
           *   u_short rd_pos;
           *   u_short wr_pos;
           *   char    bf[XXX_RING_BUFFER_SIZE]
           * } *data;
           */
          error=bus_dma_tag_create(sc->parent_tag, 1,
              0, BUS_SPACE_MAXADDR, 0, /*filter*/ NULL, /*filterarg*/ NULL,
              /*maxsize*/ sizeof(* sc->data), /*nsegments*/ 1,
              /*maxsegsz*/ sizeof(* sc->data), /*flags*/ 0,
              &sc->data_tag);
          if(error)
              goto bad;

          error = bus_dmamem_alloc(sc->data_tag, &sc->data, /* flags*/ 0,
              &sc->data_map);
          if(error)
               goto bad;

          /* xxx_alloc_callback() 只是把物理地址保存到
           * 作为参数传入的指针处，这里是 &sc->data_p。
           * 详见总线内存映射一节。
           * 它可以这样实现：
           *
           * static void
           * xxx_alloc_callback(void *arg, bus_dma_segment_t *seg,
           *     int nseg, int error)
           * {
           *    *(bus_addr_t *)arg = seg[0].ds_addr;
           * }
           */
          bus_dmamap_load(sc->data_tag, sc->data_map, (void *)sc->data,
              sizeof (* sc->data), xxx_alloc_callback, (void *) &sc->data_p,
              /*flags*/0);
```

所有必要资源分配完毕后，应初始化设备。初始化可以包括测试所有预期功能是否正常。

```c,label=c
          if(xxx_initialize(sc) < 0)
               goto bad;
```

总线子系统会自动在控制台上打印 probe 设置的设备描述。但如果驱动程序想打印一些关于设备的额外信息，也可以这样做，例如：

```c,label=c

        device_printf(dev, "has on-card FIFO buffer of %d bytes\n", sc->fifosize);
```

如果初始化例程遇到任何问题，也建议在返回错误之前打印相关消息。

attach 例程的最后一步是把设备连接到内核中其功能子系统。确切方式取决于驱动程序类型：字符设备、块设备、网络设备、CAM SCSI 总线设备等。

如果一切顺利，则返回成功。

```c,label=c
          error = xxx_attach_subsystem(sc);
          if(error)
              goto bad;

          return 0;
```

最后，处理麻烦的情况。返回错误之前应释放所有资源。我们利用一个事实：softc 结构传给我们之前已被清零，因此可以判断某个资源是否已分配：其描述符不为零。

```c,label=c
          bad:

          xxx_free_resources(sc);
          if(error)
              return error;
          else /* 确切错误未知 */
              return ENXIO;
```

attach 例程就这些。

## 10.10. xxx_isa_detach {#_10-10-xxx-isa-detach}

如果驱动程序中存在此函数且驱动程序被编译为可加载模块，则驱动程序能够被卸载。如果硬件支持热插拔，这是一个重要特性。但 ISA 总线不支持热插拔，因此该特性对 ISA 设备并不特别重要。卸载驱动程序的能力在调试时可能有用，但许多情况下只有在新版本驱动程序以某种方式卡住系统、无论如何都需要重启之后才需要安装新版本，因此花在编写 detach 例程上的努力可能并不值得。另一个论点认为卸载可以在生产机器上升级驱动程序，但这看来主要是理论上的。安装新版本驱动程序是危险操作，绝不应在生产机器上执行（系统在安全模式下运行时也不允许）。不过，为完整起见，仍可提供 detach 例程。

如果驱动程序成功断开，detach 例程返回 0，否则返回错误码。

detach 的逻辑与 attach 互为镜像。首先要做的是把驱动程序从其内核子系统断开。如果设备当前处于打开状态，驱动程序有两种选择：拒绝断开，或强制关闭后继续断开。采用哪种取决于特定内核子系统执行强制关闭的能力以及驱动程序作者的偏好。一般来说，强制关闭似乎是更可取的选择。

```c,label=c
          struct xxx_softc *sc = device_get_softc(dev);
          int error;

          error = xxx_detach_subsystem(sc);
          if(error)
              return error;
```

接下来驱动程序可能想把硬件重置到某种一致状态。这包括停止任何进行中的传输、禁用 DMA 通道和中断，以避免设备造成内存损坏。对大多数驱动程序来说，这正是 shutdown 例程所做的事，因此如果驱动程序中包含它，可以直接调用：

`xxx_isa_shutdown(dev);`

最后释放所有资源并返回成功。

```c,label=c
          xxx_free_resources(sc);
          return 0;
```

## 10.11. xxx_isa_shutdown {#_10-11-xxx-isa-shutdown}

该例程在系统即将关闭时被调用。它应当把硬件带到某种一致状态。对大多数 ISA 设备来说不需要特殊操作，因此该函数并非真正必要，因为设备在重启时反正会重新初始化。但有些设备必须通过特殊过程关闭，以确保它们在软重启后能被正确检测到（对许多使用专有识别协议的设备尤其如此）。无论如何，在设备寄存器中禁用 DMA 和中断并停止任何进行中的传输是个好主意。确切操作取决于硬件，因此这里不详细讨论。

## 10.12. xxx_intr {#_10-12-xxx-intr}

当中断到来时调用中断处理程序，该中断可能来自这个特定设备。ISA 总线不支持中断共享（某些特殊情况除外），因此实际上如果中断处理程序被调用，中断几乎肯定来自其设备。不过，中断处理程序仍必须轮询设备寄存器，确认中断确实由其设备产生。如果不是，就直接返回。

ISA 驱动程序的旧约定是以设备单元号作为参数。这已过时，新驱动程序收到的是在 attach 例程中调用 `bus_setup_intr()` 时为其指定的任何参数。按新约定，它应是指向 softc 结构的指针。因此中断处理程序通常这样开始：

```c,label=c

          static void
          xxx_intr(struct xxx_softc *sc)
          {
```

它在 `bus_setup_intr()` 的中断类型参数所指定的中断优先级上运行。这意味着所有同类型的其他中断以及所有软件中断都被禁用。

为避免竞态，通常写成循环：

```c,label=c

          while(xxx_interrupt_pending(sc)) {
              xxx_process_interrupt(sc);
              xxx_acknowledge_interrupt(sc);
          }
```

中断处理程序只需向设备确认中断，而无需向中断控制器确认，后者由系统负责。
