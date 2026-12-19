+++
title = "DragonFly 虚拟内核一瞥"
template = "page.html"
weight = 26
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/VirtualKernelPeek.md"
nav_key = "dragonflybsd/developer/VirtualKernelPeek"
edit_path = "developer/VirtualKernelPeek.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "在 DragonFly BSD 下进行 C 开发", path = "@/dragonflybsd/developer/c_development_under_dragonfly_bsd.md" }
next = { title = "检查点特性", path = "@/dragonflybsd/developer/CheckpointFeatures.md" }
font_preload = [5, 6, 7, 9, 13, 15, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFly 虚拟内核一瞥\nDragonFly 虚拟内核一瞥 { dragonfly 虚拟内核一瞥} 本文由 Aggelos Economopoulos 贡献。 { 本文由 aggelos economopoulos 贡献。} 注意： 本文最初以两篇文章形式发表于 。 译者注： 原文中的 、 、 三张图在上游已 404，译文以“原图缺失”占位说明。 本文将介绍 DragonFly BSD 虚拟内核基础设施架构的若干方面，该设施允许内核作为用户态进程运行。其设计与实现大部分出自项目首席开发者 Matthew Dillon 之手，他于 2006 年 9 月 2 日首次宣布有意修改内核使其在用户态运行。第一个提供虚拟内核（vkernel）支持的稳定 DragonFlyBSD 版本是 DragonFly 1.8，于 2007 年 1 月 30 日发布。 这项工作（如上述最初邮件所示）的动机，是为实现项目主要目标——互联网上的单一系统映像集群——过程中一个眼前问题与一个长期问题寻找优雅解决方案。首先，任何熟悉分布式算法的人都会认同，在没有硬件支持的情况下实现缓存一致性是复杂任务。而每台机器都要经历 2 到 3 分钟的启动延迟，使编辑 编译 运行周期更难忍受。一个不错的副作用是，用户态编程错误不太可能使机器宕机，并且可以受益于更优秀的调试工具（也更容易开发新工具）。 虚拟内核要解决的第二个长期问题，是找到一种方式，把系统\nDragonFly 虚拟内核一瞥 {#dragonfly-虚拟内核一瞥}\n本文由 Aggelos Economopoulos 贡献。 {#本文由-aggelos-economopoulos-贡献。}\n准备工作 {#准备工作}\n虚拟内核 {#虚拟内核}\n地址空间模型 {#地址空间模型}\n用户态 I/O {#用户态-i-o}\n缺页 {#缺页}\n浮点上下文 {#浮点上下文}\n平台驱动 {#平台驱动}\n虚拟设备驱动 {#虚拟设备驱动}\nvpagetable 结构 {#vpagetable-结构}\n信号邮箱 {#信号邮箱}\n参考书目 {#参考书目}\n备注 {#备注}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFly 虚拟内核一瞥 {#dragonfly-虚拟内核一瞥}

#### 本文由 Aggelos Economopoulos 贡献。 {#本文由-aggelos-economopoulos-贡献。}

> **注意：** 本文最初以两篇文章形式发表于 <http://lwn.net/>。
>
> **译者注：** 原文中的 `dbsd-vm.png`、`vaddr.png`、`vpte.png` 三张图在上游已 404，译文以“原图缺失”占位说明。

本文将介绍 DragonFly BSD 虚拟内核基础设施架构的若干方面，该设施允许内核作为用户态进程运行。其设计与实现大部分出自项目首席开发者 Matthew Dillon 之手，他于 [2006 年 9 月 2 日](https://leaf.dragonflybsd.org/mailarchive/kernel/2006-09/msg00000.html)首次宣布有意修改内核使其在用户态运行。第一个提供虚拟内核（vkernel）支持的稳定 DragonFlyBSD 版本是 DragonFly 1.8，于 2007 年 1 月 30 日发布。

这项工作（如上述最初邮件所示）的动机，是为实现项目主要目标——互联网上的单一系统映像集群——过程中一个眼前问题与一个长期问题寻找优雅解决方案。首先，任何熟悉分布式算法的人都会认同，在没有硬件支持的情况下实现缓存一致性是复杂任务。而每台机器都要经历 2 到 3 分钟的启动延迟，使编辑-编译-运行周期更难忍受。一个不错的副作用是，用户态编程错误不太可能使机器宕机，并且可以受益于更优秀的调试工具（也更容易开发新工具）。

虚拟内核要解决的第二个长期问题，是找到一种方式，把系统资源安全高效地专用于运行在（敌对）互联网上的集群。由于内核或多或少是独立环境，应该可以把运行虚拟内核的进程与系统其余部分完全隔离。虽然进程隔离问题远未解决，但有若干有前景的方法。例如，一种选择是使用 systrace（参见 \[Provos03\]），屏蔽除 vkernel 初始化后所需的少数（希望经过仔细审计的）系统调用之外的所有系统调用。如果虚拟化环境被攻陷，这种设置可以为宿主系统提供显著更高的保护。此外，宿主内核已有经过充分测试的资源仲裁设施，尽管这些设施不一定足够或可靠；CPU 调度器并非不会出错，分配磁盘 I/O 带宽的机制也需要实现或扩展。无论如何，利用现有机制可以减轻项目开发团队的负担，这总不会太坏。

## 准备工作 {#准备工作}

要让内核作为常规用户态 ELF 可执行文件构建，需要整理大部分源码树。本节重点介绍此次清理中的两大组更改。第二组更改看似表面化、不太值得一提，但在解释其原因时，我们将讨论虚拟内核实现中的一个重要决定。

第一组更改是把机器相关代码分离为平台相关与 CPU 相关部分。真实内核与虚拟内核可视为运行在两个不同平台上：第一个（不得不承认，仅限于此）运行在 32 位 PC 风格硬件上，第二个运行在 DragonFly 内核上。无论两个平台差异如何，两个内核都期望相同的处理器架构。分离后，内核树的 cpu/i386 目录只剩下某些内核例程的手工优化汇编版本、仅与 x86 CPU 相关的头文件，以及处理对象重定位与调试信息的代码。真实内核的平台目录（platform/pc32）熟悉可编程中断控制器、电源管理与 PC BIOS（vkernel 不需要），而虚拟内核的 platform/vkernel 目录则乐于使用真实内核无法使用的系统调用。当然，这并不意味着完全没有代码重复，但修复它不是紧迫问题。

第二组大规模更改主要是重命名相当多的内核符号，以免与 libc 中的符号冲突（例如 \*printf()、qsort、errno 等），并在内核中为 POSIX dev_t 类型使用 kdev_t。显然，这是虚拟内核与标准 C 库链接的前提。鉴于内核是自托管的（这意味着加载后通常不能依赖支持软件，因此内核包含自己的辅助例程），人们可以质疑为何引入整个 libc，而不是简单添加 vkernel 实际使用的（少数）系统调用。这在当时是有争议的选择，但最终胜出，因为认为它能让未来的 vkernel 代码利用 libc 提供的扩展功能。特别是，系统 C 库中的线程感知应能支持（中期）计划：为每个假设的 CPU 使用一个 vkernel 线程，以模拟多处理器运行。可以安全地说，如果该计划实现，与 libc 链接将是非常划算的权衡。

## 虚拟内核 {#虚拟内核}

本节研究虚拟内核的架构及其开发中的设计选择，重点是其与运行在真实硬件上的内核的差异。在此过程中，我们需要描述真实（宿主）内核代码中的更改，特别是为支持作为用户进程运行的 DragonFly 内核所做的更改。

## 地址空间模型 {#地址空间模型}

vkernel 开发中的第一个设计选择是：整个虚拟化环境作为同一个真实内核进程的一部分执行。这对其可消耗的真实内核资源量施加了明确限制，并使隔离变得直接。vkernel 下运行的进程不会与宿主进程直接争夺 CPU 时间，而内核在进程生命周期内预期的大部分簿记工作都由虚拟内核处理。另一种选择是让每个 vkernel 进程在真实内核进程的上下文中运行，这会给宿主内核增加额外负担，并需要额外机制来有效隔离 vkernel 进程与宿主系统。话虽如此，真实内核仍必须处理一定量的 VM 工作，并保留与 vkernel 下运行进程数成比例的内存空间。在考察用于操作 vmspace 对象的新系统调用后，这一点会变得清楚。

在内核中，vmspace 对象的主要用途是描述一个或多个进程的地址空间。每个进程通常有一个 vmspace，但一个 vmspace 可由多个进程共享。地址空间在逻辑上划分为页集合，使一个集合中的所有页都由同一个 VM 对象支持（并在其上线性映射），并具有相同的保护位。所有这些集合都表示为 vm_map_entry 结构。VM 映射条目同时通过树与链表链接，以便高效执行查找、添加、删除与合并（时间复杂度低）。控制信息与指向这些数据结构的指针封装在 vm_map 对象中，后者包含在每个 vmspace 中（见下图）。

（原图缺失：dbsd-vm.png）

VM 对象（vm_object）是数据存储的接口，根据其页的来源可以是各种类型（默认、swap、vnode 等）。影子对象的存在使情况有些复杂，但就我们的目的而言，这个简化模型应已足够。更多信息请查看源代码并参考 \[McKusick04\] 与 \[Dillon00\]。

在 vkernel 开发的早期阶段，内核添加了一些系统调用，允许进程把自己关联到多个 vmspace。创建 vmspace 由 vmspace_create() 完成。新 vmspace 由作为参数提供的任意值唯一标识。类似地，vmspace_destroy() 调用删除由其唯一参数值标识的 vmspace。预期只有作为用户进程运行的虚拟内核才需要访问备用地址空间。还应明确，虽然一个进程可以关联多个 vmspace，但任一时刻只有一个 vmspace 处于活动状态。活动 vmspace 是 mmap()/munmap()/madvise()/等操作所作用的那个。

虚拟内核为其每个进程创建一个 vmspace，并在 vproc 终止时销毁关联的 vmspace，但此行为并非强制。由于与真实内核一样，进程及其地址空间的所有信息都存储在内核内存中，vmspace 可以随意处置与重新实例化；它仅在 vproc 运行时需要存在。可以想象 vkernel 在宿主系统内存不足时销毁 vproc 的 vmspace。

需要运行某个进程时，vkernel 会发出 vmspace_ctl() 系统调用，参数命令为 VMSPACE_CTL_RUN（目前没有其他可用命令），并指定要激活的 vmspace。自然，它还需要提供执行恢复所需的上下文（通用寄存器值、指令/栈指针、描述符）。原始 vmspace 是特殊的；如果在备用地址空间上运行时发生需要内核干预的条件（例如浮点运算抛出异常或进行系统调用），宿主内核会自动切回先前的 vmspace，交出异常条件导致进入内核时的执行上下文，让 vkernel 解决问题。来自其他宿主进程的信号同样会在切回 vkernel vmspace 后投递。

vkernel 进程也可使用创建与管理备用 vmspace 的支持。这需要特别小心，使所有相关代码段能以递归方式运行。结果是 vkernel 可以嵌套，也就是说，可以让一个 vkernel 作为进程运行在第二个 vkernel 下，第二个又运行在第三个 vkernel 下，依此类推。自然，每层递归产生的开销使其在性能上不是有吸引力的设置，但它仍是个巧妙特性。

## 用户态 I/O {#用户态-i-o}

现在我们知道了虚拟内核在其进程请求/需要服务时如何重新获得控制权，接下来看看它如何满足这些请求。信号发送与大多数文件系统 I/O（read、write 等）、进程控制（kill、signal 等）以及网络 I/O 系统调用都很容易；vkernel 走真实内核会走的相同代码路径。唯一区别在于用于在用户态与内核态之间执行 I/O 的 copyin()/copyout() 系列例程的实现。

真实内核需要访问用户内存位置时，必须先确保相关页驻留，并在复制期间保持在内存中。此外，由于它代表用户进程行事，应遵守与该进程关联的权限。除此之外，vkernel 还必须绕过这样一个事实：进程运行时其地址空间未被映射。当然，vkernel 知道自己需要访问哪些页，因此可以为相关页创建临时内核映射来完成复制。该操作相当快；不过与宿主内核相比，它确实带来可测量的开销。

## 缺页 {#缺页}

有趣的部分是处理缺页（包括惰性服务 mmap()/madvise()/……操作）。当进程在其地址空间 mmap() 文件（或匿名内存）时，内核（真实或虚拟）不会立即分配页来读入文件数据（或在适用时在缓存中定位页），也不会设置页表项来满足请求。相反，它只在数据结构中记录：已承诺读取时指定数据会在那里，对相应内存位置的写入不会失败（对于可写映射），并会反映到磁盘（如果对应文件区域）。之后，如果进程试图访问这些地址（这些地址仍没有有效页表项（PTE），如果曾经有过，因为新映射会使旧项失效），CPU 会抛出缺页，缺页处理代码必须履行承诺：获取必要数据页并更新 PTE。随后，触发缺页的指令重新开始执行。

考虑当在 vkernel 进程的某个备用 vmspace 上运行的进程试图访问刚 mmap() 的内存区域而触发缺页时会发生什么。真实内核对此一无所知，并通过稍后描述的机制把缺页信息传给 vkernel。那么 vkernel 如何处理？缺页地址无效的情况很简单，向触发缺页的 vproc 投递信号（SIGBUS 或 SIGSEGV）。但如果是引用有效地址，vkernel 如何确保当前及后续访问都能完成？现有系统设施不适合此任务；显然需要新机制。

我们需要一种方式，让 vkernel 在其备用 vmspace 上执行类似 mmap 的操作。如果把这组功能作为系统调用提供，例如 vmspace_mmap()/vmspace_munmap()/等，那么服务 vproc 的 mmap()/munmap()/mprotect()/等调用的 vkernel 代码，在做一些健全性检查后，只需执行相应新系统调用并指定要操作的 vmspace。这样，真实内核就会知道所需映射，其 VM 系统会替我们完成工作。

DragonFly 内核提供了类似上述的 vmspace_mmap() 与 vmspace_munmap()，但没有我们以为需要的其他调用。原因在于它采用了另一种不那么显而易见的做法，这大概是 vkernel 工作中最引人入胜的方面。内核的通用 mmap 代码现在识别一个新标志 MAP_VPAGETABLE。该标志指定创建的映射由用户态虚拟页表结构（vpagetable）管理，其地址可通过新的 vmspace_mcontrol() 系统调用（它是 madvise() 的扩展，接受一个额外指针参数）并传入 MADV_SETMAP 参数来设置。该软件页表结构类似于大多数架构定义的页表。配套的 vmspace_munmap() 自然会在备用地址空间中移除映射。这些就是虚拟内核内存管理所构建于其上的原语。

**表 1. 新增的 vkernel 相关系统调用**

    int vmspace_create(void *id, int type, void *data);
    int vmspace_destroy(void *id,);
    int vmspace_ctl(void *id, int cmd, struct trapframe *tf,
                    struct vextframe *vf);
    int vmspace_mmap(void *id, void *start, size_t len, int prot,
                     int flags, int fd, off_t offset);
    int vmspace_munmap(void *id, void *start, size_t len);
    int mcontrol(void *start, size_t len, int adv, void *val);
    int vmspace_mcontrol(void *id, void *start, size_t len, int adv,
                         void *val);

此时，应概述与 vkernel 进程关联的每个 vmspace 的虚拟内存映射。虚拟内核启动时，进程只有一个 vmspace，它与刚开始执行的其他进程类似（主要由堆、栈、程序文本与 libc 的映射组成）。初始化期间，vkernel 会 mmap() 一个磁盘文件，充当物理内存（RAM）。指示真实内核（通过 madvise(MADV_NOSYNC)）不必将此内存区域与磁盘文件同步，除非必须如此，通常是在宿主内核试图在低内存情况下回收 RAM 页时。这是必需的；否则所有 vkernel“RAM”数据都会被宿主内核视为宝贵数据并定期刷到磁盘。使用 MADV_NOSYNC 后，如果系统崩溃，vkernel 数据会丢失，就像真实 RAM 一样，这正是我们想要的：由 vkernel 负责把用户数据同步回自己的文件系统。该内存文件以 MAP_VPAGETABLE 进行 mmap()。所有内存分配（虚拟内核及其进程）都发生在此区域。pmap 模块的职责是根据上层 VM 代码的指示管理 vpagetable，它也使用此空间为用户进程创建 vpagetable。

在真实内核侧，为这些用户进程创建的新 vmspace 结构非常简单。它们由单个 vm_map_entry 组成，覆盖 0 到 VM_MAX_USER_ADDRESS 地址范围。该条目类型为 MAPTYPE_VPAGETABLE，其 vpagetable 地址已（通过 vmspace_mcontrol()）设置为指向 vkernel 的 RAM 中为该进程分配页表的位置。

真正的 vm_map_entry 结构由 vkernel 的 VM 子系统管理。对于每个进程，虚拟内核维护前面描述的整套 vmspace/vm_map、vm_map_entry、vm_object 对象。此外，pmap 模块需要维护自己的（此处不描述）数据结构。上述所有对象都位于 vkernel 的“物理”内存中。这里我们看到 DragonFly 方法的主要好处：无论备用 vmspace 的虚拟内存映射多么碎片化，也无论虚拟内核的进程对给定页的共享程度如何，宿主内核为每个 vmspace 花费固定（且大小合理）的内存量。而且，初始 vmspace 创建后，宿主内核的 VM 系统就被排除在外（缺页处理除外），因此当 vkernel 进程需要 VM 服务时，它们只在彼此之间争夺 CPU 时间，而不与宿主进程竞争。与“显而易见”的解决方案相比，这种方法节省大量宿主内核内存，并实现更高程度的隔离。

现在掌握了更大图景，我们可以考察“有趣”的情况：vkernel 进程使用某个备用 vmspace 时发生缺页。此时 vm_fault() 代码会注意到它处理的是由虚拟页表管理的映射，并像硬件一样遍历 vpagetable。假设缺页地址在 vpagetable 中有有效条目；宿主内核只需更新自己的页表并返回用户态。另一方面，如果搜索失败，缺页会传给 vkernel，后者拥有更新 vpagetable 或（如果访问无效）向触发缺页的 vproc 投递信号所需的信息。假设 vpagetable 已更新，下次 vkernel 进程在导致缺页的 vmspace 上运行时，宿主内核就能按上述方式搜索 vpagetable 后修正自己的页表。

不过有几个复杂情况需要考虑。首先，vpagetable 的任何层级都可能被换出。处理起来很直接；遍历 vpagetable 的代码在访问某页前必须确保其驻留。其次，真实内核与虚拟内核必须协作更新虚拟页表项（VPTE）中的访问位与修改位。传统上，在架构定义的页表中，硬件会自动设置这些位。但硬件对 vpagetable 一无所知。完全忽略该问题不可行。这两个位的可用性对于 VM 子系统算法判断页是否被频繁使用、是否容易回收是必要的（见 \[AST06\]）。注意，修改位与访问位的不同语义意味着我们在处理两个独立问题。

跟踪访问位所需的工作很少。为解释这一点，需要简短、不完整地描述 VM 子系统如何利用访问位为其管理的每个物理页维护内存引用统计。DragonFly 页出守护进程被唤醒并开始扫描页时，首先指示 pmap 子系统释放进程页表可释放的内存，并根据丢弃的 PTE 更新物理页引用与修改统计。直到下次扫描前，任何被引用的页都会导致缺页，缺页代码必须在相应 pte（或 vpte）上设置访问位。因此硬件并不参与。虚拟内核的行为与上述完全相同，只是此情况下缺页更昂贵，因为必须始终经过真实内核。

访问位的建议性质让我们能灵活地牺牲一点统计准确性以避免显著性能损失，但在模拟修改位时没有这种选择。如果数据已通过某个映射被修改，该（现在“脏”的）页不能随意重用；必须先把数据存入后备对象。当 pte 在硬件页表中设置修改位时，软件收不到通知。为绕过此问题，当 vproc 请求某页的映射且该映射可写时，宿主内核会在其实例化的页表项中禁止写入。这样，当 vproc 试图修改页数据时会发生缺页，相关代码会在 vpte 中设置修改位。之后才能最终启用对该页的写入。自然，当 vkernel 清除 vpagetable 中的修改位时，必须强制真实内核使硬件 pte 失效，以便能检测到对页的进一步写入，并在需要时再次在 vpte 中设置该位。

## 浮点上下文 {#浮点上下文}

另一个需要特殊处理的问题是切换 vproc 时保存与恢复处理器浮点单元（FPU）状态。对真实内核而言，FPU 上下文是每线程实体。线程切换时，它总会保存，并做机器相关安排，使新线程（或之后调度的任何线程）首次访问 FPU 时强制异常（“device not available”或 DNA）。这给内核机会恢复正确的 FPU 上下文，使浮点计算正常进行。

现在，如果某个 vproc 因缺少 FPU 上下文而抛出异常，vkernel 需要执行类似任务。唯一困难是宿主内核最初接收异常。发生这种情况时，如果期间另一个宿主线程获得了 FPU 所有权，宿主内核必须先恢复 vkernel 线程的 FPU 状态。另一方面，虚拟内核只有在有已保存上下文需要恢复时才关心该异常。正确行为通过让 vkernel 告知真实内核它是否也需要处理 DNA 异常来获得。这通过在 vmspace_ctl() 的 trapframe 参数中设置新标志（PGEX_FPFAULT）完成。当然，如果要运行的虚拟化线程是当前已加载 FPU 状态的所有者，则无需设置该标志。PGEX_FPFAULT 的存在会使 vkernel 宿主线程标记为 FP_VIRTFP。如果宿主内核在收到“device not available”条件时注意到该标记，它会先恢复为 vkernel 线程保存的上下文（如果有），再把异常传给 vkernel。

## 平台驱动 {#平台驱动}

与移植到新硬件平台一样，为 vkernel 所做的更改仅限于源码树的少数部分，大多数内核代码并不知道自己实际上作为用户进程运行。这适用于文件系统、VFS、网络栈与核心内核代码。不需要也不希望有硬件设备驱动，已开发特殊驱动让 vkernel 与外部世界通信。本小节简要提及平台代码中虚拟内核需要与宿主内核区分开的几处。这些例子应能说明，使用宿主内核提供的高级原语模拟平台设备，比直接操作硬件容易得多。

**定时器**。DragonFly 内核使用两种定时器类型。第一种为每 CPU 定时器（称为 systimer）提供抽象，实现于 cputimer 之上。后者只是平台特定定时器的接口。vkernel 使用 kqueue 的 EVFILT_TIMER 实现一个 cputimer。kqueue 是 BSD 高性能事件通知与过滤设施，\[Lemon00\] 中有一些详细描述。EVFILT_TIMER 过滤器提供对周期性或一次性定时器的访问。在 DragonFly 中，kqueue 已扩展支持信号驱动 I/O（见 \[Stevens99\]），配合信号邮箱投递机制，可实现快速且开销极低的信号接收。vkernel 充分利用了这两个扩展。

**控制台**。系统控制台就是执行 vkernel 的终端。需要说明，vkernel 会对此终端可能产生的一些信号做特殊处理；例如 SIGINT 会让用户进入内核内调试器。

## 虚拟设备驱动 {#虚拟设备驱动}

虚拟内核磁盘驱动导出标准磁盘驱动接口，并提供对指定外部文件的访问。系统把该文件当作磁盘镜像，通过 read()、write() 与 lseek() 系统调用的组合访问。内核树中最简单的驱动大概是 /dev/zero 的 memio 驱动，它也被纳入比较。

VKE 在 vkernel 中实现一个以太网接口，把收到的所有包隧道到宿主内核中相应的 tap 接口。它是网络接口驱动的典型例子，只是其中断例程作为对 kqueue 事件通知的响应运行。正确配置的 vke 接口是 vkernel 通向外部世界的窗口。

## vpagetable 结构 {#vpagetable-结构}

在由虚拟页表管理的内存区域中进行软件地址转换，与 32 位 x86 硬件实现的方案**非常**相似。事实上，如果你熟悉后者，这个附录可能很快就会让你觉得无聊。

（原图缺失：vaddr.png）

因为我们希望轻松地把 vpagetable 映射缓存到硬件页表，页大小本质上被迫为 4KB，不过也支持相当于 Intel PSE 扩展的 4MB 页。vpagetable 是两级正向映射页表，32 位虚拟地址的高 10 位索引页目录页（指定页目录项，或 pde），接下来的 10 位选择 pde 指向的页表中的 pte。低 12 位是 4KB 页内的字节偏移（见上图）。

vpte 的格式见下图。如果这是页目录，高 20 位提供接下来要查询的页表页的页框号。在页表上，同样这些位与虚拟地址的低 12 位组合形成物理地址。

（原图缺失：vpte.png）

vpte 的低 12 位中有些具有特殊含义。

- 如果在 vpagetable 的任何层级未设置 V，则地址转换失败，vkernel 必须就该问题向出错进程发信号。
- PS 位得名于 Pentium 及后续处理器中的 Page Size 扩展。如果在页目录项中设置它，则 pde 的高 10 位指定 4MB 页的页框号，虚拟地址的低 22 位提供该页内物理地址的偏移。
- R、W、X 位含义显而易见。由于内核假定基本 x86 功能，读权限意味着执行权限。
- U（用户访问位）目前未实现。
- MANAGED 位表示此 pte 指向的物理页没有反向映射信息。通常只有某些 System V 共享内存页如此。
- G（全局位）目前未实现。
- 最后，如果目标页已被 mlock() 或以其他方式固定，则设置 WIRED 位。

## 信号邮箱 {#信号邮箱}

信号邮箱是一种替代信号投递机制，作为标准 sigaction() 系统调用的扩展实现。

    int sigaction(int signum, const struct sigaction *act, struct sigaction *oldact);

其中

    struct sigaction {
        union {
                void (*sa_handler)(int);
                int *sa_mailbox;
        };
        int sa_flags;
        /* ... */
    };

如果进程执行 sigaction() 系统调用并在 sa_flags 中指定 SA_MAILBOX，内核会把指定信号（signum）的编号写入 sa_mailbox 指向的整数来投递信号。下一个系统调用（或当前调用，如果有）若阻塞，会以 EINTR 返回。之后的任何系统调用不受影响，会正常进行。如果进程运行在备用 vmspace 上，内核在更新邮箱前强制切回原始 vmspace。如果两个或多个信号投递到同一邮箱，后续投递会相互覆盖，因此在下一个系统调用被中断后，邮箱中的值是最后投递信号的编号。预期用户程序在检查收到信号的邮箱后，会存入零清除它，以便检测相应信号的后续发生。

添加此机制的原因是：在应用只是设置非局部变量并从信号处理程序返回的情况下，实现快速信号投递。由于信号处理程序可以在任何时刻运行，很难确定程序处于什么状态，因此大多数应用只在选定代码位置（通常是主循环）对信号（很可能是 SIGIO）做出响应。所以上述情况相当常见。

它还涉及大量开销。如果内核在服务进程时（例如在系统调用或缺页中）注意到有挂起信号且进程捕获该信号（即为它指定了信号处理程序且当前未阻塞它），就会启动投递过程。架构特定代码把当前用户上下文（通用寄存器、指令与栈指针、描述符）保存在信号帧结构中，并把该帧压入用户栈。它还设置进程寄存器，使信号跳板接下来运行。跳板是内核复制到每个用户进程地址空间的汇编代码。正是这段代码调用处理程序过程，并在其返回后（假设确实返回）发出 sigreturn() 系统调用。然后内核安排进程在指定上下文（通常是先前保存的上下文）中恢复运行。

将此过程与为指定邮箱的信号投递所遵循的过程比较。内核注意到挂起信号时，会把相应信号编号复制到指定用户地址，并在接收进程上设置标志（P_MAILBOX）。如果发生在系统调用期间，立即返回 EINTR；否则，下一个试图休眠的系统调用会被中断并清除 P_MAILBOX 标志。无论哪种方式，只有一个系统调用被中断。这样，我们省去了一次到用户态的往返以及大量数据复制，只需执行少量指令，把预设值存到已知内存位置。

此外，让信号处理程序通过设置变量来通知主应用代码，在程序除了等待信号别无他事时会涉及经典竞态。显然，在紧循环中浪费 CPU 时间测试变量值不是有吸引力的选择。我们希望休眠直到被信号唤醒，例如用 pause()。但假设信号在我们测试变量之后、进入休眠之前到达；那么我们可能永远休眠。

    01    sigset_t io_mask, empty_mask;
    02    sigemptyset(&empty_mask);
    03    sigemptyset(&io_mask);
    04    sigaddset(&io_mask, SIGIO);
    05    if (sigprocmask(SIG_BLOCK, &io_mask, NULL))
    06            /* 错误 */
    07    for (;;) {
    08            while (event == 0)
    09                    sigsuspend(&empty_mask);
    10            event = 0;
    11            if (sigprocmask(SIG_UNBLOCK, &io_mask, NULL))
    12                    /* 错误 */
    13            /* 响应事件等 */
    14            if (sigprocmask(SIG_BLOCK, &io_mask, NULL))
    15                    /* 错误 */
    16    }

使用 POSIX 信号系统调用避免此竞态的标准方法是检查变量前阻塞相关信号（上面代码第 5 与 14 行）。然后，任何此类信号都不会被投递，而会保持挂起状态。接着，用适当的信号掩码参数调用 sigsuspend() 阻塞（第 9 行）。sigsuspend() 让我们休眠并安装提供的信号掩码；该掩码大概不再阻塞信号，因此如果信号挂起，就会被投递并唤醒进程。之后最好解除对该信号的阻塞（第 11 行），因为 sigsuspend() 返回时会恢复原始信号掩码。

    01    for (;;) {
    02            while (event == 0)
    03                    pause();
    04            /* 窗口期 */
    05            event = 0;
    06            /* 响应事件等 */
    07    }

现在看看如果安排信号投递到邮箱，我们如何处理。此时只需测试邮箱（第 2 行）。如果非零，表示有信号投递到它；把它设回零（第 5 行）并继续处理事件。如果信号恰好在重置邮箱值之前投递（第 4 行），可能会丢失，但此时我们已在处理它们的代码路径上，因此无足轻重。如果邮箱为零，我们只需阻塞（第 3 行）。如果信号在检查与进入休眠之间到达，系统调用会立即以 EINTR 返回；如果信号在阻塞后投递，也会如此。注意信号邮箱语义如何使这不再成为问题，让我们能编写直截了当的代码。每次迭代省去两个系统调用（第一个清单中的第 11、14 行）也无妨。

## 参考书目 {#参考书目}

\[McKusick04\] *The Design and Implementation of the FreeBSD Operating System*，Kirk McKusick 与 George Neville-Neil

\[Dillon00\] *<http://www.freebsd.org/doc/en/articles/vm-design/> Design elements of the FreeBSD VM system*，Matthew Dillon

\[Lemon00\] *<http://people.freebsd.org/~jlemon/papers/kqueue.pdf> Kqueue: A generic and scalable event notification facility*，Jonathan Lemon

\[AST06\] *Operating Systems Design and Implementation*，Andrew Tanenbaum 与 Albert Woodhull。

\[Provos03\] *Improving Host Security with System Call Policies*，Niels Provos

\[Stevens99\] *UNIX Network Programming, Volume 1: Sockets and XTI*，Richard Stevens。

## 备注 {#备注}

|  |  |
| --- | --- |
|  | 当然还有其他替代方案，最明显的是为虚拟内核使用一个进程、为受控进程使用另一个进程，这大致等同于 DragonFly 中的选择。 |
|  | 虚拟内核下运行的进程也称为“vproc”，以区别于宿主内核进程。 |
|  | 实际数据属于 vproc 这个细节不是问题，但你得等到下一小节的 RAM 文件才能明白原因。 |
|  | 严格来说并非如此，但完整的 VM 走查超出本文范围。 |
|  | 这不是最优的；x86 硬件支持完全惰性 FPU 保存，但当前实现尚未利用。 |
|  | 内核偶尔也会自己使用 FPU，但不会直接影响 vkernel 相关代码路径。 |
|  | 或者用户为信号投递指定的任何备用栈。 |
