+++
title = "第 12 章 公共存取模型 SCSI 控制器"
template = "page.html"
weight = 18
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-12-zhang-gong-gong-cun-qu-mo-xing-scsi-kong-zhi-qi.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-12-zhang-gong-gong-cun-qu-mo-xing-scsi-kong-zhi-qi"
edit_path = "di-yi-bu-fen-nei-he/di-12-zhang-gong-gong-cun-qu-mo-xing-scsi-kong-zhi-qi.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 11 章 PCI 设备", path = "@/arch/di-yi-bu-fen-nei-he/di-11-zhang-pci-she-bei.md" }
next = { title = "第 13 章 USB 设备", path = "@/arch/di-yi-bu-fen-nei-he/di-13-zhang-usb-she-bei.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 12 章 公共存取模型 SCSI 控制器\n第 12 章 公共存取模型 SCSI 控制器 { 第 12 章 公共存取模型 scsi 控制器} 12.1. 概要 { 12 1 概要} 本文档假定读者对 FreeBSD 设备驱动程序和 SCSI 协议有一般性了解。本文档中的许多信息摘自以下驱动程序： ncr（ /sys/pci/ncr.c ），作者 Wolfgang Stanglmeier 和 Stefan Esser sym（ /sys/dev/sym/sym hipd.c ），作者 Gerard Roudier aic7xxx（ /sys/dev/aic7xxx/aic7xxx.c ），作者 Justin T. Gibbs 以及 CAM 代码本身（作者 Justin T. Gibbs，参见 /sys/cam/ ）。 当某种解决方案看起来最合乎逻辑、且基本上是逐字摘自 Justin T. Gibbs 的代码时，我将其标记为“推荐”。 本文档用伪代码示例加以说明。虽然示例有时细节很多、看起来像真实代码，但它仍然是伪代码。它旨在以易于理解的方式演示概念。对于真实的驱动程序，其他方法可能更模块化、更高效。它还抽象掉了硬件细节，以及那些会模糊所演示概念、或应在开发者手册其他章节中描述的问题。这类细节通常表示为对名称有描述性的函数的调用、注释或伪语句。幸运的是，在真实驱动程序中可以找到包含全部细节的真实完整示例。 12.2. 总体架构 \n第 12 章 公共存取模型 SCSI 控制器 {#第-12-章-公共存取模型-scsi-控制器}\n12.1. 概要 {#_12-1-概要}\n12.2. 总体架构 {#_12-2-总体架构}\n12.3. 全局变量与样板代码 {#_12-3-全局变量与样板代码}\n12.4. 设备配置：xxx_attach {#_12-4-设备配置-xxx-attach}\n12.5. 处理 CAM 消息：xxx_action {#_12-5-处理-cam-消息-xxx-action}\n12.5.1. *XPT_SCSI_IO* - 执行 I/O 事务 {#_12-5-1-xpt-scsi-io-执行-i-o-事务}\n12.5.2. *XPT_RESET_DEV* - 向设备发送 SCSI “BUS DEVICE RESET” 消息 {#_12-5-2-xpt-reset-dev-向设备发送-scsi-bus-device-reset-消息}\n12.5.3. *XPT_RESET_BUS* - 向 SCSI 总线发送 RESET 信号 {#_12-5-3-xpt-reset-bus-向-scsi-总线发送-reset-信号}\n12.5.4. *XPT_ABORT* - 中止指定的 CCB {#_12-5-4-xpt-abort-中止指定的-ccb}\n12.5.5. *XPT_SET_TRAN_SETTINGS* - 显式设置 SCSI 传输设置的值 {#_12-5-5-xpt-set-tran-settings-显式设置-scsi-传输设置的值}\n12.5.6. *XPT_GET_TRAN_SETTINGS* - 获取 SCSI 传输设置的值 {#_12-5-6-xpt-get-tran-settings-获取-scsi-传输设置的值}\n12.5.7. *XPT_CALC_GEOMETRY* - 计算磁盘的逻辑（BIOS）几何参数 {#_12-5-7-xpt-calc-geometry-计算磁盘的逻辑-bios-几何参数}\n12.5.8. *XPT_PATH_INQ* - 路径查询，即获取 SIM 驱动程序和 SCSI 控制器（也称为 HBA - Host Bus Adapter，主机总线适配器）的属性 {#_12-5-8-xpt-path-inq-路径查询-即获取-sim-驱动程序和-scsi-控制器-也称为-hba-host-bus-adapter-主机总线适配器-的属性}\n12.6. 轮询 xxx_poll {#_12-6-轮询-xxx-poll}\n12.7. 异步事件 {#_12-7-异步事件}\n12.8. 中断 {#_12-8-中断}\n12.9. 错误汇总 {#_12-9-错误汇总}\n12.10. 超时处理 {#_12-10-超时处理}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 12 章 公共存取模型 SCSI 控制器 {#第-12-章-公共存取模型-scsi-控制器}

## 12.1. 概要 {#_12-1-概要}

本文档假定读者对 FreeBSD 设备驱动程序和 SCSI 协议有一般性了解。本文档中的许多信息摘自以下驱动程序：

* ncr（**/sys/pci/ncr.c**），作者 Wolfgang Stanglmeier 和 Stefan Esser
* sym（**/sys/dev/sym/sym_hipd.c**），作者 Gerard Roudier
* aic7xxx（**/sys/dev/aic7xxx/aic7xxx.c**），作者 Justin T. Gibbs

以及 CAM 代码本身（作者 Justin T. Gibbs，参见 **/sys/cam/***）。
当某种解决方案看起来最合乎逻辑、且基本上是逐字摘自 Justin T. Gibbs 的代码时，我将其标记为“推荐”。

本文档用伪代码示例加以说明。虽然示例有时细节很多、看起来像真实代码，但它仍然是伪代码。它旨在以易于理解的方式演示概念。对于真实的驱动程序，其他方法可能更模块化、更高效。它还抽象掉了硬件细节，以及那些会模糊所演示概念、或应在开发者手册其他章节中描述的问题。这类细节通常表示为对名称有描述性的函数的调用、注释或伪语句。幸运的是，在真实驱动程序中可以找到包含全部细节的真实完整示例。

## 12.2. 总体架构 {#_12-2-总体架构}

CAM 代表 Common Access Method（公共访问方法）。它是一种以类似 SCSI 的方式访问 I/O 总线的通用方法。这使通用设备驱动程序与控制 I/O 总线的驱动程序得以分离：例如，磁盘驱动程序变得能够控制 SCSI、IDE 和/或其他总线上的磁盘，因此磁盘驱动程序部分不必为每种新的 I/O 总线重写（或复制修改）。

因此，两个最重要的活动实体是：

* *外围模块*（Peripheral Modules） - 外围设备（磁盘、磁带、CD-ROM 等）的驱动程序
* *SCSI 接口模块*（SIM） - 用于连接 SCSI 或 IDE 等 I/O 总线的主机总线适配器驱动程序。

外围驱动程序从操作系统接收请求，将其转换为一系列 SCSI 命令，并把这些 SCSI 命令传给 SCSI 接口模块。SCSI 接口模块负责把这些命令传给实际硬件（如果实际硬件不是 SCSI，而是例如 IDE，则还要把 SCSI 命令转换为硬件的原生命令）。

由于我们这里关注的是编写 SCSI 适配器驱动程序，从此刻起我们将从 SIM 的角度考虑一切。

## 12.3. 全局变量与样板代码 {#_12-3-全局变量与样板代码}

典型的 SIM 驱动程序需要包含以下与 CAM 相关的头文件：

```c,label=c
#include <cam/cam.h>
#include <cam/cam_ccb.h>
#include <cam/cam_sim.h>
#include <cam/cam_xpt_sim.h>
#include <cam/cam_debug.h>
#include <cam/scsi/scsi_all.h>
```

## 12.4. 设备配置：xxx_attach {#_12-4-设备配置-xxx-attach}

每个 SIM 驱动程序必须做的第一件事是向 CAM 子系统注册自己。这在驱动程序的 `xxx_attach()` 函数中完成（此处及后文用 xxx_ 表示唯一的驱动程序名前缀）。`xxx_attach()` 函数本身由系统总线自动配置代码调用，这里不描述。

这分多个步骤完成：首先需要分配与此 SIM 关联的请求队列：

```c,label=c
    struct cam_devq *devq;

    if ((devq = cam_simq_alloc(SIZE)) == NULL) {
        error; /* 一些处理错误的代码 */
    }
```

这里 `SIZE` 是要分配的队列大小，即它最多可包含的请求数。它是 SIM 驱动程序在一张 SCSI 卡上可并行处理的请求数。通常可以这样计算：

```c,label=c
SIZE = NUMBER_OF_SUPPORTED_TARGETS * MAX_SIMULTANEOUS_COMMANDS_PER_TARGET
```

接下来创建 SIM 的描述符：

```c,label=c
    struct cam_sim *sim;

    if ((sim = cam_sim_alloc(action_func, poll_func, driver_name,
            softc, unit, mtx, max_dev_transactions,
            max_tagged_dev_transactions, devq)) == NULL) {
        cam_simq_free(devq);
        error; /* 一些处理错误的代码 */
    }
