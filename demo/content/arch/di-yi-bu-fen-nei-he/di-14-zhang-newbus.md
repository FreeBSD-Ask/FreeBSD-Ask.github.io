+++
title = "第 14 章 Newbus"
template = "page.html"
weight = 20
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-14-zhang-newbus.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-14-zhang-newbus"
edit_path = "di-yi-bu-fen-nei-he/di-14-zhang-newbus.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 13 章 USB 设备", path = "@/arch/di-yi-bu-fen-nei-he/di-13-zhang-usb-she-bei.md" }
next = { title = "第 15 章 声音子系统", path = "@/arch/di-yi-bu-fen-nei-he/di-15-zhang-sheng-yin-zi-xi-tong.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 14 章 Newbus\n第 14 章 Newbus { 第 14 章 newbus} 特别感谢 Matthew N. Dodd、Warner Losh、Bill Paul、Doug Rabson、Mike Smith、Peter Wemm 和 Scott Long。 本章详细介绍 Newbus 设备框架。 14.1. 设备驱动程序 { 14 1 设备驱动程序} 14.1.1. 设备驱动程序的目的 { 14 1 1 设备驱动程序的目的} 设备驱动程序是软件组件，在内核对外设（例如磁盘、网络适配器）的通用视图与该外设的实际实现之间提供接口。 设备驱动程序接口（DDI） 是内核与设备驱动程序组件之间定义好的接口。 14.1.2. 设备驱动程序的类型 { 14 1 2 设备驱动程序的类型} 在 UNIX®（因而也包括 FreeBSD）中，曾经定义了四种设备类型： 块设备驱动程序 字符设备驱动程序 网络设备驱动程序 伪设备驱动程序 块设备 的工作方式基于固定大小的[数据]块。这类驱动程序依赖于所谓的 缓冲区缓存 ，它把访问过的数据块缓存在内存的专用部分。通常这种缓冲区缓存基于写后（write behind），即当内存中的数据被修改时，它会在系统周期性刷盘时同步到磁盘，从而优化写入。 14.1.3. 字符设备 { 14 1 3 字符设备} 然而，从 FreeBSD 4.0 及以后的版本开始，块设备与字符设备之间的区分\n第 14 章 Newbus {#第-14-章-newbus}\n14.1. 设备驱动程序 {#_14-1-设备驱动程序}\n14.1.1. 设备驱动程序的目的 {#_14-1-1-设备驱动程序的目的}\n14.1.2. 设备驱动程序的类型 {#_14-1-2-设备驱动程序的类型}\n14.1.3. 字符设备 {#_14-1-3-字符设备}\n14.2. Newbus 概述 {#_14-2-newbus-概述}\n14.3. Newbus API {#_14-3-newbus-api}\n14.3.1. 源代码层次中的重要位置 {#_14-3-1-源代码层次中的重要位置}\n14.3.2. 重要结构与类型定义 {#_14-3-2-重要结构与类型定义}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 14 章 Newbus {#第-14-章-newbus}

*特别感谢 Matthew N. Dodd、Warner Losh、Bill Paul、Doug Rabson、Mike Smith、Peter Wemm 和 Scott Long。*

本章详细介绍 Newbus 设备框架。

## 14.1. 设备驱动程序 {#_14-1-设备驱动程序}

### 14.1.1. 设备驱动程序的目的 {#_14-1-1-设备驱动程序的目的}

设备驱动程序是软件组件，在内核对外设（例如磁盘、网络适配器）的通用视图与该外设的实际实现之间提供接口。*设备驱动程序接口（DDI）*是内核与设备驱动程序组件之间定义好的接口。

### 14.1.2. 设备驱动程序的类型 {#_14-1-2-设备驱动程序的类型}

在 UNIX®（因而也包括 FreeBSD）中，曾经定义了四种设备类型：

* 块设备驱动程序
* 字符设备驱动程序
* 网络设备驱动程序
* 伪设备驱动程序

*块设备*的工作方式基于固定大小的[数据]块。这类驱动程序依赖于所谓的*缓冲区缓存*，它把访问过的数据块缓存在内存的专用部分。通常这种缓冲区缓存基于写后（write-behind），即当内存中的数据被修改时，它会在系统周期性刷盘时同步到磁盘，从而优化写入。

### 14.1.3. 字符设备 {#_14-1-3-字符设备}

然而，从 FreeBSD 4.0 及以后的版本开始，块设备与字符设备之间的区分已不复存在。

## 14.2. Newbus 概述 {#_14-2-newbus-概述}

*Newbus* 是基于抽象层的新总线架构实现，它随 Alpha 移植代码导入源代码树而在 FreeBSD 3.0 中引入。直到 4.0 它才成为设备驱动程序使用的默认系统。其目标是提供更面向对象的方式，把宿主系统提供给*操作系统*的各种总线与设备互连起来。

其主要特性包括：

* 动态连接
* 驱动程序易于模块化
* 伪总线

最显著的变化之一是从扁平、临时的方式迁移到设备树布局。

顶层是“根”设备，它是挂载所有其他设备的父设备。每种架构的“根”通常只有一个子设备，其上连接着*主机到 PCI 桥*等设备。对于 x86，这个“根”设备是“nexus”设备。对于 Alpha，不同型号的 Alpha 有不同的顶层设备，对应不同的硬件芯片组，包括 *lca*、*apecs*、*cia* 和 *tsunami*。

Newbus 上下文中的设备表示系统中的一个硬件实体。例如每个 PCI 设备都由一个 Newbus 设备表示。系统中的任何设备都可以有子设备；有子设备的设备通常称为“总线”。系统中常见的总线例子有 ISA 和 PCI，它们分别管理连接到 ISA 和 PCI 总线的设备列表。

通常，不同种类总线之间的连接由“桥”设备表示，它通常为所连接的总线提供一个子设备。一个例子是 *PCI-to-PCI 桥*，它在父 PCI 总线上由设备 **pcibN** 表示，并为所连接的总线提供子设备 **pciN**。这种布局简化了 PCI 总线树的实现，使顶层总线和桥接总线可以共用代码。

Newbus 架构中的每个设备都请求其父设备映射其资源。父设备再请求自己的父设备，直到到达 nexus。因此，基本上 nexus 是 Newbus 系统中唯一了解所有资源的部分。

> **提示**
>
> 一个 ISA 设备可能想映射位于 `0x230` 的 IO 端口，于是向父设备（此例为 ISA 总线）请求。ISA 总线把请求交给 PCI-to-ISA 桥，桥又询问 PCI 总线，PCI 总线到达主机到 PCI 桥，最终到达 nexus。这种逐级向上传递的美妙之处在于，请求在途中可以转换。例如，在 MIPS 机器上，`0x230` 的 IO 端口请求可能被 PCI 桥转换为 `0xb0000230` 处的内存映射。

资源分配可以在设备树的任何位置加以控制。例如，在许多 Alpha 平台上，ISA 中断与 PCI 中断分开管理，ISA 中断的资源分配由 Alpha 的 ISA 总线设备管理。在 IA-32 上，ISA 和 PCI 中断都由顶层 nexus 设备管理。对两种平台而言，内存和端口地址空间都由单一实体管理：IA-32 上是 nexus，Alpha 上是相关的芯片组驱动程序（例如 CIA 或 tsunami）。

为规范化对内存映射和端口映射资源的访问，Newbus 集成了来自 NetBSD 的 `bus_space` API。它们提供单一 API 取代 inb/outb 和直接的内存读写。这样做的优点是，单个驱动程序可以轻松使用内存映射寄存器或端口映射寄存器（某些硬件两者都支持）。

这种支持集成在资源分配机制中。分配资源时，驱动程序可以从资源中获取关联的 `bus_space_tag_t` 和 `bus_space_handle_t`。

Newbus 还允许在专门用于此目的的文件中定义接口方法。这些就是 **src/sys** 层次下的 **.m** 文件。

Newbus 系统的核心是可扩展的“基于对象的编程”模型。系统中的每个设备都有一个它支持的方法表。系统和其他设备使用这些方法来控制设备和请求服务。设备支持的不同方法由若干“接口”定义。“接口”不过是一组可由设备实现的相关方法。

在 Newbus 系统中，设备的方法由系统中各个设备驱动程序提供。设备在*自动配置*期间连接到驱动程序时，使用驱动程序声明的方法表。设备之后可以从其驱动程序*断开*，并以新的方法表*重新连接*到新驱动程序。这允许动态替换驱动程序，对驱动程序开发很有用。

接口由一种接口定义语言描述，类似用于定义文件系统 vnode 操作的语言。接口存储在方法文件中（通常命名为 **foo_if.m**）。

**Newbus 方法**

```c,label=c
      # Foo 子系统/驱动程序（一条注释……）

	  INTERFACE foo

	METHOD int doit {
		device_t dev;
	};

	# 如果没有通过 DEVMETHOD() 提供方法，
	# 则使用 DEFAULT 指定的方法

	METHOD void doit_to_child {
		device_t dev;
		driver_t child;
	} DEFAULT doit_generic_to_child;
```

该接口编译时生成头文件 **foo_if.h**，其中包含函数声明：

```c,label=c
      int FOO_DOIT(device_t dev);
      int FOO_DOIT_TO_CHILD(device_t dev, device_t child);
```

还会生成源文件 **foo_if.c** 与自动生成的头文件配套；它包含这些函数的实现：在对象的方法表中查找相关函数的地址并调用它。

系统定义了两个主要接口。第一个基础接口称为“device”，包括与所有设备相关的方法。“device”接口中的方法包括用于控制硬件检测的“probe”、“attach”和“detach”，以及用于关键事件通知的“shutdown”、“suspend”和“resume”。

第二个更复杂的接口是“bus”。该接口包含适合有子设备的设备的方法，包括访问总线特定每设备信息[^1]、事件通知（*child_detached*、*driver_added*）和资源管理（*alloc_resource*、*activate_resource*、*deactivate_resource*、*release_resource*）的方法。

“bus”接口中的许多方法为总线设备的某个子设备提供服务。这些方法通常使用前两个参数来指定提供服务的总线和请求服务的子设备。为简化驱动程序代码，其中许多方法都有访问器函数，用于查找父设备并调用父设备上的方法。例如，方法 `BUS_TEARDOWN_INTR(device_t dev, device_t child, ...)` 可以用函数 `bus_teardown_intr(device_t child, ...)` 调用。

系统中的某些总线类型定义了额外的接口，以访问总线特定的功能。例如，PCI 总线驱动程序定义了“pci”接口，它有两个方法 *read_config* 和 *write_config*，用于访问 PCI 设备的配置寄存器。

## 14.3. Newbus API {#_14-3-newbus-api}

由于 Newbus API 庞大，本节只能尽力记录。本文档下一修订版将提供更多信息。

### 14.3.1. 源代码层次中的重要位置 {#_14-3-1-源代码层次中的重要位置}

**src/sys/[arch]/[arch]** - 特定机器架构的内核代码位于此目录。例如 `i386` 架构或 `SPARC64` 架构。

**src/sys/dev/[bus]** - 特定 `[bus]` 的设备支持位于此目录。

**src/sys/dev/pci** - PCI 总线支持代码位于此目录。

**src/sys/[isa|pci]** - PCI/ISA 设备驱动程序位于此目录。在 FreeBSD `4.0` 版本中，PCI/ISA 总线支持代码曾位于此目录。

### 14.3.2. 重要结构与类型定义 {#_14-3-2-重要结构与类型定义}

`devclass_t` - 这是指向 `struct devclass` 的指针类型定义。

`device_method_t` - 与 `kobj_method_t` 相同（参见 **src/sys/kobj.h**）。

`device_t` - 这是指向 `struct device` 的指针类型定义。`device_t` 表示系统中的设备。它是一个内核对象。实现细节参见 **src/sys/sys/bus_private.h**。

`driver_t` - 这是引用 `struct driver` 的类型定义。`driver` 结构是 `device` 内核对象的一个类；它还保存驱动程序私有的数据。

**driver_t 实现**

```c,label=c
	  struct driver {
		KOBJ_CLASS_FIELDS;
		void	*priv;			/* 驱动程序私有数据 */
	  };
```

`device_state_t` 类型，它是一个枚举 `device_state`。它包含 Newbus 设备在自动配置过程之前和之后可能的状态。

**设备状态 device_state_t**

```c,label=c
	  /*
	   * src/sys/sys/bus.h
	   */
	  typedef enum device_state {
		DS_NOTPRESENT,	/* 未探测或探测失败 */
		DS_ALIVE,		/* 探测成功 */
		DS_ATTACHED,	/* 已调用 attach 方法 */
		DS_BUSY			/* 设备已打开 */
	  } device_state_t;
```

[^1]: [bus_generic_read_ivar(9)](https://man.freebsd.org/cgi/man.cgi?query=bus_generic_read_ivar&sektion=9&format=html) 和 [bus_generic_write_ivar(9)](https://man.freebsd.org/cgi/man.cgi?query=bus_generic_write_ivar&sektion=9&format=html)
