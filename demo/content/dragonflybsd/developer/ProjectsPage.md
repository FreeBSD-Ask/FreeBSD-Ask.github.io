+++
title = "DragonFly 项目"
template = "page.html"
weight = 109
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/ProjectsPage.md"
nav_key = "dragonflybsd/developer/ProjectsPage"
edit_path = "developer/ProjectsPage.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "代码赏金", path = "@/dragonflybsd/developer/Code_Bounties.md" }
next = { title = "DragonFly 研究项目", path = "@/dragonflybsd/developer/researchprojectspage.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFly 项目\nDragonFly 项目 { dragonfly 项目} 本页是一个公共入口：如果你想寻找与 DragonFly 相关的项目，可以从这里开始。也可以在这里查看是否已有人在做同一件事（以免项目冲突），或是否应当联系某人。 可明确用于 Google Code In 的项目会标注其类别；部分未标注的项目也可能符合条件，取决于学生打算如何开展。 文档项目 { 文档项目} 编写手册页 { 编写手册页} sysref（GCI：文档或研究） 用户态项目 { 用户态项目} 简单任务 { 简单任务} 从 FreeBSD 引入 smbfs 更改（GCI：代码） 将 rpc.lockd 与 rpc.statd 与 FreeBSD 同步（GCI：代码） 为 添加扩展切片支持 C99 标准符合性。待办列表见 StandardsConformanceProject（GCI：代码） 为 ptrace/gdb/核心转储添加 lwp 支持。 控制台 UTF8 支持 可伸缩性（算法性能）（GCI：研究） { 可伸缩性 算法性能 gci 研究} 清理代码，使其兼容 style(9)。（GCI：代码） { 清理代码 使其兼容 style 9 。 gci 代码} 编译并测试你的更改。 验证未修改对象的校验和（sha(1)）与清理后对象的校验和一致。也可用 strip(1)+sha(1) 检查。 移植 BSD 许可的工具（例\nDragonFly 项目 {#dragonfly-项目}\n文档项目 {#文档项目}\n编写手册页 {#编写手册页}\n用户态项目 {#用户态项目}\n简单任务 {#简单任务}\n可伸缩性（算法性能）（GCI：研究） {#可伸缩性-算法性能-gci-研究}\n清理代码，使其兼容 [style(9)](https://leaf.dragonflybsd.org/cgi/web-man?command=style&section=ANY#style&sectionANY)。（GCI：代码） {#清理代码-使其兼容-style-9-。-gci-代码}\n移植 BSD 许可的工具（例如 `diff` 与 `sort`）（GCI：代码） {#移植-bsd-许可的工具-例如-diff-与-sort-gci-代码}\nGDB {#gdb}\nI/O 诊断工具 {#i-o-诊断工具}\nSMART 功能 {#smart-功能}\n磁盘调度 rc 脚本（GCI：代码） {#磁盘调度-rc-脚本-gci-代码}\nlibHAMMER {#libhammer}\nLive 镜像增强 {#live-镜像增强}\n内核项目 {#内核项目}\n简单任务 {#简单任务-1}\n从 FreeBSD 移植/同步的代码 {#从-freebsd-移植-同步的代码}\n从 OpenBSD 移植/同步的代码 {#从-openbsd-移植-同步的代码}\nCPU 调度器 {#cpu-调度器}\n实现启动缓存 {#实现启动缓存}\n提高内核启动速度 {#提高内核启动速度}\n修改固件框架 {#修改固件框架}\n与 LWKT（LightWeightKernelThreading）相关的工作 {#与-lwkt-lightweightkernelthreading-相关的工作}\n文件系统扩展属性 {#文件系统扩展属性}\n能力 {#能力}\n硬件虚拟化扩展 {#硬件虚拟化扩展}\n移除 zalloc {#移除-zalloc}\n将启用 kprintf 的 sysctl 转换为 KTR {#将启用-kprintf-的-sysctl-转换为-ktr}\n移除 C/H/S 磁盘报告 {#移除-c-h-s-磁盘报告}\n更改 vm_map 查找算法 {#更改-vm-map-查找算法}\n用跳板代码页代替直接系统调用 {#用跳板代码页代替直接系统调用}\n压缩的内存交换设备 {#压缩的内存交换设备}\nmmap MAP_ALIGN {#mmap-map-align}\nvnode 转储 {#vnode-转储}\nvnode 交换 {#vnode-交换}\n内核分配器功能增强 {#内核分配器功能增强}\n移除串行化器 {#移除串行化器}\n移除 condvar {#移除-condvar}\n部分重写缓冲区缓存 {#部分重写缓冲区缓存}\n从 FreeBSD 同步无线基础设施/驱动 {#从-freebsd-同步无线基础设施-驱动}\n添加硬件相关的信息性 sysctl {#添加硬件相关的信息性-sysctl}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFly 项目 {#dragonfly-项目}

本页是一个公共入口：如果你想寻找与 DragonFly 相关的项目，可以从这里开始。也可以在这里查看是否已有人在做同一件事（以免项目冲突），或是否应当联系某人。

可明确用于 Google Code-In 的项目会标注其类别；部分未标注的项目也可能符合条件，取决于学生打算如何开展。

## 文档项目 {#文档项目}

### 编写手册页 {#编写手册页}

- sysref（GCI：文档或研究）

## 用户态项目 {#用户态项目}

### 简单任务 {#简单任务}

- 从 FreeBSD 引入 smbfs 更改（GCI：代码）
- 将 rpc.lockd 与 rpc.statd 与 FreeBSD 同步（GCI：代码）
- 为 `fdisk` 添加扩展切片支持
- C99 标准符合性。待办列表见 [StandardsConformanceProject](@/dragonflybsd/developer/StandardsConformanceProject.md)（GCI：代码）
- 为 ptrace/gdb/核心转储添加 lwp 支持。
- 控制台 UTF8 支持

### 可伸缩性（算法性能）（GCI：研究） {#可伸缩性-算法性能-gci-研究}

- <http://bulk.fefe.de/scalability/>
- <http://bulk.fefe.de/lk2006/talk.pdf>

### 清理代码，使其兼容 [style(9)](https://leaf.dragonflybsd.org/cgi/web-man?command=style&section=ANY#style&sectionANY)。（GCI：代码） {#清理代码-使其兼容-style-9-。-gci-代码}

- 编译并测试你的更改。
- 验证未修改对象的校验和（sha(1)）与清理后对象的校验和一致。也可用 strip(1)+sha(1) 检查。

### 移植 BSD 许可的工具（例如 `diff` 与 `sort`）（GCI：代码） {#移植-bsd-许可的工具-例如-diff-与-sort-gci-代码}

- OpenBSD 的开发者已经做过一些相关工作。
- 如果你成功把这些工具引入 DragonFly，请检查一切是否按预期工作（例如 rc.d 脚本、make world 运行等）。

### GDB {#gdb}

- ptrace/gdb 的 follow-fork-mode 支持及更多功能（可参考 Linux）
- 更改构建方式，为 gdb 与 binutils 创建一个 libbfd
- 将 RPC 代码从 NFS 中分离为独立库。

### I/O 诊断工具 {#i-o-诊断工具}

- 一个类似 top 的工具，按进程显示 I/O 使用情况
- 网络、磁盘

### SMART 功能 {#smart-功能}

- 添加到 camcontrol
- 添加到 natacontrol（参见 NetBSD 的 atactl？）

### 磁盘调度 rc 脚本（GCI：代码） {#磁盘调度-rc-脚本-gci-代码}

- 创建一个 rc 脚本，用于管理磁盘/IO 调度系统
- 或许提供一个“启用”条目，所有磁盘的模式都设为“auto”；在 auto 模式下，SMART 查询和其他启发式方法可以尝试确定最佳 I/O 调度器
- 还应在 rc.conf 中定义按设备、设备类或类似的默认值
- 该功能的大部分可以在一个复活的“dschedctl”工具中实现，并通过 rc 接口用一个薄包装暴露出来，从而让热插拔脚本等更容易使用同一套设施。

### libHAMMER {#libhammer}

- HAMMER 能够通过 ioctl 向用户态暴露非常丰富的信息。
- 目前 hammer(8) 工具以临时方式使用这些信息。
- 把这部分核心功能移植到公共的 libhammer 库中，以便其他基本系统工具与第三方工具也能利用。
- 参见提交：cb7575e6a89409a2041a37fcfc22ce9e41297ab8 —— libHAMMER 已存在，把功能移植进去！

### Live 镜像增强 {#live-镜像增强}

Live 镜像可以通过不假定 QWERTY 键盘布局而变得更易用。

在必须输入 `installer` 或 `root` 之前无法选择本地化键盘布局，对某些用户来说可能是无法接受的问题。用一个简单菜单取代 login(1)，显示以下三个选项，可能是个好方案：

1. 设置键盘布局
2. 启动安装程序
3. 以 root 登录

## 内核项目 {#内核项目}

### 简单任务 {#简单任务-1}

- 将 BSDL OSS 代码移植到 DragonFly
- 完善路径 MTU 发现：添加一条主机路由以记住路径 MTU，并设置定时器使旧的主机路由过期。参见 `netinet/if_ether.c` 中 ARP 使用该机制的示例。定期增大那些 MTU 曾被降低的主机的 MTU。
- 从其他系统移植或更新驱动。
- 将 Linux 仿真移植到 x86-64

### 从 FreeBSD 移植/同步的代码 {#从-freebsd-移植-同步的代码}

- PCI 代码（以利用节能特性）
- 引入 UFS2 支持，只需修改一些字段的宽度，从 32 位扩展到 64 位。（GCI：代码）
- 硬件驱动。
- ext2fs extents

### 从 OpenBSD 移植/同步的代码 {#从-openbsd-移植-同步的代码}

- 添加对 NoExecute 位的支持，如 <http://www.openbsd.org/papers/auug04/index.html> 所述。
- 之后，使用户栈与数据堆不可执行。（W^X）
- 硬件驱动，尤其是无线驱动。

### CPU 调度器 {#cpu-调度器}

- 已存在一个支持多种调度器实现的调度器 API
- 添加类似 Solaris 的分发器框架，可处理多个已安装的调度策略

### 实现启动缓存 {#实现启动缓存}

- 实质上是一种智能预读。
- 存储启动磁盘的传入读取请求模式。

### 提高内核启动速度 {#提高内核启动速度}

- 研究启动过程中的延迟来源：键盘初始化、SCSI？
- 更好地把一些硬件初始化线程化，例如 USB？
- 也许可以研究 Linux 如何在一秒内启动，改进 PCI 扫描代码？
- “一些内核工作使得某些子系统的异步初始化成为可能。例如，修改后的内核在启动处理存储的高级主机控制器接口（AHCI）初始化的同时，也启动处理 USB 的通用主机控制器接口（UHCI）。”——<http://lwn.net/Articles/299483/>

### 修改固件框架 {#修改固件框架}

- 我们目前使用 FreeBSD 也在用的 firmware(9)
- 为避免将来在再分发等方面出现问题，更合适的做法是调整 WiFi 固件相关代码，改用我们以前使用的 firmware(9)，它能够从用户态（`/etc/firmware`）加载固件文件。
- 参见 kernel@ 邮件列表中 2010 年 3 月至 5 月的“firmware discussion”线程。
- 由于并不希望只是增加另一种做法，本项目还应包括摆脱以模块方式加载固件。

### 与 LWKT（LightWeightKernelThreading）相关的工作 {#与-lwkt-lightweightkernelthreading-相关的工作}

- 实现惰性 IPI 跨处理器 lwkt 消息传递。
- 为 lwkt_waitmsg() 添加超时功能。

### 文件系统扩展属性 {#文件系统扩展属性}

- 通用 VFS 属性层
- 仿照 Darwin 模拟属性
- 允许文件系统定义自己的属性 vop 操作
- 问题：用属性还是子文件？共识是子文件更好？

### 能力 {#能力}

- 实现类似 POSIX.1e 或受其启发的机制
- 该实现可以位于用户态，并通过 VFS Journal 或 HAMMER 镜像 ioctl 与内核互锁。
- 这些机制应能支持 NFSv4 能力。
- 参考：[1](https://leaf.dragonflybsd.org/mailarchive/kernel/2006-07/msg00012.html)

### 硬件虚拟化扩展 {#硬件虚拟化扩展}

- 提高虚拟内核的性能
- 如支持硬件虚拟化扩展，则利用它们来管理 vmspace
- 实现一个兼容 KVM 的虚拟化设备以支持 qemu
- 硬件 IOMMU 支持不是优先事项；如果实现，必须严格可选。

### 移除 zalloc {#移除-zalloc}

- zalloc 是一个已弃用的内核接口，当前所有使用者都可以移植到 objcache，难度各不相同。
- zlib、pv 条目
- 所有使用者移植完成后，就可以移除 zalloc。

### 将启用 kprintf 的 sysctl 转换为 KTR {#将启用-kprintf-的-sysctl-转换为-ktr}

- 许多 sysctl 只是启用一个或多个内核 kprintf
- 这可以很简单，也可能非常棘手
- 把所有这些情况转换为 KTR；虽然稍微不那么容易，但在所有情况下都远更容易掌控。

### 移除 C/H/S 磁盘报告 {#移除-c-h-s-磁盘报告}

- 柱面/磁头/扇区（Cylinders/Heads/Sectors）是过时的概念，系统已不再依赖它们。
- 验证我们在任何方面都不依赖它们的假设。
- 从内核/安装程序等中移除相关报告。

### 更改 vm_map 查找算法 {#更改-vm-map-查找算法}

- 自 2005 年以来，vm_map 查找一直使用红黑树。
- 已决定改用数组化、分桶化的哈希表可能是更好的方法。
- 参考：[1](http://kerneltrap.org/mailarchive/freebsd-current/2010/10/1/6260944) [2](https://leaf.dragonflybsd.org/mailarchive/kernel/2005-01/msg00122.html)

### 用跳板代码页代替直接系统调用 {#用跳板代码页代替直接系统调用}

- 在每个进程中映射一个可读/可执行的跳板页，其中包含系统调用表，即用它代替“int”进入内核。这样，我们就能轻松地把内核进入方式从“int”改为例如“sysenter”，而无需重新编译用户态应用程序，甚至可以在用户态实现某些系统调用。

### 压缩的内存交换设备 {#压缩的内存交换设备}

- 一种使用物理内存作为交换空间、但对其进行压缩的设备。
- 我们支持交换空间堆叠吗？例如，可以让这个压缩内存交换设备具有最高优先级。被替换的对象会进入下一个优先级的交换设备（例如 SSD），依此类推。

### mmap MAP_ALIGN {#mmap-map-align}

- Solaris 的 mmap 支持一个标志 MAP_ALIGN，其中要 mmap 的地址充当对齐提示
- 我们的后端 VM 调用支持对齐参数，但公开的 mmap 不支持
- 这将允许 nmalloc 分配 slab（64k，64k 对齐）而不产生浪费

### vnode 转储 {#vnode-转储}

- 在未配置交换空间的配置中，能把崩溃转储写入普通文件可能是有益的。

### vnode 交换 {#vnode-交换}

- 添加一个后端为 vnode 的交换分页器，尊重文件大小限制，以便分页到文件系统上的“交换文件”。

### 内核分配器功能增强 {#内核分配器功能增强}

- 增强 objcache，使初始化时能够指定分配函数，这些函数可以分配和释放整个内存 slab，而不仅是单个对象。
- 重构 kmalloc 分配器，使其位于 objcache 之上（要实现这一点存在各种依赖）。
- 创建或整理一个 vnode/其他缓存对象循环速率的度量，以指示真实的内存压力。
- 在内存压力下清理空闲的 objcache slab。
- 为 objcache 添加回收功能，使其可以在内存压力下要求使用者把对象释放回其中。

### 移除串行化器 {#移除串行化器}

- 串行化器可以*谨慎地*替换为 MTX 锁？

### 移除 condvar {#移除-condvar}

- 条件变量——condvar(9)——可以替换为其他锁定原语以及我们的 tsleep/wakeup 互锁。

### 部分重写缓冲区缓存 {#部分重写缓冲区缓存}

- 缓冲区缓存中的缓冲区映射来自文件系统 VM 后端 vnode 的 VM 页；“缓冲区空间”是分配给这些缓冲区的最大虚拟空间量。
- 当 buffer_map 的 KVA 空间碎片化时，会导致非常昂贵的碎片整理操作；最近 buffer_map 的 KVA 已增加到实际缓冲区空间的两倍，以便在碎片化情况下仍能充分利用空间，并降低碎片整理频率。
- 重写缓冲区缓存，为不同大小（16、32、64、128、256……直到最大值）设置独立空间或独立缓冲池。
- vm_map API 用于从 buffer_map 分配 kvm。如果缓冲区的 KVA 已预分配，那么基本上可以在启动时线性设置好一切。

### 从 FreeBSD 同步无线基础设施/驱动 {#从-freebsd-同步无线基础设施-驱动}

- Rui Paulo 不久前从 FreeBSD 向 DragonFly 移植了无线基础设施与 ath 驱动。此后发生了很多变化，基础设施应同步/更新到 FreeBSD 的最新状态。至少应测试目前在 DragonFly 中工作的驱动，确保功能正常，并尽可能更新或改进。

### 添加硬件相关的信息性 sysctl {#添加硬件相关的信息性-sysctl}

- macOS X 导出一批 CPU 特定的 sysctl，详述大小、布局、特性等。大多数/所有这些都可以由用户态程序检测，但导出它们能降低编写 CPU 条件代码的门槛。
- 研究这些 sysctl 中哪些最有用并添加它们，使用与 OSX 相同的节点名。
  1.  hw.vectorunit = 1
  2.  hw.busfrequency = 100000000
  3.  hw.cpufrequency = 3062000000
  4.  hw.cachelinesize = 64
  5.  hw.l1icachesize = 32768
  6.  hw.l1dcachesize = 32768
  7.  hw.l2settings = 1
  8.  hw.l2cachesize = 262144
  9.  hw.l3settings = 1
  10. hw.l3cachesize = 6291456
  11. hw.tbfrequency = 1000000000
  12. hw.activecpu: 2
  13. hw.physicalcpu: 2
  14. hw.physicalcpu_max: 2
  15. hw.logicalcpu: 2
  16. hw.logicalcpu_max: 2
  17. hw.cputype: 7
  18. hw.cpusubtype: 4
  19. hw.cpu64bit_capable: 1
  20. hw.cpufamily: 1418770316
  21. hw.cacheconfig: 2 1 1 1 0 0 0 0 0 0
  22. hw.cachesize: 2147483648 32768 262144 6291456 0 0 0 0 0 0
  23. hw.busfrequency: 100000000
  24. hw.busfrequency_min: 100000000
  25. hw.busfrequency_max: 100000000
  26. hw.cpufrequency: 3062000000
  27. hw.cpufrequency_min: 3062000000
  28. hw.cpufrequency_max: 3062000000
  29. hw.cachelinesize: 64
  30. hw.l1icachesize: 32768
  31. hw.l1dcachesize: 32768
  32. hw.l2cachesize: 262144
  33. hw.l3cachesize: 6291456
  34. hw.tbfrequency: 1000000000
  35. hw.packages: 2
  36. hw.optional.floatingpoint: 1
  37. hw.optional.mmx: 1
  38. hw.optional.sse: 1
  39. hw.optional.sse2: 1
  40. hw.optional.sse3: 1
  41. hw.optional.supplementalsse3: 1
  42. hw.optional.sse4_1: 1
  43. hw.optional.sse4_2: 1
  44. hw.optional.x86_64: 1
  45. hw.optional.aes: 1
  46. hw.optional.avx1_0: 1
  47. hw.optional.rdrand: 0
  48. hw.optional.f16c: 0
  49. hw.optional.enfstrg: 0
  50. machdep.cpu.max_basic: 13
  51. machdep.cpu.max_ext: 2147483656
  52. machdep.cpu.vendor: GenuineIntel
  53. machdep.cpu.brand_string: Intel(R) Core(TM) i5-3470 CPU @ 3.20GHz
  54. machdep.cpu.family: 6
  55. machdep.cpu.model: 42
  56. machdep.cpu.extmodel: 2
  57. machdep.cpu.extfamily: 0
  58. machdep.cpu.stepping: 7
  59. machdep.cpu.feature_bits: 262929407 2660770315
  60. machdep.cpu.extfeature_bits: 672139520 1
  61. machdep.cpu.signature: 132775
  62. machdep.cpu.brand: 0
  63. machdep.cpu.features: FPU VME DE PSE TSC MSR PAE MCE CX8 APIC SEP MTRR PGE MCA CMOV PAT PSE36 CLFSH DS MMX FXSR SSE SSE2 SS SSE3 PCLMULQDQ MON SSSE3 CX16 SSE4.1 SSE4.2 POPCNT AES VMM XSAVE OSXSAVE AVX1.0
  64. machdep.cpu.extfeatures: SYSCALL XD EM64T LAHF RDTSCP TSCI
  65. machdep.cpu.cores_per_package: 1
  66. machdep.cpu.microcode_version: 16
  67. machdep.cpu.processor_flag: 0
  68. machdep.cpu.mwait.linesize_min: 4096
  69. machdep.cpu.mwait.linesize_max: 4096
  70. machdep.cpu.mwait.extensions: 3
  71. machdep.cpu.mwait.sub_Cstates: 4384
  72. machdep.cpu.xsave.extended_state: 7 832 832 0
  73. machdep.cpu.arch_perf.version: 1
  74. machdep.cpu.arch_perf.number: 8
  75. machdep.cpu.arch_perf.width: 48
  76. machdep.cpu.arch_perf.events_number: 7
  77. machdep.cpu.arch_perf.events: 127
  78. machdep.cpu.arch_perf.fixed_number: 0
  79. machdep.cpu.arch_perf.fixed_width: 0
  80. machdep.cpu.cache.linesize: 64
  81. machdep.cpu.cache.L2_associativity: 8
  82. machdep.cpu.cache.size: 256
  83. machdep.cpu.tlb.inst.small: 128
  84. machdep.cpu.tlb.data.small: 64
  85. machdep.cpu.tlb.data.large: 32
  86. machdep.cpu.tlb.shared: 512
  87. machdep.cpu.address_bits.physical: 40
  88. machdep.cpu.address_bits.virtual: 48
  89. machdep.cpu.core_count: 1
  90. machdep.cpu.thread_count: 1

更多理论项目与项目概念见 [ResearchProjects](@/dragonflybsd/developer/researchprojectspage.md)。