```

注意，如果无法创建 SIM 描述符，我们也会释放 `devq`，因为我们无法用它做其他事情，而且我们希望节省内存。

如果一张 SCSI 卡上有多个 SCSI 总线，则每条总线需要自己的 `cam_sim` 结构。

一个有意思的问题是：如果一张 SCSI 卡有多条 SCSI 总线，我们是每张卡需要一个 `devq` 结构，还是每条 SCSI 总线一个？CAM 代码注释中给出的答案是：两者皆可，视驱动程序作者的偏好而定。

参数如下：

* `action_func` - 指向驱动程序 `xxx_action` 函数的指针。

```c,label=c
static void xxx_action(struct cam_sim *, union ccb *);
```

* `poll_func` - 指向驱动程序 `xxx_poll()` 的指针

```c,label=c
static void xxx_poll(struct cam_sim *);
```

* driver_name - 实际驱动程序的名称，例如 "ncr" 或 "wds"。
* `softc` - 指向驱动程序为这张 SCSI 卡维护的内部描述符的指针。驱动程序以后将使用该指针获取私有数据。
* unit - 控制器单元号，例如对于 "mps0" 控制器，该数字为 0
* mtx - 与此 SIM 关联的锁。对于不了解锁的 SIM，传入 Giant。对于了解锁的 SIM，传入用于保护此 SIM 数据结构的锁。调用 xxx_action 和 xxx_poll 时将持有此锁。
* max_dev_transactions - 非标签模式下每个 SCSI 目标的最大并发事务数。该值几乎普遍等于 1，可能只有非 SCSI 卡例外。希望通过在一个事务执行时准备另一个事务来获益的驱动程序也可以把它设为 2，但这似乎不值得增加复杂度。
* max_tagged_dev_transactions - 同样的事情，但用于标签模式。标签是 SCSI 在设备上发起多个事务的方式：每个事务被分配一个唯一标签，然后事务被发送到设备。设备完成某个事务后，会把结果连同标签一起发回，使 SCSI 适配器（以及驱动程序）能够知道完成了哪个事务。此参数也称为最大标签深度。它取决于 SCSI 适配器的能力。

最后注册与我们的 SCSI 适配器关联的 SCSI 总线：

```c,label=c
    if (xpt_bus_register(sim, softc, bus_number) != CAM_SUCCESS) {
        cam_sim_free(sim, /*free_devq*/ TRUE);
        error; /* 一些处理错误的代码 */
    }
```

如果每条 SCSI 总线有一个 `devq` 结构（即我们把多总线的卡视为多张各有一条总线的卡），则总线号将始终为 0，否则 SCSI 卡上的每条总线应获得不同的编号。每条总线需要自己单独的 cam_sim 结构。

此后我们的控制器就完全接入 CAM 系统了。现在可以丢弃 `devq` 的值：在 CAM 以后的所有调用中都将以参数形式传入 sim，而 devq 可以从它派生出来。

CAM 为这类异步事件提供了框架。有的事件源自较低层（SIM 驱动程序），有的事件源自外围驱动程序，有的事件源自 CAM 子系统本身。任何驱动程序都可以为某些类型的异步事件注册回调，以便这些事件发生时得到通知。

这类事件的一个典型例子是设备重置。每个事务和事件都通过“路径”标识其适用的设备。目标特定的事件通常发生在与该设备的事务期间。因此可以复用该事务的路径来报告此事件（这是安全的，因为事件路径在事件报告例程中被复制，但不会被释放，也不会被传递到更远的地方）。在包括中断例程在内的任何时候动态分配路径也是安全的，尽管会有一定开销，而且这种方法的一个可能问题是当时可能没有空闲内存。对于总线重置事件，我们需要一个包含总线上所有设备的通配路径。因此我们可以提前为将来的总线重置事件创建路径，避免将来内存不足的问题：

```c,label=c
    struct cam_path *path;

    if (xpt_create_path(&path, /*periph*/NULL,
                cam_sim_path(sim), CAM_TARGET_WILDCARD,
                CAM_LUN_WILDCARD) != CAM_REQ_CMP) {
        xpt_bus_deregister(cam_sim_path(sim));
        cam_sim_free(sim, /*free_devq*/TRUE);
        error; /* 一些处理错误的代码 */
    }

    softc->wpath = path;
    softc->sim = sim;
```

如你所见，路径包括：

* 外围驱动程序的 ID（此处为 NULL，因为我们没有）
* SIM 驱动程序的 ID（`cam_sim_path(sim)`）
* 设备的 SCSI 目标号（CAM_TARGET_WILDCARD 表示“所有设备”）
* 子设备的 SCSI LUN 号（CAM_LUN_WILDCARD 表示“所有 LUN”）

如果驱动程序无法分配此路径，它就无法正常工作，因此在这种情况下我们会拆除该 SCSI 总线。

然后我们把路径指针保存在 `softc` 结构中供将来使用。之后保存 sim 的值（如果愿意，也可以在退出 `xxx_probe()` 时丢弃它）。

最小化初始化就这些。要做到位，还有一个问题。

对 SIM 驱动程序来说，有一个特别有意思的事件：目标设备被认为已丢失。在这种情况下，重置与该设备的 SCSI 协商可能是个好主意。因此我们向 CAM 注册此事件的回调。通过在相应类型的 CAM 控制块上请求 CAM 动作，把请求传给 CAM：

```c,label=c
    struct ccb_setasync csa;

    xpt_setup_ccb(&csa.ccb_h, path, /*priority*/5);
    csa.ccb_h.func_code = XPT_SASYNC_CB;
    csa.event_enable = AC_LOST_DEVICE;
    csa.callback = xxx_async;
    csa.callback_arg = sim;
    xpt_action((union ccb *)&csa);
```

## 12.5. 处理 CAM 消息：xxx_action {#_12-5-处理-cam-消息-xxx-action}

```c,label=c
static void xxx_action(struct cam_sim *sim, union ccb *ccb);
```

在 CAM 子系统请求时执行某些动作。sim 描述请求所属的 SIM，CCB 是请求本身。CCB 代表“CAM Control Block”（CAM 控制块）。它是许多具体实例的联合体，每个实例描述某类事务的参数。所有这些实例共享 CCB 头部，公共部分的参数存放在那里。

CAM 支持 SCSI 控制器工作在发起者（“普通”）模式和目标（模拟 SCSI 设备）模式。这里我们只考虑与发起者模式相关的部分。

有一些函数和宏（即方法）用于访问 struct sim 中的公共数据：

* `cam_sim_path(sim)` - 路径 ID（见上文）
* `cam_sim_name(sim)` - sim 的名称
* `cam_sim_softc(sim)` - 指向 softc（驱动程序私有数据）结构的指针
* `cam_sim_unit(sim)` - 单元号
* `cam_sim_bus(sim)` - 总线 ID

为标识设备，`xxx_action()` 可以使用这些函数获取单元号和指向其结构 softc 的指针。

请求类型存储在 `ccb->ccb_h.func_code` 中。因此 `xxx_action()` 一般由一个大 switch 组成：

```c,label=c
    struct xxx_softc *softc = (struct xxx_softc *) cam_sim_softc(sim);
    struct ccb_hdr *ccb_h = &ccb->ccb_h;
    int unit = cam_sim_unit(sim);
    int bus = cam_sim_bus(sim);

    switch (ccb_h->func_code) {
    case ...:
        ...
    default:
        ccb_h->status = CAM_REQ_INVALID;
        xpt_done(ccb);
        break;
    }
