+++
title = "Alex Hornung 待办"
template = "page.html"
weight = 51
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/alexh_todo.md"
nav_key = "dragonflybsd/developer/alexh_todo"
edit_path = "developer/alexh_todo.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "2014 年谷歌编程之夏创意", path = "@/dragonflybsd/developer/gsoc2014ideas.md" }
next = { title = "Antonio Huete 待办", path = "@/dragonflybsd/developer/tuxillo_TODO.md" }
font_preload = [5, 6, 7, 9, 10, 11, 13, 27, 28, 29, 30, 31, 257]
critical_text = "Alex Hornung 待办\nAlex Hornung 待办 { alex hornung 待办} 注意：这是我的个人待办与想法列表（alexh@） { 注意 这是我的个人待办与想法列表 alexh} 添加一个简单的（回归）测试框架 从我们的缺陷跟踪器添加数百个测试用例 每晚/每周运行，或至少在发行前运行 Callout 重构 添加 callout init mtx/lock 等 添加 callout drain 改进安装程序的加密支持 添加 tcplay/TrueCrypt 支持 让用户选择加密算法、IV 生成方式等 在调度器中添加对超线程/其他 SMT 的支持 区分真实核心与同一核心上的线程 Linux 在该领域的工作： 在 vkernel 中利用嵌套分页/EPT 添加非持久 unionfs VFS 虽然不能完全取代 unionfs，但可以处理 unionfs 有用的一些情况 此外复杂度低得多，因为一切都可以保存在内存中 让 samba3 的 HAMMER 影子副本功能成熟 把 dm 的消息功能扩展为双向？有什么好处？ 让整个系统正确处理非 512 字节块大小的磁盘。（DEV BSIZE） 添加另一个优化的 bcopy/memcpy/memset/bzero 版本，使用 AVX 指令 cryptdisks：多密钥文件支持 使用 dm target crypt 添加 geli（不含完整性校验）支持？ 有点像最\nAlex Hornung 待办 {#alex-hornung-待办}\n注意：这是我的个人待办与想法列表（alexh@） {#注意-这是我的个人待办与想法列表-alexh}\n枯燥的： {#枯燥的}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# Alex Hornung 待办 {#alex-hornung-待办}

## 注意：这是我的个人待办与想法列表（alexh@） {#注意-这是我的个人待办与想法列表-alexh}

- 添加一个简单的（回归）测试框架

  - 从我们的缺陷跟踪器添加数百个测试用例
  - 每晚/每周运行，或至少在发行前运行

- Callout 重构

  - 添加 callout_init_mtx/lock 等
  - 添加 callout_drain

- 改进安装程序的加密支持

  - 添加 tcplay/TrueCrypt 支持
  - 让用户选择加密算法、IV 生成方式等

- 在调度器中添加对超线程/其他 SMT 的支持

  - 区分真实核心与同一核心上的线程
  - Linux 在该领域的工作：http://lwn.net/Articles/8553/

- 在 vkernel 中利用嵌套分页/EPT

- 添加非持久 unionfs VFS

  - 虽然不能完全取代 unionfs，但可以处理 unionfs 有用的一些情况
  - 此外复杂度低得多，因为一切都可以保存在内存中

- 让 samba3 的 HAMMER 影子副本功能成熟

- 把 dm 的消息功能扩展为双向？有什么好处？

- 让整个系统正确处理非 512 字节块大小的磁盘。（DEV_BSIZE）

- 添加另一个优化的 bcopy/memcpy/memset/bzero 版本，使用 AVX 指令

- cryptdisks：多密钥文件支持

- 使用 dm_target_crypt 添加 geli（不含完整性校验）支持？

  - 有点像最近的 TrueCrypt 实现（tcplay）

- 更新 cryptsetup

- 保持 opencrypto 最新

  - http://www.openbsd.org/cgi-bin/cvsweb/src/sys/crypto/

- 移植 hwpmc 并深入研究（启动）性能

