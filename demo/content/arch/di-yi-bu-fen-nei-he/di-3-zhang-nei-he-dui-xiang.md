+++
title = "第 3 章 内核对象"
template = "page.html"
weight = 9
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-3-zhang-nei-he-dui-xiang.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-3-zhang-nei-he-dui-xiang"
edit_path = "di-yi-bu-fen-nei-he/di-3-zhang-nei-he-dui-xiang.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 2 章 内核中的锁", path = "@/arch/di-yi-bu-fen-nei-he/di-2-zhang-nei-he-zhong-de-suo.md" }
next = { title = "第 4 章 jail 子系统", path = "@/arch/di-yi-bu-fen-nei-he/di-4-zhang-jail-zi-xi-tong.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 3 章 内核对象\n第 3 章 内核对象 { 第 3 章 内核对象} 内核对象（Kernel Objects），或称 Kobj ，为内核提供了一个面向对象的 C 编程系统。因此，被操作的数据本身带有如何操作它的描述。这使得操作可以在运行时从接口中添加或移除，而不破坏二进制兼容性。 3.1. 术语 { 3 1 术语} 对象 一组数据——数据结构——数据分配。 方法 一种操作——函数。 类 一个或多个方法。 接口 一个或多个方法组成的标准集合。 3.2. Kobj 操作 { 3 2 kobj 操作} Kobj 通过生成方法的描述来工作。每个描述包含一个唯一 id 以及一个默认函数。描述的地址用于在类的方法表中唯一标识该方法。 类的构建方式是：创建一个方法表，把一个或多个函数与方法描述关联起来。使用之前，类必须先编译。编译会分配一个缓存，并把它与类关联。如果其他引用该类的编译尚未为方法表中的某个方法描述分配唯一 id，则为它分配一个唯一 id。对于每个要使用的方法，脚本会生成一个函数，用于限定参数类型，并自动引用方法描述以便查找。生成的函数把与方法描述关联的唯一 id 作为哈希值，在对象所属类关联的缓存中查找该方法。如果方法未被缓存，生成的函数继续使用类的表来查找该方法。如果找到该方法，就使用类中关联的函数；否则，使用方法描述关联的默认函数。 这些间接引用可以形象地表示为： 3.3. 使用 Kobj { 3\n第 3 章 内核对象 {#第-3-章-内核对象}\n3.1. 术语 {#_3-1-术语}\n3.2. Kobj 操作 {#_3-2-kobj-操作}\n3.3. 使用 Kobj {#_3-3-使用-kobj}\n3.3.1. 结构 {#_3-3-1-结构}\n3.3.2. 函数 {#_3-3-2-函数}\n3.3.3. 宏 {#_3-3-3-宏}\n3.3.4. 头文件 {#_3-3-4-头文件}\n3.3.5. 创建接口模板 {#_3-3-5-创建接口模板}\n3.3.6. 创建类 {#_3-3-6-创建类}\n3.3.7. 创建对象 {#_3-3-7-创建对象}\n3.3.8. 调用方法 {#_3-3-8-调用方法}\n3.3.9. 清理 {#_3-3-9-清理}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 3 章 内核对象 {#第-3-章-内核对象}

内核对象（Kernel Objects），或称 *Kobj*，为内核提供了一个面向对象的 C 编程系统。因此，被操作的数据本身带有如何操作它的描述。这使得操作可以在运行时从接口中添加或移除，而不破坏二进制兼容性。

## 3.1. 术语 {#_3-1-术语}

**对象**

一组数据——数据结构——数据分配。

**方法**

一种操作——函数。

**类**

一个或多个方法。

**接口**

一个或多个方法组成的标准集合。

## 3.2. Kobj 操作 {#_3-2-kobj-操作}

Kobj 通过生成方法的描述来工作。每个描述包含一个唯一 id 以及一个默认函数。描述的地址用于在类的方法表中唯一标识该方法。

类的构建方式是：创建一个方法表，把一个或多个函数与方法描述关联起来。使用之前，类必须先编译。编译会分配一个缓存，并把它与类关联。如果其他引用该类的编译尚未为方法表中的某个方法描述分配唯一 id，则为它分配一个唯一 id。对于每个要使用的方法，脚本会生成一个函数，用于限定参数类型，并自动引用方法描述以便查找。生成的函数把与方法描述关联的唯一 id 作为哈希值，在对象所属类关联的缓存中查找该方法。如果方法未被缓存，生成的函数继续使用类的表来查找该方法。如果找到该方法，就使用类中关联的函数；否则，使用方法描述关联的默认函数。

这些间接引用可以形象地表示为：

```c,label=c
object->cache<->class
```

## 3.3. 使用 Kobj {#_3-3-使用-kobj}

### 3.3.1. 结构 {#_3-3-1-结构}

```c,label=c
struct kobj_method
```

### 3.3.2. 函数 {#_3-3-2-函数}

```c,label=c
void kobj_class_compile(kobj_class_t cls);
void kobj_class_compile_static(kobj_class_t cls, kobj_ops_t ops);
void kobj_class_free(kobj_class_t cls);
kobj_t kobj_create(kobj_class_t cls, struct malloc_type *mtype, int mflags);
void kobj_init(kobj_t obj, kobj_class_t cls);
void kobj_delete(kobj_t obj, struct malloc_type *mtype);
```

### 3.3.3. 宏 {#_3-3-3-宏}

```c,label=c
KOBJ_CLASS_FIELDS
KOBJ_FIELDS
DEFINE_CLASS(name, methods, size)
KOBJMETHOD(NAME, FUNC)
```

### 3.3.4. 头文件 {#_3-3-4-头文件}

```c,label=c
<sys/param.h>
<sys/kobj.h>
```

### 3.3.5. 创建接口模板 {#_3-3-5-创建接口模板}

使用 Kobj 的第一步是创建一个接口。创建接口意味着创建一个模板，脚本 **src/sys/kern/makeobjops.pl** 可以使用该模板生成方法声明和方法查找函数的头文件与代码。

模板中使用以下关键字：`#include`、`INTERFACE`、`CODE`、`EPILOG`、`HEADER`、`METHOD`、`PROLOG`、`STATICMETHOD` 和 `DEFAULT`。

`#include` 语句及其后面的内容被原样复制到生成的代码文件开头。

例如：

```c,label=c
#include <sys/foo.h>
```

`INTERFACE` 关键字用于定义接口名。该名称与每个方法名拼接为 `[接口名]_[方法名]`。其语法为 `INTERFACE [接口名];`。

例如：

```c,label=c
INTERFACE foo;
```

`CODE` 关键字把其参数原样复制到代码文件中。其语法为 `CODE { [任意内容] };`

例如：

```c,label=c
CODE {
	struct foo * foo_alloc_null(struct bar *)
	{
		return NULL;
	}
};
```

`HEADER` 关键字把其参数原样复制到头文件中。其语法为 `HEADER { [任意内容] };`

例如：

```c,label=c
HEADER {
        struct mumble;
        struct grumble;
};
```

`METHOD` 关键字描述一个方法。其语法为 `METHOD [返回类型] [方法名] { [对象 [, 参数]] };`

例如：

```c,label=c
METHOD int bar {
	struct object *;
	struct foo *;
	struct bar;
};
```

`DEFAULT` 关键字可以跟在 `METHOD` 关键字之后。它扩展 `METHOD` 关键字，以包含该方法的默认函数。扩展后的语法为 `METHOD [返回类型] [方法名] { [对象; [其他参数]] }DEFAULT [默认函数];`

例如：

```c,label=c
METHOD int bar {
	struct object *;
	struct foo *;
	int bar;
} DEFAULT foo_hack;
```

`STATICMETHOD` 关键字的用法与 `METHOD` 关键字类似，区别在于 kobj 数据不在对象结构的开头，因此强制转换为 kobj_t 是不正确的。相反，`STATICMETHOD` 假定 Kobj 数据以 'ops' 这一名称引用。这对于直接从类的方法表中调用方法也很有用。

`PROLOG` 和 `EPILOG` 关键字把代码插入到与其关联的 `METHOD` 紧前或紧后。此功能主要用于在其他方式难以获取信息的情况下进行性能分析。

其他完整示例：

```c,label=c
src/sys/kern/bus_if.m
src/sys/kern/device_if.m
```

### 3.3.6. 创建类 {#_3-3-6-创建类}

使用 Kobj 的第二步是创建一个类。类由名称、方法表以及（如果使用 Kobj 的对象处理功能）对象大小组成。创建类使用宏 `DEFINE_CLASS()`。创建方法表时，创建一个以 NULL 条目结尾的 kobj_method_t 数组。每个非 NULL 条目可以用宏 `KOBJMETHOD()` 创建。

例如：

```c,label=c
DEFINE_CLASS(fooclass, foomethods, sizeof(struct foodata));

kobj_method_t foomethods[] = {
	KOBJMETHOD(bar_doo, foo_doo),
	KOBJMETHOD(bar_foo, foo_foo),
	{ NULL, NULL}
};
```

类必须被“编译”。根据类初始化时系统的状态，可能必须使用静态分配的缓存，即“ops table”。这可以通过声明一个 `struct kobj_ops` 并使用 `kobj_class_compile_static();` 来完成；否则应使用 `kobj_class_compile()`。

### 3.3.7. 创建对象 {#_3-3-7-创建对象}

使用 Kobj 的第三步涉及如何定义对象。Kobj 对象创建例程假定 Kobj 数据位于对象的开头。如果不合适，你必须自己分配对象，然后对其 Kobj 部分使用 `kobj_init()`；否则，你可以使用 `kobj_create()` 自动分配并初始化对象的 Kobj 部分。`kobj_init()` 也可用于更改对象使用的类。

要把 Kobj 集成到对象中，应使用宏 KOBJ_FIELDS。

例如

```c,label=c
struct foo_data {
	KOBJ_FIELDS;
	foo_foo;
	foo_bar;
};
```

### 3.3.8. 调用方法 {#_3-3-8-调用方法}

使用 Kobj 的最后一步很简单：使用生成的函数来调用对象所属类中所需的方法。只需使用接口名和方法名，略作调整即可。接口名应与方法名拼接，二者之间用 `_` 连接，且全部大写。

例如，如果接口名是 foo，方法是 bar，则调用为：

```c,label=c
[返回值 = ] FOO_BAR(对象 [, 其他参数]);
```

### 3.3.9. 清理 {#_3-3-9-清理}

当通过 `kobj_create()` 分配的对象不再需要时，可以对其调用 `kobj_delete()`；当类不再使用时，可以对其调用 `kobj_class_free()`。