```

从 default 分支（如果收到未知命令）可以看到，命令的返回码被设置到 `ccb->ccb_h.status`，并通过调用 `xpt_done(ccb)` 把已完成的 CCB 返回给 CAM。

`xpt_done()` 不必从 `xxx_action()` 调用：例如 I/O 请求可能在 SIM 驱动程序和/或其 SCSI 控制器内部排队。当设备发出中断表示该请求处理完成时，可以从中断处理例程中调用 `xpt_done()`。

实际上，CCB 状态并不只是作为返回码赋值，CCB 任何时候都有某种状态。在 CCB 传给 `xxx_action()` 例程之前，它得到状态 CCB_REQ_INPROG，表示正在进行。**/sys/cam/cam.h** 中定义的 status 值多得惊人，它们应能非常详细地表示请求的状态。更有意思的是，status 实际上是枚举状态值（低 6 位）与可能的附加类标志位（高位）的“按位或”。这些枚举值稍后将更详细地讨论。它们的汇总见“错误汇总”一节。可能的状态标志有：

* *CAM_DEV_QFRZN* - 如果 SIM 驱动程序在处理 CCB 时遇到严重错误（例如设备不响应选择或破坏 SCSI 协议），它应调用 `xpt_freeze_simq()` 冻结请求队列，把该设备其他已排队但尚未处理的 CCB 返回 CAM 队列，然后为此有问题的 CCB 设置该标志并调用 `xpt_done()`。该标志使 CAM 子系统在处理完错误后解冻队列。
* *CAM_AUTOSNS_VALID* - 如果设备返回错误状态，且 CCB 中未设置 CAM_DIS_AUTOSENSE 标志，SIM 驱动程序必须自动执行 REQUEST SENSE 命令，从设备中提取 sense（扩展错误信息）数据。如果此尝试成功，sense 数据应保存到 CCB 中并设置此标志。
* *CAM_RELEASE_SIMQ* - 类似 CAM_DEV_QFRZN，但用于 SCSI 控制器本身出现问题（或资源短缺）的情况。此时应通过 `xpt_freeze_simq()` 停止对控制器的所有后续请求。SIM 驱动程序克服短缺并通过返回带有此标志的某个 CCB 通知 CAM 之后，控制器队列将被重启。
* *CAM_SIM_QUEUED* - 当 SIM 把 CCB 放入其请求队列时应设置此标志（当该 CCB 在返回 CAM 之前出队时移除）。此标志目前在 CAM 代码中没有任何地方使用，因此其用途纯粹是诊断性的。
* *CAM_QOS_VALID* - QOS 数据现在有效。

不允许 `xxx_action()` 函数睡眠，因此所有资源访问的同步都必须通过冻结 SIM 或设备队列来完成。除了上述标志之外，CAM 子系统还提供了 `xpt_release_simq()` 和 `xpt_release_devq()` 函数，可直接解冻队列，而无需向 CAM 传递 CCB。

CCB 头部包含以下字段：

* *path* - 请求的路径 ID
* *target_id* - 请求的目标设备 ID
* *target_lun* - 目标设备的 LUN ID
* *timeout* - 此命令的超时间隔，以毫秒计
* *timeout_ch* - 供 SIM 驱动程序存储超时句柄的便利位置（CAM 子系统本身不对它做任何假设）
* *flags* - 关于请求的各种信息位。spriv_ptr0、spriv_ptr1 - 保留给 SIM 驱动程序私用的字段（例如用于链接到 SIM 队列或 SIM 私有控制块）；实际上它们以联合体形式存在：spriv_ptr0 和 spriv_ptr1 的类型是 (void *)，spriv_field0 和 spriv_field1 的类型是 unsigned long，sim_priv.entries[0].bytes 和 sim_priv.entries[1].bytes 是与联合体其他化身大小一致的字节数组，sim_priv.bytes 是一个数组，大小是它们的两倍。

使用 CCB 的 SIM 私有字段的推荐方式是：为它们定义一些有意义的名称，并在驱动程序中使用这些有意义的名称，例如：

```c,label=c
#define ccb_some_meaningful_name    sim_priv.entries[0].bytes
#define ccb_hcb spriv_ptr1 /* 用于硬件控制块 */
```

最常见的发起者模式请求有：

### 12.5.1. *XPT_SCSI_IO* - 执行 I/O 事务 {#_12-5-1-xpt-scsi-io-执行-i-o-事务}

使用联合体 ccb 的实例“struct ccb_scsiio csio”来传递参数。它们是：

* *cdb_io* - 指向 SCSI 命令缓冲区的指针，或缓冲区本身
* *cdb_len* - SCSI 命令长度
* *data_ptr* - 指向数据缓冲区的指针（如果使用分散/聚集，会稍显复杂）
* *dxfer_len* - 要传输的数据长度
* *sglist_cnt* - 分散/聚集段计数器
* *scsi_status* - 返回 SCSI 状态的位置
* *sense_data* - 命令返回错误时用于 SCSI sense 信息的缓冲区（如果未设置 CCB 标志 CAM_DIS_AUTOSENSE，SIM 驱动程序在这种情况下应自动运行 REQUEST SENSE 命令）
* *sense_len* - 该缓冲区的长度（如果它恰好大于 sense_data 的大小，SIM 驱动程序必须默认采用较小的值）
* *resid*、*sense_resid* - 如果数据传输或 SCSI sense 返回错误，这些是剩余（未传输）数据的返回计数。
  它们似乎并不特别有意义，因此当难以计算时（比如统计 SCSI 控制器 FIFO 缓冲区中的字节数），近似值也可以。对于成功完成的传输，必须把它们设为零。
* *tag_action* - 要使用的标签种类：
  * CAM_TAG_ACTION_NONE - 此事务不使用标签
  * MSG_SIMPLE_Q_TAG、MSG_HEAD_OF_Q_TAG、MSG_ORDERED_Q_TAG - 值等于相应的标签消息（参见 /sys/cam/scsi/scsi_message.h）；这只给出标签类型，SIM 驱动程序必须自行分配标签值

处理此请求的一般逻辑如下：

首先要做的是检查可能的竞态，确保命令在队列中等待时没有被中止：

```c,label=c
    struct ccb_scsiio *csio = &ccb->csio;

    if ((ccb_h->status & CAM_STATUS_MASK) != CAM_REQ_INPROG) {
        xpt_done(ccb);
        return;
    }
```

我们还要检查控制器到底是否支持该设备：

```c,label=c
    if (ccb_h->target_id > OUR_MAX_SUPPORTED_TARGET_ID
    || cch_h->target_id == OUR_SCSI_CONTROLLERS_OWN_ID) {
        ccb_h->status = CAM_TID_INVALID;
        xpt_done(ccb);
        return;
    }
    if (ccb_h->target_lun > OUR_MAX_SUPPORTED_LUN) {
        ccb_h->status = CAM_LUN_INVALID;
        xpt_done(ccb);
        return;
    }
```

然后分配处理此请求所需的任何数据结构（例如依赖卡的硬件控制块）。如果无法分配，就冻结 SIM 队列，记住我们有一个待处理操作，把 CCB 返回并请 CAM 重新排队。稍后资源可用时，必须通过返回一个状态中带有 `CAM_SIMQ_RELEASE` 位的 ccb 来解冻 SIM 队列。否则，如果一切顺利，把 CCB 与硬件控制块（HCB）链接，并把它标记为已排队。

```c,label=c
    struct xxx_hcb *hcb = allocate_hcb(softc, unit, bus);

    if (hcb == NULL) {
        softc->flags |= RESOURCE_SHORTAGE;
        xpt_freeze_simq(sim, /*count*/1);
        ccb_h->status = CAM_REQUEUE_REQ;
        xpt_done(ccb);
        return;
    }

    hcb->ccb = ccb; ccb_h->ccb_hcb = (void *)hcb;
    ccb_h->status |= CAM_SIM_QUEUED;
```

从 CCB 中提取目标数据放入硬件控制块。检查是否要求我们分配标签，如果是，则生成唯一标签并构建 SCSI 标签消息。SIM 驱动程序还负责与设备协商，设置双方共同支持的最大总线宽度、同步速率和偏移。

```c,label=c
    hcb->target = ccb_h->target_id; hcb->lun = ccb_h->target_lun;
    generate_identify_message(hcb);
    if (ccb_h->tag_action != CAM_TAG_ACTION_NONE)
        generate_unique_tag_message(hcb, ccb_h->tag_action);
    if (!target_negotiated(hcb))
        generate_negotiation_messages(hcb);
```

然后设置 SCSI 命令。根据 CCB 的标志，命令存储可以有多种有趣的指定方式。命令缓冲区可以包含在 CCB 中，也可以是指向它的指针；在后一种情况下，指针可以是物理地址或虚拟地址。由于硬件通常需要物理地址，我们总是把地址转换为物理地址，通常使用 busdma API。

如果请求的是物理地址，返回状态为 `CAM_REQ_INVALID` 的 CCB 是可以的，当前的驱动程序就是这样做的。如有必要，物理地址也可以转换或映射回虚拟地址，但非常痛苦，所以我们不这样做。

```c,label=c
    if (ccb_h->flags & CAM_CDB_POINTER) {
        /* CDB 是指针 */
        if (!(ccb_h->flags & CAM_CDB_PHYS)) {
            /* CDB 指针是虚拟地址 */
            hcb->cmd = vtobus(csio->cdb_io.cdb_ptr);
        } else {
            /* CDB 指针是物理地址 */
            hcb->cmd = csio->cdb_io.cdb_ptr ;
        }
    } else {
        /* CDB 在 ccb 中（缓冲区） */
        hcb->cmd = vtobus(csio->cdb_io.cdb_bytes);
    }
    hcb->cmdlen = csio->cdb_len;
```

现在该设置数据了。同样，根据 CCB 的标志，数据存储可以有多种有趣的指定方式。首先获取数据传输方向。最简单的情况是没有数据要传输：

```c,label=c
    int dir = (ccb_h->flags & CAM_DIR_MASK);

    if (dir == CAM_DIR_NONE)
        goto end_data;
