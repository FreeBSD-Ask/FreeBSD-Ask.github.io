+++
title = "vinum 卷管理器"
template = "page.html"
weight = 36
date = 2026-12-15T22:21:08+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/vinum-juan-guan-li-qi.md"
nav_key = "project-articles/vinum-juan-guan-li-qi"
edit_path = "vinum-juan-guan-li-qi.md"
updated = "2026-12-15T22:21:08+08:00"
prev = { title = "串口和 UART 教程", path = "@/project-articles/chuan-xing-he-uart-jiao-cheng.md" }
next = { title = "使用 FreeBSD 源代码树中的语言服务器进行开发", path = "@/project-articles/shi-yong-freebsd-yuan-dai-ma-shu-zhong-de-yu-yan-fu-wu-qi-jin-xing-kai-fa.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "vinum 卷管理器\nvinum 卷管理器 { vinum 卷管理器} 原文：The vinum Volume Manager 摘要 { 摘要} vinum 是 FreeBSD 的卷管理器，以块设备驱动程序的形式实现虚拟磁盘驱动器，用来应对磁盘容量不足、速度受限与可靠性欠佳这三类问题。本文依次说明这三类问题的成因，介绍 vinum 的对象层次与配置方法，并交代把根文件系统放在 vinum 卷上的做法。 1. 概要 { 1 概要} 无论使用哪种硬盘，总存在潜在的问题。硬盘可能容量太小、速度太慢，或者可靠性不足以满足系统的需求。硬盘在不断变大，数据存储需求同样如此。人们常常需要比单块硬盘容量更大的文件系统。针对这些问题，业界提出并实现了多种解决方案。 其中一种方法是使用多块硬盘，有时还带冗余。FreeBSD 基本系统除了支持硬件独立磁盘冗余阵列（RAID）系统所用的各种卡与控制器，还包含 vinum 卷管理器。它是一个块设备驱动程序，实现虚拟磁盘驱动器并应对上述三个问题。 vinum 比传统磁盘存储提供更高的灵活性、性能与可靠性，并实现了 0、 1 与 5 模型，既可单独使用，也可组合使用。 本章概述传统磁盘存储的潜在问题，并介绍 vinum 卷管理器。 警告 vinum 已弃用，FreeBSD 15.0 及更高版本中不再提供。建议用户迁移到 gconcat(8)、gmirror(8)、gstripe(8)\nvinum 卷管理器 {#vinum-卷管理器}\n摘要 {#摘要}\n1. 概要 {#_1-概要}\n2. 访问瓶颈 {#_2-访问瓶颈}\n3. 数据完整性 {#_3-数据完整性}\n4. **vinum** 对象 {#_4-vinum-对象}\n4.1. 卷大小考量 {#_4-1-卷大小考量}\n4.2. 冗余数据存储 {#_4-2-冗余数据存储}\n4.3. 选用哪种 Plex 组织方式？ {#_4-3-选用哪种-plex-组织方式}\n5. 若干示例 {#_5-若干示例}\n5.1. 配置文件 {#_5-1-配置文件}\ngvinum -> create config1\n5.2. 提升弹性：镜像 {#_5-2-提升弹性-镜像}\n5.3. 优化性能 {#_5-3-优化性能}\n5.4. 弹性与性能 {#_5-4-弹性与性能}\n6. 对象命名 {#_6-对象命名}\n6.1. 创建文件系统 {#_6-1-创建文件系统}\nnewfs /dev/gvinum/concat\n7. 配置 **vinum** {#_7-配置-vinum}\n7.1. 启动 {#_7-1-启动}\n7.1.1. 自动启动 {#_7-1-1-自动启动}\n8. 用 **vinum** 作为根文件系统 {#_8-用-vinum-作为根文件系统}\n8.1. 让 **vinum** 足够早地启动以支持根文件系统 {#_8-1-让-vinum-足够早地启动以支持根文件系统}\n8.2. 使基于 **vinum** 的根卷可被引导程序访问 {#_8-2-使基于-vinum-的根卷可被引导程序访问}\n8.3. 基于 **vinum** 的根卷设置示例 {#_8-3-基于-vinum-的根卷设置示例}\nsize   offset    fstype   [fsize bsize bps/cpg]\n8.4. 故障排除 {#_8-4-故障排除}\n8.4.1. 系统引导程序加载了，但系统不启动 {#_8-4-1-系统引导程序加载了-但系统不启动}\n8.4.2. 只加载了主引导程序 {#_8-4-2-只加载了主引导程序}\n8.4.3. 什么也引导不起来，引导程序崩溃 {#_8-4-3-什么也引导不起来-引导程序崩溃}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# vinum 卷管理器 {#vinum-卷管理器}

- 原文：[The vinum Volume Manager](https://docs.freebsd.org/en/articles/vinum/)

## 摘要 {#摘要}

**vinum** 是 FreeBSD 的卷管理器，以块设备驱动程序的形式实现虚拟磁盘驱动器，用来应对磁盘容量不足、速度受限与可靠性欠佳这三类问题。本文依次说明这三类问题的成因，介绍 **vinum** 的对象层次与配置方法，并交代把根文件系统放在 **vinum** 卷上的做法。

## 1. 概要 {#_1-概要}

无论使用哪种硬盘，总存在潜在的问题。硬盘可能容量太小、速度太慢，或者可靠性不足以满足系统的需求。硬盘在不断变大，数据存储需求同样如此。人们常常需要比单块硬盘容量更大的文件系统。针对这些问题，业界提出并实现了多种解决方案。

其中一种方法是使用多块硬盘，有时还带冗余。FreeBSD 基本系统除了支持硬件独立磁盘冗余阵列（RAID）系统所用的各种卡与控制器，还包含 **vinum** 卷管理器。它是一个块设备驱动程序，实现虚拟磁盘驱动器并应对上述三个问题。**vinum** 比传统磁盘存储提供更高的灵活性、性能与可靠性，并实现了 `RAID`-0、`RAID`-1 与 `RAID`-5 模型，既可单独使用，也可组合使用。

本章概述传统磁盘存储的潜在问题，并介绍 **vinum** 卷管理器。

> **警告**
>
>**vinum** 已弃用，FreeBSD 15.0 及更高版本中不再提供。建议用户迁移到 [gconcat(8)](https://man.freebsd.org/cgi/man.cgi?query=gconcat&sektion=8&format=html)、[gmirror(8)](https://man.freebsd.org/cgi/man.cgi?query=gmirror&sektion=8&format=html)、[gstripe(8)](https://man.freebsd.org/cgi/man.cgi?query=gstripe&sektion=8&format=html)、[graid(8)](https://man.freebsd.org/cgi/man.cgi?query=graid&sektion=8&format=html) 或 [zfs(8)](https://man.freebsd.org/cgi/man.cgi?query=zfs&sektion=8&format=html)。

> **注意**
>
>从 FreeBSD 5 起，**vinum** 经重写以融入 [GEOM 架构](https://docs.freebsd.org/en/books/handbook/geom/#geom)，同时保留了原有的理念、术语与磁盘上的元数据。这个重写版本称为 *gvinum*（即 *GEOM vinum*）。本章仍使用 **vinum** 这个名称，但所有命令都应以 `gvinum` 调用。内核模块的名称从原来的 **vinum.ko** 改为 **geom_vinum.ko**，所有设备节点位于 **/dev/gvinum** 下，而不是 **/dev/vinum**。自 FreeBSD 6 起，原有的 **vinum** 实现不再保留在代码库中。

## 2. 访问瓶颈 {#_2-访问瓶颈}

现代系统经常需要以高度并发的方式访问数据。例如，大型 FTP 或 HTTP 服务器可以维持数千个并发会话，并拥有多条通向外部世界的 100 Mbit/s 连接，远超大多数硬盘的持续传输速率。

当前的硬盘顺序传输数据的速度最高可达 70 MB/s，但在许多独立进程访问同一块硬盘、而它们可能只达到这一数值一小部分的环境中，这个数值无关紧要。在这种情况下，从磁盘子系统的角度看问题更有价值。关键参数是一次传输给子系统带来的负载，或者说一次传输占用参与传输的硬盘多长时间。

在任何磁盘传输中，硬盘都必须先定位磁头，等待第一个扇区转到读磁头下方，然后执行传输。这些动作可以视为原子操作，因为中途打断它们毫无意义。

以一次约 10 kB 的典型传输为例：当前这一代高性能硬盘平均用 3.5 毫秒即可完成磁头定位。最快的硬盘转速达每分钟 15,000 转，因此平均旋转延迟（半圈）为 2 毫秒。以 70 MB/s 的速率计算，传输本身约需 150 微秒，与定位时间相比几乎可以忽略。在这种情况下，有效传输速率下降到略高于 1 MB/s，并且显然高度依赖传输的大小。

应对这一瓶颈的传统而显然的办法是“更多主轴”：与其使用一块大硬盘，不如使用多块较小的硬盘，总存储空间相同。每块硬盘都能独立定位与传输，因此有效吞吐量提升的倍数接近所用硬盘的数量。

实际的吞吐提升小于所涉硬盘的数量。尽管每块硬盘都能并行传输，但无法保证请求均匀分布到各块硬盘上。总有一块硬盘的负载高于另一块。

硬盘负载的均匀程度很大程度上取决于数据在各块硬盘之间的划分方式。在下文的讨论中，把磁盘存储看作大量可按编号寻址的数据扇区会更方便，就像书中的页一样。最明显的做法是把虚拟磁盘按单块物理硬盘的大小划分为若干组连续扇区，并按这种方式存放，好比把一本大书撕成若干较小的部分。这种方法称为 *concatenation*（连接），其优点是各硬盘不必满足任何特定的大小关系。当对虚拟磁盘的访问均匀分布在其地址空间上时，这种方法效果良好；当访问集中在较小的区域时，改善就不那么明显。[连接组织](https://docs.freebsd.org/en/articles/vinum/#vinum-concat) 说明了连接组织中存储单元的分配顺序。

![vinum concat](../images/vinum/vinum-concat.png)

**图 1. 连接组织**

另一种映射方式是把地址空间划分为若干较小的等大部件，并依次存放到不同设备上。例如，前 256 个扇区存放在第一块硬盘上，接下来的 256 个扇区存放在下一块硬盘上，依此类推。填满最后一块硬盘后，再重复这一过程，直到所有硬盘被填满。这种映射称为 *striping*（条带化）或 RAID-0。

`RAID` 提供多种形式的容错，不过 RAID-0 这个称呼有些误导，因为它不提供任何冗余。条带化定位数据要费些功夫，当一次传输分散到多块硬盘上时还会带来额外的 I/O 负载，但它也能让各块硬盘的负载更为恒定。[条带组织](https://docs.freebsd.org/en/articles/vinum/#vinum-striped) 说明了条带组织中存储单元的分配顺序。

![vinum striped](../images/vinum/vinum-striped.png)

**图 2. 条带组织**

## 3. 数据完整性 {#_3-数据完整性}

硬盘的最后一个问题是它们并不可靠。尽管过去几年可靠性大幅提升，硬盘仍然是服务器核心部件中最容易出故障的一个。一旦发生故障，后果可能很严重，更换故障硬盘并恢复数据会造成服务器停机。

应对这一问题的一种方法是“镜像”，即 `RAID-1`，它在不同的物理硬件上保存两份数据。对卷的任何写入都会写到两块硬盘上；读取可由任意一块满足，因此一块硬盘故障时，数据仍可从另一块硬盘获得。

镜像有两个问题：

- 它所需的磁盘存储空间是非冗余方案的两倍。
- 写入必须对两块硬盘都执行，因此占用的带宽是非镜像卷的两倍。读取没有性能损失，甚至可能更快。

另一种方案是“奇偶校验”，在 `RAID` 级别 2、3、4 与 5 中实现。其中 `RAID-5` 最值得关注。在 **vinum** 的实现中，它是条带组织的一种变体，把每个条带中的一个块用于存放其余某个块的奇偶校验。在 **vinum** 的实现中，`RAID-5` plex 与条带 plex 类似，区别在于它在每个条带中都包含一个奇偶校验块，以此实现 `RAID-5`。按照 `RAID-5` 的要求，这个奇偶校验块的位置在每个条带之间轮换。数据块中的数字表示相对块号。

![vinum raid5 org](../images/vinum/vinum-raid5-org.png)

**图 3. `RAID`-5 组织形式**

与镜像相比，`RAID-5` 的优点是所需存储空间显著更少。读取访问与条带组织相似，但写入访问明显更慢，约为读取性能的 25%。若一块硬盘故障，阵列可以降级模式继续运行：从其余可访问硬盘之一读取时照常进行，而对故障硬盘的读取则由其余所有硬盘上对应的块重新计算得出。

## 4. **vinum** 对象 {#_4-vinum-对象}

为应对这些问题，**vinum** 实现了四层对象层次：

- 最直观的对象是虚拟磁盘，称为 *volume*（卷）。卷的属性与 UNIX® 磁盘驱动器基本相同，只有一些细微差别。例如，卷没有大小限制。
- 卷由 *plex* 组成，每个 plex 代表一个卷的全部地址空间。层次中的这一级提供冗余。可以把 plex 看作镜像阵列中的各块硬盘，每块都包含相同的数据。
- 由于 **vinum** 存在于 UNIX® 磁盘存储框架之内，本可以把 UNIX® 分区用作多盘 plex 的构造单元。但事实证明这过于死板，因为 UNIX® 磁盘只能有数量有限的分区。于是 **vinum** 把一个 UNIX® 分区（即 *drive*，驱动器）细分为若干连续区域，称为 *subdisk*（子磁盘），用作 plex 的构造单元。
- 子磁盘位于 **vinum** 驱动器（*drive*）上，目前就是 UNIX® 分区。**vinum** 驱动器可以包含任意数量的子磁盘。除驱动器开头用于存放配置与状态信息的一小块区域外，整个驱动器都可用于存储数据。

以下几节说明这些对象如何提供 **vinum** 所需的功能。

### 4.1. 卷大小考量 {#_4-1-卷大小考量}

Plex 可以包含多个子磁盘，分布到 **vinum** 配置中的所有驱动器上。因此，单个驱动器的大小并不限制 plex 或卷的大小。

### 4.2. 冗余数据存储 {#_4-2-冗余数据存储}

**vinum** 通过为一个卷挂接多个 plex 来实现镜像。每个 plex 都是卷中数据的一份表示。一个卷可以包含 1 到 8 个 plex。

尽管一个 plex 代表卷的完整数据，但其表示中的部分内容在物理上可能缺失，这或者出于有意（不为 plex 的某些部分定义子磁盘），或者出于意外（驱动器故障所致）。只要至少有一个 plex 能提供卷全部地址范围的数据，卷就能完全正常工作。

### 4.3. 选用哪种 Plex 组织方式？ {#_4-3-选用哪种-plex-组织方式}

**vinum** 在 plex 层次上既实现连接，也实现条带化：

- *concatenated plex*（连接 plex）依次使用各子磁盘的地址空间。连接 plex 最灵活，因为它们可以包含任意数量的子磁盘，且子磁盘的长度可以不同。通过添加子磁盘可以扩展 plex。它们比条带 plex 占用的 CPU 时间更少，尽管两者的 CPU 开销差异无法测量。另一方面，它们最容易出现热点，即一块硬盘非常繁忙而其他硬盘空闲。
- *striped plex*（条带 plex）把数据条带化到各子磁盘上。所有子磁盘必须大小相同，且至少要有两个子磁盘，才能与连接 plex 区分开。条带 plex 的最大优点是减少热点。选择最优的条带大小（约 256 kB），可以让各组成驱动器的负载趋于均衡。通过添加新子磁盘来扩展 plex 过于复杂，**vinum** 没有实现。

[vinum 的 Plex 组织方式](https://docs.freebsd.org/en/articles/vinum/#vinum-comparison) 汇总了各种 plex 组织方式的优缺点。

**表 1. vinum 的 Plex 组织方式**

| Plex 类型 | 最少子磁盘数 | 能否添加子磁盘 | 是否必须等大 | 应用场合 |
| :---: | :---: | :---: | :---: | :---: |
| 连接（concatenated） | 1 | 能 | 否 | 大型数据存储，布局灵活性最大，性能适中 |
| 条带（striped） | 2 | 不能 | 是 | 高性能，适合高度并发访问 |

## 5. 若干示例 {#_5-若干示例}

**vinum** 维护一个 *configuration database*（配置数据库），描述单个系统已知的对象。最初，用户借助 [gvinum(8)](https://man.freebsd.org/cgi/man.cgi?query=gvinum&sektion=8&format=html) 由一个或多个配置文件创建该配置数据库。**vinum** 在其控制的每块磁盘 *device*（设备）上存放一份配置数据库副本。数据库在每次状态变化时更新，因此重启后能准确恢复每个 **vinum** 对象的状态。

### 5.1. 配置文件 {#_5-1-配置文件}

配置文件描述各个 **vinum** 对象。一个简单卷的定义可能如下：

```ini,label=ini
    drive a device /dev/da3h
    volume myvol
      plex org concat
        sd length 512m drive a
```

这个文件描述四个 **vinum** 对象：

- *drive* 行描述一个磁盘分区（*drive*，驱动器）及其相对于底层硬件的位置，并赋予符号名称 *a*。把符号名称与设备名称分开，硬盘就可以从一个位置移到另一个位置而不致混乱。
- *volume* 行描述一个卷。唯一必需的属性是名称，这里是 *myvol*。
- *plex* 行定义一个 plex。唯一必需的参数是组织方式，这里是 *concat*。无需指定名称，因为系统会自动从卷名生成名称，加上后缀 *.px*，其中 *x* 是该 plex 在卷中的编号。因此这个 plex 将被称为 *myvol.p0*。
- *sd* 行描述一个子磁盘。最低限度需要指定存放它的驱动器名称与子磁盘的长度。无需指定名称，系统会自动分配名称，由 plex 名加上后缀 *.sx* 得到，其中 *x* 是该子磁盘在 plex 中的编号。因此 **vinum** 给这个子磁盘起的名称是 *myvol.p0.s0*。

处理完该文件后，[gvinum(8)](https://man.freebsd.org/cgi/man.cgi?query=gvinum&sektion=8&format=html) 产生如下输出：

```sh,label=sh

#  gvinum -> create config1
Configuration summary
Drives:         1 (4 configured)
Volumes:        1 (4 configured)
Plexes:         1 (8 configured)
Subdisks:       1 (16 configured)

  D a                     State: up       Device /dev/da3h      Avail: 2061/2573 MB (80%)

  V myvol                 State: up       Plexes:       1 Size:      512 MB

  P myvol.p0            C State: up       Subdisks:     1 Size:      512 MB

  S myvol.p0.s0           State: up       PO:        0  B Size:      512 MB
```

这段输出展示了 [gvinum(8)](https://man.freebsd.org/cgi/man.cgi?query=gvinum&sektion=8&format=html) 的简要列表格式。它的图形表示见 [一个简单的 vinum 卷](https://docs.freebsd.org/en/articles/vinum/#vinum-simple-vol)。

![vinum simple vol](../images/vinum/vinum-simple-vol.png)

**图 4. 一个简单的 vinum 卷**

这幅图以及后续各图表示的是卷，卷包含 plex，plex 又包含子磁盘。本例中，卷包含一个 plex，该 plex 包含一个子磁盘。

这个特定的卷相比常规磁盘分区没有任何特别的优势。它只包含一个 plex，因此不具冗余。该 plex 只包含一个子磁盘，因此存储分配与常规磁盘分区没有区别。以下几节演示若干更有意思的配置方法。

### 5.2. 提升弹性：镜像 {#_5-2-提升弹性-镜像}

通过镜像可以提升卷的弹性。规划镜像卷时，要确保各 plex 的子磁盘位于不同的驱动器上，这样单个驱动器故障不会同时拖垮两个 plex。下面的配置为一个卷建立镜像：

```ini,label=ini
	drive b device /dev/da4h
	volume mirror
      plex org concat
        sd length 512m drive a
	  plex org concat
	    sd length 512m drive b
```

在本例中，无需再次指定驱动器 *a* 的定义，因为 **vinum** 在其配置数据库中记录所有对象。处理完该定义后，配置如下：

```sh,label=sh

	Drives:         2 (4 configured)
	Volumes:        2 (4 configured)
	Plexes:         3 (8 configured)
	Subdisks:       3 (16 configured)

	D a                     State: up       Device /dev/da3h       Avail: 1549/2573 MB (60%)
	D b                     State: up       Device /dev/da4h       Avail: 2061/2573 MB (80%)

    V myvol                 State: up       Plexes:       1 Size:        512 MB
    V mirror                State: up       Plexes:       2 Size:        512 MB

    P myvol.p0            C State: up       Subdisks:     1 Size:        512 MB
    P mirror.p0           C State: up       Subdisks:     1 Size:        512 MB
    P mirror.p1           C State: initializing     Subdisks:     1 Size:        512 MB

    S myvol.p0.s0           State: up       PO:        0  B Size:        512 MB
	S mirror.p0.s0          State: up       PO:        0  B Size:        512 MB
	S mirror.p1.s0          State: empty    PO:        0  B Size:        512 MB
```

[一个镜像的 vinum 卷](https://docs.freebsd.org/en/articles/vinum/#vinum-mirrored-vol) 以图形方式展示了这一结构。

![vinum mirrored vol](../images/vinum/vinum-mirrored-vol.png)

**图 5. 一个镜像的 vinum 卷**

在本例中，每个 plex 都包含完整的 512 MB 地址空间。与上一个例子一样，每个 plex 只包含一个子磁盘。

### 5.3. 优化性能 {#_5-3-优化性能}

上例中的镜像卷比非镜像卷更能抗故障，但性能较差，因为每次写入该卷都需要写入两块硬盘，占用更大比例的总磁盘带宽。出于性能考虑，需要另一种做法：不做镜像，而是把数据条带化到尽可能多的硬盘上。下面的配置展示了一个 plex 跨四块硬盘条带化的卷：

```ini,label=ini
        drive c device /dev/da5h
	drive d device /dev/da6h
	volume stripe
	plex org striped 512k
	  sd length 128m drive a
	  sd length 128m drive b
	  sd length 128m drive c
	  sd length 128m drive d
```

和之前一样，不必重复定义 **vinum** 已知的驱动器。处理完该定义后，配置如下：

```sh,label=sh

	Drives:         4 (4 configured)
	Volumes:        3 (4 configured)
	Plexes:         4 (8 configured)
	Subdisks:       7 (16 configured)

    D a                     State: up       Device /dev/da3h        Avail: 1421/2573 MB (55%)
    D b                     State: up       Device /dev/da4h        Avail: 1933/2573 MB (75%)
    D c                     State: up       Device /dev/da5h        Avail: 2445/2573 MB (95%)
    D d                     State: up       Device /dev/da6h        Avail: 2445/2573 MB (95%)

    V myvol                 State: up       Plexes:       1 Size:        512 MB
    V mirror                State: up       Plexes:       2 Size:        512 MB
    V striped               State: up       Plexes:       1 Size:        512 MB

    P myvol.p0            C State: up       Subdisks:     1 Size:        512 MB
    P mirror.p0           C State: up       Subdisks:     1 Size:        512 MB
    P mirror.p1           C State: initializing     Subdisks:     1 Size:        512 MB
    P striped.p1            State: up       Subdisks:     1 Size:        512 MB

    S myvol.p0.s0           State: up       PO:        0  B Size:        512 MB
    S mirror.p0.s0          State: up       PO:        0  B Size:        512 MB
    S mirror.p1.s0          State: empty    PO:        0  B Size:        512 MB
    S striped.p0.s0         State: up       PO:        0  B Size:        128 MB
    S striped.p0.s1         State: up       PO:      512 kB Size:        128 MB
    S striped.p0.s2         State: up       PO:     1024 kB Size:        128 MB
    S striped.p0.s3         State: up       PO:     1536 kB Size:        128 MB
```

![vinum striped vol](../images/vinum/vinum-striped-vol.png)

**图 6. 一个条带化的 vinum 卷**

这个卷在 [一个条带化的 vinum 卷](https://docs.freebsd.org/en/articles/vinum/#vinum-striped-vol) 一图中给出表示。条带的深浅表示其在 plex 地址空间中的位置，最浅的条带在最前，最深的在最后。

### 5.4. 弹性与性能 {#_5-4-弹性与性能}

在硬件充足的情况下，可以构建出相比标准 UNIX® 分区在弹性与性能两方面都更优的卷。一个典型的配置文件可能如下：

```ini,label=ini
	volume raid10
      plex org striped 512k
        sd length 102480k drive a
        sd length 102480k drive b
        sd length 102480k drive c
        sd length 102480k drive d
        sd length 102480k drive e
      plex org striped 512k
        sd length 102480k drive c
        sd length 102480k drive d
        sd length 102480k drive e
        sd length 102480k drive a
        sd length 102480k drive b
```

第二个 plex 的子磁盘与第一个 plex 的子磁盘错开两块驱动器。这有助于确保即使一次传输跨两块驱动器，写入也不会落到相同的子磁盘上。

[一个镜像且条带化的 vinum 卷](https://docs.freebsd.org/en/articles/vinum/#vinum-raid10-vol) 表示这个卷的结构。

![vinum raid10 vol](../images/vinum/vinum-raid10-vol.png)

**图 7. 一个镜像且条带化的 vinum 卷**

## 6. 对象命名 {#_6-对象命名}

**vinum** 为 plex 与子磁盘分配默认名称，不过这些名称可以覆盖。不建议覆盖默认名称，因为这不会带来显著好处，反而可能造成混乱。

名称可以包含任何非空白字符，但建议限制为字母、数字与下划线。卷、plex 与子磁盘的名称最长可达 64 个字符，驱动器的名称最长可达 32 个字符。

**vinum** 对象在 **/dev/gvinum** 层次中被分配设备节点。上面的配置会让 **vinum** 创建下列设备节点：

- 每个卷的设备条目。这些是 **vinum** 使用的主要设备。上面的配置会包含设备 **/dev/gvinum/myvol**、**/dev/gvinum/mirror**、**/dev/gvinum/striped**、**/dev/gvinum/raid5** 与 **/dev/gvinum/raid10**。
- 所有卷都在 **/dev/gvinum/** 下获得直接条目。
- 目录 **/dev/gvinum/plex** 与 **/dev/gvinum/sd**，分别包含每个 plex 与每个子磁盘的设备节点。

例如，考虑下面的配置文件：

```ini,label=ini
	drive drive1 device /dev/sd1h
	drive drive2 device /dev/sd2h
	drive drive3 device /dev/sd3h
	drive drive4 device /dev/sd4h
    volume s64 setupstate
      plex org striped 64k
        sd length 100m drive drive1
        sd length 100m drive drive2
        sd length 100m drive drive3
        sd length 100m drive drive4
```

处理完该文件后，[gvinum(8)](https://man.freebsd.org/cgi/man.cgi?query=gvinum&sektion=8&format=html) 在 **/dev/gvinum** 中创建如下结构：

```sh,label=sh
	drwxr-xr-x  2 root  wheel       512 Apr 13
16:46 plex
	crwxr-xr--  1 root  wheel   91,   2 Apr 13 16:46 s64
	drwxr-xr-x  2 root  wheel       512 Apr 13 16:46 sd

    /dev/vinum/plex:
    total 0
    crwxr-xr--  1 root  wheel   25, 0x10000002 Apr 13 16:46 s64.p0

    /dev/vinum/sd:
    total 0
    crwxr-xr--  1 root  wheel   91, 0x20000002 Apr 13 16:46 s64.p0.s0
    crwxr-xr--  1 root  wheel   91, 0x20100002 Apr 13 16:46 s64.p0.s1
    crwxr-xr--  1 root  wheel   91, 0x20200002 Apr 13 16:46 s64.p0.s2
    crwxr-xr--  1 root  wheel   91, 0x20300002 Apr 13 16:46 s64.p0.s3
```

虽然建议不为 plex 与子磁盘指定专门名称，但 **vinum** 驱动器必须命名。这使驱动器可以移动到不同位置而仍能被自动识别。驱动器名称最长可达 32 个字符。

### 6.1. 创建文件系统 {#_6-1-创建文件系统}

在系统看来，卷与磁盘完全相同，只有一个例外。与 UNIX® 驱动器不同，**vinum** 不对卷进行分区，因此卷中不包含分区表。这要求修改一些磁盘工具，尤其是 [newfs(8)](https://man.freebsd.org/cgi/man.cgi?query=newfs&sektion=8&format=html)，使其不再试图把 **vinum** 卷名的最后一个字母解释为分区标识。例如，一块硬盘的名称可能是 **/dev/ad0a** 或 **/dev/da2h**。这两个名称分别表示第一块（0）IDE 硬盘（**ad**）上的第一个分区（**a**）与第三块（2）SCSI 硬盘（**da**）上的第八个分区（**h**）。相比之下，**vinum** 卷的名称可能是 **/dev/gvinum/concat**，它与分区名毫无关系。

要在这个卷上创建文件系统，使用 [newfs(8)](https://man.freebsd.org/cgi/man.cgi?query=newfs&sektion=8&format=html)：

```sh,label=sh
# newfs /dev/gvinum/concat
```

## 7. 配置 **vinum** {#_7-配置-vinum}

**GENERIC** 内核不包含 **vinum**。可以构建包含 **vinum** 的自定义内核，但不建议这样做。启动 **vinum** 的标准方式是把它作为内核模块。无需使用 [kldload(8)](https://man.freebsd.org/cgi/man.cgi?query=kldload&sektion=8&format=html)，因为 [gvinum(8)](https://man.freebsd.org/cgi/man.cgi?query=gvinum&sektion=8&format=html) 启动时会检查模块是否已加载，若未加载则自动加载。

### 7.1. 启动 {#_7-1-启动}

**vinum** 把配置信息以与配置文件中基本相同的形式存放在磁盘切片上。从配置数据库中读取时，**vinum** 能识别若干在配置文件中不允许使用的关键字。例如，某个磁盘配置可能包含如下内容：

```ini,label=ini
volume myvol state up
volume bigraid state down
plex name myvol.p0 state up org concat vol myvol
plex name myvol.p1 state up org concat vol myvol
plex name myvol.p2 state init org striped 512b vol myvol
plex name bigraid.p0 state initializing org raid5 512b vol bigraid
sd name myvol.p0.s0 drive a plex myvol.p0 state up len 1048576b driveoffset 265b plexoffset 0b
sd name myvol.p0.s1 drive b plex myvol.p0 state up len 1048576b driveoffset 265b plexoffset 1048576b
sd name myvol.p1.s0 drive c plex myvol.p1 state up len 1048576b driveoffset 265b plexoffset 0b
sd name myvol.p1.s1 drive d plex myvol.p1 state up len 1048576b driveoffset 265b plexoffset 1048576b
sd name myvol.p2.s0 drive a plex myvol.p2 state init len 524288b driveoffset 1048841b plexoffset 0b
sd name myvol.p2.s1 drive b plex myvol.p2 state init len 524288b driveoffset 1048841b plexoffset 524288b
sd name myvol.p2.s2 drive c plex myvol.p2 state init len 524288b driveoffset 1048841b plexoffset 1048576b
sd name myvol.p2.s3 drive d plex myvol.p2 state init len 524288b driveoffset 1048841b plexoffset 1572864b
sd name bigraid.p0.s0 drive a plex bigraid.p0 state initializing len 4194304b driveoff set 1573129b plexoffset 0b
sd name bigraid.p0.s1 drive b plex bigraid.p0 state initializing len 4194304b driveoff set 1573129b plexoffset 4194304b
sd name bigraid.p0.s2 drive c plex bigraid.p0 state initializing len 4194304b driveoff set 1573129b plexoffset 8388608b
sd name bigraid.p0.s3 drive d plex bigraid.p0 state initializing len 4194304b driveoff set 1573129b plexoffset 12582912b
sd name bigraid.p0.s4 drive e plex bigraid.p0 state initializing len 4194304b driveoff set 1573129b plexoffset 16777216b
```

这里明显的差别是出现了显式的位置信息与命名（这两者都允许但不鼓励）以及状态信息。**vinum** 不在配置信息中保存驱动器的信息。它扫描已配置的磁盘驱动器，查找带有 **vinum** 标签的分区，以此找到驱动器。这样即使驱动器被赋予了不同的 UNIX® 驱动器 ID，**vinum** 也能正确识别。

#### 7.1.1. 自动启动 {#_7-1-1-自动启动}

内核模块加载完成后，*Gvinum* 总是会自动启动，这一行为通过 [loader.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=loader.conf&sektion=5&format=html) 配置。要在启动时加载 *Gvinum* 模块，把 `geom_vinum_load="YES"` 加到 **/boot/loader.conf** 中。

用 `gvinum start` 启动 **vinum** 时，**vinum** 会从某块 **vinum** 驱动器读取配置数据库。正常情况下，每块驱动器都保存一份相同的配置数据库副本，因此读取哪一块都无关紧要。不过在系统崩溃之后，**vinum** 必须判定哪块驱动器的更新时间最近，并从这块驱动器读取配置。如有必要，它再依次从更旧的驱动器更新配置。

## 8. 用 **vinum** 作为根文件系统 {#_8-用-vinum-作为根文件系统}

对于使用 **vinum** 全面镜像文件系统的机器，最好也把根文件系统镜像起来。搭建这样的配置不像镜像任意文件系统那样简单，原因在于：

- 根文件系统必须在启动过程的很早阶段就可用，因此此时 **vinum** 基础设施必须已经就绪。
- 包含根文件系统的卷同时还包含系统引导程序与内核。读取这些内容必须使用宿主系统的原生工具，例如 BIOS，而这类工具通常无法理解 **vinum** 的细节。

以下几节中，“根卷”一词一般指包含根文件系统的 **vinum** 卷。

### 8.1. 让 **vinum** 足够早地启动以支持根文件系统 {#_8-1-让-vinum-足够早地启动以支持根文件系统}

**vinum** 必须在系统启动早期就可用，因为 [loader(8)](https://man.freebsd.org/cgi/man.cgi?query=loader&sektion=8&format=html) 要在启动内核之前加载 **vinum** 内核模块。把下面这一行加入 **/boot/loader.conf** 即可：

```ini,label=ini
geom_vinum_load="YES"
```

### 8.2. 使基于 **vinum** 的根卷可被引导程序访问 {#_8-2-使基于-vinum-的根卷可被引导程序访问}

当前的 FreeBSD 引导程序只有 7.5 KB 代码，无法理解 **vinum** 的内部结构。这意味着它既不能解析 **vinum** 配置数据，也无法确定引导卷的组成要素。因此需要一些变通办法，让引导代码以为存在一个包含根文件系统的标准 `a` 分区。

为此，根卷必须满足下列要求：

- 根卷不能是条带卷或 `RAID`-5 卷。
- 根卷的每个 plex 中最多只能包含一个连接子磁盘。

注意，使用多个 plex（每个含有一份根文件系统副本）既可行也值得。在内核挂载根文件系统之前，引导过程只会用其中一份副本查找引导程序与所有启动文件。这些 plex 中的每一个子磁盘都需要有自己的 `a` 分区假象，相应设备才能引导。并不严格要求这些伪造的 `a` 分区在各自设备内的偏移量与其他含有根卷 plex 的设备保持一致。不过，以这种方式创建 **vinum** 卷大概是个好主意，这样得到的镜像设备是对称的，可以避免混乱。

要为包含根卷一部分的每台设备建立这样的 `a` 分区，需要完成以下步骤：

1. 用下面的命令查看该设备中属于根卷的子磁盘的位置（相对设备起始处的偏移量）与大小：

```sh,label=sh
   # gvinum l -rv root
```

   **vinum** 的偏移量与大小以字节为单位。必须除以 512 才能得到 `bsdlabel` 使用的块号。

2. 对参与根卷的每台设备执行下面的命令：

```sh,label=sh
   # bsdlabel -e devname
```

   *devname* 必须是磁盘名称（对于没有切片表的磁盘，如 **da0**），或切片名称（如 **ad0s1**）。

   如果设备上已存在来自 **vinum** 之前根文件系统的 `a` 分区，应把它改名为其他名称，使其仍可访问（以防万一），但不再默认用于引导系统。当前已挂载的根文件系统无法改名，因此必须在从“Fixit”介质引导时执行，或者分两步进行：在镜像中先操作当前未用于引导的那块磁盘。

   必须把该设备上 **vinum** 分区的偏移量（如果有）加到该设备上相应根卷子磁盘的偏移量上。所得的值将成为新 `a` 分区的 `offset` 值。该分区的 `size` 值可以直接取上面计算的结果。`fstype` 应为 `4.2BSD`。`fsize`、`bsize` 与 `cpg` 值应与实际文件系统匹配，不过在此上下文中它们并不重要。

   这样就会建立一个新的 `a` 分区，与该设备上的 **vinum** 分区重叠。只有当 **vinum** 分区已用 `vinum` fstype 正确标记时，`bsdlabel` 才允许这种重叠。

3. 现在，含有根卷一份副本的每台设备上都有了伪造的 `a` 分区。强烈建议用类似下面的命令验证结果：

```sh,label=sh
   # fsck -n /dev/devnamea
```

要记住，所有包含控制信息的文件都必须相对于 **vinum** 卷中的根文件系统，而在搭建新的 **vinum** 根卷时，这个根文件系统可能与当前生效的根文件系统并不一致。因此尤其要注意 **/etc/fstab** 与 **/boot/loader.conf**。

下次重启时，引导程序应当从新的基于 **vinum** 的根文件系统中找到合适的控制信息，并据此行事。在内核初始化过程结束时，所有设备都已宣告之后，表明这一设置成功的显著标志是类似下面的消息：

```sh,label=sh
Mounting root from ufs:/dev/gvinum/root
```

### 8.3. 基于 **vinum** 的根卷设置示例 {#_8-3-基于-vinum-的根卷设置示例}

设置好 **vinum** 根卷后，`gvinum l -rv root` 的输出可能如下：

```sh,label=sh
...
Subdisk root.p0.s0:
		Size:        125829120 bytes (120 MB)
		State: up
		Plex root.p0 at offset 0 (0  B)
		Drive disk0 (/dev/da0h) at offset 135680 (132 kB)

Subdisk root.p1.s0:
		Size:        125829120 bytes (120 MB)
		State: up
		Plex root.p1 at offset 0 (0  B)
		Drive disk1 (/dev/da1h) at offset 135680 (132 kB)
```

需要注意的数值是 `135680`，即相对于分区 **/dev/da0h** 的偏移量。按 `bsdlabel` 的说法，这相当于 265 个 512 字节的磁盘块。同样，这个根卷的大小是 245760 个 512 字节块。包含该根卷第二份副本的 **/dev/da1h** 具有对称的设置。

这两台设备的 `bsdlabel` 可能如下：

```sh,label=sh
...
8 partitions:
#        size   offset    fstype   [fsize bsize bps/cpg]
  a:   245760      281    4.2BSD     2048 16384     0  # (Cyl.    0*- 15*)
  c: 71771688        0    unused        0     0        # (Cyl.    0 - 4467*)
  h: 71771672       16     vinum                       # (Cyl.    0*- 4467*)
```

可以看到，伪造的 `a` 分区的 `size` 参数与上面算出的值一致，而 `offset` 参数是 **vinum** 分区 `h` 内的偏移量与该分区在设备或切片中偏移量之和。这是避免 [什么也引导不起来，引导程序崩溃](https://docs.freebsd.org/en/articles/vinum/#vinum-root-panic) 所述问题的典型设置。整个 `a` 分区完全位于包含该设备全部 **vinum** 数据的 `h` 分区之内。

在上面的示例中，整个设备都专用于 **vinum**，没有遗留 **vinum** 之前的根分区。

### 8.4. 故障排除 {#_8-4-故障排除}

下面列出一些已知的陷阱与解决办法。

#### 8.4.1. 系统引导程序加载了，但系统不启动 {#_8-4-1-系统引导程序加载了-但系统不启动}

如果系统因故无法继续启动，可以在 10 秒倒计时警告时按空格键中断引导程序。输入 `show` 可以查看 loader 变量 `vinum.autostart`，用 `set` 或 `unset` 可以修改它。

如果 **vinum** 内核模块还不在自动加载的模块列表中，输入 `load geom_vinum`。

准备好之后，输入 `boot -as` 即可继续启动过程，其中 `-as` 要求内核询问要挂载哪个根文件系统（`-a`），并让启动过程停在单用户模式（`-s`），此时根文件系统以只读方式挂载。这样即便多 plex 卷中只挂载了一个 plex，也不会造成 plex 之间的数据不一致。

在提示输入要挂载的根文件系统时，可以输入任何包含有效根文件系统的设备。如果 **/etc/fstab** 配置正确，默认值应当类似 `ufs:/dev/gvinum/root`。典型的备选值可能类似 `ufs:da0d`，它可以是设想中存放 **vinum** 之前根文件系统的分区。如果在这里输入某个别名 `a` 分区，要格外小心，确认它确实引用 **vinum** 根设备的子磁盘，因为在镜像设置中这样做只会挂载镜像根设备的一部分。如果之后要以读写方式挂载该文件系统，就必须移除 **vinum** 根卷的其他 plex，否则这些 plex 会携带不一致的数据。

#### 8.4.2. 只加载了主引导程序 {#_8-4-2-只加载了主引导程序}

如果 **/boot/loader** 加载失败，但主引导程序仍能加载（启动过程刚开始后屏幕左列出现一个破折号即为此情形），可以尝试按空格键中断主引导程序。这会让引导程序停在 [第二阶段](https://docs.freebsd.org/en/books/handbook/boot/#boot-boot1)。此时可以尝试从备用分区引导，例如从已经移出 `a` 分区的原根文件系统所在分区引导。

#### 8.4.3. 什么也引导不起来，引导程序崩溃 {#_8-4-3-什么也引导不起来-引导程序崩溃}

如果引导程序被 **vinum** 的安装过程破坏，就会出现这种情况。遗憾的是，**vinum** 会在其分区开头意外地只留出 4 KB 空闲空间，随后才开始写入其 **vinum** 头信息。然而第一、第二阶段引导程序加上 `bsdlabel` 需要 8 KB。因此，如果 **vinum** 分区从本应可引导的切片或磁盘的 0 偏移处开始，**vinum** 的设置就会毁掉引导程序。

同样，如果通过从“Fixit”介质引导恢复了上述情况，并按照 [第二阶段](https://docs.freebsd.org/en/books/handbook/boot/#boot-boot1) 所述用 `bsdlabel -B` 重新安装了引导程序，那么引导程序会毁掉 **vinum** 头，**vinum** 将再也找不到它的磁盘。尽管实际的 **vinum** 配置数据与 **vinum** 卷中的数据不会被毁掉，而且只要重新输入完全相同的 **vinum** 配置数据就能恢复全部数据，这种情况仍然很难修复。必须把整个 **vinum** 分区至少移动 4 KB，才能让 **vinum** 头与系统引导程序不再冲突。
