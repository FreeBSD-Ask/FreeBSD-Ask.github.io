+++
title = "第 5 章 SYSINIT 框架"
template = "page.html"
weight = 11
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-5-zhang-sysinit-kuang-jia.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-5-zhang-sysinit-kuang-jia"
edit_path = "di-yi-bu-fen-nei-he/di-5-zhang-sysinit-kuang-jia.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 4 章 jail 子系统", path = "@/arch/di-yi-bu-fen-nei-he/di-4-zhang-jail-zi-xi-tong.md" }
next = { title = "第 6 章 TrustedBSD MAC 框架", path = "@/arch/di-yi-bu-fen-nei-he/di-6-zhang-trustedbsd-mac-kuang-jia.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "第 5 章 SYSINIT 框架\n第 5 章 SYSINIT 框架 { 第 5 章 sysinit 框架} SYSINIT 是通用调用排序与分发机制的框架。FreeBSD 目前用它进行内核的动态初始化。SYSINIT 允许在内核或其某个模块加载时、于内核链接阶段重新排序、添加、删除和替换 FreeBSD 的内核子系统，而无需编辑静态排序的初始化例程并重新编译内核。该系统还允许内核模块（目前称为 KLD ）单独编译、链接，在引导时初始化，甚至可以在系统已经运行之后才加载。这是通过“内核链接器”和“链接器集”实现的。 5.1. 术语 { 5 1 术语} 链接器集 一种链接器技术：链接器把程序各个源文件中静态声明的数据汇集到一个连续可寻址的数据单元中。 5.2. SYSINIT 操作 { 5 2 sysinit 操作} SYSINIT 依赖链接器把程序中多处声明的静态数据归组为单个连续数据块的能力。这种链接器技术称为“链接器集”。SYSINIT 使用两个链接器集来维护两个数据集，其中包含每个使用者的调用顺序、函数以及要传给该函数的数据指针。 SYSINIT 在排序待执行函数时使用两个优先级。第一个优先级是子系统 ID，为 SYSINIT 的函数分派给出总体顺序。当前预声明的 ID 位于 的枚举列表 中。使用的第二个优先级是子系统内的元素顺序。当前预声明的子系统元素顺序位于 的枚举列表 中。 SYSINIT 目前有两种用途\n第 5 章 SYSINIT 框架 {#第-5-章-sysinit-框架}\n5.1. 术语 {#_5-1-术语}\n5.2. SYSINIT 操作 {#_5-2-sysinit-操作}\n5.3. 使用 SYSINIT {#_5-3-使用-sysinit}\n5.3.1. 接口 {#_5-3-1-接口}\n5.3.1.1. 头文件 {#_5-3-1-1-头文件}\n5.3.1.2. 宏 {#_5-3-1-2-宏}\n5.3.2. 启动 {#_5-3-2-启动}\n5.3.3. 关闭 {#_5-3-3-关闭}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 5 章 SYSINIT 框架 {#第-5-章-sysinit-框架}

SYSINIT 是通用调用排序与分发机制的框架。FreeBSD 目前用它进行内核的动态初始化。SYSINIT 允许在内核或其某个模块加载时、于内核链接阶段重新排序、添加、删除和替换 FreeBSD 的内核子系统，而无需编辑静态排序的初始化例程并重新编译内核。该系统还允许内核模块（目前称为 *KLD*）单独编译、链接，在引导时初始化，甚至可以在系统已经运行之后才加载。这是通过“内核链接器”和“链接器集”实现的。

## 5.1. 术语 {#_5-1-术语}

**链接器集**

一种链接器技术：链接器把程序各个源文件中静态声明的数据汇集到一个连续可寻址的数据单元中。

## 5.2. SYSINIT 操作 {#_5-2-sysinit-操作}

SYSINIT 依赖链接器把程序中多处声明的静态数据归组为单个连续数据块的能力。这种链接器技术称为“链接器集”。SYSINIT 使用两个链接器集来维护两个数据集，其中包含每个使用者的调用顺序、函数以及要传给该函数的数据指针。

SYSINIT 在排序待执行函数时使用两个优先级。第一个优先级是子系统 ID，为 SYSINIT 的函数分派给出总体顺序。当前预声明的 ID 位于 **<sys/kernel.h>** 的枚举列表 `sysinit_sub_id` 中。使用的第二个优先级是子系统内的元素顺序。当前预声明的子系统元素顺序位于 **<sys/kernel.h>** 的枚举列表 `sysinit_elem_order` 中。

SYSINIT 目前有两种用途：在系统启动和内核模块加载时分派函数，以及在系统关闭和内核模块卸载时分派函数。内核子系统经常使用系统启动时的 SYSINIT 来初始化数据结构，例如进程调度子系统使用一个 SYSINIT 来初始化运行队列数据结构。设备驱动程序应避免直接使用 `SYSINIT()`。相反，属于总线结构的真实设备的驱动程序应使用 `DRIVER_MODULE()` 提供一个检测设备、并在设备存在时初始化它的函数。它会做一些设备相关的操作，然后自行调用 `SYSINIT()`。对于不属于总线结构的伪设备，请使用 `DEV_MODULE()`。

## 5.3. 使用 SYSINIT {#_5-3-使用-sysinit}

### 5.3.1. 接口 {#_5-3-1-接口}

#### 5.3.1.1. 头文件 {#_5-3-1-1-头文件}

```c,label=c
<sys/kernel.h>
```

#### 5.3.1.2. 宏 {#_5-3-1-2-宏}

```c,label=c
SYSINIT(uniquifier, subsystem, order, func, ident)
SYSUNINIT(uniquifier, subsystem, order, func, ident)
```

### 5.3.2. 启动 {#_5-3-2-启动}

`SYSINIT()` 宏在 SYSINIT 的启动数据集中创建必要的 SYSINIT 数据，以便 SYSINIT 在系统启动和模块加载时对函数排序并分派。`SYSINIT()` 接受一个唯一标识符（SYSINIT 用它标识特定的函数分派数据）、子系统顺序、子系统元素顺序、要调用的函数以及要传给该函数的数据。所有函数都必须接受一个常量指针参数。

**`SYSINIT()` 的示例**

```c,label=c
#include <sys/kernel.h>

void foo_null(void *unused)
{
        foo_doo();
}
SYSINIT(foo, SI_SUB_FOO, SI_ORDER_FOO, foo_null, NULL);

struct foo foo_voodoo = {
        FOO_VOODOO;
}

void foo_arg(void *vdata)
{
        struct foo *foo = (struct foo *)vdata;
        foo_data(foo);
}
SYSINIT(bar, SI_SUB_FOO, SI_ORDER_FOO, foo_arg, &foo_voodoo);
```

注意，`SI_SUB_FOO` 和 `SI_ORDER_FOO` 必须位于前面提到的 `sysinit_sub_id` 和 `sysinit_elem_order` 枚举中。可以使用现有的值，也可以向枚举中添加自己的值。你还可以通过算术运算微调 SYSINIT 的运行顺序。下面的示例展示了一个必须刚好在内核参数调优的 SYSINIT 之前运行的 SYSINIT。

**调整 `SYSINIT()` 顺序的示例**

```c,label=c
static void
mptable_register(void *dummy __unused)
{

	apic_register_enumerator(&mptable_enumerator);
}

SYSINIT(mptable_register, SI_SUB_TUNABLES - 1, SI_ORDER_FIRST,
    mptable_register, NULL);
```

### 5.3.3. 关闭 {#_5-3-3-关闭}

`SYSUNINIT()` 宏的行为与 `SYSINIT()` 宏类似，区别在于它把 SYSINIT 数据添加到 SYSINIT 的关闭数据集中。

**`SYSUNINIT()` 的示例**

```c,label=c
#include <sys/kernel.h>

void foo_cleanup(void *unused)
{
        foo_kill();
}
SYSUNINIT(foobar, SI_SUB_FOO, SI_ORDER_FOO, foo_cleanup, NULL);

struct foo_stack foo_stack = {
        FOO_STACK_VOODOO;
}

void foo_flush(void *vdata)
{
}
SYSUNINIT(barfoo, SI_SUB_FOO, SI_ORDER_FOO, foo_flush, &foo_stack);
```