```

然后检查数据是在一个块中还是在分散/聚集列表中，地址是物理的还是虚拟的。SCSI 控制器可能只能处理数量有限、长度有限的块。如果请求触及此限制，则返回错误。我们使用一个特殊函数返回 CCB，以便在一个地方处理 HCB 资源短缺。添加块的函数依赖驱动程序，这里我们不给出详细实现。关于地址转换问题的细节，参见 SCSI 命令（CDB）处理的描述。如果某种变体对特定卡来说太难或无法实现，返回状态 `CAM_REQ_INVALID` 是可以的。实际上，分散/聚集能力目前在 CAM 代码中似乎没有任何地方使用。但至少单个非分散虚拟缓冲区的情况必须实现，CAM 正在积极使用它。

```c,label=c
    int rv;

    initialize_hcb_for_data(hcb);

    if ((!(ccb_h->flags & CAM_SCATTER_VALID)) {
        /* 单个缓冲区 */
        if (!(ccb_h->flags & CAM_DATA_PHYS)) {
            rv = add_virtual_chunk(hcb, csio->data_ptr, csio->dxfer_len, dir);
            }
        } else {
            rv = add_physical_chunk(hcb, csio->data_ptr, csio->dxfer_len, dir);
        }
    } else {
        int i;
        struct bus_dma_segment *segs;
        segs = (struct bus_dma_segment *)csio->data_ptr;

        if ((ccb_h->flags & CAM_SG_LIST_PHYS) != 0) {
            /* SG 列表指针是物理地址 */
            rv = setup_hcb_for_physical_sg_list(hcb, segs, csio->sglist_cnt);
        } else if (!(ccb_h->flags & CAM_DATA_PHYS)) {
            /* SG 缓冲区指针是虚拟地址 */
            for (i = 0; i < csio->sglist_cnt; i++) {
                rv = add_virtual_chunk(hcb, segs[i].ds_addr,
                    segs[i].ds_len, dir);
                if (rv != CAM_REQ_CMP)
                    break;
            }
        } else {
            /* SG 缓冲区指针是物理地址 */
            for (i = 0; i < csio->sglist_cnt; i++) {
                rv = add_physical_chunk(hcb, segs[i].ds_addr,
                    segs[i].ds_len, dir);
                if (rv != CAM_REQ_CMP)
                    break;
            }
        }
    }
    if (rv != CAM_REQ_CMP) {
        /* 我们期望 add_*_chunk() 函数在成功添加块时返回 CAM_REQ_CMP，
         * 在请求太大（字节太多或块太多）时返回 CAM_REQ_TOO_BIG，
         * 在其他问题时返回 CAM_REQ_INVALID
         */
        free_hcb_and_ccb_done(hcb, ccb, rv);
        return;
    }
    end_data:
```

如果为此 CCB 禁用了断开连接，则把此信息传给 hcb：

```c,label=c
    if (ccb_h->flags & CAM_DIS_DISCONNECT)
        hcb_disable_disconnect(hcb);
```

如果控制器能够自行运行 REQUEST SENSE 命令，那么也应把标志 CAM_DIS_AUTOSENSE 的值传给它，以便在 CAM 子系统不希望自动 REQUEST SENSE 时阻止它。

剩下唯一的事情是设置超时，把我们的 hcb 交给硬件并返回，其余将由中断处理程序（或超时处理程序）完成。

```c,label=c
    ccb_h->timeout_ch = timeout(xxx_timeout, (caddr_t) hcb,
        (ccb_h->timeout * hz) / 1000); /* 毫秒转换为滴答 */
    put_hcb_into_hardware_queue(hcb);
    return;
```

下面是一个可能的返回 CCB 的函数实现：

```c,label=c
    static void
    free_hcb_and_ccb_done(struct xxx_hcb *hcb, union ccb *ccb, u_int32_t status)
    {
        struct xxx_softc *softc = hcb->softc;

        ccb->ccb_h.ccb_hcb = 0;
        if (hcb != NULL) {
            untimeout(xxx_timeout, (caddr_t) hcb, ccb->ccb_h.timeout_ch);
            /* 我们即将释放一个 hcb，因此短缺已经结束 */
            if (softc->flags & RESOURCE_SHORTAGE)  {
                softc->flags &= ~RESOURCE_SHORTAGE;
                status |= CAM_RELEASE_SIMQ;
            }
            free_hcb(hcb); /* 也从任何内部列表中移除 hcb */
        }
        ccb->ccb_h.status = status |
            (ccb->ccb_h.status & ~(CAM_STATUS_MASK|CAM_SIM_QUEUED));
        xpt_done(ccb);
    }
```

### 12.5.2. *XPT_RESET_DEV* - 向设备发送 SCSI “BUS DEVICE RESET” 消息 {#_12-5-2-xpt-reset-dev-向设备发送-scsi-bus-device-reset-消息}

CCB 中除头部外不传输任何数据，其中最有趣的参数是 target_id。取决于控制器硬件，可能会像 XPT_SCSI_IO 请求那样构造一个硬件控制块（参见 XPT_SCSI_IO 请求的描述）并发送给控制器；也可能立即编程 SCSI 控制器，把此 RESET 消息发送给设备；或者根本不支持此请求（并返回状态 `CAM_REQ_INVALID`）。此外，请求完成时，必须中止该目标所有已断开的事务（可能在中断例程中进行）。

此外，目标当前的所有协商在重置时都会丢失，因此也可以清理它们。或者可以推迟清理，因为目标无论如何都会在下一次事务时请求重新协商。

### 12.5.3. *XPT_RESET_BUS* - 向 SCSI 总线发送 RESET 信号 {#_12-5-3-xpt-reset-bus-向-scsi-总线发送-reset-信号}

CCB 中不传入任何参数，唯一有趣的参数是由 struct sim 指针指明的 SCSI 总线。

最简单的实现会忘记总线上所有设备的 SCSI 协商，并返回状态 CAM_REQ_CMP。

更恰当的实现还会真正重置 SCSI 总线（可能也重置 SCSI 控制器），并把所有正在处理的 CCB（包括硬件队列中的和已断开的）以状态 CAM_SCSI_BUS_RESET 标记为完成。如下：

```c,label=c
    int targ, lun;
    struct xxx_hcb *h, *hh;
    struct ccb_trans_settings neg;
    struct cam_path *path;

    /* 重置 SCSI 总线可能耗时很长，这种情况下应通过中断或超时
     * 检查其完成。但为简单起见，这里假定它非常快。
     */
    reset_scsi_bus(softc);

    /* 丢弃所有已入队的 CCB */
    for (h = softc->first_queued_hcb; h != NULL; h = hh) {
        hh = h->next;
        free_hcb_and_ccb_done(h, h->ccb, CAM_SCSI_BUS_RESET);
    }

    /* 要报告的干净的协商值 */
    neg.bus_width = 8;
    neg.sync_period = neg.sync_offset = 0;
    neg.valid = (CCB_TRANS_BUS_WIDTH_VALID
        | CCB_TRANS_SYNC_RATE_VALID | CCB_TRANS_SYNC_OFFSET_VALID);

    /* 丢弃所有已断开连接的 CCB 并清理协商 */
    for (targ=0; targ <= OUR_MAX_SUPPORTED_TARGET; targ++) {
        clean_negotiations(softc, targ);

        /* 如有可能，报告事件 */
        if (xpt_create_path(&path, /*periph*/NULL,
                cam_sim_path(sim), targ,
                CAM_LUN_WILDCARD) == CAM_REQ_CMP) {
            xpt_async(AC_TRANSFER_NEG, path, &neg);
            xpt_free_path(path);
        }

        for (lun=0; lun <= OUR_MAX_SUPPORTED_LUN; lun++)
            for (h = softc->first_discon_hcb[targ][lun]; h != NULL; h = hh) {
                hh=h->next;
                free_hcb_and_ccb_done(h, h->ccb, CAM_SCSI_BUS_RESET);
            }
    }

    ccb->ccb_h.status = CAM_REQ_CMP;
    xpt_done(ccb);

    /* 报告事件 */
    xpt_async(AC_BUS_RESET, softc->wpath, NULL);
    return;
```

把 SCSI 总线重置实现为函数可能是个好主意，因为如果出错，超时函数作为最后手段也会复用它。

### 12.5.4. *XPT_ABORT* - 中止指定的 CCB {#_12-5-4-xpt-abort-中止指定的-ccb}

参数通过联合体 ccb 的实例“struct ccb_abort cab”传递。其中唯一的参数字段是：

* *abort_ccb* - 指向要中止的 CCB 的指针

如果不支持中止，就返回状态 CAM_UA_ABORT。这也是最小化实现此调用的简单方式：任何情况下都返回 CAM_UA_ABORT。

困难的方式是认真实现此请求。首先检查中止是否适用于 SCSI 事务：

```c,label=c
    struct ccb *abort_ccb;
    abort_ccb = ccb->cab.abort_ccb;

    if (abort_ccb->ccb_h.func_code != XPT_SCSI_IO) {
        ccb->ccb_h.status = CAM_UA_ABORT;
        xpt_done(ccb);
        return;
    }
```

然后必须在我们的队列中找到这个 CCB。这可以通过遍历我们所有硬件控制块的列表，搜索与这个 CCB 关联的那个来完成：

```c,label=c
    struct xxx_hcb *hcb, *h;

    hcb = NULL;

    /* 我们假定 softc->first_hcb 是与这条总线关联的所有 HCB 列表的头部，
     * 包括已入队等待处理的、正在由硬件处理的以及已断开连接的。
     */
    for (h = softc->first_hcb; h != NULL; h = h->next) {
        if (h->ccb == abort_ccb) {
            hcb = h;
            break;
        }
    }

    if (hcb == NULL) {
        /* 我们的队列中没有此 CCB */
        ccb->ccb_h.status = CAM_PATH_INVALID;
        xpt_done(ccb);
        return;
    }

    hcb=found_hcb;
