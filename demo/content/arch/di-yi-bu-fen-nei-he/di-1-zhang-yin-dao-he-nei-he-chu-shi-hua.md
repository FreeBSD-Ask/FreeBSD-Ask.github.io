+++
title = "第 1 章 引导和内核初始化"
template = "page.html"
weight = 7
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-1-zhang-yin-dao-he-nei-he-chu-shi-hua.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-1-zhang-yin-dao-he-nei-he-chu-shi-hua"
edit_path = "di-yi-bu-fen-nei-he/di-1-zhang-yin-dao-he-nei-he-chu-shi-hua.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "概述", path = "@/arch/gai-shu.md" }
next = { title = "第 2 章 内核中的锁", path = "@/arch/di-yi-bu-fen-nei-he/di-2-zhang-nei-he-zhong-de-suo.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 1 章 引导和内核初始化\n第 1 章 引导和内核初始化 { 第 1 章 引导和内核初始化} 1.1. 概要 { 1 1 概要} 本章概述从 BIOS（固件）POST 到创建第一个用户进程的引导与系统初始化过程。由于系统启动的最初步骤高度依赖架构，本章以 IA 32 架构为例。但 AMD64 和 ARM64 架构是更重要、更有说服力的例子，就本文档的主题而言，应当在不久的将来加以讲解。 FreeBSD 的引导过程可能出人意料地复杂。BIOS 转交控制权之后，必须先完成大量底层配置，才能加载并执行内核。这一配置必须以简单而灵活的方式完成，为用户提供充分的自定义空间。 1.2. 概述 { 1 2 概述} 引导过程是一项与机器高度相关的活动。不仅每种计算机架构都需要编写代码，同一架构上也可能存在多种引导方式。例如， stand 目录的列表就显示了大量依赖架构的代码。每一种受支持的架构都有对应的目录。FreeBSD 支持 CSM 引导标准（兼容性支持模块）。因此，FreeBSD 既支持 CSM 引导（同时支持 GPT 和 MBR 分区），也支持 UEFI 引导（完全支持 GPT，基本支持 MBR）。FreeBSD 还支持从 ext2fs、MSDOS、UFS 和 ZFS 加载文件。它还支持 ZFS 的引导环境功能，该功能允许宿主操作系统传达关于引导对象的详细信息，这些信息超出了以往简单分区所能表达的范围。但如今 UEF\n第 1 章 引导和内核初始化 {#第-1-章-引导和内核初始化}\n1.1. 概要 {#_1-1-概要}\n1.2. 概述 {#_1-2-概述}\n1.3. BIOS {#_1-3-bios}\n1.4. 主引导记录（`boot0`） {#_1-4-主引导记录-boot0}\n1.5. `boot1` 阶段 {#_1-5-boot1-阶段}\n1.6. BTX 服务端 {#_1-6-btx-服务端}\n1.7. boot2 阶段 {#_1-7-boot2-阶段}\n1.8. loader 阶段 {#_1-8-loader-阶段}\n1.9. 内核初始化 {#_1-9-内核初始化}\n1.9.1. `init386()` {#_1-9-1-init386}\n1.9.2. `mi_startup()` {#_1-9-2-mi-startup}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 1 章 引导和内核初始化 {#第-1-章-引导和内核初始化}

## 1.1. 概要 {#_1-1-概要}

本章概述从 BIOS（固件）POST 到创建第一个用户进程的引导与系统初始化过程。由于系统启动的最初步骤高度依赖架构，本章以 IA-32 架构为例。但 AMD64 和 ARM64 架构是更重要、更有说服力的例子，就本文档的主题而言，应当在不久的将来加以讲解。

FreeBSD 的引导过程可能出人意料地复杂。BIOS 转交控制权之后，必须先完成大量底层配置，才能加载并执行内核。这一配置必须以简单而灵活的方式完成，为用户提供充分的自定义空间。

## 1.2. 概述 {#_1-2-概述}

引导过程是一项与机器高度相关的活动。不仅每种计算机架构都需要编写代码，同一架构上也可能存在多种引导方式。例如，**stand** 目录的列表就显示了大量依赖架构的代码。每一种受支持的架构都有对应的目录。FreeBSD 支持 CSM 引导标准（兼容性支持模块）。因此，FreeBSD 既支持 CSM 引导（同时支持 GPT 和 MBR 分区），也支持 UEFI 引导（完全支持 GPT，基本支持 MBR）。FreeBSD 还支持从 ext2fs、MSDOS、UFS 和 ZFS 加载文件。它还支持 ZFS 的引导环境功能，该功能允许宿主操作系统传达关于引导对象的详细信息，这些信息超出了以往简单分区所能表达的范围。但如今 UEFI 比 CSM 更重要。下面的示例展示一台 x86 计算机从 MBR 分区的硬盘引导，其中第一个扇区存放着 FreeBSD **boot0** 多重引导加载程序。该引导代码启动了 FreeBSD 的三阶段引导过程。

理解这一过程的关键在于：它是一系列复杂度递增的阶段。这些阶段是 **boot1**、**boot2** 和 **loader**（详见 [boot(8)](https://man.freebsd.org/cgi/man.cgi?query=boot&sektion=8&format=html)）。引导系统依次执行每个阶段。最后一个阶段 **loader** 负责加载 FreeBSD 内核。下文将逐一考察每个阶段。

下面是各引导阶段生成的输出示例。实际输出可能因机器而异：

| **FreeBSD 组件** | **输出（可能不同）** |
| :---: | :---: |
| `boot0` | `F1    FreeBSD` `F2    BSD` `F5    Disk 2` |
| `boot2` [^1] | `>>FreeBSD/x86 BOOT` `Default: 0:ad(0p4)/boot/loader` `boot:` |
| **loader** | `BTX loader 1.00 BTX version is 1.02` `Consoles: internal video/keyboard` `BIOS drive C: is disk0` `BIOS 639kB/2096064kB available memory` `FreeBSD/x86 bootstrap loader, Revision 1.1` `Console internal video/keyboard` `(root@releng1.nyi.freebsd.org, Fri Apr  9 04:04:45 UTC 2021)` `Loading /boot/defaults/loader.conf` `/boot/kernel/kernel text=0xed9008 data=0x117d28+0x176650 syms=[0x8+0x137988+0x8+0x1515f8]` |
| 内核 | `Copyright (c) 1992-2021 The FreeBSD Project.` `Copyright (c) 1979, 1980, 1983, 1986, 1988, 1989, 1991, 1992, 1993, 1994` `The Regents of the University of California. All rights reserved.` `FreeBSD is a registered trademark of The FreeBSD Foundation.` `FreeBSD 13.0-RELEASE 0 releng/13.0-n244733-ea31abc261f: Fri Apr  9 04:04:45 UTC 2021` `root@releng1.nyi.freebsd.org:/usr/obj/usr/src/i386.i386/sys/GENERIC i386` `FreeBSD clang version 11.0.1 (git@github.com:llvm/llvm-project.git llvmorg-11.0.1-0-g43ff75f2c3fe)` |

## 1.3. BIOS {#_1-3-bios}

计算机开机时，处理器的寄存器会取一些预定义的值。其中一个寄存器是指令指针寄存器，它在开机后的取值是明确定义的：32 位的 `0xfffffff0`。指令指针寄存器（又称程序计数器）指向处理器要执行的代码。另一个重要的寄存器是 `cr0` 32 位控制寄存器，重启之后它的值为 `0`。`cr0` 中有一位是 PE（Protection Enabled，保护启用）位，它表示处理器运行在 32 位保护模式还是 16 位实模式。由于启动时该位被清零，处理器以 16 位实模式引导。实模式的特点之一是线性地址与物理地址相同。处理器不立即进入 32 位保护模式的原因在于向后兼容性。特别是，引导过程依赖 BIOS 提供的服务，而 BIOS 本身运行在传统的 16 位代码中。

`0xfffffff0` 略小于 4 GB，因此除非机器拥有 4 GB 物理内存，否则它无法指向有效的内存地址。计算机硬件会转换该地址，使它指向 BIOS 的内存块。

BIOS（基本输入输出系统）是主板上的一块芯片，带有相对少量的只读存储器（ROM）。这块存储器包含各种针对主板所配硬件的底层例程。处理器首先跳转到地址 `0xfffffff0`，该地址实际上位于 BIOS 的存储器中。通常该地址包含一条跳转指令，跳转到 BIOS 的 POST 例程。

POST（开机自检）是一组例程，包括内存检查、系统总线检查以及其他底层初始化，以便 CPU 正确设置计算机。这一阶段的重要步骤是确定引导设备。现代 BIOS 实现允许选择引导设备，可以从软盘、CD-ROM、硬盘或其他设备引导。

POST 的最后一步是 `INT 0x19` 指令。`INT 0x19` 处理程序从引导设备的第一个扇区读取 512 字节，存入地址 `0x7c00` 处的内存。“第一个扇区”这一术语源自硬盘架构：盘片划分为若干圆柱形的磁道。磁道有编号，每条磁道又划分为若干（通常为 64 个）扇区。磁道编号从 0 开始，而扇区编号从 1 开始。磁道 0 位于盘片最外侧，而第 1 扇区（即第一个扇区）有特殊用途。它也被称为 MBR，即主引导记录。第一条磁道上的其余扇区从不使用。

这个扇区就是我们引导序列的起点。正如我们将看到的，这个扇区包含 **boot0** 程序的一份副本。BIOS 跳转到地址 `0x7c00`，于是它开始执行。

## 1.4. 主引导记录（`boot0`） {#_1-4-主引导记录-boot0}

**boot0** 在内存地址 `0x7c00` 处从 BIOS 接手控制权，随后开始执行。它是 FreeBSD 控制下的第一段代码。**boot0** 的任务相当简单：扫描分区表，让用户选择从哪个分区引导。分区表是一种特殊的标准数据结构，内嵌在 MBR 中（因而也内嵌在 **boot0** 中），描述四个标准 PC“分区”。**boot0** 在文件系统中的位置是 **/boot/boot0**。它是一个 512 字节的小文件，正是你在安装时选择了“引导管理器”选项后，FreeBSD 安装程序写入硬盘 MBR 的内容。实际上，**boot0** 就是 MBR。

如前所述，我们调用 BIOS 的 `INT 0x19`，把 MBR（**boot0**）加载到内存地址 `0x7c00`。**boot0** 的源文件位于 **stand/i386/boot0/boot0.S**，这是 Robert Nordier 编写的一段精彩代码。

从 MBR 中偏移 `0x1be` 开始的一个特殊结构称为分区表。它有四条记录，每条 16 字节，称为分区记录，表示硬盘是如何分区的，或者用 FreeBSD 的术语说，是如何切分为分片的。这 16 字节中的一个字节表示某个分区（分片）是否可引导。必须有且仅有一条记录设置该标志，否则 **boot0** 的代码将拒绝继续执行。

分区记录包含以下字段：

* 1 字节的文件系统类型
* 1 字节的可引导标志
* 6 字节的 CHS 格式描述符
* 8 字节的 LBA 格式描述符

分区记录描述符包含该分区在磁盘上确切位置的信息。LBA 和 CHS 两种描述符描述相同的信息，但方式不同：LBA（逻辑块寻址）给出分区的起始扇区和分区长度，而 CHS（柱面、磁头、扇区）给出分区第一个和最后一个扇区的坐标。分区表以特殊签名 `0xaa55` 结束。

MBR 必须能放进 512 字节，即一个磁盘扇区。这个程序使用了底层“技巧”，例如利用某些指令的副作用，并复用先前操作留下的寄存器值，以尽可能少的指令完成最多的工作。处理内嵌在 MBR 本身中的分区表时也必须格外小心。因此，修改 **boot0.S** 时要非常谨慎。

注意，**boot0.S** 源文件是“原样”汇编的：指令逐条翻译为二进制，不附加任何信息（例如没有 ELF 文件格式）。这种底层控制是在链接时通过传给链接器的特殊控制标志实现的。例如，程序的正文段位于地址 `0x600`。实际效果是，**boot0** 必须加载到内存地址 `0x600` 才能正常工作。

值得看一看 **boot0** 的 **Makefile**（**stand/i386/boot0/Makefile**），因为它定义了 **boot0** 的一些运行时行为。例如，如果使用连接在串口（COM1）上的终端进行输入输出，就必须定义宏 `SIO`（`-DSIO`）。`-DPXE` 通过按 `F6` 启用 PXE 引导。此外，程序还定义了一组标志，允许进一步修改其行为。所有这些都在 **Makefile** 中有所体现。例如，请看链接器指令，它们命令链接器从地址 `0x600` 开始正文段，并“原样”构建输出文件（去掉任何文件格式）：

```asm,label=asm
BOOT_BOOT0_ORG?=0x600
      ORG=${BOOT_BOOT0_ORG}
```

**stand/i386/boot0/Makefile**

现在，让我们从执行开始的地方入手，研究 MBR，也就是 **boot0**。

> **注意**
>
> 为了便于讲解，对某些指令做了修改。例如，展开某些宏，省略结果已知的宏测试。这适用于本文展示的所有代码示例。

```asm,label=asm
start:
      cld			# 字符串操作递增
      xorw %ax,%ax		# 清零
      movw %ax,%es		# 设置地址
      movw %ax,%ds		# 和数据段
      movw %ax,%ss		# 设置
      movw $LOAD,%sp		# 堆栈
```

**stand/i386/boot0/boot0.S**

这第一段代码是程序的入口点，也是 BIOS 转交控制权的地方。首先，它确保字符串操作会自动递增其指针操作数（`cld` 指令）[^2]。然后，由于它不对段寄存器的状态做任何假设，便将它们初始化。最后，它把栈指针寄存器（`%sp`）设为 `$LOAD`（即地址 `0x7c00`），于是我们有了一个可用的栈。

下一段代码负责重定位，并随后跳转到重定位后的代码。

```asm,label=asm
      movw %sp,%si     # 源
      movw $start,%di		# 目标
      movw $0x100,%cx		# 字数
      rep			# 重定位
      movsw			# 代码
      movw %di,%bp		# 地址变量
      movb $0x8,%cl		# 要清零的字数
      rep			# 清零
      stosw			# 它们
      incb -0xe(%di)		# 将 S 字段设为 1
      jmp main-LOAD+ORIGIN	# 跳转到重定位后的代码
```

**stand/i386/boot0/boot0.S**

BIOS 把 **boot0** 加载到地址 `0x7C00`，于是它把自己复制到地址 `0x600`，然后把控制权转移过去（回想一下，它的链接执行地址是 `0x600`）。源地址 `0x7c00` 复制到寄存器 `%si`，目标地址 `0x600` 复制到寄存器 `%di`。要复制的字数 `256`（程序大小 = 512 字节）复制到寄存器 `%cx`。接下来，`rep` 指令按 `%cx` 寄存器规定的次数重复其后的一条指令，即 `movsw`。`movsw` 指令把 `%si` 指向的字复制到 `%di` 指向的地址。这一过程再重复 255 次。每次重复时，源寄存器和目标寄存器 `%si`、`%di` 都各自递增 1。因此，在完成 256 字（512 字节）的复制后，`%di` 的值为 `0x600`+`512`= `0x800`，`%si` 的值为 `0x7c00`+`512`= `0x7e00`；至此我们完成了代码重定位。自本文档上次更新以来，代码中的复制指令发生了变化，因此不再使用 `movsb` 和 `stosb`，而是引入了 `movsw` 和 `stosw`，它们在每次迭代中复制 2 字节（1 字）。

接下来，把目标寄存器 `%di` 复制到 `%bp`。`%bp` 得到值 `0x800`。把值 `8` 复制到 `%cl`，为新的字符串操作（与我们前面的 `movsw` 类似）做准备。现在，执行 `stosw` 8 次。该指令把 `0` 值复制到目标寄存器（`%di`，此时为 `0x800`）指向的地址，并递增该寄存器。这一过程再重复 7 次，因此 `%di` 最终为 `0x810`。实际上，这清除了地址范围 `0x800`-`0x80f`。该范围被用作（伪）分区表，以便把 MBR 写回磁盘。最后，把伪分区 CHS 寻址的扇区字段赋值为 1，并从重定位后的代码跳转到主函数。注意，在跳转到重定位代码之前，避免了任何对绝对地址的引用。

下面的代码块测试应当使用 BIOS 提供的驱动器号，还是使用 **boot0** 中存储的驱动器号。

```asm,label=asm
main:
      testb $SETDRV,_FLAGS(%bp)	# 设置驱动器号？
#ifndef CHECK_DRIVE	/* 禁用驱动器检查 */
      jz save_curdrive		# 否，使用默认值
#else
      jnz disable_update	# 是
      testb %dl,%dl		# 驱动器号有效？
      js save_curdrive		# 可能有效（0x80 置位）
#endif
```

**stand/i386/boot0/boot0.S**

这段代码测试 `_flags` 变量中的 `SETDRV` 位（`0x20`）。回想一下，寄存器 `%bp` 指向地址 `0x800`，因此测试针对的是地址 `0x800`-`69`= `0x7bb` 处的 `_flags` 变量。这是对 **boot0** 能做的一类修改的示例。`SETDRV` 标志默认不设置，但可以在 **Makefile** 中设置。设置后，将使用存储在 MBR 中的驱动器号，而不是 BIOS 提供的驱动器号。我们假定使用默认值，并且 BIOS 提供了有效的驱动器号，因此跳转到 `save_curdrive`。

下一段代码保存 BIOS 提供的驱动器号，并调用 `putn` 在屏幕上打印一个换行。

```asm,label=asm
save_curdrive:
      movb %dl, (%bp)		# 保存驱动器号
      pushw %dx			# 同时压入栈
#ifdef	TEST	/* 测试代码，打印内部 BIOS 驱动器 */
      rolb $1, %dl
      movw $drive, %si
      call putkey
#endif
      callw putn		# 打印换行
```

**stand/i386/boot0/boot0.S**

注意，我们假定 `TEST` 未定义，因此其中的条件代码不会被汇编，也不会出现在可执行文件 **boot0** 中。

下一段代码实现分区表的实际扫描。它把分区表中四个条目各自的分区类型打印到屏幕上。它把每个类型与一份常见操作系统文件系统列表进行比较。可识别的分区类型包括 NTFS（Windows®，ID 0x7）、`ext2fs`（Linux®，ID 0x83），当然还有 `ffs`/`ufs2`（FreeBSD，ID 0xa5）。实现相当简单。

```asm,label=asm
      movw $(partbl+0x4),%bx	# 分区表（+4）
      xorw %dx,%dx		# 条目号

read_entry:
      movb %ch,-0x4(%bx)	# 清除活动标志（ch == 0）
      btw %dx,_FLAGS(%bp)	# 条目启用？
      jnc next_entry		# 否
      movb (%bx),%al		# 加载类型
      test %al, %al		# 跳过空分区
      jz next_entry
      movw $bootable_ids,%di	# 查找表
      movb $(TLEN+1),%cl	# 条目数
      repne			# 定位
      scasb			# 类型
      addw $(TLEN-1), %di	# 调整
      movb (%di),%cl		# 分区
      addw %cx,%di		# 描述
      callw putx		# 显示它

next_entry:
      incw %dx			# 下一项
      addb $0x10,%bl		# 下一条目
      jnc read_entry		# 直到完成
```

**stand/i386/boot0/boot0.S**

需要注意的是，每个条目的活动标志都被清除，因此在扫描之后，**boot0** 的内存副本中没有任何分区条目是活动的。稍后，会为选中的分区置上活动标志。这确保即使用户选择把改动写回磁盘，也只有一个活动分区。

下一段代码检测其他驱动器。启动时，BIOS 把计算机中存在的驱动器数量写入地址 `0x475`。如果还有其他驱动器，**boot0** 会把当前驱动器打印到屏幕上。用户稍后可以命令 **boot0** 扫描另一个驱动器上的分区。

```asm,label=asm
      popw %ax			# 驱动器号
      subb $0x80-0x1,%al		# 下一个
      cmpb NHRDRV,%al		# 驱动器存在？（来自 BIOS？）
      jb print_drive		# 是
      decw %ax			# 已经是驱动器 0？
      jz print_prompt		# 是
```

**stand/i386/boot0/boot0.S**

我们假定只存在一个驱动器，因此不会跳到 `print_drive`。我们还假定没有发生任何异常，于是跳转到 `print_prompt`。

下一段代码只打印一个提示符，随后是默认选项：

```asm,label=asm
print_prompt:
      movw $prompt,%si		# 显示
      callw putstr		# 提示符
      movb _OPT(%bp),%dl	# 显示
      decw %si			# 默认
      callw putkey		# 键
      jmp start_input		# 跳过蜂鸣
```

**stand/i386/boot0/boot0.S**

最后，跳转到 `start_input`，在那里使用 BIOS 服务启动定时器，并从键盘读取用户输入；如果定时器到期，则选择默认选项：

```asm,label=asm
start_input:
      xorb %ah,%ah		# BIOS：获取
      int $0x1a			# 系统时间
      movw %dx,%di		# 超时时
      addw _TICKS(%bp),%di	# 的滴答数
read_key:
      movb $0x1,%ah		# BIOS：检查
      int $0x16			# 按键
      jnz got_key		# 有输入
      xorb %ah,%ah		# BIOS：int 0x1a, 00
      int $0x1a			# 获取系统时间
      cmpw %di,%dx		# 超时？
      jb read_key		# 否
```

**stand/i386/boot0/boot0.S**

我们请求一个编号为 `0x1a` 的中断，参数 `0` 放在寄存器 `%ah` 中。BIOS 有一套预定义的服务，应用程序通过 `int` 指令发起软件中断来请求这些服务，并在寄存器中接收参数（这里是 `%ah`）。在这里，我们具体请求的是自上次午夜以来的时钟滴答数；该值由 BIOS 通过 RTC（实时时钟）计算。此时钟的工作频率可编程为 2 Hz 到 8192 Hz。BIOS 在启动时把它设为 18.2 Hz。BIOS 处理完请求后，在寄存器 `%cx` 和 `%dx` 中返回 32 位结果（低字节在 `%dx` 中）。该结果（`%dx` 部分）复制到寄存器 `%di`，再加上 `TICKS` 变量的值。该变量位于 **boot0** 中，相对寄存器 `%bp`（回想一下，它指向 `0x800`）的偏移为 `_TICKS`（负值）。该变量的默认值是 `0xb6`（十进制 182）。其思路是：**boot0** 不断向 BIOS 请求时间，当寄存器 `%dx` 中返回的值大于 `%di` 中存储的值时，时间到，将采用默认选择。由于 RTC 每秒滴答 18.2 次，该条件将在 10 秒后满足（这一默认行为可以在 **Makefile** 中修改）。在这段时间过去之前，**boot0** 持续向 BIOS 询问用户输入；这是通过 `int 0x16`、`%ah` 中的参数 `1` 完成的。

无论用户按键还是时间到期，后续代码都会验证选择。根据选择，寄存器 `%si` 指向分区表中相应的分区条目。这个新选择会覆盖先前的默认选择。实际上，它成了新的默认值。最后，为选中分区置上 ACTIVE 标志。如果在编译时启用了相应选项，就把内存中带有这些修改值的 **boot0** 写回磁盘上的 MBR。具体实现细节留给读者。

现在，我们以 **boot0** 程序的最后一段代码结束研究：

```asm,label=asm
      movw $LOAD,%bx		# 读取地址
      movb $0x2,%ah		# 读扇区
      callw intx13		# 从磁盘
      jc beep			# 若出错
      cmpw $MAGIC,0x1fe(%bx)	# 可引导？
      jne beep			# 否
      pushw %si			# 保存指向所选分区的指针
      callw putn		# 留出一些空间
      popw %si			# 恢复，下一阶段会用到
      jmp *%bx			# 调用引导程序
```

**stand/i386/boot0/boot0.S**

回想一下，`%si` 指向选中的分区条目。该条目告诉我们分区在磁盘上的起始位置。当然，我们假定所选分区确实是 FreeBSD 分片。

> **注意**
>
> 从现在起，我们将更倾向于使用技术上更准确的术语“分片”（slice），而不是“分区”（partition）。

把传输缓冲区设为 `0x7c00`（寄存器 `%bx`），并通过调用 `intx13` 请求读取 FreeBSD 分片的第一个扇区。我们假定一切正常，因此不会跳到 `beep`。特别是，新读入的扇区必须以魔数序列 `0xaa55` 结尾。最后，保留 `%si` 处的值（指向所选分区表的指针）供下一阶段使用，然后跳转到地址 `0x7c00`，开始执行下一阶段（刚读入的代码块）。

## 1.5. `boot1` 阶段 {#_1-5-boot1-阶段}

到目前为止，我们已经经历了以下序列：

* BIOS 完成了一些早期的硬件初始化，包括 POST。MBR（**boot0**）从磁盘绝对第一扇区加载到地址 `0x7c00`。执行控制权转交到该位置。
* **boot0** 把自己重定位到链接时指定的执行地址（`0x600`），随后跳转到相应位置继续执行。最后，**boot0** 把 FreeBSD 分片的第一个磁盘扇区加载到地址 `0x7c00`。执行控制权转交到该位置。

**boot1** 是引导加载序列中的下一步。它是三个引导阶段中的第一个。注意，到目前为止我们处理的都是磁盘扇区。实际上，BIOS 加载的是绝对第一扇区，而 **boot0** 加载的是 FreeBSD 分片的第一个扇区。两次加载都到地址 `0x7c00`。在概念上，我们可以认为这些磁盘扇区分别包含文件 **boot0** 和 **boot1**，但实际上对 **boot1** 而言这并不完全正确。严格来说，与 **boot0** 不同，**boot1** 并不属于引导块[^3]。相反，最终写入磁盘的是一个完整的文件 **boot**（**/boot/boot**）。该文件由 **boot1**、**boot2** 和“引导扩展器”（Boot Extender，即 BTX）组合而成。这个单一文件的大小超过一个扇区（大于 512 字节）。幸运的是，**boot1** 恰好占据这个单一文件的前 512 字节，因此当 **boot0** 加载 FreeBSD 分片的第一个扇区（512 字节）时，它实际上加载的就是 **boot1**，并把控制权转交给它。

**boot1** 的主要任务是加载下一个引导阶段。这个阶段稍微复杂一些。它由一个称为“引导扩展器”（BTX）的服务端和一个称为 **boot2** 的客户端组成。正如我们将看到的，最后一个引导阶段 **loader** 也是 BTX 服务端的客户端。

现在，让我们像研究 **boot0** 那样，从入口点开始仔细考察 **boot1** 到底做了什么：

```asm,label=asm
start:
	jmp main
```

**stand/i386/boot2/boot1.S**

`start` 处的入口点只是跳过一段特殊数据区，跳到标号 `main`，而 `main` 看起来是这样的：

```asm,label=asm
main:
      cld			# 字符串操作递增
      xor %cx,%cx		# 清零
      mov %cx,%es		# 设置地址
      mov %cx,%ds		# 和数据段
      mov %cx,%ss		# 设置
      mov $start,%sp		# 堆栈
      mov %sp,%si		# 源
      mov $MEM_REL,%di		# 目标
      incb %ch			# 字数
      rep			# 复制
      movsw			# 代码
```

**stand/i386/boot2/boot1.S**

与 **boot0** 一样，这段代码重定位 **boot1**，这次的目标是内存地址 `0x700`。然而，与 **boot0** 不同，它不会跳转到那里。**boot1** 的链接执行地址是 `0x7c00`，实际上就是它最初加载的位置。重定位的原因稍后讨论。

接下来是一个查找 FreeBSD 分片的循环。尽管 **boot0** 是从 FreeBSD 分片加载 **boot1** 的，但 **boot0** 并没有向它传递这方面的信息[^4]，因此 **boot1** 必须重新扫描分区表，找到 FreeBSD 分片的起始位置。于是它重新读取 MBR：

```asm,label=asm
      mov $part4,%si		# 分区
      cmpb $0x80,%dl		# 硬盘？
      jb main.4			# 否
      movb $0x1,%dh		# 块数
      callw nread		# 读取 MBR
```

**stand/i386/boot2/boot1.S**

在上面的代码中，寄存器 `%dl` 保存引导设备的信息。这些信息由 BIOS 传递，并由 MBR 保留。数字 `0x80` 及以上告诉我们处理的是硬盘，因此调用 `nread` 读取 MBR。传给 `nread` 的参数通过 `%si` 和 `%dh` 传递。把标号 `part4` 处的内存地址复制到 `%si`。该内存地址保存一个供 `nread` 使用的“伪分区”。伪分区中的数据如下：

```asm,label=asm
      part4:
	.byte 0x80, 0x00, 0x01, 0x00
	.byte 0xa5, 0xfe, 0xff, 0xff
	.byte 0x00, 0x00, 0x00, 0x00
	.byte 0x50, 0xc3, 0x00, 0x00
```

**stand/i386/boot2/boot1.S**

特别是，这个伪分区的 LBA 被硬编码为零。它作为参数传给 BIOS，用于从硬盘读取绝对第一扇区。也可以改用 CHS 寻址。在这种情况下，伪分区包含柱面 0、磁头 0、扇区 1，这等价于绝对第一扇区。

现在继续看 `nread`：

```asm,label=asm
nread:
      mov $MEM_BUF,%bx		# 传输缓冲区
      mov 0x8(%si),%ax		# 获取
      mov 0xa(%si),%cx		# LBA
      push %cs			# 从
      callw xread.1		# 磁盘读取
      jnc return		# 若成功，返回
```

**stand/i386/boot2/boot1.S**

回想一下，`%si` 指向伪分区。把偏移 `0x8` 处的字[^5]复制到寄存器 `%ax`，把偏移 `0xa` 处的字复制到 `%cx`。BIOS 把它们解释为表示要读取的 LBA 的低 4 字节值（高 4 字节假定为零）。寄存器 `%bx` 保存着 MBR 的加载地址。把 `%cs` 压入栈的指令很有意思。在此上下文中，它什么也不做。然而，正如我们马上会看到的，**boot2** 与 BTX 服务端配合时也会使用 `xread.1`。下一节将讨论这一机制。

`xread.1` 处的代码进一步调用 `read` 函数，后者实际向 BIOS 请求磁盘扇区：

```asm,label=asm
xread.1:
	pushl $0x0		# 绝对
	push %cx		# 块
	push %ax		# 号
	push %es		# 传输缓冲区的
	push %bx		# 地址
	xor %ax,%ax		# 要传输的
	movb %dh,%al		# 块数
	push %ax		#
	push $0x10		# 数据包大小
	mov %sp,%bp		# 数据包指针
	callw read		# 从磁盘读取
	lea 0x10(%bp),%sp	# 清理堆栈
	lret			# 返回远调用者
```

**stand/i386/boot2/boot1.S**

注意这段代码末尾的远返回指令。该指令弹出 `nread` 压入的 `%cs` 寄存器并返回。最后，`nread` 也返回。

MBR 加载到内存后，真正的 FreeBSD 分片搜索循环开始：

```asm,label=asm
	mov $0x1,%cx		 # 两轮
main.1:
	mov $MEM_BUF+PRT_OFF,%si # 分区表
	movb $0x1,%dh		 # 分区
main.2:
	cmpb $PRT_BSD,0x4(%si)	 # 我们的分区类型？
	jne main.3		 # 否
	jcxz main.5		 # 若是第二轮
	testb $0x80,(%si)	 # 活动？
	jnz main.5		 # 是
main.3:
	add $0x10,%si		 # 下一条目
	incb %dh		 # 分区
	cmpb $0x1+PRT_NUM,%dh		 # 在表中？
	jb main.2		 # 是
	dec %cx			 # 做两
	jcxz main.1		 # 轮
```

**stand/i386/boot2/boot1.S**

如果识别出 FreeBSD 分片，就在 `main.5` 处继续执行。注意，找到 FreeBSD 分片时，`%si` 指向分区表中的相应条目，`%dh` 保存分区号。我们假定找到了 FreeBSD 分片，因此在 `main.5` 处继续执行：

```asm,label=asm
main.5:
	mov %dx,MEM_ARG			   # 保存参数
	movb $NSECT,%dh			   # 扇区数
	callw nread			   # 读取磁盘
	mov $MEM_BTX,%bx			   # BTX
	mov 0xa(%bx),%si		   # 获取 BTX 长度并将
	add %bx,%si			   # %si 设为 boot2.bin 起点
	mov $MEM_USR+SIZ_PAG*2,%di			   # 客户端页 2
	mov $MEM_BTX+(NSECT-1)*SIZ_SEC,%cx			   # 字节
	sub %si,%cx			   # 数
	rep				   # 重定位
	movsb				   # 客户端
```

**stand/i386/boot2/boot1.S**

回想一下，此时寄存器 `%si` 指向 MBR 分区表中的 FreeBSD 分片条目，因此调用 `nread` 实际上会读取该分区起始处的扇区。通过寄存器 `%dh` 传入的参数告诉 `nread` 读取 16 个磁盘扇区。回想一下，前 512 字节，即 FreeBSD 分片的第一个扇区，与 **boot1** 程序重合。还要记住，写入 FreeBSD 分片起始处的文件不是 **/boot/boot1**，而是 **/boot/boot**。让我们看看这些文件在文件系统中的大小：

```bash,label=bash
-r--r--r--  1 root  wheel   512B Jan  8 00:15 /boot/boot0
-r--r--r--  1 root  wheel   512B Jan  8 00:15 /boot/boot1
-r--r--r--  1 root  wheel   7.5K Jan  8 00:15 /boot/boot2
-r--r--r--  1 root  wheel   8.0K Jan  8 00:15 /boot/boot
```

**boot0** 和 **boot1** 都是 512 字节，因此恰好能放进一个磁盘扇区。**boot2** 大得多，同时包含 BTX 服务端和 **boot2** 客户端。最后，一个简称为 **boot** 的文件比 **boot2** 大 512 字节。该文件是 **boot1** 和 **boot2** 的拼接。如前所述，**boot0** 是写入磁盘绝对第一扇区（MBR）的文件，而 **boot** 是写入 FreeBSD 分片第一个扇区的文件；**boot1** 和 **boot2** 并不写入磁盘。把 **boot1** 和 **boot2** 拼接成单个 **boot** 的命令不过是 `cat boot1 boot2 > boot`。

因此 **boot1** 恰好占据 **boot** 的前 512 字节，而由于 **boot** 写入 FreeBSD 分片的第一个扇区，**boot1** 恰好能放进这第一个扇区。当 `nread` 读取 FreeBSD 分片的前 16 个扇区时，它实际上读取了整个 **boot** 文件[^6]。下一节我们将更详细地了解 **boot** 是如何由 **boot1** 和 **boot2** 构成的。

回想一下，`nread` 使用内存地址 `0x8c00` 作为传输缓冲区来存放读入的扇区。这个地址选得很巧妙。实际上，**boot1** 属于前 512 字节，因此正好落在地址范围 `0x8c00`-`0x8dff` 中。随后的 512 字节（范围 `0x8e00`-`0x8fff`）用于存放 bsdlabel[^7]。

从地址 `0x9000` 开始是 BTX 服务端的开头，紧随其后的是 **boot2** 客户端。BTX 服务端扮演内核的角色，在保护模式下以最高特权级运行。与之相对，BTX 客户端（例如 **boot2**）在用户模式下执行。下一节我们将看到这是如何实现的。调用 `nread` 之后的代码在内存缓冲区中定位 **boot2** 的起点，并把它复制到内存地址 `0xc000`。这是因为 BTX 服务端安排 **boot2** 在从 `0xa000` 开始的段中执行。我们将在下一节详细探讨这一点。

**boot1** 的最后一段代码启用对 1MB 以上内存的访问[^8]，并以跳转到 BTX 服务端起点结束：

```asm,label=asm
seta20:
	cli			# 禁用中断
seta20.1:
	dec %cx			# 超时？
	jz seta20.3		# 是

	inb $0x64,%al		# 获取状态
	testb $0x2,%al		# 忙？
	jnz seta20.1		# 是
	movb $0xd1,%al		# 命令：写
	outb %al,$0x64		# 输出端口
seta20.2:
	inb $0x64,%al		# 获取状态
	testb $0x2,%al		# 忙？
	jnz seta20.2		# 是
	movb $0xdf,%al		# 启用
	outb %al,$0x60		# A20
seta20.3:
	sti			# 启用中断
	jmp 0x9010		# 启动 BTX
```

**stand/i386/boot2/boot1.S**

注意，跳转之前刚刚启用了中断。

## 1.6. BTX 服务端 {#_1-6-btx-服务端}

引导序列中的下一个是 BTX 服务端。让我们快速回顾一下是如何走到这里的：

* BIOS 把绝对第一扇区（MBR，即 **boot0**）加载到地址 `0x7c00` 并跳转过去。
* **boot0** 把自己重定位到 `0x600`，即链接时指定的执行地址，并跳转过去。然后它把 FreeBSD 分片的第一个扇区（由 **boot1** 组成）读入地址 `0x7c00` 并跳转过去。
* **boot1** 把 FreeBSD 分片的前 16 个扇区加载到地址 `0x8c00`。这 16 个扇区，即 8192 字节，就是整个文件 **boot**。该文件是 **boot1** 和 **boot2** 的拼接。**boot2** 又包含 BTX 服务端和 **boot2** 客户端。最后，跳转到地址 `0x9010`，即 BTX 服务端的入口点。

在详细研究 BTX 服务端之前，让我们进一步回顾这个单一的、一体化的 **boot** 文件是如何创建的。**boot** 的构建方式定义在其 **Makefile**（**stand/i386/boot2/Makefile**）中。让我们看看创建 **boot** 文件的规则：

```make,label=make
      boot: boot1 boot2
	cat boot1 boot2 > boot
```

**stand/i386/boot2/Makefile**

这告诉我们 **boot1** 和 **boot2** 是必需的，该规则只是把它们拼接起来，生成单个文件 **boot**。创建 **boot1** 的规则也相当简单：

```make,label=make
      boot1: boot1.out
	${OBJCOPY} -S -O binary boot1.out ${.TARGET}

      boot1.out: boot1.o
	${LD} ${LD_FLAGS} -e start --defsym ORG=${ORG1} -T ${LDSCRIPT} -o ${.TARGET} boot1.o
```

**stand/i386/boot2/Makefile**

要应用创建 **boot1** 的规则，必须先解析 **boot1.out**。这又依赖 **boot1.o** 的存在。**boot1.o** 不过是我们熟悉的 **boot1.S** 未经链接的汇编产物。现在应用创建 **boot1.out** 的规则。它告诉我们，**boot1.o** 应以 `start` 为入口点、从地址 `0x7c00` 开始链接。最后，通过应用相应规则，由 **boot1.out** 创建 **boot1**。该规则是对 **boot1.out** 执行 **objcopy** 命令。注意传给 **objcopy** 的标志：`-S` 告诉它去除所有重定位和符号信息；`-O binary` 指定输出格式，即简单的、无格式的二进制文件。

有了 **boot1**，让我们看看 **boot2** 是如何构建的：

```make,label=make
      boot2: boot2.ld
	@set -- `ls -l ${.ALLSRC}`; x=$$((${BOOT2SIZE}-$$5)); \
	    echo "$$x bytes available"; test $$x -ge 0
	${DD} if=${.ALLSRC} of=${.TARGET} bs=${BOOT2SIZE} conv=sync

      boot2.ld: boot2.ldr boot2.bin ${BTXKERN}
	btxld -v -E ${ORG2} -f bin -b ${BTXKERN} -l boot2.ldr \
	    -o ${.TARGET} -P 1 boot2.bin

      boot2.ldr:
	${DD} if=/dev/zero of=${.TARGET} bs=512 count=1

      boot2.bin: boot2.out
	${OBJCOPY} -S -O binary boot2.out ${.TARGET}

      boot2.out: ${BTXCRT} boot2.o sio.o ashldi3.o
	${LD} ${LD_FLAGS} --defsym ORG=${ORG2} -T ${LDSCRIPT} -o ${.TARGET} ${.ALLSRC}

      boot2.h: boot1.out
	${NM} -t d ${.ALLSRC} | awk '/([0-9])+ T xread/ \
	    { x = $$1 - ORG1; \
	    printf("#define XREADORG %#x\n", REL1 + x) }' \
	    ORG1=`printf "%d" ${ORG1}` \
	    REL1=`printf "%d" ${REL1}` > ${.TARGET}
```

**stand/i386/boot2/Makefile**

构建 **boot2** 的机制要复杂得多。让我们指出最相关的事实。依赖关系如下：

```make,label=make
      boot2: boot2.ld
      boot2.ld: boot2.ldr boot2.bin ${BTXDIR}
      boot2.bin: boot2.out
      boot2.out: ${BTXDIR} boot2.o sio.o ashldi3.o
      boot2.h: boot1.out
```

**stand/i386/boot2/Makefile**

注意，最初并不存在头文件 **boot2.h**，但生成它需要用到我们已有的 **boot1.out**。生成它的规则有点简略，但重要的是，输出 **boot2.h** 大致是这样的：

```c,label=c
#define XREADORG 0x725
```

**stand/i386/boot2/boot2.h**

回想一下，**boot1** 被重定位了（即从 `0x7c00` 复制到 `0x700`）。这一重定位现在说得通了，因为正如我们将看到的，BTX 服务端会回收部分内存，包括 **boot1** 最初加载的空间。然而，BTX 服务端需要访问 **boot1** 的 `xread` 函数；根据 **boot2.h** 的输出，该函数位于 `0x725`。实际上，BTX 服务端使用的就是 **boot1** 重定位后代码中的 `xread` 函数。该函数现在可以从 **boot2** 客户端内部访问。

下一条规则指示链接器链接若干文件（**ashldi3.o**、**boot2.o** 和 **sio.o**）。注意，输出文件 **boot2.out** 链接后的执行地址是 `0x2000`（${ORG2}）。回想一下，**boot2** 将在 BTX 服务端设置的特殊用户段中、以用户模式执行。该段从 `0xa000` 开始。还要记住，**boot** 中的 **boot2** 部分复制到地址 `0xc000`，即距用户段起点偏移 `0x2000`，因此当我们把控制权交给 **boot2** 时，它能正常工作。接下来，通过去除符号和格式信息，由 **boot2.out** 创建 **boot2.bin**；boot2.bin 是一个原始二进制文件。现在注意，文件 **boot2.ldr** 是一个填满零的 512 字节文件。这段空间保留给 bsdlabel。

现在我们有了文件 **boot1**、**boot2.bin** 和 **boot2.ldr**，在创建一体化的 **boot** 文件之前只差 BTX 服务端。BTX 服务端位于 **stand/i386/btx/btx**；它有自己的 **Makefile**，其中有自己的一套构建规则。需要注意的重要一点是，它同样编译为原始二进制文件，链接执行地址是 `0x9000`。细节可以在 **stand/i386/btx/btx/Makefile** 中找到。

有了组成 **boot** 程序的文件，最后一步是把它们合并起来。这由一个称为 **btxld** 的特殊程序完成（源代码位于 **/usr/src/usr.sbin/btxld**）。传给该程序的参数包括输出文件名（**boot**）、入口点（`0x2000`）和文件格式（原始二进制）。这个工具最终把各个文件合并成 **boot**，它由 **boot1**、**boot2**、bsdlabel 和 BTX 服务端组成。该文件恰好占 16 个扇区，即 8192 字节，正是安装时写入 FreeBSD 分片起始处的内容。现在让我们开始研究 BTX 服务端程序。

BTX 服务端准备一个简单的环境，从 16 位实模式切换到 32 位保护模式，然后把控制权交给客户端。这包括初始化并更新以下数据结构：

* 修改中断向量表（IVT）。IVT 为实模式代码提供异常和中断处理程序。
* 创建中断描述符表（IDT）。为处理器异常、硬件中断、两个系统调用和 V86 接口提供条目。IDT 为保护模式代码提供异常和中断处理程序。
* 创建任务状态段（TSS）。这是必要的，因为处理器执行客户端（**boot2**）时处于最低特权级，执行 BTX 服务端时处于最高特权级。
* 设置 GDT（全局描述符表）。为管理程序代码和数据、用户代码和数据、实模式代码和数据提供条目（描述符）[^9]。

现在开始研究实际实现。回想一下，**boot1** 跳转到了地址 `0x9010`，即 BTX 服务端的入口点。在研究那里的程序执行之前，注意 BTX 服务端在入口点之前、地址范围 `0x9000-0x900f` 处有一个特殊头部。该头部定义如下：

```asm,label=asm
start:						# 代码起点
/*
 * BTX 头部。
 */
btx_hdr:	.byte 0xeb			# 机器 ID
		.byte 0xe			# 头部大小
		.ascii "BTX"			# 魔数
		.byte 0x1			# 主版本号
		.byte 0x2			# 次版本号
		.byte BTX_FLAGS			# 标志
		.word PAG_CNT-MEM_ORG>>0xc	# 分页控制
		.word break-start		# 正文大小
		.long 0x0			# 入口地址
```

**stand/i386/btx/btx/btx.S**

注意前两个字节是 `0xeb` 和 `0xe`。在 IA-32 架构中，这两个字节被解释为跳过头部进入入口点的相对跳转，因此理论上 **boot1** 可以跳到这里（地址 `0x9000`）而不是地址 `0x9010`。注意 BTX 头部的最后一个字段是指向客户端（**boot2**）入口点的指针[^10]。该字段会在链接时修补。

紧随头部之后的是 BTX 服务端的入口点：

```asm,label=asm
/*
 * 初始化例程。
 */
init:		cli				# 禁用中断
		xor %ax,%ax			# 清零/段
		mov %ax,%ss			# 设置
		mov $MEM_ESP0,%sp		# 堆栈
		mov %ax,%es			# 地址
		mov %ax,%ds			# 和数据
		pushl $0x2			# 清除
		popfl				# 标志
```

**stand/i386/btx/btx/btx.S**

这段代码禁用中断，建立一个可用的栈（从地址 `0x1800` 开始），并清除 EFLAGS 寄存器中的标志。注意 `popfl` 指令从栈中弹出一个双字（4 字节）并放入 EFLAGS 寄存器。由于实际弹出的值是 `2`，实际上相当于清除了 EFLAGS 寄存器（IA-32 要求 EFLAGS 寄存器的第 2 位始终为 1）。

下一段代码清除（置为 `0`）内存范围 `0x5e00-0x8fff`。各种数据结构将在这个范围内创建：

```asm,label=asm
/*
 * 初始化内存。
 */
		mov $MEM_IDT,%di		# 要初始化的内存
		mov $(MEM_ORG-MEM_IDT)/2,%cx	# 要清零的字数
		rep				# 清零填充
		stosw				# 内存
```

**stand/i386/btx/btx/btx.S**

回想一下，**boot1** 最初加载到地址 `0x7c00`，因此经过这次内存初始化，那份副本实际上消失了。不过还要记住，**boot1** 已重定位到 `0x700`，所以那一份副本仍在内存中，BTX 服务端将利用它。

接下来，更新实模式 IVT（中断向量表）。IVT 是供异常和中断处理程序使用的段/偏移对数组。BIOS 通常把硬件中断映射到中断向量 `0x8` 至 `0xf` 以及 `0x70` 至 `0x77`，但正如将要看到的，8259A 可编程中断控制器（负责硬件中断到中断向量实际映射的芯片）会把这些中断向量从 `0x8-0xf` 重映射到 `0x20-0x27`，把 `0x70-0x77` 重映射到 `0x28-0x2f`。因此，为中断向量 `0x20-0x2f` 提供中断处理程序。不直接使用 BIOS 提供的处理程序，是因为它们工作在 16 位实模式，而不是 32 位保护模式。处理器模式很快就会切换到 32 位保护模式。不过，BTX 服务端建立了一种机制来有效利用 BIOS 提供的处理程序：

```asm,label=asm
/*
 * 更新实模式 IDT 以反映硬件中断。
 */
		mov $intr20,%bx			# 第一个处理程序的地址
		mov $0x10,%cx			# 处理程序数量
		mov $0x20*4,%di			# 第一个实模式 IDT 条目
init.0:		mov %bx,(%di)			# 存储 IP
		inc %di				# 指向下一个
		inc %di				# 条目
		stosw				# 存储 CS
		add $4,%bx			# 下一个处理程序
		loop init.0			# 下一个 IRQ
```

**stand/i386/btx/btx/btx.S**

下一段代码创建 IDT（中断描述符表）。在保护模式下，IDT 类似于实模式下的 IVT。也就是说，IDT 描述处理器在保护模式下执行时使用的各种异常和中断处理程序。本质上，它也是段/偏移对数组，不过结构更复杂一些，因为保护模式下的段与实模式下不同，而且还要应用各种保护机制：

```asm,label=asm
/*
 * 创建 IDT。
 */
		mov $MEM_IDT,%di		# IDT 的地址
		mov $idtctl,%si			# 控制字符串
init.1:		lodsb				# 获取条目
		cbw				# 计数
		xchg %ax,%cx			# 作为字
		jcxz init.4			# 若完成
		lodsb				# 获取段
		xchg %ax,%dx			# P:DPL:类型
		lodsw				# 获取控制
		xchg %ax,%bx			# 设置
		lodsw				# 获取处理程序偏移
		mov $SEL_SCODE,%dh		# 段选择子
init.2:		shr %bx				# 处理此中断？
		jnc init.3			# 否
		mov %ax,(%di)			# 设置处理程序偏移
		mov %dh,0x2(%di)		# 和选择子
		mov %dl,0x5(%di)		# 设置 P:DPL:类型
		add $0x4,%ax			# 下一个处理程序
init.3:		lea 0x8(%di),%di		# 下一条目
		loop init.2			# 直到设置完成
		jmp init.1			# 继续
```

**stand/i386/btx/btx/btx.S**

`IDT` 中的每个条目长 8 字节。除了段/偏移信息外，它们还描述段类型、特权级以及段是否在内存中存在。其构造方式是：从 `0` 到 `0xf` 的中断向量（异常）由函数 `intx00` 处理；向量 `0x10`（也是异常）由 `intx10` 处理；硬件中断（稍后被配置为中断向量 `0x20` 至 `0x2f`）由函数 `intx20` 处理。最后，用于系统调用的中断向量 `0x30` 由 `intx30` 处理，向量 `0x31` 和 `0x32` 由 `intx31` 处理。必须注意，只有中断向量 `0x30`、`0x31` 和 `0x32` 的描述符具有特权级 3，与 **boot2** 客户端相同，这意味着客户端可以通过 `int` 指令对这些向量发起软件中断而不会出错（**boot2** 就是这样使用 BTX 服务端提供的服务的）。另外注意，只有软件生成的中断才受保护，低特权级代码无法随意使用。硬件生成的中断和处理器生成的异常总是得到妥善处理，无论实际特权级如何。

下一步是初始化 TSS（任务状态段）。TSS 是一项硬件特性，帮助操作系统或执行软件通过进程抽象实现多任务功能。若使用多任务设施或定义了不同的特权级，IA-32 架构要求创建并使用至少一个 TSS。由于 **boot2** 客户端在特权级 3 执行，而 BTX 服务端运行在特权级 0，因此必须定义 TSS：

```asm,label=asm
/*
 * 初始化 TSS。
 */
init.4:		movb $_ESP0H,TSS_ESP0+1(%di)	# 设置 ESP0
		movb $SEL_SDATA,TSS_SS0(%di)	# 设置 SS0
		movb $_TSSIO,TSS_MAP(%di)	# 设置 I/O 位图基址
```

**stand/i386/btx/btx/btx.S**

注意，TSS 中为特权级 0 的栈指针和栈段给出了值。这是必需的，因为如果在 **boot2** 于特权级 3 执行时收到中断或异常，处理器会自动切换到特权级 0，因此需要一个可用的新栈。最后，TSS 的 I/O 映射基地址字段获得一个值：从 TSS 起始处到 I/O 权限位图和中断重定向位图的 16 位偏移。

IDT 和 TSS 创建完毕后，处理器就准备好切换到保护模式了。这在下一段代码中完成：

```asm,label=asm
/*
 * 启动系统。
 */
		mov $0x2820,%bx			# 设置保护模式
		callw setpic			# IRQ 偏移
		lidt idtdesc			# 设置 IDT
		lgdt gdtdesc			# 设置 GDT
		mov %cr0,%eax			# 切换到保护
		inc %ax				# 模式
		mov %eax,%cr0			#
		ljmp $SEL_SCODE,$init.8		# 转到 32 位代码
		.code32
init.8:		xorl %ecx,%ecx			# 清零
		movb $SEL_SDATA,%cl		# 转为 32 位
		movw %cx,%ss			# 堆栈
```

**stand/i386/btx/btx/btx.S**

首先调用 `setpic` 为 8259A PIC（可编程中断控制器）编程。该芯片连接多个硬件中断源。收到设备中断时，它以相应的中断向量通知处理器。如前所述，可以定制，使特定中断关联到特定中断向量。接下来，用 `lidt` 和 `lgdt` 指令分别加载 IDTR（中断描述符表寄存器）和 GDTR（全局描述符表寄存器）。加载时把 IDT 和 GDT 的基地址与界限地址写入这些寄存器。随后的三条指令设置 `%cr0` 寄存器的保护启用（PE）位。这实际上把处理器切换到 32 位保护模式。接下来，使用指向超级用户代码段的段选择子 SEL_SCODE 远跳转到 `init.8`。这次跳转之后，处理器实际上在 CPL 0（特权最高的级别）运行。最后，把段选择子 SEL_SDATA 赋给 `%ss` 寄存器，为栈选择超级用户数据段。该数据段的特权级也是 `0`。

最后一段代码负责把先前创建的 TSS 的段选择子装入 TR（任务寄存器），并在把执行控制权交给 **boot2** 客户端之前设置用户模式环境。

```asm,label=asm
/*
 * 启动用户任务。
 */
		movb $SEL_TSS,%cl		# 设置任务
		ltr %cx				# 寄存器
		movl $MEM_USR,%edx		# 用户基地址
		movzwl %ss:BDA_MEM,%eax		# 获取空闲内存
		shll $0xa,%eax			# 转为字节
		subl $ARGSPACE,%eax		# 减去参数空间
		subl %edx,%eax			# 减去基地址
		movb $SEL_UDATA,%cl		# 用户数据选择子
		pushl %ecx			# 设置 SS
		pushl %eax			# 设置 ESP
		push $0x202			# 设置标志（IF 置位）
		push $SEL_UCODE			# 设置 CS
		pushl btx_hdr+0xc		# 设置 EIP
		pushl %ecx			# 设置 GS
		pushl %ecx			# 设置 FS
		pushl %ecx			# 设置 DS
		pushl %ecx			# 设置 ES
		pushl %edx			# 设置 EAX
		movb $0x7,%cl			# 设置其余
init.9:		push $0x0			# 通用
		loop init.9			# 寄存器
#ifdef BTX_SERIAL
		call sio_init			# 设置串口控制台
#endif
		popa				# 并初始化
		popl %es			# 初始化
		popl %ds			# 用户
		popl %fs			# 段
		popl %gs			# 寄存器
		iret				# 转到用户模式
```

**stand/i386/btx/btx/btx.S**

注意，客户端环境包括栈段选择子和栈指针（寄存器 `%ss` 和 `%esp`）。实际上，一旦用相应的栈段选择子加载了 TR（`ltr` 指令），就会计算栈指针，并连同栈的段选择子一起压入栈。接下来压入值 `0x202`；控制权交给客户端时，EFLAGS 将取该值。此外，还压入了用户模式代码段选择子和客户端的入口点。回想一下，链接时会把这个入口点修补进 BTX 头部。最后，把各段寄存器 `%gs`、`%fs`、`%ds` 和 `%es` 的段选择子（存储在寄存器 `%ecx` 中）连同 `%edx` 处的值（`0xa000`）一起压入栈。请记住压入栈的这些值（它们很快会被弹出）。接下来，其余通用寄存器的值也被压入栈（注意那个把值 `0` 压入七次的 `loop`）。现在开始从栈中弹出值。首先，`popa` 指令弹出最近压入的七个值。它们按 `%edi`、`%esi`、`%ebp`、`%ebx`、`%edx`、`%ecx`、`%eax` 的顺序存入通用寄存器。然后，把压入的各段选择子弹出到各段寄存器。栈上还剩下五个值。执行 `iret` 指令时它们被弹出。该指令首先弹出从 BTX 头部压入的值。该值是指向 **boot2** 入口点的指针。该值装入指令指针寄存器 `%eip`。接下来，弹出用户代码段的段选择子并复制到寄存器 `%cs`。记住该段的特权级是 3，即特权最低的级别。这意味着我们必须为该特权级的栈提供值。这就是为什么处理器除了继续弹出 EFLAGS 寄存器的值之外，还要从栈中再弹出两次。这些值进入栈指针（`%esp`）和栈段（`%ss`）。现在，在 **boot2** 的入口点继续执行[^11]。

用户代码段的定义方式值得注意。该段的基地址是 `0xa000`。这意味着代码内存地址是相对于地址 `0xa000` 的；如果要执行的代码从地址 `0x2000` 取指，实际寻址的内存是 `0xa000+0x2000=0xc000`。

## 1.7. boot2 阶段 {#_1-7-boot2-阶段}

`boot2` 定义了一个重要的结构 `struct bootinfo`。该结构由 `boot2` 初始化，再传给 loader，并进一步传给内核。该结构的一些字段由 `boot2` 设置，其余由 loader 设置。除其他信息外，该结构包含内核文件名、BIOS 硬盘几何参数、引导设备的 BIOS 驱动器号、可用物理内存、`envp` 指针等。其定义如下：

```c,label=c
/usr/include/machine/bootinfo.h:
struct bootinfo {
	u_int32_t	bi_version;
	u_int32_t	bi_kernelname;		/* 表示 char * */
	u_int32_t	bi_nfs_diskless;	/* struct nfs_diskless * */
				/* 以下字段总是存在。 */
#define	bi_endcommon	bi_n_bios_used
	u_int32_t	bi_n_bios_used;
	u_int32_t	bi_bios_geom[N_BIOS_GEOM];
	u_int32_t	bi_size;
	u_int8_t	bi_memsizes_valid;
	u_int8_t	bi_bios_dev;		/* 引导设备 BIOS 单元号 */
	u_int8_t	bi_pad[2];
	u_int32_t	bi_basemem;
	u_int32_t	bi_extmem;
	u_int32_t	bi_symtab;		/* struct symtab * */
	u_int32_t	bi_esymtab;		/* struct symtab * */
				/* 以下条目仅来自高级引导加载程序 */
	u_int32_t	bi_kernend;		/* 内核空间末端 */
	u_int32_t	bi_envp;		/* 环境 */
	u_int32_t	bi_modulep;		/* 预加载模块 */
};
```

`boot2` 进入一个等待用户输入的无限循环，然后调用 `load()`。如果用户没有按键，循环因超时退出，因此 `load()` 将加载默认文件（**/boot/loader**）。函数 `ino_t lookup(char *filename)` 和 `int xfsread(ino_t inode, void *buf, size_t nbyte)` 用于把文件内容读入内存。**/boot/loader** 是一个 ELF 二进制文件，但 ELF 头部之前还加上了 **a.out** 的 `struct exec` 结构。`load()` 扫描 loader 的 ELF 头部，把 **/boot/loader** 的内容加载到内存，并把执行权交给 loader 的入口：

```c,label=c
stand/i386/boot2/boot2.c:
    __exec((caddr_t)addr, RB_BOOTINFO | (opts & RBX_MASK),
	   MAKEBOOTDEV(dev_maj[dsk.type], dsk.slice, dsk.unit, dsk.part),
	   0, 0, 0, VTOP(&bootinfo));
```

## 1.8. loader 阶段 {#_1-8-loader-阶段}

loader 也是 BTX 客户端。我不在这里详细描述它，Mike Smith 为此写了详尽的手册页 [loader(8)](https://man.freebsd.org/cgi/man.cgi?query=loader&sektion=8&format=html)。底层机制和 BTX 已在上文讨论。

loader 的主要任务是引导内核。内核加载到内存后，loader 会调用它：

```c,label=c
stand/common/boot.c:
    /* 从 loader 中调用与内核匹配的 exec 处理程序 */
    file_formats[fp->f_loader]->l_exec(fp);
```

## 1.9. 内核初始化 {#_1-9-内核初始化}

让我们看看链接内核的命令。这有助于确定 loader 把执行权交给内核的确切位置。该位置就是内核的实际入口点。该命令现已从 **sys/conf/Makefile.i386** 中移除。我们关心的内容可以在 **/usr/obj/usr/src/i386.i386/sys/GENERIC/** 中找到。

```bash,label=bash
/usr/obj/usr/src/i386.i386/sys/GENERIC/kernel.meta:
ld -m elf_i386_fbsd -Bdynamic -T /usr/src/sys/conf/ldscript.i386 --build-id=sha1 --no-warn-mismatch \
--warn-common --export-dynamic  --dynamic-linker /red/herring -X -o kernel locore.o
<大量内核 .o 文件>
```

这里可以看到一些有趣的事情。首先，内核是一个 ELF 动态链接二进制文件，但内核的动态链接器是 **/red/herring**，这绝对是一个虚假的文件。其次，看看文件 **sys/conf/ldscript.i386** 可以了解编译内核时使用了哪些 ld 选项。读前几行，字符串

```ld,label=ld
sys/conf/ldscript.i386:
ENTRY(btext)
```

说明内核的入口点是符号 `btext`。该符号定义在 **locore.s** 中：

```asm,label=asm
sys/i386/i386/locore.s:
	.text
/**********************************************************************
 *
 * 引导块从这里开始，让一切运转起来……
 *
 */
NON_GPROF_ENTRY(btext)
```

首先，把 EFLAGS 寄存器设为预定义值 `0x00000002`。然后初始化所有段寄存器：

```asm,label=asm
sys/i386/i386/locore.s:
/* 不要相信 BIOS 给出的 eflags。 */
	pushl	$PSL_KERNEL
	popfl

/*
 * 不要相信 BIOS 给出的 %fs 和 %gs。相信引导程序
 * 设置的 %cs、%ds、%es 和 %ss。
 */
	mov	%ds, %ax
	mov	%ax, %fs
	mov	%ax, %gs
```

btext 调用例程 `recover_bootinfo()`、`identify_cpu()`，它们也定义在 **locore.s** 中。下面说明它们的作用：

| 例程 | 说明 |
| :---: | :---: |
| `recover_bootinfo` | 该例程解析引导程序传给内核的参数。内核可能通过三种方式引导：上述 loader、旧的磁盘引导块，或旧的无盘引导过程。该函数确定引导方式，并把 `struct bootinfo` 结构存入内核内存。 |
| `identify_cpu` | 该函数试图查明当前运行在哪种 CPU 上，并把结果存入变量 `_cpu`。 |

接下来的步骤是启用 VME（如果 CPU 支持）：

```asm,label=asm
sys/i386/i386/mpboot.s:
	testl	$CPUID_VME,%edx
	jz	3f
	orl	$CR4_VME,%eax
3:	movl	%eax,%cr4
```

然后启用分页：

```asm,label=asm
sys/i386/i386/mpboot.s:
/* 现在启用分页 */
	movl	IdlePTD_nopae, %eax
	movl	%eax,%cr3			/* 把 ptd 地址载入 mmu */
	movl	%cr0,%eax			/* 获取控制字 */
	orl	$CR0_PE|CR0_PG,%eax		/* 启用分页 */
	movl	%eax,%cr0			/* 现在就分页！ */
```

接下来的三行代码是因为分页已设置，需要跳转以在虚拟地址空间中继续执行：

```asm,label=asm
sys/i386/i386/mpboot.s:
	pushl	$mp_begin				/* 跳到高地址内存 */
	ret

/* 现在在 KERNBASE 处重定位运行，系统就是链接到那里运行的 */
mp_begin:	/* 现在在 KERNBASE 处重定位运行 */
```

函数 `init386()` 接收一个指向第一个空闲物理页的指针作为参数，随后调用 `mi_startup()`。`init386` 是依赖架构的初始化函数，而 `mi_startup()` 是与架构无关的（前缀 `mi_` 表示 Machine Independent，即机器无关）。内核从 `mi_startup()` 永不返回，通过调用它，内核完成引导：

```asm,label=asm
sys/i386/i386/locore.s:
	pushl	physfree			/* init386(first) 的第一个参数值 */
	call	init386				/* 为 unix 操作配置 386 芯片 */
	addl	$4,%esp
	movl	%eax,%esp			/* 切换到真正的栈顶 */
	call	mi_startup			/* 自动配置、挂载根文件系统等 */
	/* 不可达 */
```

### 1.9.1. `init386()` {#_1-9-1-init386}

`init386()` 定义在 **sys/i386/i386/machdep.c** 中，执行针对 i386 芯片的底层初始化。切换到保护模式的工作由 loader 完成。loader 创建了第一个任务，内核在该任务中继续运行。在查看代码之前，先考虑处理器为了初始化保护模式执行环境必须完成哪些任务：

* 初始化由引导程序传入的内核可调参数。
* 准备 GDT。
* 准备 IDT。
* 初始化系统控制台。
* 如果 DDB 编译进了内核，则初始化 DDB。
* 初始化 TSS。
* 准备 LDT。
* 设置 thread0 的 pcb。

`init386()` 通过设置环境指针（envp）并调用 `init_param1()`，初始化从引导程序传入的可调参数。envp 指针已经通过 `bootinfo` 结构从 loader 传入：

```c,label=c
sys/i386/i386/machdep.c:
	/* 初始化基本可调参数、hz 等 */
	init_param1();
```

`init_param1()` 定义在 **sys/kern/subr_param.c** 中。该文件有许多 sysctl，以及两个由 `init386()` 调用的函数 `init_param1()` 和 `init_param2()`：

```c,label=c
sys/kern/subr_param.c:
	hz = -1;
	TUNABLE_INT_FETCH("kern.hz", &hz);
	if (hz == -1)
		hz = vm_guest > VM_GUEST_NO ? HZ_VM : HZ;
```

TUNABLE_<typename>_FETCH 用于从环境中获取值：

```c,label=c
/usr/src/sys/sys/kernel.h:
#define	TUNABLE_INT_FETCH(path, var)	getenv_int((path), (var))
```

sysctl `kern.hz` 是系统时钟滴答。此外，`init_param1()` 还设置这些 sysctl：`kern.maxswzone`、`kern.maxbcache`、`kern.maxtsiz`、`kern.dfldsiz`、`kern.maxdsiz`、`kern.dflssiz`、`kern.maxssiz`、`kern.sgrowsiz`。

然后 `init386()` 准备全局描述符表（GDT）。x86 上的每个任务都运行在自己的虚拟地址空间中，该空间由段:偏移对寻址。例如，假设处理器当前要执行的指令位于 CS:EIP，那么该指令的线性虚拟地址就是“代码段 CS 的虚拟地址”+ EIP。为方便起见，段从虚拟地址 0 开始，到 4GB 边界结束。因此在这个例子中，指令的线性虚拟地址就是 EIP 的值。CS、DS 等段寄存器是选择子，即 GDT 中的索引（更准确地说，索引本身不是选择子，而是选择子的 INDEX 字段）。FreeBSD 的 GDT 为每个 CPU 保存 15 个选择子的描述符：

```c,label=c
sys/i386/i386/machdep.c:
union descriptor gdt0[NGDT];	/* 初始全局描述符表 */
union descriptor *gdt = gdt0;	/* 全局描述符表 */

sys/x86/include/segments.h:
/*
 * 全局描述符表（GDT）中的条目
 */
#define	GNULL_SEL	0	/* 空描述符 */
#define	GPRIV_SEL	1	/* SMP 每处理器私有数据 */
#define	GUFS_SEL	2	/* 用户 %fs 描述符（顺序关键：1） */
#define	GUGS_SEL	3	/* 用户 %gs 描述符（顺序关键：2） */
#define	GCODE_SEL	4	/* 内核代码描述符（顺序关键：1） */
#define	GDATA_SEL	5	/* 内核数据描述符（顺序关键：2） */
#define	GUCODE_SEL	6	/* 用户代码描述符（顺序关键：3） */
#define	GUDATA_SEL	7	/* 用户数据描述符（顺序关键：4） */
#define	GBIOSLOWMEM_SEL	8	/* BIOS 低端内存访问（必须是条目 8） */
#define	GPROC0_SEL	9	/* 任务状态进程槽零及以上 */
#define	GLDT_SEL	10	/* 默认用户 LDT */
#define	GUSERLDT_SEL	11	/* 用户 LDT */
#define	GPANIC_SEL	12	/* 用于 panic 的任务状态 */
#define	GBIOSCODE32_SEL	13	/* BIOS 接口（32 位代码） */
#define	GBIOSCODE16_SEL	14	/* BIOS 接口（16 位代码） */
#define	GBIOSDATA_SEL	15	/* BIOS 接口（数据） */
#define	GBIOSUTIL_SEL	16	/* BIOS 接口（工具） */
#define	GBIOSARGS_SEL	17	/* BIOS 接口（参数） */
#define	GNDIS_SEL	18	/* 供 NDIS 层使用 */
#define	NGDT		19
```

注意，这些 #define 并不是选择子本身，而只是选择子的 INDEX 字段，因此它们恰好是 GDT 的索引。例如，内核代码的实际选择子（GCODE_SEL）值为 0x20。

下一步是初始化中断描述符表（IDT）。当发生软件或硬件中断时，处理器会引用该表。例如，用户应用程序发出 `INT 0x80` 指令进行系统调用。这是软件中断，因此处理器硬件会在 IDT 中查找索引为 0x80 的记录。该记录指向处理此中断的例程，在这个特定例子中就是内核的系统调用门。IDT 最多可有 256（0x100）条记录。内核为 IDT 分配 NIDT 条记录，其中 NIDT 为最大值（256）：

```c,label=c
sys/i386/i386/machdep.c:
static struct gate_descriptor idt0[NIDT];
struct gate_descriptor *idt = &idt0[0];	/* 中断描述符表 */
```

为每个中断设置合适的处理程序。同时也设置 `INT 0x80` 的系统调用门：

```c,label=c
sys/i386/i386/machdep.c:
	setidt(IDT_SYSCALL, &IDTVEC(int0x80_syscall),
			SDT_SYS386IGT, SEL_UPL, GSEL(GCODE_SEL, SEL_KPL));
```

因此，当用户态应用程序发出 `INT 0x80` 指令时，控制权将转移到函数 `_Xint0x80_syscall`，它位于内核代码段，将以超级用户特权执行。

随后初始化控制台和 DDB：

```c,label=c
sys/i386/i386/machdep.c:
	cninit();
/* 省略 */
  kdb_init();
#ifdef KDB
	if (boothowto & RB_KDB)
		kdb_enter(KDB_WHY_BOOTFLAGS, "Boot flags requested debugger");
#endif
```

任务状态段是 x86 保护模式的另一个结构，硬件在任务切换时使用 TSS 保存任务信息。

局部描述符表用于引用用户态代码和数据。定义了若干指向 LDT 的选择子，即系统调用门以及用户代码和数据选择子：

```c,label=c
sys/x86/include/segments.h:
#define	LSYS5CALLS_SEL	0	/* Intel BCS 强制要求 */
#define	LSYS5SIGR_SEL	1
#define	LUCODE_SEL	3
#define	LUDATA_SEL	5
#define	NLDT		(LUDATA_SEL + 1)
```

接下来，初始化 proc0 的进程控制块（`struct pcb`）结构。proc0 是描述内核进程的 `struct proc` 结构。内核运行时它始终存在，因此它与 thread0 关联：

```c,label=c
sys/i386/i386/machdep.c:
register_t
init386(int first)
{
    /* ……省略…… */

    proc_linkup0(&proc0, &thread0);
    /* ……省略…… */
}
```

结构 `struct pcb` 是 proc 结构的一部分。它定义在 **/usr/include/machine/pcb.h** 中，包含 i386 架构下进程特有的信息，例如寄存器值。

### 1.9.2. `mi_startup()` {#_1-9-2-mi-startup}

该函数对所有系统初始化对象进行冒泡排序，然后逐个调用每个对象的入口：

```c,label=c
sys/kern/init_main.c:
	for (sipp = sysinit; sipp < sysinit_end; sipp++) {

		/* ……省略…… */

		/* 调用函数 */
		(*((*sipp)->func))((*sipp)->udata);
		/* ……省略…… */
	}
```

虽然 sysinit 框架在[开发者手册](https://docs.freebsd.org/en/books/developers-handbook/)中有描述，我还是在这里讨论它的内部机制。

每个系统初始化对象（sysinit 对象）都通过调用 `SYSINIT()` 宏创建。让我们以一个 `announce` sysinit 对象为例。该对象打印版权信息：

```c,label=c
sys/kern/init_main.c:
static void
print_caddr_t(void *data __unused)
{
	printf("%s", (char *)data);
}
/* ……省略…… */
SYSINIT(announce, SI_SUB_COPYRIGHT, SI_ORDER_FIRST, print_caddr_t, copyright);
```

该对象的子系统 ID 是 SI_SUB_COPYRIGHT（0x0800001）。因此，版权信息会最先打印出来，就在控制台初始化之后。

让我们看看宏 `SYSINIT()` 到底做了什么。它展开为 `C_SYSINIT()` 宏。`C_SYSINIT()` 宏又展开为一个静态的 `struct sysinit` 结构声明，并再次调用 `DATA_SET` 宏：

```c,label=c
/usr/include/sys/kernel.h:
      #define C_SYSINIT(uniquifier, subsystem, order, func, ident) \
      static struct sysinit uniquifier ## _sys_init = { \ subsystem, \
      order, \ func, \ (ident) \ }; \ DATA_WSET(sysinit_set,uniquifier ##
      _sys_init);

#define	SYSINIT(uniquifier, subsystem, order, func, ident)	\
	C_SYSINIT(uniquifier, subsystem, order,			\
	(sysinit_cfunc_t)(sysinit_nfunc_t)func, (void *)(ident))
```

`DATA_SET()` 宏展开为 `_MAKE_SET()`，所有 sysinit 的魔法都隐藏在这个宏里：

```c,label=c
/usr/include/linker_set.h:
#define TEXT_SET(set, sym) _MAKE_SET(set, sym)
#define DATA_SET(set, sym) _MAKE_SET(set, sym)
```

执行这些宏之后，内核中形成了各种节，包括 `set.sysinit_set`。对内核二进制文件运行 objdump，你会注意到这类小段的存在：

```bash,label=bash
% llvm-objdump -h /kernel
Sections:
Idx Name                               Size     VMA      Type
 10 set_sysctl_set                     000021d4 01827078 DATA
 16 set_kbddriver_set                  00000010 0182a4d0 DATA
 20 set_scterm_set                     0000000c 0182c75c DATA
 21 set_cons_set                       00000014 0182c768 DATA
 33 set_scrndr_set                     00000024 0182c828 DATA
 41 set_sysinit_set                    000014d8 018fabb0 DATA
```

这个屏幕转储表明 set.sysinit_set 段的大小是 0x14d8 字节，因此内核中编译进了 `0x14d8/sizeof(void *)` 个 sysinit 对象。`set.sysctl_set` 等其他段代表其他链接器集。

通过定义 `struct sysinit` 类型的变量，`set.sysinit_set` 段的内容将被“收集”到该变量中：

```c,label=c
sys/kern/init_main.c:
  SET_DECLARE(sysinit_set, struct sysinit);
```

`struct sysinit` 的定义如下：

```c,label=c
sys/sys/kernel.h:
  struct sysinit {
	enum sysinit_sub_id	subsystem;	/* 子系统标识 */
	enum sysinit_elem_order	order;		/* 子系统内的初始化顺序 */
	sysinit_cfunc_t func;			/* 函数 */
	const void	*udata;			/* 多路复用器/参数 */
};
```

回到 `mi_startup()` 的讨论。现在应该已经清楚 sysinit 对象是如何组织的了。`mi_startup()` 函数对它们排序并逐个调用。最后一个对象是系统调度器：

```c,label=c
/usr/include/sys/kernel.h:
enum sysinit_sub_id {
	SI_SUB_DUMMY		= 0x0000000,	/* 不执行；供链接器使用 */
	SI_SUB_DONE		= 0x0000001,	/* 已处理 */
	SI_SUB_TUNABLES		= 0x0700000,	/* 建立可调参数值 */
	SI_SUB_COPYRIGHT	= 0x0800001,	/* 首次使用控制台 */
...
	SI_SUB_LAST		= 0xfffffff	/* 最终初始化 */
};
```

系统调度器 sysinit 对象定义在文件 **sys/vm/vm_glue.c** 中，该对象的入口点是 `scheduler()`。该函数实际上是一个无限循环，代表 PID 为 0 的进程，即交换进程。前面提到的 thread0 结构用于描述它。

第一个用户进程称为 *init*，由 sysinit 对象 `init` 创建：

```c,label=c
sys/kern/init_main.c:
static void
create_init(const void *udata __unused)
{
	struct fork_req fr;
	struct ucred *newcred, *oldcred;
	struct thread *td;
	int error;

	bzero(&fr, sizeof(fr));
	fr.fr_flags = RFFDG | RFPROC | RFSTOPPED;
	fr.fr_procp = &initproc;
	error = fork1(&thread0, &fr);
	if (error)
		panic("cannot fork init: %d\n", error);
	KASSERT(initproc->p_pid == 1, ("create_init: initproc->p_pid != 1"));
	/* 把 init 的凭据与内核的凭据分开 */
	newcred = crget();
	sx_xlock(&proctree_lock);
	PROC_LOCK(initproc);
	initproc->p_flag |= P_SYSTEM | P_INMEM;
	initproc->p_treeflag |= P_TREE_REAPER;
	oldcred = initproc->p_ucred;
	crcopy(newcred, oldcred);
#ifdef MAC
	mac_cred_create_init(newcred);
#endif
#ifdef AUDIT
	audit_cred_proc1(newcred);
#endif
	proc_set_cred(initproc, newcred);
	td = FIRST_THREAD_IN_PROC(initproc);
	crcowfree(td);
	td->td_realucred = crcowget(initproc->p_ucred);
	td->td_ucred = td->td_realucred;
	PROC_UNLOCK(initproc);
	sx_xunlock(&proctree_lock);
	crfree(oldcred);
	cpu_fork_kthread_handler(FIRST_THREAD_IN_PROC(initproc), start_init, NULL);
}
SYSINIT(init, SI_SUB_CREATE_INIT, SI_ORDER_FIRST, create_init, NULL);
```

函数 `create_init()` 通过调用 `fork1()` 分配一个新进程，但不把它标记为可运行。当调度器调度这个新进程执行时，将调用 `start_init()`。该函数定义在 **init_main.c** 中。它尝试加载并执行 **init** 二进制文件，首先尝试 **/sbin/init**，然后是 **/sbin/oinit**、**/sbin/init.bak**，最后是 **/rescue/init**：

```c,label=c
sys/kern/init_main.c:
static char init_path[MAXPATHLEN] =
#ifdef	INIT_PATH
    __XSTRING(INIT_PATH);
#else
    "/sbin/init:/sbin/oinit:/sbin/init.bak:/rescue/init";
#endif
```

[^1]: 如果用户在 boot0 阶段选择要引导的操作系统后立即按键，就会出现此提示符。
[^2]: 有疑问时，我们请读者参阅 Intel 官方手册，其中描述了每条指令的确切语义。
[^3]: 有一个 /boot/boot1 文件，但它并不写入 FreeBSD 分片的起始处。相反，它与 boot2 拼接成 boot，写入 FreeBSD 分片的起始处，并在引导时读取。
[^4]: 实际上我们确实在寄存器 %si 中传递了指向分片条目的指针。然而，boot1 并不假定自己是由 boot0 加载的（也可能是其他 MBR 加载了它，而没有传递此信息），因此它不做任何假定。
[^5]: 在 16 位实模式的上下文中，一个字是 2 字节。
[^6]: 512*16=8192 字节，恰好是 boot 的大小。
[^7]: 历史上称为 disklabel。如果你曾好奇 FreeBSD 把这一信息存放在哪里，它就在这个区域，参见 [bsdlabel(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdlabel&sektion=8&format=html)。
[^8]: 出于历史遗留原因，这是必要的。
[^9]: 正如 Intel 手册所建议的，从保护模式切回实模式时需要实模式代码和数据。
[^10]: 原文作 “entry pointb2”，其中结尾的 b2 疑为排版残留。
[^11]: 原文作 “boot0's entry point”，按上下文应为 boot2 的入口点。