- linuxulator

  - 移植到 x86_64
  - 分离出公共架构部分（例如 linprocfs）

- 修复崩溃分析脚本（或它调用的程序［有些段错误］）

- 研究更新 lvm/dm/libdevicemapper

- 研究从 NetBSD 导入 dmctl

  - 需要大量修改才能与正确的 device-mapper API 配合
  - 还需要一些扩展？缺少很多功能

- 从磁盘子系统中剥离磁盘分区功能，以更通用的方式实现

  - 疯狂想法：作为带自动配置选项的 dm 目标！
  - 需要能够用任意名称创建 dm 目标，而不是放在 /dev/mapper 中

- ATA（自动）停转（参见 FreeBSD current）

- 更新 callout http://svn.freebsd.org/viewvc/base?view=revision&revision=127969

- inv ctxsw rusage

  - 见 IRC 日志
  - 有些统计不正确，不记得细节了 ![:)](../../assets/smileys/smile.png)

- 更新 unionfs

  - 使其无需 whiteout 也能工作

### 枯燥的： {#枯燥的}

- 修复 ipsec，摆脱旧 ipsec

- 同步 vr

  - 添加了 VT6105M 专用寄存器定义。VT6105M 具有以下硬件能力。
  - Tx/Rx IP/TCP/UDP 校验和卸载。
  - VLAN 硬件标签插入/提取。由于缺少在 Rx 路径中获取提取的 VLAN 标签的信息，尚未实现 VLAN 硬件支持。
  - 基于 CAM（内容可寻址存储器）的 32 项完美多播/VLAN 过滤。
  - 8 个优先队列。为 VT6105M 实现了基于 CAM 的 32 项完美多播过滤。如果多播条目超过 32，vr(4) 使用传统的基于散列的过滤。

- 已实现 RedZone，一种用于内核 malloc(9) 设施的缓冲区损坏保护。

  - 它在运行时 free(9) 与 realloc(9) 时检测缓冲区下溢与上溢，并打印内存分配处与释放处的回溯。
  - 见下面的 IRC 日志。

- 移植 uart 驱动 ![(?)](../../assets/smileys/question.png)

- 移植 wscons ![(?)](../../assets/smileys/question.png) 或更新 syscons

  - 可能工作量太大（wscons）

- 移植 usb4bsd

  - 包含用户态包装器；应该容易移植
  - http://svn.freebsd.org/viewvc/base?view=revision&revision=184610
  - http://turbocat.net/~hselasky/usb4bsd/
  - http://gitweb.dragonflybsd.org/~polachok/dragonfly.git/shortlog/refs/heads/usb2

- SMP x86 的挂起/恢复

  - http://lists.freebsd.org/pipermail/freebsd-acpi/2008-May/004879.html

- AMD64 挂起/恢复

  - http://svn.freebsd.org/viewvc/base?view=revision&revision=189903

- 文本转储