```

现在我们查看 HCB 当前的处理状态。它可能正坐在队列中等待发送到 SCSI 总线，正在被传输，已断开连接等待命令结果，或实际上已由硬件完成但尚未由软件标记为完成。为确保不与硬件发生竞态，我们把 HCB 标记为正在中止，这样如果该 HCB 即将被发送到 SCSI 总线，SCSI 控制器将看到此标志并跳过它。

```c,label=c
    int hstatus;

    /* 以函数形式展示，以防需要特殊操作才能让硬件
     * 看到此标志
     */
    set_hcb_flags(hcb, HCB_BEING_ABORTED);

    abort_again:

    hstatus = get_hcb_status(hcb);
    switch (hstatus) {
    case HCB_SITTING_IN_QUEUE:
        remove_hcb_from_hardware_queue(hcb);
        /* FALLTHROUGH */
    case HCB_COMPLETED:
        /* 这是简单的情况 */
        free_hcb_and_ccb_done(hcb, abort_ccb, CAM_REQ_ABORTED);
        break;
```

如果 CCB 正在被传输，我们希望以某种依赖硬件的方式向 SCSI 控制器发出信号，表示我们要中止当前传输。SCSI 控制器会设置 SCSI ATTENTION 信号，并在目标响应时发送 ABORT 消息。我们还重置超时，确保目标不会永远睡眠。如果命令没有在合理时间（例如 10 秒）内被中止，超时例程将继续重置整个 SCSI 总线。由于命令会在合理时间内被中止，我们现在可以只把中止请求作为成功完成返回，并把被中止的 CCB 标记为已中止（但尚未标记为完成）。

```c,label=c
    case HCB_BEING_TRANSFERRED:
        untimeout(xxx_timeout, (caddr_t) hcb, abort_ccb->ccb_h.timeout_ch);
        abort_ccb->ccb_h.timeout_ch =
            timeout(xxx_timeout, (caddr_t) hcb, 10 * hz);
        abort_ccb->ccb_h.status = CAM_REQ_ABORTED;
        /* 请求控制器中止该 HCB，然后产生
         * 一个中断并停止
         */
        if (signal_hardware_to_abort_hcb_and_stop(hcb) < 0) {
            /* 糟糕，我们输掉了与硬件的竞态，此事务
             * 在我们中止它之前已经离开总线，再试一次 */
            goto abort_again;
        }

        break;
```

如果 CCB 在已断开列表中，则把它设置为中止请求，并重新排到硬件队列前端。重置超时并报告中止请求已完成。

```c,label=c
    case HCB_DISCONNECTED:
        untimeout(xxx_timeout, (caddr_t) hcb, abort_ccb->ccb_h.timeout_ch);
        abort_ccb->ccb_h.timeout_ch =
            timeout(xxx_timeout, (caddr_t) hcb, 10 * hz);
        put_abort_message_into_hcb(hcb);
        put_hcb_at_the_front_of_hardware_queue(hcb);
        break;
    }
    ccb->ccb_h.status = CAM_REQ_CMP;
    xpt_done(ccb);
    return;
```

ABORT 请求就这些，不过还有一个问题。由于 ABORT 消息会清理某个 LUN 上所有进行中的事务，我们必须把该 LUN 上所有其他活动事务标记为已中止。这应在事务被中止后，在中断例程中完成。

把 CCB 中止实现为函数可能是个相当好的主意，这样如果 I/O 事务超时，就可以复用此函数。唯一的区别是超时的事务会为超时的请求返回状态 CAM_CMD_TIMEOUT。那么 XPT_ABORT 分支就会很小，如下：

```c,label=c
    case XPT_ABORT:
        struct ccb *abort_ccb;
        abort_ccb = ccb->cab.abort_ccb;

        if (abort_ccb->ccb_h.func_code != XPT_SCSI_IO) {
            ccb->ccb_h.status = CAM_UA_ABORT;
            xpt_done(ccb);
            return;
        }
        if (xxx_abort_ccb(abort_ccb, CAM_REQ_ABORTED) < 0)
            /* 我们的队列中没有此 CCB */
            ccb->ccb_h.status = CAM_PATH_INVALID;
        else
            ccb->ccb_h.status = CAM_REQ_CMP;
        xpt_done(ccb);
        return;
```

### 12.5.5. *XPT_SET_TRAN_SETTINGS* - 显式设置 SCSI 传输设置的值 {#_12-5-5-xpt-set-tran-settings-显式设置-scsi-传输设置的值}

参数通过联合体 ccb 的实例“struct ccb_trans_setting cts”传递：

* *valid* - 显示应更新哪些设置的位掩码：
  * *CCB_TRANS_SYNC_RATE_VALID* - 同步传输速率
  * *CCB_TRANS_SYNC_OFFSET_VALID* - 同步偏移
  * *CCB_TRANS_BUS_WIDTH_VALID* - 总线宽度
  * *CCB_TRANS_DISC_VALID* - 设置启用/禁用断开连接
  * *CCB_TRANS_TQ_VALID* - 设置启用/禁用标签排队
* *flags* - 由两部分组成：二进制参数和子操作的标识。二进制参数是：
  * *CCB_TRANS_DISC_ENB* - 启用断开连接
  * *CCB_TRANS_TAG_ENB* - 启用标签排队
* 子操作是：
  * *CCB_TRANS_CURRENT_SETTINGS* - 更改当前协商
  * *CCB_TRANS_USER_SETTINGS* - 记住期望的用户值
  * sync_period、sync_offset - 不言自明，如果 sync_offset==0 则请求异步模式
  * bus_width - 总线宽度，以位计（不是字节）

支持两组协商参数：用户设置和当前设置。用户设置在 SIM 驱动程序中用得并不多，它主要只是一块内存，供上层存储（并在以后取回）其对参数的设想。设置用户参数不会导致重新协商传输速率。但当 SCSI 控制器进行协商时，绝不能设置高于用户参数的值，因此它本质上是上界。

当前设置，顾名思义，就是当前的。更改它们意味着参数必须在下次传输时重新协商。同样，这些“新的当前设置”并不要求强制施加于设备，它们只是用作协商的起点。此外，它们必须受 SCSI 控制器的实际能力限制：例如，如果 SCSI 控制器是 8 位总线，而请求设置 16 位宽传输，则在发送给设备之前必须把此参数静默截断为 8 位传输。

一个注意事项是：总线宽度和同步参数是按目标的，而断开连接和标签启用参数是按 LUN 的。

推荐的实现是保留三组协商（总线宽度和同步传输）参数：

* *user* - 用户设置，如上
* *current* - 实际生效的设置
* *goal* - 通过设置“current”参数所请求的设置

代码大致如下：

```c,label=c
    struct ccb_trans_settings *cts;
    int targ, lun;
    int flags;

    cts = &ccb->cts;
    targ = ccb_h->target_id;
    lun = ccb_h->target_lun;
    flags = cts->flags;
    if (flags & CCB_TRANS_USER_SETTINGS) {
        if (flags & CCB_TRANS_SYNC_RATE_VALID)
            softc->user_sync_period[targ] = cts->sync_period;
        if (flags & CCB_TRANS_SYNC_OFFSET_VALID)
            softc->user_sync_offset[targ] = cts->sync_offset;
        if (flags & CCB_TRANS_BUS_WIDTH_VALID)
            softc->user_bus_width[targ] = cts->bus_width;

        if (flags & CCB_TRANS_DISC_VALID) {
            softc->user_tflags[targ][lun] &= ~CCB_TRANS_DISC_ENB;
            softc->user_tflags[targ][lun] |= flags & CCB_TRANS_DISC_ENB;
        }
        if (flags & CCB_TRANS_TQ_VALID) {
            softc->user_tflags[targ][lun] &= ~CCB_TRANS_TQ_ENB;
            softc->user_tflags[targ][lun] |= flags & CCB_TRANS_TQ_ENB;
        }
    }
    if (flags & CCB_TRANS_CURRENT_SETTINGS) {
        if (flags & CCB_TRANS_SYNC_RATE_VALID)
            softc->goal_sync_period[targ] =
                max(cts->sync_period, OUR_MIN_SUPPORTED_PERIOD);
        if (flags & CCB_TRANS_SYNC_OFFSET_VALID)
            softc->goal_sync_offset[targ] =
                min(cts->sync_offset, OUR_MAX_SUPPORTED_OFFSET);
        if (flags & CCB_TRANS_BUS_WIDTH_VALID)
            softc->goal_bus_width[targ] = min(cts->bus_width, OUR_BUS_WIDTH);

        if (flags & CCB_TRANS_DISC_VALID) {
            softc->current_tflags[targ][lun] &= ~CCB_TRANS_DISC_ENB;
            softc->current_tflags[targ][lun] |= flags & CCB_TRANS_DISC_ENB;
        }
        if (flags & CCB_TRANS_TQ_VALID) {
            softc->current_tflags[targ][lun] &= ~CCB_TRANS_TQ_ENB;
            softc->current_tflags[targ][lun] |= flags & CCB_TRANS_TQ_ENB;
        }
    }
    ccb->ccb_h.status = CAM_REQ_CMP;
    xpt_done(ccb);
    return;
