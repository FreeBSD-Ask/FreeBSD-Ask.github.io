+++
title = "配置 DragonFly 内核"
template = "page.html"
weight = 95
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/ConfigureKernel.md"
nav_key = "dragonflybsd/handbook/ConfigureKernel"
edit_path = "handbook/ConfigureKernel.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "升级", path = "@/dragonflybsd/handbook/Upgrading.md" }
next = { title = "配置与调优", path = "@/dragonflybsd/handbook/Configuration.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "配置 DragonFly 内核\n配置 DragonFly 内核 { 配置 dragonfly 内核} 由 Jim Mock 更新与重构；最初由 Jake Hamby 贡献。 概要 { 概要} 内核是 DragonFly 操作系统的核心。它负责管理内存、实施安全控制、处理网络与磁盘访问等大量工作。尽管 DragonFly 越来越多的部分可以动态配置，但偶尔仍需要重新配置并重新编译内核。 阅读本章后，你将了解： 为什么可能需要构建自定义内核。 如何编写内核配置文件，或修改现有配置文件。 如何使用内核配置文件创建并构建新内核。 如何安装新内核。 如果出问题，如何排查。 为什么要构建自定义内核？ { 为什么要构建自定义内核} 传统上，DragonFly 拥有所谓的 单体 内核。这意味着内核是一个大型程序，支持固定的设备列表；如果你想更改内核行为，就必须编译新内核，然后用新内核重启计算机。 如今，DragonFly 正迅速转向一种模型：内核的许多功能包含在模块中，这些模块可以根据需要动态加载与卸载。这样，内核就能适应突然出现的新硬件（例如笔记本电脑中的 PCMCIA 卡），或者在内核首次编译后引入当初并不需要的新功能。这称为模块化内核。通俗地说，这些模块称为 KLD。 尽管如此，仍然需要做一些静态内核配置。有时是因为功能与内核绑定太紧，无法做成动态可加载；另一些时候则仅仅是因为还没有人为该功能编写动态可加载内核模块。 构建\n配置 DragonFly 内核 {#配置-dragonfly-内核}\n概要 {#概要}\n为什么要构建自定义内核？ {#为什么要构建自定义内核}\n构建与安装自定义内核 {#构建与安装自定义内核}\n安装源代码 {#安装源代码}\n你的自定义配置文件 {#你的自定义配置文件}\n构建内核——完整源码树 {#构建内核——完整源码树}\n构建内核——仅内核源码 {#构建内核——仅内核源码}\n运行新内核 {#运行新内核}\n配置文件 {#配置文件}\n设备节点 {#设备节点}\n如果出问题 {#如果出问题}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 配置 DragonFly 内核 {#配置-dragonfly-内核}

***由 Jim Mock 更新与重构；最初由 Jake Hamby 贡献。***

## 概要 {#概要}

内核是 DragonFly 操作系统的核心。它负责管理内存、实施安全控制、处理网络与磁盘访问等大量工作。尽管 DragonFly 越来越多的部分可以动态配置，但偶尔仍需要重新配置并重新编译内核。

阅读本章后，你将了解：

- 为什么可能需要构建自定义内核。
- 如何编写内核配置文件，或修改现有配置文件。
- 如何使用内核配置文件创建并构建新内核。
- 如何安装新内核。
- 如果出问题，如何排查。

## 为什么要构建自定义内核？ {#为什么要构建自定义内核}

传统上，DragonFly 拥有所谓的*单体*内核。这意味着内核是一个大型程序，支持固定的设备列表；如果你想更改内核行为，就必须编译新内核，然后用新内核重启计算机。

如今，DragonFly 正迅速转向一种模型：内核的许多功能包含在模块中，这些模块可以根据需要动态加载与卸载。这样，内核就能适应突然出现的新硬件（例如笔记本电脑中的 PCMCIA 卡），或者在内核首次编译后引入当初并不需要的新功能。这称为模块化内核。通俗地说，这些模块称为 KLD。

尽管如此，仍然需要做一些静态内核配置。有时是因为功能与内核绑定太紧，无法做成动态可加载；另一些时候则仅仅是因为还没有人为该功能编写动态可加载内核模块。

构建自定义内核几乎是每个 UNIX® 用户都必须经历的重要仪式之一。这个过程虽然耗时，但会为你的 DragonFly 系统带来许多好处。通用内核必须支持广泛的硬件，而自定义内核只包含对*你的* PC 硬件的支持。这有许多好处，例如：

- **更快的启动时间。** 由于内核只探测你系统上拥有的硬件，系统启动所需时间会显著减少。
- **更少的内存占用。** 自定义内核通常比通用内核使用更少内存，这很重要，因为内核必须始终存在于真实内存中。因此，自定义内核在内存较少的系统上尤其有用。
- **额外的硬件支持。** 自定义内核允许你添加通用内核中没有的设备支持，例如声卡。

## 构建与安装自定义内核 {#构建与安装自定义内核}

首先，让我们快速浏览内核构建目录。提到的所有目录都相对于主 `/usr/src/sys` 目录，该目录也可通过 `/sys` 访问。这里有许多子目录，代表内核的不同部分；但就我们的目的而言，最重要的是 `config`（你将在其中编辑自定义内核配置）与 `compile`（构建内核的暂存区）。注意目录结构的逻辑组织：每个受支持的设备、文件系统与选项都有自己的子目录。

### 安装源代码 {#安装源代码}

如果系统中没有 `/usr/src/sys` 目录，则内核源码尚未安装。一种方法是通过 git。另一种方法是从 DragonFly CD 上分发的 `src-sys.tar.bz2` 归档安装内核源码树。这在无法方便访问互联网时尤其有用。使用 `/usr` 中的 Makefile 获取源码或解包归档。仅安装内核源码时，请使用下文所述的替代构建过程。

安装源码的首选方式是：

    # cd /usr
    # make src-create-shallow

这会通过 git 把源码树的最新修订下载到 `/usr/src`。该方法还允许通过以下命令轻松更新源码树：

    # make src-update

你应编辑 /usr 中的 makefile，把 GITHOST 变量改为当前可用的某个 git 镜像 http://www.dragonflybsd.org/mirrors/。例如：GITHOST?=avalon.dragonflybsd.git

### 你的自定义配置文件 {#你的自定义配置文件}

接下来，进入 `config` 目录，把 `X86_64_GENERIC` 配置文件复制为你想要的内核名称。例如：

    # cd /usr/src/sys/config
    # cp X86_64_GENERIC MYKERNEL

传统上，该名称全部大写；如果你维护多台硬件不同的 DragonFly 机器，最好按机器主机名命名。在本例中，我们将其称为 `MYKERNEL`。

**技巧：** 把内核配置文件直接存放在 `/usr/src` 下可能是个坏主意。如果遇到问题，很容易想直接删除 `/usr/src` 重新开始。删除五秒后你就会意识到，自定义内核配置文件也被删掉了。不要直接编辑 `X86_64_GENERIC`，因为下次[更新源码树](https://www.dragonflybsd.org/docs/handbook/ConfigureKernel/updating.html#UPDATING-SETUP)时它可能被覆盖，你对内核的修改就会丢失。你可能希望把内核配置文件放在别处，然后在 `config` 目录中创建指向该文件的符号链接。

例如：

    # cd /usr/src/sys/config
    # mkdir /root/kernels
    # cp X86_64_GENERIC /root/kernels/MYKERNEL
    # ln -s /root/kernels/MYKERNEL

**注意：** 你必须在 `root` 账户下执行这些及以下所有命令，否则会遇到权限拒绝错误。

现在，用你喜欢的文本编辑器编辑 `MYKERNEL`。如果你刚开始使用且不熟悉 *vi*，可以使用更简单的编辑器 *ee*，它也是基本系统的一部分。你可以随意更改顶部的注释行，以反映你的配置或所做的更改，使其区别于 `X86_64_GENERIC`。

如果你曾在 SunOS™ 或其他 BSD 操作系统下构建内核，文件的大部分内容会让你感到熟悉。另一方面，如果你来自其他操作系统，`X86_64_GENERIC` 配置文件可能让你不知所措，因此请缓慢、仔细地遵循*配置文件*一节中的说明。

### 构建内核——完整源码树 {#构建内核——完整源码树}

**注意：** 在将[源码树](https://www.dragonflybsd.org/docs/handbook/ConfigureKernel/updating.html#UPDATING-SETUP)与 DragonFly 项目的最新源码同步之前，务必先检查文件 `/usr/src/UPDATING`。该文件列出了更新 DragonFly 时所有重要问题。`/usr/src/UPDATING` 始终与你的 DragonFly 源码版本匹配，因此对于新信息来说比手册更准确。

**注意：** 使用 -j N 并行化构建目标。我们不建议对安装目标使用 -j N（也没有必要）。

1.  切换到 `/usr/src` 目录。

        # cd /usr/src

2.  编译内核。

        # make -j 3 buildkernel KERNCONF=MYKERNEL

3.  安装新内核。

        # make installkernel KERNCONF=MYKERNEL

如果你自上次成功完成 `buildworld`-`installworld` 循环以来***没有***以任何方式升级源码树（没有运行 `git pull`），那么使用 `quickworld` 与 `quickkernel`、`buildworld`、`buildkernel` 序列是安全的。

### 构建内核——仅内核源码 {#构建内核——仅内核源码}

仅安装内核源码时，需要把上面的第 2 步改为：

    # make nativekernel KERNCONF=MYKERNEL

其他步骤相同。

### 运行新内核 {#运行新内核}

安装过程会把新内核与模块复制到 `/boot/kernel/`，内核为 `/boot/kernel/kernel`，模块为 `/boot/kernel/*.ko`。旧内核与模块被移到 `/boot/kernel.old/`。现在关闭系统并重启以使用新内核。如果出问题，本章末尾有一些[故障排查](https://www.dragonflybsd.org/docs/handbook/ConfigureKernel/kernelconfig-trouble.html)说明。务必阅读解释新内核[无法启动](https://www.dragonflybsd.org/docs/handbook/ConfigureKernel/kernelconfig-trouble.html#KERNELCONFIG-NOBOOT)时如何恢复的部分。

**注意：** 如果添加了任何新设备（例如声卡），可能需要在使用它们之前向 `/dev` 目录添加一些设备节点。更多信息请参见本章后面的设备节点部分。

## 配置文件 {#配置文件}

配置文件的一般格式相当简单。每一行包含一个关键字与一个或多个参数。为简单起见，大多数行只包含一个参数。`#` 之后的任何内容都被视为注释并忽略。以下各节介绍值得关注的关键字，通常按它们在 `X86_64_GENERIC` 中的顺序列出；不过一些相关关键字被归入同一节（例如网络），尽管它们在 `X86_64_GENERIC` 文件中实际上是分散的。选项的详尽列表以及设备行的更详细说明见 `LINT64` 配置文件，它与 `X86_64_GENERIC` 位于同一目录。如果不确定某行的用途或必要性，请先查 `LINT64`。

    ident          X86_64_GENERIC

这是内核的标识。应改为你给内核起的名字，例如，如果按照前面示例的说明操作，则为 `MYKERNEL`。放入 `ident` 字符串的值会在启动内核时打印，因此如果你希望把新内核与常用内核分开（例如构建实验性内核），给新内核取不同名字很有用。

    maxusers          0

`maxusers` 选项设置若干重要系统表的大小。该数字应大致等于你预期机器上同时使用的用户数。

如果将其保留为 `0`（推荐），系统会自动调整该设置（自动调整算法把 `maxuser` 设为系统内存量，最小 32，最大 384）。如果你想自行管理，至少应把 `maxusers` 设为 4，尤其是在使用 X Window 系统或编译软件时。原因在于，由 `maxusers` 设置的最重要的表是最大进程数，其值为 `20 + 16 * maxusers`；因此若把 `maxusers` 设为 1，就只能有 36 个同时进程，包括系统启动时启动的约 18 个，以及启动 X Window 系统时可能创建的约 15 个。即使像阅读手册页这样简单的任务，也会启动九个进程来过滤、解压与查看它。把 `maxusers` 设为 64 可允许最多 1044 个同时进程，这应足以满足几乎所有用途。然而，如果在尝试启动另一个程序时看到可怕的 proc 表已满错误，或运行有大量同时用户的服务器，你随时可以增大该数字并重新构建。

**注意：** `maxusers` *并不*限制可以登录机器的用户数。它只是考虑到你系统上可能的最大用户数以及每个用户可能运行的进程数，把各种表大小设为合理值。一个*确实*限制同时*远程登录与 X 终端窗口*数量的关键字是 `pseudo-device pty 16`（见下文）。

    # Pseudo devices - the number indicates how many units to allocate.
    pseudo-device   loop          # Network loopback

这是 TCP/IP 的通用回环设备。如果你 telnet 或 FTP 到 `localhost`（又称 `127.0.0.1`），流量会通过该设备返回。这是*强制性的*。

以下内容或多或少都是可选的。更多信息见每个选项下方或旁边的注释。

    makeoptions     DEBUG=-g          #Build kernel with gdb(1) debug symbols

DragonFly 的正常构建过程在构建内核时不包含调试信息，并在内核链接后剥离大多数符号，以节省安装位置的空间。如果你要在 DEVELOPMENT 分支测试内核，或为 DragonFly 内核开发自己的更改，可能希望保持此行不注释；这会启用 `-g` 选项，传给 [gcc(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=gcc&section=1) 时，该选项会启用调试信息。

    options          INET          #InterNETworking

网络支持。即使不打算连接网络，也请保留。大多数程序至少需要回环网络（即在自己的 PC 内建立网络连接），因此这基本上是必需的。

    options          INET6          #IPv6 communications protocols

启用 IPv6 通信协议。

    options          HAMMER       #Hammer Filesystem

该选项启用 HAMMER 文件系统；如果你的系统只使用 UFS/FFS 作为文件系统，可以将其注释掉。

    options          FFS          #Berkeley Fast Filesystem
    options          FFS_ROOT     #FFS usable as root device [keep this!]

这是基本的硬盘文件系统。如果从硬盘启动，请保留。

    options          UFS_DIRHASH  #Improve performance on big directories

该选项包含加速大型目录磁盘操作的功能，代价是使用额外内存。通常应为大型服务器或交互式工作站保留；如果在内存紧张、磁盘访问速度不那么重要的较小系统（例如防火墙）上使用 DragonFly，则可移除。

    options          SOFTUPDATES  #Enable FFS Soft Updates support

该选项在内核中启用 Soft Updates，有助于加速 UFS 文件系统上的写入访问。即使内核提供了该功能，也必须为特定磁盘开启。查看 [mount(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=mount&section=8) 的输出，确认系统磁盘是否启用了 Soft Updates。如果没有看到 `soft-updates` 选项，则需要使用 [tunefs(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=tunefs&section=8)（用于现有文件系统）或 [newfs(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=newfs&section=8)（用于新文件系统）命令启用它。

    options          MFS          #Memory Filesystem
    options          MD_ROOT      #MD is a potential root device

这是内存映射文件系统。它基本上是用于快速存储临时文件的 RAM 磁盘，如果你想利用大量交换空间，它会很有用。把 MFS 分区挂载到 `/tmp` 目录是完美选择，因为许多程序在这里存储临时数据。要在 `/tmp` 上挂载 MFS RAM 磁盘，请在 `/etc/fstab` 中添加以下行：

    /dev/ad1s2b     /tmp mfs rw 0 0

现在只需重启，或运行 `mount /tmp` 命令。

    options          NFS          #Network Filesystem
    options          NFS_ROOT     #NFS usable as root device, NFS required

网络文件系统。除非你打算通过 TCP/IP 从 UNIX® 文件服务器挂载分区，否则可以注释掉。

    options          MSDOSFS      #MSDOS Filesystem

MS-DOS® FAT 文件系统。除非你打算在启动时挂载 DOS 格式的硬盘分区，否则可以安全地注释掉。首次挂载 DOS 分区时，它会自动加载，如上所述。此外，优秀的 *mtools* 软件（在 [DPorts](@/dragonflybsd/howtos/DPortsUsage.md) 中）允许你访问 DOS 软盘而无需挂载与卸载它们（而且完全不需要 `MSDOSFS`）。

    options          CD9660       #ISO 9660 Filesystem

用于 CDROM 的 ISO 9660 文件系统。如果没有 CDROM 驱动器，或只是偶尔挂载数据 CD，可以注释掉（首次挂载数据 CD 时它会动态加载）。音频 CD 不需要该文件系统。

    options          PROCFS       #Process filesystem

进程文件系统。这是一个挂载在 `/proc` 上的*伪*文件系统，允许 [ps(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=ps&section=1) 等程序提供关于正在运行进程的更多信息。

    #options    COMPAT_43       #Compatible with BSD 4.3

与 4.3BSD 的兼容性。如今应该不需要，但某些旧程序可能需要。

    options          SCSI_DELAY=5000    #Delay (in ms) before probing SCSI

这使内核在探测系统中每个 SCSI 设备之前暂停 5 秒。你可以尝试降低该数字以加快启动；当然，如果这样做后 DragonFly 无法识别 SCSI 设备，就必须调回去。

    options          UCONSOLE            #Allow users to grab the console

这对 X 用户很有用。例如，可以输入 `xterm -C` 创建控制台 *xterm*，它会显示你收到的任何 [write(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=write&section=1)、[talk(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=talk&section=1) 及其他消息，以及内核发送的任何控制台消息。

    options          KTRACE              #ktrace(1) support

启用内核进程跟踪，对调试有用。

    options          SYSVSHM             #SYSV-style shared memory

该选项提供 System V 共享内存。最常见的用途是 X 中的 XSHM 扩展，许多图形密集型程序会自动利用它来获得额外速度。如果使用 X，你肯定需要包含它。

    options          SYSVSEM             #SYSV-style semaphores

支持 System V 信号量。使用较少，但只会给内核增加几百字节。

    options          SYSVMSG             #SYSV-style message queues

支持 System V 消息。同样，只会给内核增加几百字节。

**注意：** [ipcs(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=ipcs&section=1) 命令会列出使用这些 System V 设施的任何进程。

    options         P1003_1B                #Posix P1003_1B real-time extensions
    options         _KPOSIX_PRIORITY_SCHEDULING

1993 年 POSIX® 中添加的实时扩展。某些应用会使用它们。

    options         ICMP_BANDLIM            #Rate limit bad replies

该选项启用 ICMP 错误响应带宽限制。通常需要该选项，因为它有助于保护机器免受拒绝服务包攻击。

    device          isa

DragonFly 支持的所有 PC 都有其中之一。即使没有 ISA 插槽，也不要移除。如果有 IBM PS/2（微通道架构），DragonFly 目前提供一些有限支持。关于 MCA 支持的更多信息，请参见 `LINT64` 文件。

    device          pci

如果有 PCI 主板，请包含此项。这会启用 PCI 卡自动检测以及从 PCI 到 ISA 总线的网关。

    device          agp

如果系统中有 AGP 卡，请包含此项。这会启用对 AGP 以及具有这些特性的主板的 AGP GART 支持。

    device          nata

该驱动支持所有 ATA 与 ATAPI 设备。

    device          atadisk                 # ATA disk drives

用于 ATA 磁盘驱动器，需要与 `device nata` 一起使用。

    device          atapicd                 # ATAPI CDROM drives

用于 ATAPI CDROM 驱动器，需要与 `device nata` 一起使用。

    device          atapifd                 # ATAPI floppy drives

用于 ATAPI 软盘驱动器，需要与 `device nata` 一起使用。

    device          atapist                 # ATAPI tape drives

用于 ATAPI 磁带驱动器，需要与 `device nata` 一起使用。

    options         ATA_STATIC_ID           #Static device numbering

这使控制器编号静态（像旧驱动那样），否则设备编号是动态分配的。

    # SCSI Controllers
    device          ahc        # AHA2940 and onboard AIC7xxx devices
    …

SCSI 控制器。把系统中没有的都注释掉。如果只有 IDE 系统，可以完全移除这些。

    # SCSI peripherals
    device          scbus      # SCSI bus (required)
    device          da         # Direct Access (disks)
    device          sa         # Sequential Access (tape etc)
    device          cd         # CD
    device          pass       # Passthrough device (direct SCSI access)
    device          sg         # Passthrough device (linux scsi generic)

SCSI 外设。同样，把没有的都注释掉；如果只有 IDE 硬件，可以完全移除。

**注意：** USB [umass(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=umass&section=4) 驱动（以及其他少数驱动）即使不是真正的 SCSI 设备，也会使用 SCSI 子系统。因此，如果内核配置中包含任何此类驱动，务必不要移除 SCSI 支持。

    # RAID controllers interfaced to the SCSI subsystem
    …
    # RAID controllers
    …

支持的 RAID 控制器。如果没有这些，可以注释掉或移除。

    # atkbdc0 controls both the keyboard and the PS/2 mouse
    device          atkbdc0    at isa? port IO_KBD

键盘控制器（`atkbdc`）为 AT 键盘与 PS/2 风格指点设备提供 I/O 服务。键盘驱动（`atkbd`）与 PS/2 指点设备驱动（`psm`）需要该控制器。

    device          atkbd0     at atkbdc? irq 1

`atkbd` 驱动与 `atkbdc` 控制器一起，提供对连接到 AT 键盘控制器的 AT 84 键盘或 AT 增强键盘的访问。

    device          psm0       at atkbdc? irq 12

如果鼠标插入 PS/2 鼠标端口，请使用该设备。

    device          vga0        at isa?

显卡驱动。

    # splash screen/screen saver
    pseudo-device          splash

启动时的启动画面！屏幕保护程序也需要它。

    # syscons is the default console driver, resembling an SCO console
    device          sc0          at isa?

`sc0` 是默认控制台驱动，类似 SCO 控制台。由于大多数全屏程序通过 `termcap` 这样的终端数据库库访问控制台，因此使用它还是 `vt0`（兼容 `VT220` 的控制台驱动）应该无关紧要。登录时，如果全屏程序在此控制台下运行有问题，请把 `TERM` 变量设为 `scoansi`。

    # PCCARD (PCMCIA) support
    device          pccard
    device          cardbus
    device          caa

PCMCIA 支持。如果使用笔记本电脑，你会需要它。

    # Serial (COM) ports
    device          sio0     at isa? port IO_COM1 flags 0x10 irq 4
    device          sio1     at isa? port IO_COM2 irq 3
    device          sio2     at isa? disable port IO_COM3 irq 5
    device          sio3     at isa? disable port IO_COM4 irq 9

这些是 MS-DOS/Windows® 世界中称为 COM1 到 COM4 的四个串行端口。

**注意：** 如果 COM4 上有内置调制解调器，而 COM2 上有串行端口，则必须把调制解调器的 IRQ 改为 2（由于一些晦涩的技术原因，IRQ2 \# IRQ 9），才能从 DragonFly 访问它。如果有多端口串行卡，请查看 [sio(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=sio&section=4) 手册页，了解这些行的正确值。某些显卡（尤其是基于 S3 芯片的显卡）使用 `0x*2e8` 形式的 IO 地址；由于许多廉价串行卡不能完全解码 16 位 IO 地址空间，它们会与这些显卡冲突，使 COM4 端口实际上不可用。

每个串行端口都需要唯一的 IRQ（除非使用支持共享中断的多端口卡），因此 COM3 与 COM4 的默认 IRQ 不能使用。

    # Parallel port
    device          ppc0    at isa? irq 7

这是 ISA 总线并行端口接口。

    device          ppbus      # Parallel port bus (required)

提供并行端口总线支持。

    device          lpt        # Printer

支持并行端口打印机。

**注意：** 要启用并行打印机支持，需要上述三项全部包含。

    device          plip       # TCP/IP over parallel

这是并行网络接口的驱动。

    device          ppi        # Parallel port interface device

通用 I/O（*geek port*）+ IEEE1284 I/O。

    #device         vpo        # Requires scbus and da

用于 Iomega Zip 驱动器。它需要 `scbus` 与 `da` 支持。端口处于 EPP 1.9 模式时可获得最佳性能。

    # PCI Ethernet NICs.
    …

各种 PCI 网卡驱动。把系统中没有的都注释掉或移除。

    # PCI Ethernet NICs that use the common MII bus controller code.
    device          miibus     # MII bus support

某些 PCI 10/100 以太网卡需要 MII 总线支持，即那些使用符合 MII 的收发器，或实现类似 MII 的收发器控制接口的网卡。把 `device miibus` 加入内核配置会引入对通用 miibus API 以及所有 PHY 驱动的支持，包括一个通用驱动，用于个别驱动未专门处理的 PHY。

接下来是一组使用 MII 总线控制器代码的驱动；同上，可以禁用系统中没有的驱动。对于 ISA 网卡驱动列表（哪些卡由哪个驱动支持见 `LINT64`）以及无线网卡，也这样做。

    pseudo-device   ether         # Ethernet support

只有在有以太网卡时才需要 `ether`。它包含通用以太网协议代码。

    pseudo-device   sl      1     # Kernel SLIP

`sl` 用于 SLIP 支持。它几乎已被 PPP 完全取代；PPP 更易设置、更适合调制解调器到调制解调器连接，功能也更强大。`sl` 后面的数字指定要支持多少个同时 SLIP 会话。

    pseudo-device   ppp     1     # Kernel PPP

这用于拨号连接的内核 PPP 支持。也有一个作为用户态应用实现的 PPP 版本，它使用 `tun`，并提供更多灵活性与功能，例如按需拨号。`ppp` 后面的数字指定要支持多少个同时 PPP 连接。

    device   tun           # Packet tunnel.

这由用户态 PPP 软件使用。`tun` 后面的数字指定要支持多少个同时 PPP 会话。

    pseudo-device   pty    # Pseudo-ttys (telnet etc)

这是*伪终端*或模拟登录端口。它用于传入的 `telnet` 与 `rlogin` 会话、*xterm* 以及 *Emacs* 等其他应用。`pty` 后面的数字表示要创建多少个 `pty`。如果需要超过默认 16 个同时 *xterm* 窗口和/或远程登录，请相应增大该数字，最大为 256。

    pseudo-device   md     # Memory "disks"

内存磁盘伪设备。

    pseudo-device   gif     # IPv6 and IPv4 tunneling

这实现 IPv6 over IPv4 隧道、IPv4 over IPv6 隧道、IPv4 over IPv4 隧道以及 IPv6 over IPv6 隧道。

    pseudo-device   faith  # IPv6-to-IPv4 relaying (translation)

该伪设备捕获发送给它的包，并把它们转移到 IPv4/IPv6 转换守护进程。

    # The `bpf' device enables the Berkeley Packet Filter.
    # Be aware of the administrative consequences of enabling this!
    pseudo-device   bpf           # Berkeley packet filter

这是 Berkeley 包过滤器。该伪设备允许把网络接口置于混杂模式，捕获广播网络（例如以太网）上的每个包。这些包可以捕获到磁盘，或用 [tcpdump(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=tcpdump&section=1) 程序检查。

**注意：** [bpf(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=bpf&section=4) 设备也被 [dhclient(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=dhclient&section=8) 用于获取默认路由器（网关）的 IP 地址等。如果使用 DHCP，请保留此项不注释。

关于 DragonFly 支持的更多信息与附加设备，请参见 `LINT64`。

## 设备节点 {#设备节点}

内核中几乎每个设备在 `/dev` 目录中都有一个对应的节点条目。这些节点看起来像普通文件，但实际上是进入内核的特殊条目，程序用它们访问设备。

这些节点在挂载 devfs 后自动创建；对于根 `/dev`，这些节点是在启动期间、根文件系统挂载之后手动创建的。

## 如果出问题 {#如果出问题}

**注意：** 如果在构建内核时遇到问题，务必保留一个 `GENERIC` 或其他已知可用的内核，并以不同名称存放，以免下次构建时被删除。不能依赖 `kernel.old`，因为安装新内核时，`kernel.old` 会被最后安装的内核覆盖，而后者可能无法工作。此外，尽快把可工作的内核移到正确的 `kernel` 位置，否则 [ps(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=ps&section=1) 等命令将无法正常工作。要“解锁” `make` 安装的内核文件（以便永久移回另一个内核），正确命令是：

     $ chflags noschg /boot/kernel

如果发现命令无法执行，你可能正运行在大于零的 [securelevel(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=securelevel&section=8)。编辑 `/etc/rc.conf` 中的 `kern_securelevel`，设为 `-1`，然后重启。当你对新内核满意后，可以改回之前的设置。

另外，如果你想锁定新内核（或任何文件），让任何人都无法移动或篡改它：

    $ chflags schg /boot/kernel

构建自定义内核时可能发生五类问题：

- `config` 失败：如果在给 [config(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=config&section=8) 命令提供内核描述时失败，你可能在某处犯了简单错误。幸运的是，[config(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=config&section=8) 会打印出有问题的行号，因此可以用文本编辑器快速跳转过去。例如，如果看到 `config: line 17: syntax error`，可以在 *vi* 命令模式下输入 `17G` 跳到问题处。对照 `X86_64_GENERIC` 内核配置或其他参考，确保关键字拼写正确。

- `make` 失败：如果 `make` 命令失败，通常表示内核描述中有错误，但不够严重，[config(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=config&section=8) 未能捕获。再次检查配置；如果仍无法解决，请把内核配置发送邮件到 [DragonFly 用户邮件列表](https://www.dragonflybsd.org/mailinglists/)，应该很快就能诊断。

- 安装新内核失败：如果内核编译正常但安装失败（`make install` 或 `make installkernel` 命令失败），首先要检查系统是否运行在 securelevel 1 或更高（见 [init(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=init&section=8)）。内核安装会尝试移除内核的不可变标志，并在新内核上设置不可变标志。由于 securelevel 1 或更高会阻止取消系统上任何文件的不可变标志，内核安装需要在 securelevel 0 或更低时执行。

- 内核无法启动：如果新内核无法启动或无法识别设备，不要惊慌！幸运的是，DragonFly 有出色的机制来从内核不兼容中恢复。只需在 DragonFly 引导加载器处选择要启动的内核。当系统从 10 倒计时时即可进入；按除 *Enter* 键以外的任意键，输入 `unload`，然后输入 `boot kernel.old`，或其他能正常启动的内核文件名。重新配置内核时，始终最好保留一个已知可用的内核。用良好内核启动后，可以检查配置文件并重试构建。一个有用的资源是 `/var/log/messages` 文件，它记录每次成功启动的所有内核消息等。此外，[dmesg(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=dmesg&section=8) 命令会打印当前启动的内核消息。

- 内核能工作，但 [ps(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=ps&section=1) 不再工作：如果安装的内核版本与系统工具构建时使用的版本不同，许多系统状态命令（如 [ps(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=ps&section=1) 与 [vmstat(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=vmstat&section=8)）将不再工作。必须重新编译 `libkvm` 库以及这些工具。这也是通常不应让内核版本与操作系统其余部分不同的原因之一。