> **译者注：** 以下为关于 objcache 双重释放与 RedZone 的原始 IRC 记录，保留英文以维持技术细节。要点：dillon@ 指出 objcache 的双重释放难以检测，因为对象可能同时存在于 magazine 数组（甚至不同 magazine）中；每次分配都重新初始化对象会破坏 objcache 的免初始化特性；可在对象前放置魔数，但略有不妥；power-of-2 分配不仅对齐到该大小，还不跨 PAGE_BOUNDARY（除非大小大于 PAGE_SIZE），AHCI 等子系统依赖此行为；RedZone 通过扩大 malloc 请求并在返回前设置保护带检测越界，但对原始 power-of-2 请求会把 32 变成 32+128，这是错误的。

    [alexh@leaf:~/home] $ roundup-server -p 8080 bt=bugtracker

    -05:48- :        dillon@: no, double frees to the object cache are nasty.  It can't detect them.  the object
                              winds up in the magazine array twice
    -05:48- :        dillon@: (and possibly different magazines, too)
    -05:49- :         alexh@: can't I just write some magic to a free object on the first objcache_put and check
                              if it's there on objcache_put?
    -05:49- :         alexh@: and clear it on objcache_get, anyways
    -05:50- :        dillon@: no, because the object is still may have live-initialized fields
    -05:50- :        dillon@: because it hasn't been dtor'ed yet (one of the features of the objcache, to avoid
                              having to reinitialize objects every time)
    -05:50- :        dillon@: the mbuf code uses that feature I think, probably other bits too
    -05:51- :        dillon@: theoretically we could allocate slightly larger objects and store a magic number at
                              offset [-1] or something like that, but it gets a little iffy doing that
    -05:52- :        dillon@: the objcache with the objcache malloc default could probably do something like that
                              I guess.
    -05:52- :        dillon@: I don't consider memory tracking to be a huge issue w/ dragonfly, though I like the
                              idea of being able to do it.  It is a much bigger problem in FreeBSD due to the
                              large number of committers
    -05:55- :        dillon@: For the slab allocator you may be able to do something using the Zone header.
    -05:55- :        dillon@: the slab allocator in fact I think already has optional code to allocate a tracking
                              bitmap to detect double-frees
    -05:56- :        dillon@: sorry, I just remembered the bit about the power-of-2 allocations
    -05:56- :        dillon@: for example, power-of-2-sized allocations are guaranteed not only to be aligned on
                              that particular size boundary, but also to not cross a PAGE_BOUNDARY (unless the
                              size is > PAGE_SIZE)
    -05:57- :        dillon@: various subsystems such as AHCI depend on that behavior to allocate system
                              structures for which the chipsets only allow one DMA descriptor.
    -05:59- :         alexh@: http://svn.freebsd.org/viewvc/base/head/sys/vm/redzone.c?view=markup&pathrev=155086
                              < this is redzone. it basically calls redzone_addr_ntor() to increase the size in
                              malloc(), and then redzone_setup() just before returning the chunk
    -06:02- :        dillon@: jeeze. that looks horrible.
    -06:03- :         alexh@: I don't quite get that nsize + redzone_roundup(nsize)
    -06:03- :        dillon@: I don't get it either.  It would completely break power-of-2-sized alignments in the
                              original request
    -06:04- :        dillon@: hmmm.  well, no it won't break them, but the results are oging to be weird
    -06:04- :        dillon@: ick.
    -06:15- :        dillon@: if the original request is a power of 2 the redzone adjusted request must be a power
                              of 2
    -06:15- :        dillon@: basically
    -06:16- :        dillon@: so original request 64, redzone request must be 128, 256, 512, 1024, etc.
    -06:16- :         alexh@: yah, k
    -06:16- :        dillon@: original request 32, current redzone code would be 32+128 which is WRONG.
    -06:16- :         alexh@: how big is PAGE_SIZE ?
    -06:16- :        dillon@: 4096 on i386 and amd64
    -06:17- :         alexh@: and one single malloc can't be bigger than that?
    -06:17- :        dillon@: I'm fairly sure our kmalloc does not guarantee alignment past PAGE_SIZE (that is,
                              the alignment will be only PAGE_SIZE eve if you allocate PAGE_SIZE*2)
    -06:17- :        dillon@: a single kmalloc can be larger then PAGE_SIZe
    -06:18- :        dillon@: it will use the zone up to around 1/2 the zone size (~64KB I think), after which it
                              allocates pages directly with the kernel kvm allocator
    -06:18- :        dillon@: if you look at the kmalloc code you will see the check for oversized allocations
    -06:18- :         alexh@: yah, saw that
    -06:18- :         alexh@: "handle large allocations directly"
    -06:19- :         alexh@: not sure how to do this, really, as the size is obviously also changed in
                              kmem_slab_alloc
    -06:20- :         alexh@: but kmem_slab_alloc isn't called always, is it?
    -06:20- :         alexh@: only if the req doesn't fit into an existant zone
    -06:20- :        dillon@: right
    -06:20- :        dillon@: you don't want to redzone the zone allocation itself