```

然后，当下一个 I/O 请求被处理时，它会检查是否需要重新协商，例如调用函数 target_negotiated(hcb)。它可以这样实现：

```c,label=c
    int
    target_negotiated(struct xxx_hcb *hcb)
    {
        struct softc *softc = hcb->softc;
        int targ = hcb->targ;

        if (softc->current_sync_period[targ] != softc->goal_sync_period[targ]
        || softc->current_sync_offset[targ] != softc->goal_sync_offset[targ]
        || softc->current_bus_width[targ] != softc->goal_bus_width[targ])
            return 0; /* FALSE */
        else
            return 1; /* TRUE */
    }
```

值重新协商之后，结果值必须同时赋给 current 和 goal 参数，这样对以后的 I/O 事务，current 和 goal 参数将相同，`target_negotiated()` 将返回 TRUE。卡被初始化时（在 `xxx_attach()` 中），当前协商值必须初始化为窄异步模式，goal 和 current 值必须初始化为控制器支持的最大值。

### 12.5.6. *XPT_GET_TRAN_SETTINGS* - 获取 SCSI 传输设置的值 {#_12-5-6-xpt-get-tran-settings-获取-scsi-传输设置的值}

此操作是 XPT_SET_TRAN_SETTINGS 的逆操作。按标志 CCB_TRANS_CURRENT_SETTINGS 或 CCB_TRANS_USER_SETTINGS 的要求填充 CCB 实例“struct ccb_trans_setting cts”的数据（如果两个标志都设置，则现有驱动程序返回当前设置）。设置 valid 字段中的所有位。

### 12.5.7. *XPT_CALC_GEOMETRY* - 计算磁盘的逻辑（BIOS）几何参数 {#_12-5-7-xpt-calc-geometry-计算磁盘的逻辑-bios-几何参数}

参数通过联合体 ccb 的实例“struct ccb_calc_geometry ccg”传递：

* *block_size* - 输入，块（即扇区）大小（字节）
* *volume_size* - 输入，卷大小（字节）
* *cylinders* - 输出，逻辑柱面数
* *heads* - 输出，逻辑磁头数
* *secs_per_track* - 输出，每磁道逻辑扇区数

如果返回的几何参数与 SCSI 控制器 BIOS 认为的差异足够大，且此 SCSI 控制器上的磁盘被用作引导盘，系统可能无法引导。取自 aic7xxx 驱动程序的典型计算示例如下：

```c,label=c
    struct    ccb_calc_geometry *ccg;
    u_int32_t size_mb;
    u_int32_t secs_per_cylinder;
    int   extended;

    ccg = &ccb->ccg;
    size_mb = ccg->volume_size
        / ((1024L * 1024L) / ccg->block_size);
    extended = check_cards_EEPROM_for_extended_geometry(softc);

    if (size_mb > 1024 && extended) {
        ccg->heads = 255;
        ccg->secs_per_track = 63;
    } else {
        ccg->heads = 64;
        ccg->secs_per_track = 32;
    }
    secs_per_cylinder = ccg->heads * ccg->secs_per_track;
    ccg->cylinders = ccg->volume_size / secs_per_cylinder;
    ccb->ccb_h.status = CAM_REQ_CMP;
    xpt_done(ccb);
    return;
```

这给出了总体思路，确切计算取决于特定 BIOS 的特殊行为。如果 BIOS 无法在 EEPROM 中设置“扩展转换”标志，通常应假定该标志等于 1。其他常见的几何参数有：

```ini,label=ini
    128 heads, 63 sectors - Symbios controllers
    16 heads, 63 sectors - old controllers
```

有些系统 BIOS 和 SCSI BIOS 会互相争斗，胜负不一。例如，Symbios 875/895 SCSI 与 Phoenix BIOS 的组合在上电后给出 128/63 的几何参数，而在硬重置或软重启后给出 255/63。

### 12.5.8. *XPT_PATH_INQ* - 路径查询，即获取 SIM 驱动程序和 SCSI 控制器（也称为 HBA - Host Bus Adapter，主机总线适配器）的属性 {#_12-5-8-xpt-path-inq-路径查询-即获取-sim-驱动程序和-scsi-控制器-也称为-hba-host-bus-adapter-主机总线适配器-的属性}

属性通过联合体 ccb 的实例“struct ccb_pathinq cpi”返回：

* version_num - SIM 驱动程序版本号，现在所有驱动程序都使用 1
* hba_inquiry - 控制器支持的特性位掩码：
  * PI_MDP_ABLE - 支持 MDP 消息（SCSI3 的某个东西？）
  * PI_WIDE_32 - 支持 32 位宽 SCSI
  * PI_WIDE_16 - 支持 16 位宽 SCSI
  * PI_SDTR_ABLE - 可以协商同步传输速率
  * PI_LINKED_CDB - 支持链接命令
  * PI_TAG_ABLE - 支持标签命令
  * PI_SOFT_RST - 支持软重置替代方案（在同一 SCSI 总线内，硬重置和软重置互斥）
* target_sprt - 目标模式支持的标志，不支持则为 0
* hba_misc - 控制器的其他特性：
  * PIM_SCANHILO - 总线从高 ID 扫描到低 ID
  * PIM_NOREMOVE - 可移动设备不纳入扫描
  * PIM_NOINITIATOR - 不支持发起者角色
  * PIM_NOBUSRESET - 用户已禁用初始 BUS RESET
* hba_eng_cnt - 神秘的 HBA 引擎计数，与压缩有关，现在总是设为 0
* vuhba_flags - 厂商特有的标志，现在未使用
* max_target - 支持的最大目标 ID（8 位总线为 7，16 位总线为 15，光纤通道为 127）
* max_lun - 支持的最大 LUN ID（较旧的 SCSI 控制器为 7，较新的为 63）
* async_flags - 已安装的异步处理程序的位掩码，现在未使用
* hpath_id - 子系统中最高的路径 ID，现在未使用
* unit_number - 控制器单元号，cam_sim_unit(sim)
* bus_id - 总线号，cam_sim_bus(sim)
* initiator_id - 控制器自身的 SCSI ID
* base_transfer_speed - 异步窄传输的标称传输速度（KB/s），对于 SCSI 等于 3300
* sim_vid - SIM 驱动程序的厂商 ID，以零结尾的字符串，最大长度 SIM_IDLEN（含结尾的零）
* hba_vid - SCSI 控制器的厂商 ID，以零结尾的字符串，最大长度 HBA_IDLEN（含结尾的零）
* dev_name - 设备驱动程序名，以零结尾的字符串，最大长度 DEV_IDLEN（含结尾的零），等于 cam_sim_name(sim)

设置字符串字段的推荐方式是使用 strncpy，例如：

```c,label=c
    strncpy(cpi->dev_name, cam_sim_name(sim), DEV_IDLEN);
```

设置好这些值后，把状态设为 CAM_REQ_CMP 并把 CCB 标记为完成。

## 12.6. 轮询 xxx_poll {#_12-6-轮询-xxx-poll}

```c,label=c
static void xxx_poll(struct cam_sim *);
```

poll 函数用于在中断子系统不工作时（例如系统已崩溃并正在生成系统转储时）模拟中断。CAM 子系统在调用 poll 例程之前设置正确的中断级别。因此它只需调用中断例程（或者反过来，poll 例程可能执行实际操作，中断例程只是调用 poll 例程）。那为什么还要单独一个函数？这与不同的调用约定有关。`xxx_poll` 例程以 struct cam_sim 指针为参数，而按常见约定，PCI 中断例程得到指向 struct `xxx_softc` 的指针，ISA 中断例程只得到设备单元号。因此 poll 例程通常如下：

```c,label=c
static void
xxx_poll(struct cam_sim *sim)
{
    xxx_intr((struct xxx_softc *)cam_sim_softc(sim)); /* 用于 PCI 设备 */
}
```

或

```c,label=c
static void
xxx_poll(struct cam_sim *sim)
{
    xxx_intr(cam_sim_unit(sim)); /* 用于 ISA 设备 */
}
```

## 12.7. 异步事件 {#_12-7-异步事件}

如果已设置异步事件回调，则应定义回调函数。

```c,label=c
static void
ahc_async(void *callback_arg, u_int32_t code, struct cam_path *path, void *arg)
```

* callback_arg - 注册回调时提供的值
* code - 标识事件类型
* path - 标识事件适用的设备
* arg - 事件特定的参数

对单一事件类型 AC_LOST_DEVICE 的实现如下：

```c,label=c
    struct xxx_softc *softc;
    struct cam_sim *sim;
    int targ;
    struct ccb_trans_settings neg;

    sim = (struct cam_sim *)callback_arg;
    softc = (struct xxx_softc *)cam_sim_softc(sim);
    switch (code) {
    case AC_LOST_DEVICE:
        targ = xpt_path_target_id(path);
        if (targ <= OUR_MAX_SUPPORTED_TARGET) {
            clean_negotiations(softc, targ);
            /* 向 CAM 发送指示 */
            neg.bus_width = 8;
            neg.sync_period = neg.sync_offset = 0;
            neg.valid = (CCB_TRANS_BUS_WIDTH_VALID
                | CCB_TRANS_SYNC_RATE_VALID | CCB_TRANS_SYNC_OFFSET_VALID);
            xpt_async(AC_TRANSFER_NEG, path, &neg);
        }
        break;
    default:
        break;
    }
