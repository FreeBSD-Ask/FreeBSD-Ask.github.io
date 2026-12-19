+++
title = "编写 GEOM 类"
template = "page.html"
weight = 40
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/bian-xie-geom-class.md"
nav_key = "project-articles/bian-xie-geom-class"
edit_path = "bian-xie-geom-class.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "为什么要为开源项目选用类 BSD 许可证？", path = "@/project-articles/wei-shen-me-yao-wei-kai-yuan-xiang-mu-xuan-yong-lei-bsd-xu-ke-zheng.md" }
next = { title = "编写 FreeBSD 问题报告", path = "@/project-articles/bian-xie-freebsd-wen-ti-bao-gao.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "编写 GEOM 类\n编写 GEOM 类 { 编写 geom 类} 原文：Writing a GEOM Class 摘要 { 摘要} 本文记录开发 GEOM 类以及一般内核模块的若干切入点。文中假定读者熟悉 C 用户空间编程。 1. 引言 { 1 引言} 1.1. 文档 { 1 1 文档} 内核编程的文档稀少。这是少数几乎没有友好教程的领域之一，“去看源码”这句话在这里确实成立。不过，仍有若干零散材料（其中一些严重过时）流传在外，开始动手写代码之前应当研读： FreeBSD 开发者手册：属文档项目的一部分，没有专门讲内核编程的内容，只提供了一些通用而有用的信息。 FreeBSD 架构手册：同样出自文档项目，介绍了几种底层设施与流程。最重要的一章是第 13 章编写 FreeBSD 设备驱动程序。 FreeBSD Diary 网站的 Blueprints 栏目：包含若干篇关于内核设施的颇有价值的文章。 第 9 节的手册页：内核函数的重要文档。 geom(4) 手册页与 PHK 的 GEOM 幻灯片：GEOM 子系统的总体介绍。 手册页 g bio(9)、g event(9)、g data(9)、g geom(9)、g provider(9)、g consumer(9)、g access(9) 以及从中链接到的其他手册页：说明具体功能的用法。 style(9) 手册页：编码风格约定，任何要提交进 FreeBS\n编写 GEOM 类 {#编写-geom-类}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n1.1. 文档 {#_1-1-文档}\n2. 准备工作 {#_2-准备工作}\n2.1. 为开发修改系统 {#_2-1-为开发修改系统}\n2.2. 启动项目 {#_2-2-启动项目}\n2.3. Makefile {#_2-3-makefile}\n3. FreeBSD 内核编程 {#_3-freebsd-内核编程}\n3.1. 内存分配 {#_3-1-内存分配}\n3.2. 列表与队列 {#_3-2-列表与队列}\n3.3. BIO {#_3-3-bio}\n4. GEOM 编程 {#_4-geom-编程}\n4.1. Ggate {#_4-1-ggate}\n4.2. GEOM 类 {#_4-2-geom-类}\n4.3. Softc {#_4-3-softc}\n4.4. 元数据 {#_4-4-元数据}\n4.5. 标注与创建 GEOM {#_4-5-标注与创建-geom}\n4.6. GEOM 命令结构 {#_4-6-geom-命令结构}\n4.7. Geom {#_4-7-geom}\n4.8. GEOM 线程 {#_4-8-geom-线程}\n4.9. GEOM 代码中使用的内核线程 {#_4-9-geom-代码中使用的内核线程}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 编写 GEOM 类 {#编写-geom-类}

- 原文：[Writing a GEOM Class](https://docs.freebsd.org/en/articles/geom-class/)

## 摘要 {#摘要}

本文记录开发 GEOM 类以及一般内核模块的若干切入点。文中假定读者熟悉 C 用户空间编程。

## 1. 引言 {#_1-引言}

### 1.1. 文档 {#_1-1-文档}

内核编程的文档稀少。这是少数几乎没有友好教程的领域之一，“去看源码”这句话在这里确实成立。不过，仍有若干零散材料（其中一些严重过时）流传在外，开始动手写代码之前应当研读：

- [FreeBSD 开发者手册](https://docs.freebsd.org/en/books/developers-handbook/)：属文档项目的一部分，没有专门讲内核编程的内容，只提供了一些通用而有用的信息。
- [FreeBSD 架构手册](https://docs.freebsd.org/en/books/arch-handbook/)：同样出自文档项目，介绍了几种底层设施与流程。最重要的一章是第 13 章[编写 FreeBSD 设备驱动程序](https://docs.freebsd.org/en/books/arch-handbook/#driverbasics)。
- [FreeBSD Diary](https://www.freebsddiary.org/) 网站的 Blueprints 栏目：包含若干篇关于内核设施的颇有价值的文章。
- 第 9 节的手册页：内核函数的重要文档。
- [geom(4)](https://man.freebsd.org/cgi/man.cgi?query=geom&sektion=4&format=html) 手册页与 [PHK 的 GEOM 幻灯片](https://phk.freebsd.dk/pubs/)：GEOM 子系统的总体介绍。
- 手册页 [g_bio(9)](https://man.freebsd.org/cgi/man.cgi?query=g_bio&sektion=9&format=html)、[g_event(9)](https://man.freebsd.org/cgi/man.cgi?query=g_event&sektion=9&format=html)、[g_data(9)](https://man.freebsd.org/cgi/man.cgi?query=g_data&sektion=9&format=html)、[g_geom(9)](https://man.freebsd.org/cgi/man.cgi?query=g_geom&sektion=9&format=html)、[g_provider(9)](https://man.freebsd.org/cgi/man.cgi?query=g_provider&sektion=9&format=html)、[g_consumer(9)](https://man.freebsd.org/cgi/man.cgi?query=g_consumer&sektion=9&format=html)、[g_access(9)](https://man.freebsd.org/cgi/man.cgi?query=g_access&sektion=9&format=html) 以及从中链接到的其他手册页：说明具体功能的用法。
- [style(9)](https://man.freebsd.org/cgi/man.cgi?query=style&sektion=9&format=html) 手册页：编码风格约定，任何要提交进 FreeBSD 树的代码都必须遵守。

## 2. 准备工作 {#_2-准备工作}

做内核开发最好的办法是备有（至少）两台独立的计算机。其中一台存放开发环境与源码，另一台用来测试新写的代码：从第一台机器通过网络启动、通过网络挂载文件系统。这样，即使新代码含有缺陷并把机器弄崩，也不会破坏源码（以及其他“在用”的数据）。第二台机器甚至不需要像样的显示器，用串口线或 KVM 接到第一台即可。

不过，并非人人手边都有两台或更多计算机，因此还可以做些事情，把一台本来“在用”的系统改造成能开发内核代码的环境。这套做法同样适用于在 [VMWare](https://www.vmware.com/) 或 [QEmu](https://www.qemu.org/) 虚拟机中开发——这是仅次于专用开发机的次优选择。

### 2.1. 为开发修改系统 {#_2-1-为开发修改系统}

无论做哪种内核编程，启用 `INVARIANTS` 的内核都是必备的。因此，在内核配置文件中写入：

```ini,label=ini
options INVARIANT_SUPPORT
options INVARIANTS
```

若要更进一步调试，还应加入 WITNESS 支持，它会在加锁出错时提醒你：

```ini,label=ini
options WITNESS_SUPPORT
options WITNESS
```

调试崩溃转储需要一个带调试符号的内核：

```ini,label=ini
  makeoptions    DEBUG=-g
```

按通常方式安装内核（`make installkernel`）不会自动安装调试内核。它的名字是 **kernel.debug**，位于 **/usr/obj/usr/src/sys/KERNELNAME/**。为方便起见，应把它复制到 **/boot/kernel/**。

另一项便利措施是启用内核调试器，这样内核崩溃发生时你可以查看现场。为此，在内核配置文件中加入以下几行：

```ini,label=ini
options KDB
options DDB
options KDB_TRACE
```

要让它生效，你可能需要设置一个 sysctl（如果它默认未开启）：

```ini,label=ini
  debug.debugger_on_panic=1
```

内核崩溃总会发生，因此要留心文件系统缓存。尤其是启用软更新时，如果崩溃发生在最新数据提交到存储之前，最新的文件版本就可能丢失。关闭软更新会带来很大的性能损失，而且仍无法保证数据一致性——要保证一致性，必须用 `sync` 选项挂载文件系统。折中的做法是缩短软更新的缓存延迟。有三个 sysctl 对此有用（最好写进 **/etc/sysctl.conf**）：

```ini,label=ini
kern.filedelay=5
kern.dirdelay=4
kern.metadelay=3
```

这些数字的单位是秒。

调试内核崩溃需要内核核心转储。由于内核崩溃可能让文件系统无法使用，转储首先写到裸分区，通常是交换分区。该分区至少要跟机器的物理内存一样大。下次启动时，转储会被复制到普通文件。这一过程发生在文件系统检查并挂载之后、启用交换之前，由 **/etc/rc.conf** 中的两个变量控制：

```ini,label=ini
dumpdev="/dev/ad0s4b"
dumpdir="/usr/core"
```

`dumpdev` 指定交换分区，`dumpdir` 告诉系统重启后把核心转储搬移到文件系统中的哪个位置。

写内核核心转储很慢，耗时很长。如果你内存很大（>256M）又频繁崩溃，干等着它写完会很让人烦躁，而且还要写两遍：先写入交换分区，再搬移到文件系统。这时通过 **/boot/loader.conf** 的可调参数限制系统使用的内存量就很方便：

```ini,label=ini
  hw.physmem="256M"
```

如果崩溃频繁、文件系统又很大（或者你根本不信任软更新加后台 fsck），建议通过 **/etc/rc.conf** 变量关闭后台 fsck：

```ini,label=ini
  background_fsck="NO"
```

这样，文件系统需要检查时总会得到检查。注意，启用后台 fsck 时，检查磁盘期间可能又发生新的崩溃。归根结底，最稳妥的做法是不要把本地文件系统弄太多，可以改用另一台计算机作 NFS 服务器。

### 2.2. 启动项目 {#_2-2-启动项目}

为了创建一个新 GEOM 类，需要在一个用户可访问的任意目录下建一个空子目录。模块目录不必建在 **/usr/src** 下。

### 2.3. Makefile {#_2-3-makefile}

对每个不那么简单的编码项目（内核模块自然也不例外），建立 **Makefile** 都是良好的习惯。

由于系统提供了一整套辅助例程，编写 **Makefile** 很简单。简而言之，一个内核模块的最小 **Makefile** 如下：

```ini,label=ini
SRCS=g_journal.c
KMOD=geom_journal

.include <bsd.kmod.mk>
```

这个 **Makefile**（改掉文件名后）适用于任何内核模块，而一个 GEOM 类可以只放在一个内核模块里。如果需要多个文件，就在 `SRCS` 变量中列出，文件名之间用空白分隔。

## 3. FreeBSD 内核编程 {#_3-freebsd-内核编程}

### 3.1. 内存分配 {#_3-1-内存分配}

参见 [malloc(9)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=9&format=html)。基本的内存分配与用户空间中的对应操作差别不大。最值得注意的是，`malloc()` 和 `free()` 会接受手册页中描述的额外参数。

源文件的声明区中必须声明“malloc 类型”，如下所示：

```c,label=c
  static MALLOC_DEFINE(M_GJOURNAL, "gjournal data", "GEOM_JOURNAL Data");
```

使用该宏必须包含 **sys/param.h**、**sys/kernel.h** 和 **sys/malloc.h** 三个头文件。

还有一种内存分配机制，即 UMA（Universal Memory Allocator，通用内存分配器）。细节参见 [uma(9)](https://man.freebsd.org/cgi/man.cgi?query=uma&sektion=9&format=html)。它是一类特殊的分配器，主要用于快速分配由同样大小的条目构成的列表，例如结构体的动态数组。

### 3.2. 列表与队列 {#_3-2-列表与队列}

参见 [queue(3)](https://man.freebsd.org/cgi/man.cgi?query=queue&sektion=3&format=html)。很多场合都需要维护一份事物的列表。所幸系统自带的 C 宏以多种方式实现了这一数据结构。最常用的列表类型是 TAILQ，因为它最灵活。它的内存需求也最大（元素是双向链接的），速度也最慢——不过速度差异只是多出几条 CPU 指令的量级，不必当真。

如果数据检索速度至关重要，参见 [tree(3)](https://man.freebsd.org/cgi/man.cgi?query=tree&sektion=3&format=html) 与 [hashinit(9)](https://man.freebsd.org/cgi/man.cgi?query=hashinit&sektion=9&format=html)。

### 3.3. BIO {#_3-3-bio}

GEOM 相关的所有输入/输出操作都使用 `bio` 结构。它基本上包含这些信息：应由哪个设备（“提供者”）满足请求、请求类型、偏移量、长度、缓冲区指针，以及一批“用户特定”的标志和字段，用来实现各种取巧做法。

关键在于，`bio` 是异步处理的。也就是说，代码的大多数地方都没有与用户空间 [read(2)](https://man.freebsd.org/cgi/man.cgi?query=read&sektion=2&format=html) 和 [write(2)](https://man.freebsd.org/cgi/man.cgi?query=write&sektion=2&format=html) 对应的、会一直阻塞到请求完成才返回的调用。相反，请求完成（或出错）时，会调用由开发者提供的函数作为通知。

异步编程模型（又称“事件驱动”）比用户空间中更常用的命令式模型要难一些，至少需要一段时间才能适应。某些情况下可以使用辅助例程 `g_write_data()` 和 `g_read_data()`，但*并非总是*可以。尤其是持有互斥锁时不能用它们，例如 GEOM 拓扑互斥锁，或 `.start()` 与 `.stop()` 函数执行期间持有的内部互斥锁。

## 4. GEOM 编程 {#_4-geom-编程}

### 4.1. Ggate {#_4-1-ggate}

如果不需要极致性能，实现数据变换还有一个简单得多的办法：借助 ggate（GEOM gate）设施在用户空间中实现。遗憾的是，两种做法之间没有简便的转换方式，甚至无法共享代码。

### 4.2. GEOM 类 {#_4-2-geom-类}

GEOM 类是对数据的变换。这些变换可以按树状方式组合。GEOM 类的实例称为 *geoms*。

每个 GEOM 类都含有若干“类方法”，在没有可用的 geom 实例时（或者它们本就不绑定到某个具体实例时）被调用：

- `.init`：GEOM 得知某个 GEOM 类存在（内核模块被加载）时调用。
- `.fini`：GEOM 放弃该类（模块被卸载）时调用。
- `.taste`：随后调用，对系统当前可用的每个提供者各调用一次。若适用，该函数通常创建并启动一个 geom 实例。
- `.destroy_geom`：需要解散 geom 时调用。
- `.ctlconf`：用户请求重新配置现有 geom 时调用。

此外还定义了 GEOM 事件函数，它们会被复制到 geom 实例。

`g_class` 结构中的 `.geom` 字段是由该类实例化出的 geom 组成的 LIST。

这些函数由 g_event 内核线程调用。

### 4.3. Softc {#_4-3-softc}

“softc”是“驱动程序私有数据”的遗留叫法。这个名字很可能源自古老的术语“software control block”（软件控制块）。在 GEOM 中，它是一个结构，更准确地说是指向结构的指针，可以挂到 geom 实例上，用来存放该实例私有的数据。多数 GEOM 类含有以下成员：

- `struct g_provider *provider`：该 geom 实例化出的“提供者”。
- `uint16_t n_disks`：该 geom 消耗的消费者数量。
- `struct g_consumer **disks`：`struct g_consumer*` 数组。不能只用一层间接，因为 `struct g_consumer*` 是由 GEOM 替我们创建的。

`softc` 结构包含 geom 实例的全部状态。每个 geom 实例都有自己的 softc。

### 4.4. 元数据 {#_4-4-元数据}

元数据的格式大体上取决于具体类，但必须以如下内容开头：

- 16 字节缓冲区，存放以 null 结尾的签名（通常是类名）
- uint32 版本 ID

这里假定各 geom 类知道如何处理版本 ID 低于自身的元数据。

元数据位于提供者的最后一个扇区，因此必须能放进该扇区。

这一切都取决于具体实现，不过现有代码都是这样做的，库也对此提供支持。

### 4.5. 标注与创建 GEOM {#_4-5-标注与创建-geom}

事件序列如下：

- 用户调用 [geom(8)](https://man.freebsd.org/cgi/man.cgi?query=geom&sektion=8&format=html) 工具，或它的某个硬链接别名。
- 该工具判断自己要处理哪个 geom 类，并查找 **geom_CLASSNAME.so** 库，通常在 **/lib/geom** 中。
- 它用 [dlopen(3)](https://man.freebsd.org/cgi/man.cgi?query=dlopen&sektion=3&format=html) 打开该库，取出命令行参数的定义与辅助函数。

创建或标注一个新 geom 时，过程如下：

- [geom(8)](https://man.freebsd.org/cgi/man.cgi?query=geom&sektion=8&format=html) 从命令行参数中找出命令，通常是 `label`，并调用相应的辅助函数。
- 辅助函数检查参数并收集元数据，随后把元数据写入所有相关的提供者。
- 这会把现有 geom（如果有）污染掉，并启动对提供者的新一轮“品尝”。目标 geom 类识别出元数据，从而把 geom 建立起来。

上述事件序列取决于具体实现，不过现有代码都是这样做的，库也对此提供支持。

### 4.6. GEOM 命令结构 {#_4-6-geom-命令结构}

辅助库 **geom_CLASSNAME.so** 导出 `class_commands` 结构，它是一个由 `struct g_command` 元素组成的数组。命令格式统一，形如：

```sh,label=sh
  verb [-options] geomname [other]
```

常见动词有：

- label：把元数据写入设备，使其在品尝时被识别并建立为 geom。
- destroy：销毁元数据，从而使 geom 也被销毁。

常见选项有：

- `-v`：输出详细信息。
- `-f`：强制执行。

许多操作，例如标注和销毁元数据，都可以在用户空间中完成。为此，`struct g_command` 提供 `gc_func` 字段，可以把它设为同一个 **.so** 中的某个函数，处理对应动词时就会调用该函数。如果 `gc_func` 为 NULL，命令会传给内核模块，由 geom 类的 `.ctlreq` 函数处理。

### 4.7. Geom {#_4-7-geom}

Geom 是 GEOM 类的实例。它们带有内部数据（softc 结构）以及一些用来响应外部事件的函数。

事件函数有：

- `.access`：计算权限（读、写、独占）。
- `.dumpconf`：返回以 XML 格式描述的 geom 信息。
- `.orphan`：某个下层提供者断开连接时调用。
- `.spoiled`：某个下层提供者被写入时调用。
- `.start`：处理 I/O。

这些函数由 `g_down` 内核线程调用，在此上下文中不能睡眠（睡眠的定义另见相关文档），这相当程度上限制了能做的事，但也迫使处理过程保持快速。

其中，真正干活最重要的是 `.start()` 函数，当针对某个 geom 类实例所管理的提供者的 BIO 请求到达时，它会被调用。

### 4.8. GEOM 线程 {#_4-8-geom-线程}

GEOM 框架创建并运行三个内核线程：

- `g_down`：处理从高层实体（例如用户空间请求）发往物理设备途中的请求。
- `g_up`：处理设备驱动程序对高层实体所发请求的响应。
- `g_event`：处理其余一切情况，例如 geom 实例的创建、访问计数、“污染”事件等。

当用户进程发出“读取文件偏移 Y 处的数据 X”这一请求时，过程如下：

- 文件系统把该请求转换成一个 `struct bio` 实例并交给 GEOM 子系统。它知道该由哪个 geom 实例处理，因为文件系统直接架在某个 geom 实例之上。
- 请求最终成为在 g_down 线程上对 `.start()` 函数的一次调用，并抵达顶层 geom 实例。
- 这个顶层 geom 实例（例如分区切片器）判定该请求应路由到更低层的实例（例如磁盘驱动）。它复制一份 bio 请求（bio 请求在实例之间*总是*需要复制，用 `g_clone_bio()`！），修改数据偏移量和目标提供者字段，再用 `g_io_request()` 执行这份副本。
- 磁盘驱动同样以在 `g_down` 线程上调用 `.start()` 的形式收到这个 bio 请求。它与硬件打交道，取回数据，然后对该 bio 调用 `g_io_deliver()`。
- 接下来，bio 完成的通知在 `g_up` 线程中“向上冒泡”。分区切片器首先在 `g_up` 线程中被调用 `.done()`，它利用 bio 中保存的信息释放复制出来的 `bio` 结构（用 `g_destroy_bio()`），并对原始请求调用 `g_io_deliver()`。
- 文件系统取到数据，并把它传输到用户空间。

数据如何在 `bio` 结构中来回传递，参见 [g_bio(9)](https://man.freebsd.org/cgi/man.cgi?query=g_bio&sektion=9&format=html) 手册页，特别留意 `bio_parent` 与 `bio_children` 字段以及它们的处理方式。

有一个重要特性：*在 G_UP 与 G_DOWN 线程中绝不能睡眠*。这意味着下面这些事都不能在这两个线程里做，这份清单当然并不完整，仅供参考：

- 调用 `msleep()` 和 `tsleep()`，这显然不行。
- 调用 `g_write_data()` 和 `g_read_data()`，因为它们会在把数据交给消费者与返回之间睡眠。
- 等待 I/O。
- 以 `M_WAITOK` 标志调用 [malloc(9)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=9&format=html) 和 `uma_zalloc()`。
- 获取 sx 及其他可睡眠的锁。

设此限制是为了防止 GEOM 代码堵塞 I/O 请求路径：睡眠通常没有时间上限，无法保证会花多久，另外还有些更技术性的原因。这也意味着这两个线程里能做的事情不多，几乎任何复杂一点的操作都需要分配内存。所幸还有出路：创建额外的内核线程。

### 4.9. GEOM 代码中使用的内核线程 {#_4-9-geom-代码中使用的内核线程}

内核线程用 [kthread_create(9)](https://man.freebsd.org/cgi/man.cgi?query=kthread_create&sektion=9&format=html) 函数创建，行为上有些类似用户空间线程，只是它们不能通过返回调用者来表示终止，而必须调用 [kthread_exit(9)](https://man.freebsd.org/cgi/man.cgi?query=kthread_exit&sektion=9&format=html)。

在 GEOM 代码中，线程的常见用途是把请求处理从 `g_down` 线程（`.start()` 函数）卸载出去。这类线程看起来像“事件处理器”：它们关联着一个事件链表，各种函数可以在各个线程中把事件投递到这个链表，因此必须用互斥锁保护；线程逐个从链表中取出事件，在一个大的 `switch()` 语句中处理。

用线程处理 I/O 请求的主要好处是它可以在需要时睡眠。这听起来不错，但必须仔细权衡。睡眠固然方便，却可能极为有效地毁掉 geom 变换的性能。对性能极其敏感的类，大概应当把所有工作都放在 `.start()` 调用中完成，并格外小心地处理内存耗尽之类的错误。

这类事件处理线程的另一个好处，是把来自不同 geom 线程的所有请求与响应串行化到单个线程。这同样很方便，但可能很慢。多数情况下，`.done()` 请求的处理可以交给 `g_up` 线程。

FreeBSD 内核中的互斥锁（参见 [mutex(9)](https://man.freebsd.org/cgi/man.cgi?query=mutex&sektion=9&format=html)）与用户空间中更常见的同类有一处不同：代码在持有互斥锁时不能睡眠。如果代码需要大量睡眠，[sx(9)](https://man.freebsd.org/cgi/man.cgi?query=sx&sektion=9&format=html) 锁可能更合适。反过来说，如果你几乎把所有事都放在一个线程里做，那甚至可以完全不用互斥锁。
