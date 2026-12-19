+++
title = "Simon Schubert 待办"
template = "page.html"
weight = 56
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/SimonsTODOs.md"
nav_key = "dragonflybsd/developer/SimonsTODOs"
edit_path = "developer/SimonsTODOs.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "luxh", path = "@/dragonflybsd/developer/luxh.md" }
next = { title = "DPorts 待办列表", path = "@/dragonflybsd/dports/TODO.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "Simon Schubert 待办\nSimon Schubert 待办 { simon schubert 待办} 杂项 { 杂项} 导入 GDB 6.8 HAMMER { hammer} 把快照条目作为 btree 节点维护，而不是软链接 更好的磁盘布局以减少寻道时间 “免费副本”——缓存最近读写的块 CRC，写入时检查 CRC，匹配时验证块相同，然后只需创建指向原始数据的 btree 链接。这也可以在 hammer cleanup 过程中完成，实际上对文件系统去重。 内存管理（内核） { 内存管理 内核} 总体目标：减少 malloc() 的使用，改用对象缓存分配。这应能提高性能。 使 free() 非阻塞。目前调用 free() 可能阻塞，因为它可能需要获取 BGL，也许还需要等待其他锁（需要检查）。 这使我们得以按 DragonFly 语义使用 free()，即可以在临界区、持有自旋锁时或在中断中使用。 为此，需要： 把锁定推入 vm map\\ \\ 例程 确保 free() 的任何代码路径都不会阻塞 完善 objcache，使其像 Bonwick 描述的那样工作，最重要的是：让 magazines 根据 depot 锁争用调整大小 实现真正的 slab 分配器（Bonwick），并让 objcache 改用它。可以使用按 CPU（我认为不太好）或按 NUMA 集群的 slab，但开始时肯定可以对所有分配使用一个\nSimon Schubert 待办 {#simon-schubert-待办}\n杂项 {#杂项}\nHAMMER {#hammer}\n内存管理（内核） {#内存管理-内核}\n启动 {#启动}\n性能分析 {#性能分析}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# Simon Schubert 待办 {#simon-schubert-待办}

## 杂项 {#杂项}

- 导入 GDB 6.8

## HAMMER {#hammer}

- 把快照条目作为 btree 节点维护，而不是软链接

- 更好的磁盘布局以减少寻道时间

- “免费副本”——缓存最近读写的块 CRC，写入时检查 CRC，匹配时验证块相同，然后只需创建指向原始数据的 btree 链接。这也可以在 hammer cleanup 过程中完成，实际上对文件系统去重。

## 内存管理（内核） {#内存管理-内核}

总体目标：减少 malloc() 的使用，改用对象缓存分配。这应能提高性能。

- 使 free() 非阻塞。目前调用 free() 可能阻塞，因为它可能需要获取 BGL，也许还需要等待其他锁（需要检查）。

  这使我们得以按 DragonFly 语义使用 free()，即可以在临界区、持有自旋锁时或在中断中使用。

  为此，需要：

- 把锁定推入 vm_map\_\* 例程

- 确保 free() 的任何代码路径都不会阻塞

- 完善 objcache，使其像 Bonwick 描述的那样工作，最重要的是：让 magazines 根据 depot 锁争用调整大小

- 实现真正的 slab 分配器（Bonwick），并让 objcache 改用它。可以使用按 CPU（我认为不太好）或按 NUMA 集群的 slab，但开始时肯定可以对所有分配使用一个 slab，因为大多数分配应由 objcache 满足（而且已经由 depot 锁串行化）

- 查找并修改那些假定 2 的幂大小请求必然按 2 的幂对齐分配的代码路径

- 让 malloc() 与 free() 对合理大小的分配使用 objcache，对更大的分配使用 kmem

## 启动 {#启动}

调查系统为何不能在一秒内启动。我有一台快机器，这应该可行。某处有延迟在累积。也许使用内核线程进行探测/初始化。

## 性能分析 {#性能分析}

移植 [pmc](http://people.freebsd.org/~jkoshy/projects/perf-measurement/)（也许还有类似 oprofile 的东西），以便找到问题区域。