```

## 12.8. 中断 {#_12-8-中断}

中断例程的确切类型取决于 SCSI 控制器所连接的外设总线类型（PCI、ISA 等）。

SIM 驱动程序的中断例程运行在中断级别 splcam。因此在驱动程序中应使用 `splcam()` 在中断例程和驱动程序其余部分之间同步活动（对多处理器感知的驱动程序来说事情更有意思，但这里忽略这种情况）。本文档中的伪代码乐呵呵地忽略了同步问题。真实代码不能忽略它们。一种简单的做法是在其他例程入口处调用 `splcam()`，返回时恢复，从而用一个大的临界区保护它们。为确保中断级别总能被恢复，可以定义一个包装函数，例如：

```c,label=c
    static void
    xxx_action(struct cam_sim *sim, union ccb *ccb)
    {
        int s;
        s = splcam();
        xxx_action1(sim, ccb);
        splx(s);
    }

    static void
    xxx_action1(struct cam_sim *sim, union ccb *ccb)
    {
        ... 处理请求 ...
    }
```

这种方法简单而健壮，但问题是中断可能被阻塞相当长时间，这会对系统性能产生负面影响。另一方面，`spl()` 系列函数开销相当大，因此大量很小的临界区可能也不好。

中断例程处理的条件及其细节很大程度上取决于硬件。我们考虑一组“典型”条件。

首先检查总线上是否遇到 SCSI 重置（可能由同一 SCSI 总线上的另一个 SCSI 控制器引起）。如果是，则丢弃所有已入队和已断开连接的请求，报告事件并重新初始化我们的 SCSI 控制器。重要的是，在此初始化期间控制器不能再次发出重置，否则同一 SCSI 总线上的两个控制器可能永远互相重置。致命的控制器错误/挂起可以在同一处处理，但可能还需要向 SCSI 总线发送 RESET 信号，以重置与 SCSI 设备的连接状态。

```c,label=c
    int fatal=0;
    struct ccb_trans_settings neg;
    struct cam_path *path;

    if (detected_scsi_reset(softc)
    || (fatal = detected_fatal_controller_error(softc))) {
        int targ, lun;
        struct xxx_hcb *h, *hh;

        /* 丢弃所有已入队的 CCB */
        for(h = softc->first_queued_hcb; h != NULL; h = hh) {
            hh = h->next;
            free_hcb_and_ccb_done(h, h->ccb, CAM_SCSI_BUS_RESET);
        }

        /* 要报告的干净的协商值 */
        neg.bus_width = 8;
        neg.sync_period = neg.sync_offset = 0;
        neg.valid = (CCB_TRANS_BUS_WIDTH_VALID
            | CCB_TRANS_SYNC_RATE_VALID | CCB_TRANS_SYNC_OFFSET_VALID);

        /* 丢弃所有已断开连接的 CCB 并清理协商 */
        for (targ=0; targ <= OUR_MAX_SUPPORTED_TARGET; targ++) {
            clean_negotiations(softc, targ);

            /* 如有可能，报告事件 */
            if (xpt_create_path(&path, /*periph*/NULL,
                    cam_sim_path(sim), targ,
                    CAM_LUN_WILDCARD) == CAM_REQ_CMP) {
                xpt_async(AC_TRANSFER_NEG, path, &neg);
                xpt_free_path(path);
            }

            for (lun=0; lun <= OUR_MAX_SUPPORTED_LUN; lun++)
                for (h = softc->first_discon_hcb[targ][lun]; h != NULL; h = hh) {
                    hh=h->next;
                    if (fatal)
                        free_hcb_and_ccb_done(h, h->ccb, CAM_UNREC_HBA_ERROR);
                    else
                        free_hcb_and_ccb_done(h, h->ccb, CAM_SCSI_BUS_RESET);
                }
        }

        /* 报告事件 */
        xpt_async(AC_BUS_RESET, softc->wpath, NULL);

        /* 重新初始化可能耗时很长，这种情况下应通过另一个中断
         * 通知其完成，或在超时时检查 - 但为简单起见，这里假定
         * 它真的很快
         */
        if (!fatal) {
            reinitialize_controller_without_scsi_reset(softc);
        } else {
            reinitialize_controller_with_scsi_reset(softc);
        }
        schedule_next_hcb(softc);
        return;
    }
```

如果中断不是由控制器范围的条件引起，那么大概是当前硬件控制块出了问题。取决于硬件，可能还有其他与 HCB 无关的事件，这里不考虑。然后分析这个 HCB 发生了什么：

```c,label=c
    struct xxx_hcb *hcb, *h, *hh;
    int hcb_status, scsi_status;
    int ccb_status;
    int targ;
    int lun_to_freeze;

    hcb = get_current_hcb(softc);
    if (hcb == NULL) {
        /* 要么是杂散中断，要么出了很严重的问题
         * 要么这是依赖硬件的东西
         */
        handle as necessary;
        return;
    }

    targ = hcb->target;
    hcb_status = get_status_of_current_hcb(softc);
```

首先检查 HCB 是否已完成，如果完成则检查返回的 SCSI 状态。

```c,label=c
    if (hcb_status == COMPLETED) {
        scsi_status = get_completion_status(hcb);
```

然后查看该状态是否与 REQUEST SENSE 命令有关，如果是，则以简单方式处理。

```c,label=c
        if (hcb->flags & DOING_AUTOSENSE) {
            if (scsi_status == GOOD) { /* autosense 成功 */
                hcb->ccb->ccb_h.status |= CAM_AUTOSNS_VALID;
                free_hcb_and_ccb_done(hcb, hcb->ccb, CAM_SCSI_STATUS_ERROR);
            } else {
        autosense_failed:
                free_hcb_and_ccb_done(hcb, hcb->ccb, CAM_AUTOSENSE_FAIL);
            }
            schedule_next_hcb(softc);
            return;
        }
```

否则命令本身已完成，更仔细地关注细节。如果没有为此 CCB 禁用自动 sense，且命令因 sense 数据而失败，则运行 REQUEST SENSE 命令以接收该数据。

```c,label=c
        hcb->ccb->csio.scsi_status = scsi_status;
        calculate_residue(hcb);

        if ((hcb->ccb->ccb_h.flags & CAM_DIS_AUTOSENSE)==0
        && (scsi_status == CHECK_CONDITION
                || scsi_status == COMMAND_TERMINATED)) {
            /* 启动自动 SENSE */
            hcb->flags |= DOING_AUTOSENSE;
            setup_autosense_command_in_hcb(hcb);
            restart_current_hcb(softc);
            return;
        }
        if (scsi_status == GOOD)
            free_hcb_and_ccb_done(hcb, hcb->ccb, CAM_REQ_CMP);
        else
            free_hcb_and_ccb_done(hcb, hcb->ccb, CAM_SCSI_STATUS_ERROR);
        schedule_next_hcb(softc);
        return;
    }
```

一种典型情况是协商事件：从 SCSI 目标收到协商消息（作为对我们协商尝试的应答，或由目标主动发起），或者目标无法协商（拒绝我们的协商消息或不作回答）。

```c,label=c
    switch (hcb_status) {
    case TARGET_REJECTED_WIDE_NEG:
        /* 回退到 8 位总线 */
        softc->current_bus_width[targ] = softc->goal_bus_width[targ] = 8;
        /* 报告事件 */
        neg.bus_width = 8;
        neg.valid = CCB_TRANS_BUS_WIDTH_VALID;
        xpt_async(AC_TRANSFER_NEG, hcb->ccb.ccb_h.path_id, &neg);
        continue_current_hcb(softc);
        return;
    case TARGET_ANSWERED_WIDE_NEG:
        {
            int wd;

            wd = get_target_bus_width_request(softc);
            if (wd <= softc->goal_bus_width[targ]) {
                /* 回答可接受 */
                softc->current_bus_width[targ] =
                softc->goal_bus_width[targ] = neg.bus_width = wd;

                /* 报告事件 */
                neg.valid = CCB_TRANS_BUS_WIDTH_VALID;
                xpt_async(AC_TRANSFER_NEG, hcb->ccb.ccb_h.path_id, &neg);
            } else {
                prepare_reject_message(hcb);
            }
        }
        continue_current_hcb(softc);
        return;
    case TARGET_REQUESTED_WIDE_NEG:
        {
            int wd;

            wd = get_target_bus_width_request(softc);
            wd = min (wd, OUR_BUS_WIDTH);
            wd = min (wd, softc->user_bus_width[targ]);

            if (wd != softc->current_bus_width[targ]) {
                /* 总线宽度已改变 */
                softc->current_bus_width[targ] =
                softc->goal_bus_width[targ] = neg.bus_width = wd;

                /* 报告事件 */
                neg.valid = CCB_TRANS_BUS_WIDTH_VALID;
                xpt_async(AC_TRANSFER_NEG, hcb->ccb.ccb_h.path_id, &neg);
            }
            prepare_width_nego_rsponse(hcb, wd);
        }
        continue_current_hcb(softc);
        return;
    }
