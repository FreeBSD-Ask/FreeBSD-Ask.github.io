+++
title = "DragonFly 启动过程"
template = "page.html"
weight = 100
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/Booting.md"
nav_key = "dragonflybsd/handbook/Booting"
edit_path = "handbook/Booting.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "DragonFly 虚拟内核", path = "@/dragonflybsd/handbook/vkernel.md" }
next = { title = "安全", path = "@/dragonflybsd/handbook/Security.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFly 启动过程\nDragonFly 启动过程 { dragonfly 启动过程} 概要 { 概要} 启动计算机并加载操作系统的过程称为 引导过程（bootstrap process） ，或简称为 启动（booting） 。DragonFly 的启动过程在定制系统启动时的行为方面提供了很大的灵活性，允许你从同一台计算机上安装的不同操作系统，甚至同一操作系统的不同版本或已安装内核中选择。 本章详述可以设置的配置选项，以及如何自定义 DragonFly 启动过程。这涵盖从启动开始直到 DragonFly 内核启动、探测设备并启动 init(8) 为止发生的一切。如果你不太确定这发生在什么时候，它发生在文字颜色从亮白色变为灰色之时。 阅读本章后，你将了解： DragonFly 引导系统由哪些组件构成，以及它们如何交互。 可以传给 DragonFly 引导各组件的选项，用于控制启动过程。 device.hints(5) 的基础知识。 仅限 x86： 本章只描述运行在 x86 系统上的 DragonFly 启动过程。 启动问题 { 启动问题} 打开计算机并启动操作系统会带来一个有趣的困境。根据定义，在操作系统启动之前，计算机不知道如何做任何事情，包括从磁盘运行程序。因此，如果计算机没有操作系统就不能从磁盘运行程序，而操作系统程序又在磁盘上，那么操作系统是如何启动的？ 这个问题与 《吹牛大王历险记》 一书中的情\nDragonFly 启动过程 {#dragonfly-启动过程}\n概要 {#概要}\n启动问题 {#启动问题}\n引导管理器与启动阶段 {#引导管理器与启动阶段}\n引导管理器 {#引导管理器}\nfdisk -B -b /boot/boot0 device\n第一阶段 `/boot/boot1` 与第二阶段 `/boot/boot2` {#第一阶段-boot-boot1-与第二阶段-boot-boot2}\ndisklabel -B diskslice\n第三阶段 `/boot/loader` {#第三阶段-boot-loader}\n加载器程序流程 {#加载器程序流程}\n加载器内置命令 {#加载器内置命令}\n加载器示例 {#加载器示例}\n启动期间的内核交互 {#启动期间的内核交互}\n内核启动标志 {#内核启动标志}\nInit：进程控制初始化 {#init-进程控制初始化}\n自动重启序列 {#自动重启序列}\n单用户模式 {#单用户模式}\n名称  getty                           类型    状态          注释\n# 如果 console 被标记为 “insecure”，init 进入单用户模式前会要求 root 密码。\nconsole none                            unknown off insecure\n多用户模式 {#多用户模式}\n资源配置（rc） {#资源配置-rc}\n关机序列 {#关机序列}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFly 启动过程 {#dragonfly-启动过程}

## 概要 {#概要}

启动计算机并加载操作系统的过程称为***引导过程（bootstrap process）***，或简称为***启动（booting）***。DragonFly 的启动过程在定制系统启动时的行为方面提供了很大的灵活性，允许你从同一台计算机上安装的不同操作系统，甚至同一操作系统的不同版本或已安装内核中选择。

本章详述可以设置的配置选项，以及如何自定义 DragonFly 启动过程。这涵盖从启动开始直到 DragonFly 内核启动、探测设备并启动 [init(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=init&section=8) 为止发生的一切。如果你不太确定这发生在什么时候，它发生在文字颜色从亮白色变为灰色之时。

阅读本章后，你将了解：

- DragonFly 引导系统由哪些组件构成，以及它们如何交互。

- 可以传给 DragonFly 引导各组件的选项，用于控制启动过程。

- [device.hints(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=device.hints&section=5&manpath=FreeBSD+5.2-current) 的基础知识。

  **仅限 x86：** 本章只描述运行在 x86 系统上的 DragonFly 启动过程。

## 启动问题 {#启动问题}

打开计算机并启动操作系统会带来一个有趣的困境。根据定义，在操作系统启动之前，计算机不知道如何做任何事情，包括从磁盘运行程序。因此，如果计算机没有操作系统就不能从磁盘运行程序，而操作系统程序又在磁盘上，那么操作系统是如何启动的？

这个问题与***《吹牛大王历险记》***一书中的情形类似。书中一个角色掉进检修井，跌落半途，抓住自己的靴带把自己提了出来。在计算早期，***bootstrap*** 一词用来指加载操作系统所用的机制，后来缩短为 ***booting***。

在 x86 硬件上，基本输入/输出系统（BIOS）负责加载操作系统。为此，BIOS 会在硬盘上查找主引导记录（MBR），MBR 必须位于磁盘上的特定位置。BIOS 具备足够的知识来加载并运行 MBR，并假定 MBR 随后可以在 BIOS 的帮助下完成加载操作系统所需的其余任务。

MBR 中的代码通常被称为***引导管理器***，尤其是当它与用户交互时。在这种情况下，引导管理器通常在磁盘的第一个***磁道***或某个操作系统的文件系统内拥有更多代码。（引导管理器有时也被称为***引导加载器***，但 FreeBSD 用该术语指启动的较后阶段。）流行的引导管理器包括 **boot0**（又称 **Boot Easy**，DragonFly 的标准引导管理器）、**Grub**、**GAG** 与 **LILO**。（只有 **boot0** 能放入 MBR。）

如果磁盘上只安装了一个操作系统，标准的 PC MBR 就足够了。该 MBR 会在磁盘上查找第一个可启动（即活动）切片，然后运行该切片上的代码以加载操作系统的其余部分。由 [fdisk(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=fdisk&section=8) 默认安装的 MBR 就是这样的 MBR，它基于 `/boot/mbr`。

如果磁盘上安装了多个操作系统，则可以安装另一种引导管理器，它可以显示不同操作系统的列表，并允许你选择要从哪个系统启动。下一小节将讨论其中两个。

DragonFly 引导系统的其余部分分为三个阶段。第一阶段由 MBR 运行，它只知道足够把计算机带入特定状态并运行第二阶段。第二阶段可以多做一点事情，然后运行第三阶段。第三阶段完成加载操作系统的任务。之所以分为三个阶段，是因为 PC 标准限制了第一、第二阶段可运行程序的大小。把任务串联起来，使 DragonFly 能够提供更灵活的加载器。

随后内核启动，开始探测设备并初始化它们以供使用。内核启动过程完成后，内核把控制权交给用户进程 [init(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=init&section=8)，后者确保磁盘处于可用状态。随后 [init(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=init&section=8) 启动用户级资源配置：挂载文件系统、设置网卡以便在网络上通信，并通常启动 DragonFly 系统启动时运行的所有进程。

------------------------------------------------------------------------

## 引导管理器与启动阶段 {#引导管理器与启动阶段}

### 引导管理器 {#引导管理器}

MBR 或引导管理器中的代码有时被称为启动过程的***第零阶段***。本小节讨论前面提到的两个引导管理器：**boot0** 与 **LILO**。

**boot0 引导管理器：** 由 FreeBSD 安装程序或 [boot0cfg(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=boot0cfg&section=8) 默认安装的 MBR 基于 `/boot/boot0`。（**boot0** 程序非常简单，因为 MBR 中的程序由于切片表与 MBR 末尾的 `0x55AA` 标识只能有 446 字节长。）如果安装了 **boot0** 且硬盘上有多个操作系统，启动时会看到类似下面的显示：

**示例 7-1. `boot0` 截图**

```console,label=console
F1 DOS
F2 FreeBSD
F3 Linux
F4 ??
F5 Drive 1

Default: F2
```

已知其他操作系统，尤其是 Windows®，会用自己的 MBR 覆盖现有 MBR。如果遇到这种情况，或者你想用 DragonFly 的 MBR 替换现有 MBR，请使用以下命令：

```sh,label=sh
# fdisk -B -b /boot/boot0 device
```

其中 `device` 是你启动所用的设备，例如第一个 IDE 磁盘为 `ad0`，第二个 IDE 控制器上的第一个 IDE 磁盘为 `ad2`，第一个 SCSI 磁盘为 `da0`，依此类推。或者，如果你想要自定义 MBR 配置，请使用 [boot0cfg(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=boot0cfg&section=8)。

**LILO 引导管理器：** 要安装这个引导管理器并使其也能启动 DragonFly，请先启动 Linux，并在现有的 `/etc/lilo.conf` 配置文件中添加以下内容：

```ini,label=ini
other=/dev/hdXY
table=/dev/hdX
loader=/boot/chain.b
label=DragonFly
```

在上面的内容中，使用 Linux 的表示法指定 DragonFly 的主分区与驱动器，把 `X` 替换为 Linux 驱动器字母，把 `Y` 替换为 Linux 主分区编号。如果使用 SCSI 驱动器，则需要把 `/dev/hd` 改为类似 `/dev/sd`。如果两个操作系统位于同一驱动器上，可以省略 `loader=/boot/chain.b` 行。然后运行 `/sbin/lilo -v` 把新更改提交到系统；应通过查看其屏幕消息来验证。

### 第一阶段 `/boot/boot1` 与第二阶段 `/boot/boot2` {#第一阶段-boot-boot1-与第二阶段-boot-boot2}

从概念上讲，第一阶段与第二阶段是同一程序的一部分，位于磁盘的同一区域。由于空间限制，它们分为两部分，但你应始终一起安装它们。它们由安装程序或 **disklabel**（见下文）从合并文件 `/boot/boot` 复制而来。

它们位于文件系统之外，在启动切片的第一个磁道中，从第一个扇区开始。这正是 [boot0](https://www.dragonflybsd.org/docs/handbook/Booting/boot-blocks.html#BOOT-BOOT0) 或任何其他引导管理器期望找到可继续启动过程的程序的位置。使用的扇区数可以很容易地从 `/boot/boot` 的大小确定。

它们位于启动切片的引导扇区中，这正是 [boot0](https://www.dragonflybsd.org/docs/handbook/Booting/boot-blocks.html#BOOT-BOOT0) 或 MBR 上的任何其他程序期望找到可继续启动过程的程序的位置。`/boot` 目录中的文件是真实文件的副本，真实文件存储在 DragonFly 文件系统之外。

`boot1` 非常简单，因为它的大小只能为 512 字节，并且只知道足够多的 DragonFly ***disklabel*** 信息（该结构保存切片信息）来找到并执行 `boot2`。

`boot2` 稍微复杂一些，它足够理解 DragonFly 文件系统，可以在其上查找文件，并提供简单界面来选择要运行的内核或加载器。

由于 [loader](https://www.dragonflybsd.org/docs/handbook/Booting/boot-blocks.html#BOOT-LOADER) 复杂得多，并提供了易于使用的启动配置，`boot2` 通常会运行它；但在以前，它的任务是直接运行内核。

**示例 7-2. boot2 截图**

```console,label=console
>> DragonFly/i386 BOOT

Default: 0:ad(0,a)/boot/loader

boot:
```

如果确实需要替换已安装的 `boot1` 与 `boot2`，请使用 [disklabel(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=disklabel&section=8)：

```sh,label=sh
# disklabel -B diskslice
```

其中 `diskslice` 是你启动所用的磁盘与切片，例如第一个 IDE 磁盘上的第一个切片为 `ad0s1`。

### 第三阶段 `/boot/loader` {#第三阶段-boot-loader}

加载器是三阶段引导的最后阶段，位于文件系统上，通常是 `/boot/loader`。

加载器旨在提供一种用户友好的配置方法，它使用易于使用的内置命令集，并有一个更强大的解释器作为后盾，后者提供更复杂的命令集。

#### 加载器程序流程 {#加载器程序流程}

初始化期间，加载器会探测控制台与磁盘，并确定它从哪个磁盘启动。它会相应地设置变量，并启动解释器，用户命令可以从脚本或交互式传入。

随后加载器读取 `/boot/loader.rc`；该文件默认读取 `/boot/defaults/loader.conf`，为变量设置合理默认值，并读取 `/boot/loader.conf` 以获取这些变量的本地更改。然后 `loader.rc` 根据这些变量执行操作，加载所选模块与内核。

最后，默认情况下，加载器会等待按键 10 秒；如果未被打断，就启动内核。如果被打断，用户会看到一个理解易用命令集的提示符，可以在其中调整变量、卸载所有模块、加载模块，最后启动或重启。

#### 加载器内置命令 {#加载器内置命令}

以下是常用的加载器命令。所有可用命令的完整讨论见 [loader(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=loader&section=8)。

- autoboot `seconds`：如果在给定秒数内未被打断，就继续启动内核。它会显示倒计时，默认时间跨度为 10 秒。

- boot `[-options] [kernelname]`：立即启动内核，使用给定选项（如果有）与给定内核名（如果有）。

- boot-conf：根据变量执行与启动时相同的模块自动配置。只有先使用 `unload` 并更改某些变量（最常见的是 `kernel`）时，这才有意义。

- help `[topic]`：显示从 `/boot/loader.help` 读取的帮助消息。如果给定主题为 `index`，则给出可用主题列表。

- include `filename` ...：处理给定文件名的文件。include 命令会读入该文件并逐行解释；一旦出错，立即停止。

- load `[-t type] filename`：加载给定文件名的内核、内核模块或给定类型的文件。文件名之后的任何参数都会传给该文件。

- ls `[-l] [path]`：显示给定路径中的文件列表；如果未指定路径，则显示根目录。如果指定 `-l`，还会显示文件大小。

- lsdev `[-v]`：列出可能从中加载模块的所有设备。如果指定 `-v`，会打印更多细节。

- lsmod `[-v]`：显示已加载的模块。如果指定 `-v`，会显示更多细节。

- more `filename`：显示指定文件，每显示 `LINES` 行暂停一次。

- reboot：立即重启系统。

- set `variable`、set `variable=value`：设置加载器的环境变量。

- unload：移除所有已加载模块。

#### 加载器示例 {#加载器示例}

以下是一些加载器使用的实际示例：

- 要简单地以单用户模式启动常用内核：

```sh,label=sh
    boot -s
```

- 要卸载常用内核与模块，然后只加载旧内核（或其他内核）：

```sh,label=sh
    unload
    load kernel.old
```

  可以使用 `kernel.GENERIC` 引用安装盘上的通用内核，或使用 `kernel.old` 引用此前安装的内核（例如在你升级或配置了自己的内核之后）。

  **注意：** 使用以下命令以另一个内核加载常用模块：

```sh,label=sh
    unload
    set kernel="kernel.old"
    boot-conf
```

- 要加载内核配置文件（一个自动脚本，执行你通常在内核启动时配置器中做的事情）：

```sh,label=sh
    load -t userconfig_script /boot/kernel.conf
```

------------------------------------------------------------------------

## 启动期间的内核交互 {#启动期间的内核交互}

内核由 [loader](https://www.dragonflybsd.org/docs/handbook/Booting/boot-blocks.html#BOOT-LOADER)（通常如此）或 [boot2](https://www.dragonflybsd.org/docs/handbook/Booting/boot-blocks.html#BOOT-BOOT1)（绕过加载器）加载后，会检查其启动标志（如果有），并按需调整行为。

### 内核启动标志 {#内核启动标志}

以下是较常见的启动标志：

- `-a`：内核初始化期间，询问要挂载为根文件系统的设备。

- `-C`：从 CDROM 启动。

- `-c`：运行 UserConfig，即启动时内核配置器。

- `-s`：启动进入单用户模式。

- `-v`：内核启动时输出更详细的信息。

**注意：** 还有其他启动标志；请阅读 [boot(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=boot&section=8) 了解更多信息。

## Init：进程控制初始化 {#init-进程控制初始化}

内核完成启动后，会把控制权交给用户进程 [init(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=init&section=8)，它位于 `/sbin/init`，或由 `loader` 中 `init_path` 变量指定的程序路径。

### 自动重启序列 {#自动重启序列}

自动重启序列确保系统上可用的文件系统一致。如果不一致，且 [fsck(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=fsck&section=8) 无法修复不一致，[init(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=init&section=8) 会让系统进入[单用户模式](https://www.dragonflybsd.org/docs/handbook/Booting/boot-init.html#BOOT-SINGLEUSER)，以便系统管理员直接处理问题。

### 单用户模式 {#单用户模式}

可以通过[自动重启序列](https://www.dragonflybsd.org/docs/handbook/Booting/boot-init.html#BOOT-AUTOREBOOT)进入该模式，也可以由用户以 `-s` 选项启动，或在 `loader` 中设置 `boot_single` 变量进入。

还可以从[多用户模式](https://www.dragonflybsd.org/docs/handbook/Booting/boot-init.html#BOOT-MULTIUSER)调用 [shutdown(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=shutdown&section=8) 而不带重启（`-r`）或停机（`-h`）选项进入。

如果系统 `console` 在 `/etc/ttys` 中设置为 `insecure`，系统会在进入单用户模式前提示输入 `root` 密码。

***示例 7-3. `/etc/ttys` 中的不安全控制台***

```ini,label=ini
# 名称  getty                           类型    状态          注释
#
# 如果 console 被标记为 “insecure”，init 进入单用户模式前会要求 root 密码。
#
console none                            unknown off insecure
```

**注意：** `insecure` 控制台意味着你认为控制台的物理安全不可靠，并希望确保只有知道 `root` 密码的人才能使用单用户模式；它并不意味着你想以不安全的方式运行控制台。因此，如果你想要安全，请选择 `insecure`，而不是 `secure`。

### 多用户模式 {#多用户模式}

如果 [init(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=init&section=8) 发现文件系统正常，或者用户在[单用户模式](https://www.dragonflybsd.org/docs/handbook/Booting/boot-init.html#BOOT-SINGLEUSER)中完成操作，系统就进入多用户模式，并启动系统的资源配置。

#### 资源配置（rc） {#资源配置-rc}

资源配置系统从 `/etc/defaults/rc.conf` 读取配置默认值，从 `/etc/rc.conf` 读取系统特定细节，然后挂载 `/etc/fstab` 中提到的系统文件系统，启动网络服务，启动各种系统守护进程，最后运行本地安装软件包的启动脚本。

[rc(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rc&section=8) 手册页是资源配置系统的良好参考，直接查看脚本本身也很有帮助。

## 关机序列 {#关机序列}

执行受控关机时，[init(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=init&section=8) 会尝试运行脚本 `/etc/rc.shutdown`，然后向所有进程发送 `TERM` 信号，随后向任何未及时终止的进程发送 `KILL` 信号。

在支持电源管理的架构与系统上，要关闭 DragonFly 机器的电源，只需使用 `poweroff` 或 `shutdown -p now` 命令立即断电。要仅重启 DragonFly 系统，只需使用 `shutdown -r now`。运行 [shutdown(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=shutdown&section=8) 需要是 `root` 或 `operator` 组成员。[halt(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=halt&section=8) 与 [reboot(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=reboot&section=8) 命令也可以使用；请参阅它们的手册页以及 [shutdown(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=shutdown&section=8) 的手册页了解更多信息。

**注意：** 电源管理需要内核支持 [acpi(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=acpi&section=4) 或以模块加载，或者支持 [apm(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=apm&section=4)。