```

然后以与之前同样简单的方式处理 auto-sense 期间可能发生的任何错误。否则再次仔细查看细节。

```c,label=c
    if (hcb->flags & DOING_AUTOSENSE)
        goto autosense_failed;

    switch (hcb_status) {
```

我们考虑的下一个事件是意外断开连接。在 ABORT 或 BUS DEVICE RESET 消息之后这被视为正常，其他情况下则是异常。

```c,label=c
    case UNEXPECTED_DISCONNECT:
        if (requested_abort(hcb)) {
            /* abort 会影响该 target+LUN 上的所有命令，因此
             * 也把该 target+LUN 上所有已断开连接的 HCB 标记为已中止
             */
            for (h = softc->first_discon_hcb[hcb->target][hcb->lun];
                    h != NULL; h = hh) {
                hh=h->next;
                free_hcb_and_ccb_done(h, h->ccb, CAM_REQ_ABORTED);
            }
            ccb_status = CAM_REQ_ABORTED;
        } else if (requested_bus_device_reset(hcb)) {
            int lun;

            /* reset 会影响该目标上的所有命令，因此
             * 把该 target+LUN 上所有已断开连接的 HCB 标记为已重置
             */

            for (lun=0; lun <= OUR_MAX_SUPPORTED_LUN; lun++)
                for (h = softc->first_discon_hcb[hcb->target][lun];
                        h != NULL; h = hh) {
                    hh=h->next;
                    free_hcb_and_ccb_done(h, h->ccb, CAM_SCSI_BUS_RESET);
                }

            /* 发送事件 */
            xpt_async(AC_SENT_BDR, hcb->ccb->ccb_h.path_id, NULL);

            /* 这就是 CAM_RESET_DEV 请求本身，它已完成 */
            ccb_status = CAM_REQ_CMP;
        } else {
            calculate_residue(hcb);
            ccb_status = CAM_UNEXP_BUSFREE;
            /* 请求后续代码冻结队列 */
            hcb->ccb->ccb_h.status |= CAM_DEV_QFRZN;
            lun_to_freeze = hcb->lun;
        }
        break;
```

如果目标拒绝接受标签，我们通知 CAM 并返回该 LUN 的所有命令：

```c,label=c
    case TAGS_REJECTED:
        /* 报告事件 */
        neg.flags = 0 & ~CCB_TRANS_TAG_ENB;
        neg.valid = CCB_TRANS_TQ_VALID;
        xpt_async(AC_TRANSFER_NEG, hcb->ccb.ccb_h.path_id, &neg);

        ccb_status = CAM_MSG_REJECT_REC;
        /* 请求后续代码冻结队列 */
        hcb->ccb->ccb_h.status |= CAM_DEV_QFRZN;
        lun_to_freeze = hcb->lun;
        break;
```

然后检查若干其他条件，处理基本上限于设置 CCB 状态：

```c,label=c
    case SELECTION_TIMEOUT:
        ccb_status = CAM_SEL_TIMEOUT;
        /* 请求后续代码冻结队列 */
        hcb->ccb->ccb_h.status |= CAM_DEV_QFRZN;
        lun_to_freeze = CAM_LUN_WILDCARD;
        break;
    case PARITY_ERROR:
        ccb_status = CAM_UNCOR_PARITY;
        break;
    case DATA_OVERRUN:
    case ODD_WIDE_TRANSFER:
        ccb_status = CAM_DATA_RUN_ERR;
        break;
    default:
        /* 所有其他错误以通用方式处理 */
        ccb_status = CAM_REQ_CMP_ERR;
        /* 请求后续代码冻结队列 */
        hcb->ccb->ccb_h.status |= CAM_DEV_QFRZN;
        lun_to_freeze = CAM_LUN_WILDCARD;
        break;
    }
```

然后检查错误是否严重到足以冻结输入队列直到它被处理，如果是则这样做：

```c,label=c
    if (hcb->ccb->ccb_h.status & CAM_DEV_QFRZN) {
        /* 冻结队列 */
        xpt_freeze_devq(ccb->ccb_h.path, /*count*/1);

        /* 把所有该 target/LUN 的命令重新排队回 CAM */

        for (h = softc->first_queued_hcb; h != NULL; h = hh) {
            hh = h->next;

            if (targ == h->targ
            && (lun_to_freeze == CAM_LUN_WILDCARD || lun_to_freeze == h->lun))
                free_hcb_and_ccb_done(h, h->ccb, CAM_REQUEUE_REQ);
        }
    }
    free_hcb_and_ccb_done(hcb, hcb->ccb, ccb_status);
    schedule_next_hcb(softc);
    return;
```

通用中断处理到此结束，尽管特定控制器可能需要一些补充。

## 12.9. 错误汇总 {#_12-9-错误汇总}

执行 I/O 请求时可能出很多问题。错误原因可以通过 CCB 状态非常详细地报告。本文档各处散布着用法示例。为完整起见，下面是典型错误条件下建议响应的汇总：

* *CAM_RESRC_UNAVAIL* - 某些资源暂时不可用，且 SIM 驱动程序无法在其可用时生成事件。这类资源的一个例子是某些控制器内部硬件资源，控制器在其可用时不会产生中断。
* *CAM_UNCOR_PARITY* - 发生了未恢复的奇偶校验错误
* *CAM_DATA_RUN_ERR* - 数据溢出或意外的数据阶段（方向与 CAM_DIR_MASK 中指定的相反）或宽传输的传输长度为奇数
* *CAM_SEL_TIMEOUT* - 发生选择超时（目标无响应）
* *CAM_CMD_TIMEOUT* - 发生命令超时（超时函数运行了）
* *CAM_SCSI_STATUS_ERROR* - 设备返回错误
* *CAM_AUTOSENSE_FAIL* - 设备返回错误且 REQUEST SENSE COMMAND 失败
* *CAM_MSG_REJECT_REC* - 收到 MESSAGE REJECT 消息
* *CAM_SCSI_BUS_RESET* - 收到 SCSI 总线重置
* *CAM_REQ_CMP_ERR* - 发生了“不可能”的 SCSI 阶段，或其他同样奇怪的情况，或只是没有更多细节时的通用错误
* *CAM_UNEXP_BUSFREE* - 发生意外断开连接
* *CAM_BDR_SENT* - 已向目标发送 BUS DEVICE RESET 消息
* *CAM_UNREC_HBA_ERROR* - 不可恢复的主机总线适配器错误
* *CAM_REQ_TOO_BIG* - 请求对此控制器来说太大
* *CAM_REQUEUE_REQ* - 此请求应重新排队以保持事务顺序。这通常发生在 SIM 识别出应冻结队列的错误，并且必须把该目标其他已在 sim 层排队的请求放回 XPT 队列时。这类错误的典型情况是选择超时、命令超时等类似条件。在这种情况下，出问题的命令返回表示错误的状态，而其他尚未发送到总线的命令则被重新排队。
* *CAM_LUN_INVALID* - SCSI 控制器不支持请求中的 LUN ID
* *CAM_TID_INVALID* - SCSI 控制器不支持请求中的目标 ID

## 12.10. 超时处理 {#_12-10-超时处理}

当 HCB 的超时到期时，应中止该请求，就像 XPT_ABORT 请求一样。唯一的区别是中止请求返回的状态应为 CAM_CMD_TIMEOUT，而不是 CAM_REQ_ABORTED（这就是为什么中止的实现最好做成函数）。但还有一个可能的问题：如果中止请求本身卡住了怎么办？在这种情况下应重置 SCSI 总线，就像 XPT_RESET_BUS 请求一样（把它实现为从两处调用的函数这一想法在这里同样适用）。此外，如果设备重置请求卡住，我们也应重置整个 SCSI 总线。因此，超时函数最终大致如下：

```c,label=c
static void
xxx_timeout(void *arg)
{
    struct xxx_hcb *hcb = (struct xxx_hcb *)arg;
    struct xxx_softc *softc;
    struct ccb_hdr *ccb_h;

    softc = hcb->softc;
    ccb_h = &hcb->ccb->ccb_h;

    if (hcb->flags & HCB_BEING_ABORTED || ccb_h->func_code == XPT_RESET_DEV) {
        xxx_reset_bus(softc);
    } else {
        xxx_abort_ccb(hcb->ccb, CAM_CMD_TIMEOUT);
    }
}
```

当我们中止一个请求时，同一 target/LUN 上所有其他已断开连接的请求也会被中止。于是产生一个问题：应把它们以状态 CAM_REQ_ABORTED 还是 CAM_CMD_TIMEOUT 返回？当前的驱动程序使用 CAM_CMD_TIMEOUT。这似乎是合乎逻辑的，因为如果一个请求超时了，那么设备可能真的出了严重问题，即使不去打扰它们，它们自己也会超时。
